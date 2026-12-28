(() => {
  const sports = ["All sports", "Football", "Badminton", "Pickleball"];
  let active = "All sports";
  let tabs;
  function mount() {
    const app = document.getElementById("app");
    if (!app) return;
    if (!tabs || !tabs.isConnected) {
      tabs = document.createElement("div");
      tabs.className = "sport-tabs";
      tabs.setAttribute("role", "tablist");
      tabs.setAttribute("aria-label", "Filter sessions by sport");
      tabs.innerHTML = sports.map((s, i) => '<button type="button" role="tab" aria-selected="' + (i === 0) + '" data-sport="' + s + '">' + s + '</button>').join("");
      app.parentNode.insertBefore(tabs, app);
      tabs.addEventListener("click", e => {
        const b = e.target.closest("button[data-sport]");
        if (!b) return;
        active = b.dataset.sport;
        tabs.querySelectorAll("button").forEach(x => x.setAttribute("aria-selected", String(x === b)));
        filter();
      });
    }
    filter();
  }
  function filter() {
    if (!tabs) return;
    const app = document.getElementById("app");
    const cards = app.querySelectorAll(".card");
    cards.forEach(card => {
      const text = card.innerText.toLowerCase();
      const match = active === "All sports" || text.includes(active.toLowerCase());
      card.hidden = !match;
    });
  }
  const style = document.createElement("style");
  style.textContent = '.sport-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0 18px;padding:5px;background:#172431;border:1px solid #2b3b49;border-radius:13px;width:max-content;max-width:100%}.sport-tabs button{background:transparent;color:#aebbc6;border:1px solid transparent;border-radius:9px;padding:10px 16px;font:600 13px "DM Sans",sans-serif}.sport-tabs button[aria-selected="true"]{background:#f07832;color:#111923}.sport-tabs button:focus-visible{outline:2px solid #fff;outline-offset:2px}.card[hidden]{display:none!important}@media(max-width:520px){.sport-tabs{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}.sport-tabs button{padding:10px 8px}}';
  document.head.appendChild(style);
  new MutationObserver(mount).observe(document.getElementById("app") || document.body, {childList:true,subtree:true});
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();