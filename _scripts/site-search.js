/*
  Local instant site search (members, papers, projects, books, pages).
  Works offline / in Mainland China without external Google dependency.
*/

{
  let indexPromise = null;

  const loadSearchIndex = () => {
    if (!indexPromise) {
      indexPromise = fetch("/search-index.json")
        .then((res) => (res.ok ? res.json() : []))
        .catch(() => []);
    }
    return indexPromise;
  };

  const escapeHtml = (text = "") =>
    String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const scoreItem = (item, terms) => {
    const title = (item.title || "").toLowerCase();
    const subtitle = (item.subtitle || "").toLowerCase();
    const keywords = (item.keywords || "").toLowerCase();
    const combined = `${title} ${subtitle} ${keywords}`;

    if (!terms.every((t) => combined.includes(t))) return 0;

    let score = 1;
    for (const term of terms) {
      if (title.includes(term)) score += 6;
      if (subtitle.includes(term)) score += 3;
    }
    if (item.type === "成员") score += 3;
    if (item.type === "页面") score += 2;
    return score;
  };

  const renderResults = (container, query, matches) => {
    if (!container) return;
    const trimmed = query.trim();
    if (!trimmed) {
      container.hidden = true;
      container.innerHTML = "";
      return;
    }

    const researchUrl = `/research/?search=${encodeURIComponent(trimmed)}`;
    let html = "";

    if (!matches.length) {
      html = `<div class="site-search-empty">未找到“${escapeHtml(trimmed)}”的直接条目。<a href="${researchUrl}">前往论文库检索 &rarr;</a></div>`;
    } else {
      html = `<ul class="site-search-list">` +
        matches
          .slice(0, 6)
          .map(
            (item) => `
            <li>
              <a href="${escapeHtml(item.url)}">
                <span class="site-search-badge">${escapeHtml(item.type)}</span>
                <span class="site-search-title">${escapeHtml(item.title)}</span>
                <span class="site-search-sub">${escapeHtml(item.subtitle)}</span>
              </a>
            </li>`
          )
          .join("") +
        `</ul>` +
        `<a class="site-search-more" href="${researchUrl}">在研究成果页检索“${escapeHtml(trimmed)}” (${matches.length} 条匹配) &rarr;</a>`;
    }

    container.innerHTML = html;
    container.hidden = false;
  };

  window.onSiteSearchInput = async (input) => {
    const widget = input.closest(".site-search-widget, .home-panel");
    const container = widget?.querySelector(".site-search-results");
    const query = input.value || "";
    if (!query.trim()) {
      if (container) {
        container.hidden = true;
        container.innerHTML = "";
      }
      return;
    }

    const index = await loadSearchIndex();
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const matches = index
      .map((item) => ({ item, score: scoreItem(item, terms) }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((entry) => entry.item);

    renderResults(container, query, matches);
  };

  window.onSiteSearchSubmit = async (event) => {
    event.preventDefault();
    const form = event.target;
    const input = form.elements.query;
    const query = (input?.value || "").trim();
    if (!query) {
      input?.focus();
      return;
    }

    const index = await loadSearchIndex();
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    const matches = index
      .map((item) => ({ item, score: scoreItem(item, terms) }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((entry) => entry.item);

    const widget = form.closest(".site-search-widget, .home-panel");
    const container = widget?.querySelector(".site-search-results");
    if (container && matches.length > 0) {
      renderResults(container, query, matches);
      if (matches.length === 1) {
        window.location.href = matches[0].url;
      }
      return;
    }

    window.location.href = `/research/?search=${encodeURIComponent(query)}`;
  };

  document.addEventListener("click", (event) => {
    if (event.target.closest(".site-search-widget, .home-search-panel")) return;
    document.querySelectorAll(".site-search-results").forEach((el) => {
      el.hidden = true;
    });
  });
}
