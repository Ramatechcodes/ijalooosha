const json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), {
  status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...headers }
});
function b64url(bytes) {
  let s = ""; for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
async function sign(value, secret) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), {name:"HMAC",hash:"SHA-256"}, false, ["sign"]);
  return b64url(new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value))));
}
function equal(a,b) {
  if(typeof a!=="string" || typeof b!=="string" || a.length!==b.length) return false;
  let n=0; for(let i=0;i<a.length;i++) n |= a.charCodeAt(i)^b.charCodeAt(i); return n===0;
}
async function session(secret) {
  const p=b64url(new TextEncoder().encode(JSON.stringify({exp:Date.now()+8*60*60*1000})));
  return p+"."+await sign(p,secret);
}
async function isAdmin(req,secret) {
  const m=(req.headers.get("Cookie")||"").match(/(?:^|;\s*)admin_session=([^;]+)/);
  if(!m || !secret) return false;
  const [p,s]=m[1].split(".");
  if(!p || !s || !equal(s,await sign(p,secret))) return false;
  try {
    const raw=p.replace(/-/g,"+").replace(/_/g,"/")+"===".slice((p.length+3)%4);
    return JSON.parse(atob(raw)).exp>Date.now();
  } catch { return false; }
}
async function body(req) {
  const t=await req.text(); if(t.length>5000) throw new Error("Too large"); return JSON.parse(t||"{}");
}
function device(ua="") {
  if(/ipad|tablet/i.test(ua)) return "Tablet";
  if(/mobile|android|iphone|ipod/i.test(ua)) return "Mobile";
  return "Desktop";
}
export default {
 async fetch(req,env) {
  const u=new URL(req.url), p=u.pathname;
  // Serve homepage and admin HTML directly.
if(p==="/" || p==="/admin" || p==="/admin.html") {
  const assetPath = p==="/" ? "/index.html" : "/admin.html";
  return env.ASSETS.fetch(new Request(new URL(assetPath,u),req));
}

  if(p==="/api/visit" && req.method==="POST") {
   try {
    const x=await body(req), id=String(x.visitorId||""), page=String(x.page||"/").slice(0,160);
    if(!/^[a-zA-Z0-9-]{12,80}$/.test(id)) return json({error:"Bad visitor token"},400);
    const digest=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(id));
    const key=b64url(new Uint8Array(digest)), cf=req.cf||{};
    let ref=""; try { ref=new URL(req.headers.get("Referer")||"").hostname.slice(0,120); } catch {}
    await env.DB.prepare("INSERT INTO visits(visitor_key,page,country,region,device,referrer,created_at) VALUES(?,?,?,?,?,?,datetime('now'))")
      .bind(key,page,String(cf.country||"Unknown").slice(0,80),String(cf.region||"").slice(0,100),device(req.headers.get("User-Agent")||""),ref).run();
    return json({ok:true});
   } catch { return json({error:"Visit not recorded"},500); }
  }
  if(p==="/api/wishes" && req.method==="GET") {
   try { const r=await env.DB.prepare("SELECT id,name,message,created_at FROM wishes WHERE approved=1 ORDER BY id DESC LIMIT 40").all(); return json({wishes:r.results||[]}); }
   catch { return json({error:"Guestbook unavailable"},503); }
  }
  if(p==="/api/wishes" && req.method==="POST") {
   try {
    const x=await body(req), name=String(x.name||"").trim().replace(/\s+/g," "), message=String(x.message||"").trim();
    if(!name||name.length>45||!message||message.length>350) return json({error:"Check your name and message length."},400);
    await env.DB.prepare("INSERT INTO wishes(name,message,approved,created_at) VALUES(?,?,0,datetime('now'))").bind(name,message).run();
    return json({ok:true,message:"Thank you. Your birthday wish has been submitted for review."},201);
   } catch { return json({error:"Could not save your wish"},500); }
  }
  if(p==="/api/admin/login" && req.method==="POST") {
   try {
    const x=await body(req);
    if(!env.ADMIN_PASSWORD||!env.SESSION_SECRET) return json({error:"Admin secrets are not configured"},503);
    if(!equal(String(x.password||""),env.ADMIN_PASSWORD)) return json({error:"Incorrect password"},401);
    const token=await session(env.SESSION_SECRET);
    return json({ok:true},200,{"Set-Cookie":"admin_session="+token+"; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=28800"});
   } catch { return json({error:"Login failed"},400); }
  }
  if(p.startsWith("/api/admin/")) {
   if(!(await isAdmin(req,env.SESSION_SECRET))) return json({error:"Please sign in again"},401);
   if(p==="/api/admin/logout" && req.method==="POST")
    return json({ok:true},200,{"Set-Cookie":"admin_session=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0"});
   if(p==="/api/admin/data" && req.method==="GET") {
    try {
     const [s,v,w,pending]=await Promise.all([
      env.DB.prepare("SELECT COUNT(*) pageViews,COUNT(DISTINCT visitor_key) uniqueVisitors,COUNT(DISTINCT country) countries FROM visits").first(),
      env.DB.prepare("SELECT page,country,region,device,referrer,created_at FROM visits ORDER BY id DESC LIMIT 100").all(),
      env.DB.prepare("SELECT id,name,message,approved,created_at FROM wishes ORDER BY id DESC LIMIT 100").all(),
      env.DB.prepare("SELECT COUNT(*) total FROM wishes WHERE approved=0").first()
     ]);
     return json({summary:s||{},visits:v.results||[],wishes:w.results||[],pendingWishes:pending?.total||0});
    } catch { return json({error:"D1 database not configured or schema not applied"},503); }
   }
   if(p==="/api/admin/wish-review" && req.method==="POST") {
    try {
     const x=await body(req), id=Number(x.id);
     if(!Number.isInteger(id)||id<1) return json({error:"Invalid wish id"},400);
     await env.DB.prepare("UPDATE wishes SET approved=? WHERE id=?").bind(x.approved===true?1:0,id).run();
     return json({ok:true});
    } catch { return json({error:"Could not update wish"},500); }
   }
  }
  return env.ASSETS.fetch(req);
 }
};
