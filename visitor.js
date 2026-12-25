// RAMATECHCODE anonymous visitor counter + shared guestbook
// Does not collect visitor names or store IP addresses.
(() => {
  let visitorId = "";
  try {
    visitorId = localStorage.getItem("ramatechcode_visitor_id") || "";
    if (!/^[a-zA-Z0-9-]{12,80}$/.test(visitorId)) {
      visitorId = crypto.randomUUID ? crypto.randomUUID() : "v-" + Math.random().toString(36).slice(2) + Date.now().toString(36);
      localStorage.setItem("ramatechcode_visitor_id", visitorId);
    }
  } catch {
    visitorId = "v-" + Math.random().toString(36).slice(2) + Date.now().toString(36);
  }
  fetch("/api/visit", {
    method:"POST", headers:{"Content-Type":"application/json"},
    body:JSON.stringify({visitorId, page:location.pathname}), keepalive:true
  }).catch(()=>{});

  // Capture before the old localStorage-only guestbook handler.
  document.addEventListener("submit", async event => {
    if (event.target?.id !== "wishForm") return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const form = event.target;
    const name = document.getElementById("wishName").value.trim();
    const message = document.getElementById("wishMessage").value.trim();
    const note = form.querySelector(".form-note");
    const button = form.querySelector('button[type="submit"]');
    if (!name || !message) return;
    button.disabled = true;
    try {
      const response = await fetch("/api/wishes", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body:JSON.stringify({name,message})
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Submission failed");
      form.reset();
      note.textContent = result.message;
    } catch (error) {
      note.textContent = error.message + ". Please try again.";
    } finally { button.disabled = false; }
  }, true);

  // Replace the browser-local guestbook display with approved shared messages.
  async function loadWishes() {
    const list = document.getElementById("wishList");
    if (!list) return;
    try {
      const response = await fetch("/api/wishes");
      if (!response.ok) return;
      const data = await response.json();
      list.replaceChildren();
      (data.wishes || []).forEach(w => {
        const card=document.createElement("article"); card.className="wish-card";
        const title=document.createElement("strong"); title.textContent=w.name;
        const message=document.createElement("p"); message.textContent=w.message;
        const date=document.createElement("small"); date.textContent=w.created_at || "";
        card.append(title,message,date); list.append(card);
      });
    } catch {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded",loadWishes);
  else loadWishes();
})();
