(() => {
  "use strict";
  const grid = document.getElementById("gameGrid");
  const search = document.getElementById("searchInput");
  const strip = document.getElementById("categoryStrip");
  const count = document.getElementById("gameCount");
  const heading = document.getElementById("listHeading");
  const empty = document.getElementById("emptyState");
  if (!grid || !search || !strip || !count || !heading || !empty) return;

  const cards = Array.from(grid.querySelectorAll("[data-game-card]"));
  let activeCategory = "All games";

  function render() {
    const query = search.value.trim().toLocaleLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const name = (card.dataset.name || "").toLocaleLowerCase();
      const category = card.dataset.category || "";
      const show = (activeCategory === "All games" || category === activeCategory) && name.includes(query);
      card.hidden = !show;
      if (show) visible++;
    });
    count.textContent = visible + (visible === 1 ? " game" : " games");
    heading.textContent = activeCategory === "All games" ? "All games" : activeCategory;
    empty.hidden = visible !== 0;
  }

  strip.addEventListener("click", event => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category || "All games";
    strip.querySelectorAll("[data-category]").forEach(item => item.classList.toggle("active", item === button));
    render();
  });
  search.addEventListener("input", render);
  const reset = document.getElementById("resetFilters");
  if (reset) reset.addEventListener("click", () => {
    activeCategory = "All games";
    search.value = "";
    strip.querySelectorAll("[data-category]").forEach(item => item.classList.toggle("active", item.dataset.category === activeCategory));
    render();
  });

  const body = document.body;
  const themeToggle = document.getElementById("themeToggle");
  const mobileTheme = document.getElementById("mobileTheme");
  function setTheme(theme) {
    body.classList.toggle("dark", theme === "dark");
    try { localStorage.setItem("rpm-theme", theme); } catch (_) {}
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === "dark" ? "#17221b" : "#eff8ed";
    if (themeToggle) themeToggle.innerHTML = theme === "dark" ? '<i class="fa-regular fa-moon"></i>' : '<i class="fa-regular fa-sun"></i>';
  }
  let savedTheme = "light";
  try { savedTheme = localStorage.getItem("rpm-theme") || "light"; } catch (_) {}
  setTheme(savedTheme);
  if (themeToggle) themeToggle.addEventListener("click", () => setTheme(body.classList.contains("dark") ? "light" : "dark"));
  if (mobileTheme) mobileTheme.addEventListener("click", () => setTheme(body.classList.contains("dark") ? "light" : "dark"));

  const menu = document.getElementById("mobileMenu");
  const menuButton = document.getElementById("menuToggle");
  if (menu && menuButton) {
    menuButton.addEventListener("click", () => {
      const open = menu.hidden;
      menu.hidden = !open;
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
    });
    menu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      menu.hidden = true;
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }));
  }

  // Native share sheet on supported devices; copy-link fallback elsewhere.
  grid.addEventListener("click", async event => {
    const button = event.target.closest("[data-share-url]");
    if (!button) return;
    const url = new URL(button.dataset.shareUrl, window.location.href).href;
    const title = button.dataset.shareTitle || "RPM.SPACE game";
    const original = button.innerHTML;
    try {
      if (navigator.share) {
        await navigator.share({ title, text: "Play " + title + " on RPM.SPACE", url });
      } else if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
        button.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i><span>Copied</span>';
        window.setTimeout(() => { button.innerHTML = original; }, 1800);
      } else {
        window.prompt("Copy this game link:", url);
      }
    } catch (error) {
      if (error && error.name !== "AbortError") {
        try { window.prompt("Copy this game link:", url); } catch (_) {}
      }
    }
  });

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
  render();
})();