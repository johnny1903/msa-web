/* Main interactivity for MSA Safety & Environment Services Website */
(function () {
  const LANG_KEY = "msa_lang";
  let currentLang = localStorage.getItem(LANG_KEY) || "vi";
  if (currentLang !== "vi" && currentLang !== "en") currentLang = "vi";

  const ICON_SVGS = {
    shield: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path stroke-linecap="round" stroke-linejoin="round" d="m9 12 2 2 4-4"/></svg>`,
    graduation: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M22 10v6M2 10l10-5 10 5-10 5z"/><path stroke-linecap="round" stroke-linejoin="round" d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
    gauge: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 14l4-4"/><path stroke-linecap="round" stroke-linejoin="round" d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>`,
    briefcase: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path stroke-linecap="round" stroke-linejoin="round" d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><path stroke-linecap="round" stroke-linejoin="round" d="M2 12h20"/></svg>`
  };

  function applyStaticI18n() {
    const dict = window.MSA_I18N[currentLang];
    if (!dict) return;

    document.documentElement.lang = currentLang;
    const pageType = document.body.dataset.page || "home";
    document.title = pageType === "knowledge" ? dict.pageTitleKnowledge : dict.pageTitleHome;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang-btn") === currentLang);
    });
  }

  function renderServices() {
    const container = document.getElementById("services-grid");
    if (!container || !window.MSA_SERVICES) return;

    container.innerHTML = window.MSA_SERVICES.map((svc) => {
      const itemsHtml = svc.items[currentLang]
        .map(
          (line) =>
            `<li class="flex items-start gap-2.5 text-[15px] leading-relaxed text-[#2F3A35]">
               <span class="mt-2 h-2 w-2 rounded-full bg-[#116B36] shrink-0"></span>
               <span>${line}</span>
             </li>`
        )
        .join("");

      return `
        <article class="service-card bg-white border border-[#D9E4DD] rounded-sm p-6 lg:p-7 relative overflow-hidden">
          <div class="absolute top-0 right-0 w-16 h-16 bg-[#EEF5F1] clip-corner-tr pointer-events-none"></div>
          <div class="flex items-center gap-3.5 mb-4">
            <div class="w-12 h-12 rounded-full bg-[#116B36] text-white flex items-center justify-center shrink-0">
              ${ICON_SVGS[svc.icon] || ICON_SVGS.shield}
            </div>
            <div>
              <h3 class="text-lg font-extrabold text-[#116B36] uppercase leading-tight">${svc.title[currentLang]}</h3>
              <p class="text-xs text-[#4B5852] mt-0.5">${svc.subtitle[currentLang]}</p>
            </div>
          </div>
          <div class="w-12 h-0.5 bg-[#F2C94C] mb-4"></div>
          <ul class="space-y-2.5">${itemsHtml}</ul>
        </article>
      `;
    }).join("");
  }

  function renderTeam() {
    const container = document.getElementById("team-grid");
    if (!container || !window.MSA_TEAM) return;

    container.innerHTML = window.MSA_TEAM.map(
      (member) => `
        <article class="bg-white border border-[#D9E4DD] rounded-sm overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row">
          <div class="sm:w-40 md:w-44 shrink-0 bg-[#116B36] relative overflow-hidden">
            <div class="absolute left-0 top-0 bottom-0 w-1.5 bg-[#F2C94C]"></div>
            <img src="${member.img}" alt="${member.name}" class="w-full h-64 sm:h-full object-cover object-top pl-1.5" loading="lazy" />
          </div>
          <div class="p-5 flex-1 flex flex-col justify-center">
            <h3 class="text-xl font-extrabold text-[#116B36] leading-snug">${member.name}</h3>
            <p class="text-sm font-semibold text-[#1E2421] mb-3 flex items-center gap-2">
              <span class="inline-block w-4 h-0.5 bg-[#F2C94C]"></span>
              ${member.role[currentLang]}
            </p>
            <p class="text-[14px] leading-relaxed text-[#4B5852]">${member.bio[currentLang]}</p>
          </div>
        </article>
      `
    ).join("");
  }

  function renderClients() {
    const container = document.getElementById("clients-grid");
    if (!container || !window.MSA_CLIENTS) return;

    container.innerHTML = window.MSA_CLIENTS.map((c) => {
      const displayName = currentLang === "vi" ? c.nameVi : c.nameEn;
      const subName = currentLang === "vi" ? c.nameEn : c.nameVi;
      return `
        <div class="partner-card bg-white border border-[#D9E4DD] rounded-sm p-5 flex flex-col items-center justify-center text-center min-h-[150px]">
          <div class="h-16 flex items-center justify-center mb-3">
            <img src="${c.img}" alt="${displayName}" class="max-h-14 w-auto object-contain" loading="lazy" />
          </div>
          <p class="text-xs font-bold text-[#116B36] leading-snug">${displayName}</p>
          <p class="text-[11px] text-[#4B5852] mt-0.5 leading-snug">${subName}</p>
        </div>
      `;
    }).join("");
  }

  /* Knowledge Hub page logic */
  let activeTopic = "all";
  let searchQuery = "";

  function getTopicLabel(topicId) {
    const found = (window.MSA_TOPICS || []).find((t) => t.id === topicId);
    return found ? found[currentLang] : topicId;
  }

  function renderTopicPills() {
    const container = document.getElementById("topic-filters");
    if (!container || !window.MSA_TOPICS) return;

    container.innerHTML = window.MSA_TOPICS.map((t) => {
      const isActive = activeTopic === t.id;
      const classes = isActive
        ? "bg-[#116B36] text-white border-[#116B36]"
        : "bg-white text-[#1E2421] border-[#D9E4DD] hover:border-[#116B36] hover:text-[#116B36]";
      return `<button type="button" data-topic="${t.id}" class="px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-sm border transition-colors whitespace-nowrap ${classes}">${t[currentLang]}</button>`;
    }).join("");

    container.querySelectorAll("[data-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTopic = btn.getAttribute("data-topic");
        renderTopicPills();
        renderArticles();
      });
    });
  }

  function renderArticles() {
    const container = document.getElementById("articles-grid");
    const emptyEl = document.getElementById("articles-empty");
    const countEl = document.getElementById("articles-count");
    if (!container || !window.MSA_ARTICLES) return;

    const dict = window.MSA_I18N[currentLang];
    const q = searchQuery.trim().toLowerCase();
    const filtered = window.MSA_ARTICLES.filter((a) => {
      const matchTopic = activeTopic === "all" || a.topic === activeTopic;
      if (!matchTopic) return false;
      if (!q) return true;
      const bodyText = a.bodyHtml ? a.bodyHtml.replace(/<[^>]+>/g, " ") : "";
      const haystack = [
        a.title.vi,
        a.title.en,
        a.summary.vi,
        a.summary.en,
        bodyText
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    if (countEl) {
      countEl.textContent = `${filtered.length} ${dict.kbCountSuffix || "bài viết"}`;
    }

    if (filtered.length === 0) {
      container.innerHTML = "";
      if (emptyEl) emptyEl.classList.remove("hidden");
      return;
    }

    if (emptyEl) emptyEl.classList.add("hidden");

    container.innerHTML = filtered
      .map((a) => {
        const coverHtml = a.cover
          ? `<div class="article-cover-wrap"><img src="${a.cover}" alt="${a.title[currentLang].replace(/"/g, '&quot;')}" loading="lazy" /></div>`
          : "";
        return `
          <article class="service-card bg-white border border-[#D9E4DD] rounded-sm overflow-hidden flex flex-col justify-between">
            <div>
              ${coverHtml}
              <div class="p-5 pb-3">
                <div class="flex items-center justify-between gap-2 mb-2.5">
                  <span class="inline-block px-2.5 py-0.5 text-[11px] font-bold bg-[#EEF5F1] text-[#116B36] rounded-sm">${getTopicLabel(a.topic)}</span>
                  <span class="text-xs text-[#4B5852]">${a.readTime[currentLang]}</span>
                </div>
                <h3 class="text-[17px] font-extrabold text-[#1E2421] leading-snug mb-2 line-clamp-2">${a.title[currentLang]}</h3>
                <p class="text-sm text-[#4B5852] leading-relaxed line-clamp-3">${a.summary[currentLang]}</p>
              </div>
            </div>
            <div class="px-5 py-3.5 mt-2 border-t border-[#EEF5F1] flex items-center justify-end">
              <button type="button" data-open-article="${a.id}" class="text-sm font-bold text-[#116B36] hover:text-[#0C4F28] inline-flex items-center gap-1">
                ${dict.kbReadMore}
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    container.querySelectorAll("[data-open-article]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openArticleModal(btn.getAttribute("data-open-article"));
      });
    });
  }

  function openArticleModal(articleId) {
    const modal = document.getElementById("article-modal");
    const content = document.getElementById("article-modal-content");
    const article = (window.MSA_ARTICLES || []).find((a) => a.id === articleId);
    if (!modal || !content || !article) return;

    const dict = window.MSA_I18N[currentLang];
    const bodyMarkup = article.bodyHtml
      ? article.bodyHtml
      : ((article.body && article.body[currentLang]) || []).map((p) => `<p class="text-[15.5px] leading-relaxed text-[#2F3A35]">${p}</p>`).join("");

    content.innerHTML = `
      <div class="flex flex-wrap items-center gap-2.5 mb-3 pr-20">
        <span class="inline-block px-2.5 py-1 text-xs font-bold bg-[#116B36] text-white rounded-sm">${getTopicLabel(article.topic)}</span>
        <span class="text-xs text-[#4B5852]">• ${article.readTime[currentLang]}</span>
      </div>
      <h2 class="text-2xl md:text-[28px] font-extrabold text-[#116B36] leading-tight mb-4">${article.title[currentLang]}</h2>
      <div class="msa-divider-gold mb-5"></div>
      <div class="article-body-rich space-y-3.5 mb-7">${bodyMarkup}</div>
      <div class="bg-[#EEF5F1] border-l-4 border-[#116B36] p-4 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p class="text-sm font-semibold text-[#1E2421]">${dict.kbNeedConsult}</p>
        <div class="flex flex-wrap gap-2">
          <a href="https://zalo.me/0838631366" target="_blank" rel="noopener" class="px-3.5 py-2 text-xs font-bold bg-[#0068FF] text-white rounded-sm hover:bg-[#0053cc] transition-colors">${dict.btnZalo}</a>
          <a href="tel:0838631366" class="px-3.5 py-2 text-xs font-bold bg-white border border-[#116B36] text-[#116B36] rounded-sm hover:bg-[#EEF5F1] transition-colors">0838 631 366</a>
        </div>
      </div>
    `;

    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";

    // Always reset scroll position to top of article title
    const panel = modal.querySelector(".modal-panel-animate");
    modal.scrollTop = 0;
    content.scrollTop = 0;
    if (panel) panel.scrollTop = 0;
    requestAnimationFrame(() => {
      modal.scrollTop = 0;
      content.scrollTop = 0;
      if (panel) panel.scrollTop = 0;
    });

    // Wire internal cross-article links inside modal content
    content.querySelectorAll("[data-open-article]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openArticleModal(btn.getAttribute("data-open-article"));
      });
    });
  }

  function closeArticleModal() {
    const modal = document.getElementById("article-modal");
    if (!modal) return;
    const panel = modal.querySelector(".modal-panel-animate");
    const content = document.getElementById("article-modal-content");
    modal.scrollTop = 0;
    if (panel) panel.scrollTop = 0;
    if (content) content.scrollTop = 0;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
  }

  function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem(LANG_KEY, lang);
    applyStaticI18n();
    renderServices();
    renderTeam();
    renderClients();
    renderTopicPills();
    renderArticles();
  }

  function initMobileMenu() {
    const btn = document.getElementById("mobile-menu-btn");
    const menu = document.getElementById("mobile-menu");
    if (!btn || !menu) return;

    btn.addEventListener("click", () => {
      const isOpen = !menu.classList.contains("hidden");
      menu.classList.toggle("hidden", isOpen);
      btn.setAttribute("aria-expanded", String(!isOpen));
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menu.classList.add("hidden");
        btn.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initRevealObserver() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || items.length === 0) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach((el) => observer.observe(el));
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setLanguage(btn.getAttribute("data-lang-btn"));
      });
    });

    const searchInput = document.getElementById("article-search");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value || "";
        renderArticles();
      });
    }

    const modalClose = document.getElementById("article-modal-close");
    const modal = document.getElementById("article-modal");
    if (modalClose) modalClose.addEventListener("click", closeArticleModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeArticleModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeArticleModal();
    });

    initMobileMenu();
    initRevealObserver();
    setLanguage(currentLang);
  });
})();
