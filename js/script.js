(function () {
  "use strict";

  // The catalog is pre-rendered into the HTML by scripts/build.cjs.
  // This file only adds behavior: filtering, copy/share, expand/collapse, theme, and analytics.

  const GA_ID = "G-WWH5ZLL6W2";
  const THEME_KEY = "promptfolio-theme";

  const $ = (selector, root) => (root || document).querySelector(selector);
  const $$ = (selector, root) => Array.from((root || document).querySelectorAll(selector));

  // ---------- safe storage (can throw when storage is blocked) ----------
  function readStore(key) {
    try { return localStorage.getItem(key); } catch (error) { return null; }
  }
  function writeStore(key, value) {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
    } catch (error) { /* storage unavailable: the choice just won't persist */ }
  }

  // ---------- analytics ----------
  function loadAnalytics() {
    if (window.__pfAnalytics) return;
    window.__pfAnalytics = true;
    window["ga-disable-" + GA_ID] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, { anonymize_ip: true });
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(script);
  }

  function trackEvent(name, params) {
    if (typeof window.gtag === "function") window.gtag("event", name, params || {});
  }

  // ---------- theme ----------
  const themeToggle = $("#theme-toggle");

  function setTheme(theme) {
    const isLight = theme === "light";
    document.documentElement.dataset.theme = theme;
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", isLight ? "#f7f3eb" : "#15130f");
    if (!themeToggle) return;
    themeToggle.setAttribute("aria-pressed", String(isLight));
    themeToggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
    $(".theme-toggle-icon", themeToggle).textContent = isLight ? "◐" : "☀";
    $(".theme-toggle-label", themeToggle).textContent = isLight ? "Dark mode" : "Light mode";
  }

  setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");

  if (themeToggle) themeToggle.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    setTheme(next);
    writeStore(THEME_KEY, next);
  });

  // ---------- mobile menu ----------
  const menuToggle = $("#mobile-menu-toggle");
  const headerControls = $("#header-controls");

  function setMenuOpen(isOpen) {
    if (!menuToggle || !headerControls) return;
    headerControls.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    $(".mobile-menu-label", menuToggle).textContent = isOpen ? "Close" : "Menu";
    $(".mobile-menu-icon", menuToggle).textContent = isOpen ? "×" : "☰";
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", () => setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true"));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });
  }

  const year = $("#copyright-year");
  if (year) year.textContent = String(new Date().getFullYear());

  // ---------- clipboard ----------
  function fallbackCopy(text) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.setAttribute("aria-hidden", "true");
    area.style.position = "fixed";
    area.style.opacity = "0";
    const active = document.activeElement;
    document.body.appendChild(area);
    area.select();
    let copied = false;
    try { copied = document.execCommand("copy"); } catch (error) { copied = false; }
    document.body.removeChild(area);
    if (active && typeof active.focus === "function") active.focus();
    return copied;
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (error) { /* fall through to the legacy path */ }
    }
    return fallbackCopy(text);
  }

  // ---------- cards ----------
  const cards = $$(".card");
  const resetTimers = new WeakMap();

  function flash(button, status, label, message, ok, idle) {
    window.clearTimeout(resetTimers.get(button));
    button.textContent = label;
    button.classList.toggle("copied", ok);
    button.classList.toggle("copy-failed", !ok);
    status.textContent = message;
    resetTimers.set(button, window.setTimeout(() => {
      button.textContent = idle;
      button.classList.remove("copied", "copy-failed");
      status.textContent = "";
    }, 3500));
  }

  function showFallback(image) {
    const box = image.closest(".card-preview");
    if (!box || box.classList.contains("is-fallback")) return;
    box.classList.add("is-fallback");
    image.remove();
    const label = document.createElement("span");
    label.className = "fallback-label";
    label.textContent = box.dataset.title || "";
    box.appendChild(label);
  }

  function setOpen(card, open) {
    const text = $(".card-text", card);
    const button = $(".more-btn", card);
    if (!text || !button) return;
    text.classList.toggle("is-open", open);
    button.setAttribute("aria-expanded", String(open));
    button.textContent = open ? "Show less" : "Show full prompt";
  }

  cards.forEach((card) => {
    const title = $(".card-title", card).textContent.trim();
    const category = card.dataset.category;
    const text = $(".card-text", card);
    const status = $(".copy-status", card);
    const copyButton = $(".copy-btn", card);
    const shareButton = $(".share-btn", card);
    const moreButton = $(".more-btn", card);
    const image = $(".card-sample-image", card);

    copyButton.addEventListener("click", async () => {
      const ok = await copyText(text.textContent.trim());
      flash(copyButton, status, ok ? "Copied" : "Copy failed", ok ? "Prompt copied to clipboard." : "Copy failed. Select and copy the prompt manually.", ok, "Copy prompt");
      if (ok) trackEvent("prompt_copy", { prompt_title: title, prompt_category: category, page_type: document.body.dataset.page || "catalog" });
    });

    shareButton.addEventListener("click", async () => {
      const url = location.origin + location.pathname + "#" + card.id;
      if (navigator.share) {
        try {
          await navigator.share({ title: title + " | Promptfolio", text: "AI image prompt: " + title, url: url });
          trackEvent("prompt_share", { prompt_title: title, method: "native" });
          return;
        } catch (error) {
          if (error && error.name === "AbortError") return;
        }
      }
      const ok = await copyText(url);
      flash(shareButton, status, ok ? "Link copied" : "Copy failed", ok ? "Link copied to clipboard." : "Copy failed. Copy the address from the title link.", ok, "Share");
      if (ok) trackEvent("prompt_share", { prompt_title: title, method: "copy_link" });
    });

    moreButton.addEventListener("click", () => setOpen(card, !text.classList.contains("is-open")));

    if (image) {
      image.addEventListener("error", () => showFallback(image));
      if (image.complete && image.naturalWidth === 0) showFallback(image);
    }
  });

  // Only long prompts that are really cut off get a "Show full prompt" button.
  function measureClamps() {
    cards.forEach((card) => {
      const text = $(".card-text.clamp", card);
      const button = $(".more-btn", card);
      if (!text || !button || card.offsetParent === null) return;
      if (text.classList.contains("is-open")) { button.hidden = false; return; }
      button.hidden = !(text.scrollHeight > text.clientHeight + 1);
    });
  }

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(measureClamps, 150);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measureClamps);
  measureClamps();

  // ---------- search and category filters (home page only) ----------
  const searchInput = $("#search-input");
  const pillsRoot = $("#category-pills");
  const noResults = $("#no-results");
  const resultsStatus = $("#results-status");
  const countLabel = $("#catalog-count");

  const index = cards.map((card) => ({
    card: card,
    category: card.dataset.category,
    haystack: (card.dataset.tag + " " + card.dataset.category + " " + $(".card-title", card).textContent + " " + $(".card-text", card).textContent).toLowerCase(),
  }));

  let activeCategory = "all";
  let searchTimer = null;

  function applyFilters() {
    const terms = searchInput ? searchInput.value.trim().toLowerCase().split(/\s+/).filter(Boolean) : [];
    let visible = 0;
    index.forEach((entry) => {
      const show = (activeCategory === "all" || entry.category === activeCategory) && terms.every((term) => entry.haystack.includes(term));
      entry.card.style.display = show ? "" : "none";
      if (show) visible += 1;
    });
    if (noResults) noResults.style.display = visible ? "none" : "block";
    if (countLabel) countLabel.textContent = visible + (visible === 1 ? " prompt" : " prompts");
    if (resultsStatus) resultsStatus.textContent = visible ? visible + (visible === 1 ? " prompt found." : " prompts found.") : "No prompts match your search and category filters.";
    measureClamps();
    return visible;
  }

  if (pillsRoot) {
    pillsRoot.addEventListener("click", (event) => {
      const button = event.target.closest(".pill");
      if (!button) return;
      if (button.dataset.category !== activeCategory) {
        activeCategory = button.dataset.category;
        trackEvent("category_filter", { category: activeCategory, page_type: "catalog" });
      }
      $$(".pill", pillsRoot).forEach((pill) => {
        const active = pill === button;
        pill.classList.toggle("active", active);
        pill.setAttribute("aria-pressed", String(active));
      });
      applyFilters();
      setMenuOpen(false);
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const visible = applyFilters();
      window.clearTimeout(searchTimer);
      const length = searchInput.value.trim().length;
      if (!length) return;
      searchTimer = window.setTimeout(() => trackEvent("prompt_search", { search_length: length, result_count: visible, page_type: "catalog" }), 600);
    });
  }

  // ---------- deep links: #prompt-slug opens and highlights that prompt ----------
  function openFromHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const card = document.getElementById(id);
    if (!card || !card.classList.contains("card")) return;
    if (card.style.display === "none" && searchInput) {
      searchInput.value = "";
      activeCategory = "all";
      if (pillsRoot) {
        $$(".pill", pillsRoot).forEach((pill) => {
          const active = pill.dataset.category === "all";
          pill.classList.toggle("active", active);
          pill.setAttribute("aria-pressed", String(active));
        });
      }
      applyFilters();
    }
    measureClamps();
    if ($(".card-text.clamp", card)) {
      setOpen(card, true);
      $(".more-btn", card).hidden = false;
    }
    card.scrollIntoView({ block: "center" });
  }

  window.addEventListener("hashchange", openFromHash);
  openFromHash();

  // ---------- outbound link tracking ----------
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");
    if (!link) return;
    let destination;
    try { destination = new URL(link.href, location.href); } catch (error) { return; }
    if (destination.origin === location.origin || !/^https?:$/.test(destination.protocol)) return;
    trackEvent("outbound_click", { destination_domain: destination.hostname, link_text: (link.textContent || "").trim().slice(0, 100) });
  });

  loadAnalytics();
  applyFilters();
})();
