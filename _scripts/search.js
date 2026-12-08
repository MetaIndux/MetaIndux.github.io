/*
  filters elements on page based on url or search box.
  syntax: term1 term2 "full phrase 1" "full phrase 2" "tag: tag 1"
  match if: all terms AND at least one phrase AND at least one tag
*/
{
  // elements to filter
  const elementSelector = ".card, .citation, .post-excerpt, .publication-item";
  // search box element
  const searchBoxSelector = ".search-box";
  // results info box element
  const infoBoxSelector = ".search-info";
  // tags element
  const tagSelector = ".tag:not([data-clear-filter])";

  // split search query into terms, phrases, and tags
  const splitQuery = (query) => {
    const parts = query.match(/"[^"]*"|\S+/g) || [];
    const terms = [];
    const phrases = [];
    const tags = [];

    for (let part of parts) {
      if (part.startsWith('"')) {
        part = part.replaceAll('"', "").trim();
        if (part.startsWith("tag:"))
          tags.push(normalizeTag(part.replace(/tag:\s*/, "")));
        else if (part) phrases.push(part.toLowerCase());
      } else {
        terms.push(part.toLowerCase());
      }
    }

    return { terms, phrases, tags };
  };

  // normalize tag string for comparison
  window.normalizeTag = (tag) =>
    tag.trim().toLowerCase().replaceAll(/\s+/g, "-");

  // get data attribute contents of element and children
  const getAttr = (element, attr) =>
    [element, ...element.querySelectorAll(`[data-${attr}]`)]
      .map((el) => el.dataset[attr] || "")
      .join(" ");

  // determine if element should show up in results based on query
  const elementMatches = (element, { terms, phrases, tags }) => {
    const tagElements = [...element.querySelectorAll(".tag")];
    const extraTags = (element.dataset.tags || "")
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .map(normalizeTag);

    const searchableText = (
      element.innerText +
      " " +
      getAttr(element, "tooltip") +
      " " +
      getAttr(element, "search")
    ).toLowerCase();

    const hasText = (string) => searchableText.includes(string);
    const hasTag = (string) =>
      extraTags.includes(string) ||
      tagElements.some((tag) => normalizeTag(tag.innerText) === string);

    return (
      (terms.every(hasText) || !terms.length) &&
      (phrases.some(hasText) || !phrases.length) &&
      (tags.some(hasTag) || !tags.length)
    );
  };

  // loop through elements, hide/show based on query, and return results info
  const filterElements = (parts, hasQuery) => {
    const elements = [...document.querySelectorAll(elementSelector)];
    const paginatedElements = elements.filter((el) =>
      el.hasAttribute("data-pagination-item")
    );
    const featuredSection = document.querySelector(".featured-publications");
    const featuredElements = elements.filter((el) =>
      el.hasAttribute("data-featured-item")
    );

    let mainMatches = 0;
    let featuredMatches = 0;

    for (const element of elements) {
      const matched = elementMatches(element, parts);
      element.dataset.searchMatch = matched ? "true" : "false";
      element.hidden = !matched;

      if (matched) {
        if (element.hasAttribute("data-featured-item")) featuredMatches++;
        else mainMatches++;
      }
    }

    // Hide featured section automatically when filtering produces 0 featured matches
    if (featuredSection) {
      featuredSection.hidden = hasQuery && featuredMatches === 0;
    }

    // Update year group counts dynamically
    document.querySelectorAll("[data-pagination-group]").forEach((group) => {
      const total = Number(group.dataset.totalCount) || 0;
      const countLabel = group.querySelector("[data-year-count]");
      if (!countLabel || !total) return;
      if (!hasQuery) {
        countLabel.textContent = `${total} publications`;
      } else {
        const matchedInGroup = group.querySelectorAll(
          '[data-pagination-item][data-search-match="true"]'
        ).length;
        countLabel.textContent = `${matchedInGroup} / ${total} publications`;
      }
    });

    const totalPool = paginatedElements.length || elements.length;
    const matchedCount = paginatedElements.length
      ? mainMatches || featuredMatches
      : mainMatches;

    const emptyState = document.querySelector(".publication-empty");
    if (emptyState) {
      emptyState.hidden = !(hasQuery && mainMatches === 0 && featuredMatches === 0);
    }

    return [matchedCount, totalPool, parts.tags];
  };

  // highlight search terms
  const highlightMatches = async ({ terms, phrases }) => {
    if (typeof Mark === "undefined") return;
    new Mark(document.body).unmark();
    if (!terms.length && !phrases.length) return;

    let counter = 0;
    const filter = () => counter++ < 100;

    new Mark(elementSelector)
      .mark(terms, { separateWordSearch: true, filter })
      .mark(phrases, { separateWordSearch: false, filter });
  };

  // update search box based on query
  const updateSearchBox = (query = "", syncValue = true) => {
    const boxes = document.querySelectorAll(searchBoxSelector);

    for (const box of boxes) {
      const input = box.querySelector("input");
      const button = box.querySelector("button");
      const icon = box.querySelector("button i");
      if (syncValue && input) input.value = query;
      const active = Boolean((input?.value || query).length);
      if (icon) {
        icon.className = active
          ? "icon fa-solid fa-xmark"
          : "icon fa-solid fa-magnifying-glass";
      }
      if (button) button.disabled = !active;
    }
  };

  // update info box based on query and results
  const updateInfoBox = (query, x, n) => {
    const boxes = document.querySelectorAll(infoBoxSelector);

    if (query.trim()) {
      boxes.forEach((info) => {
        info.style.display = "";
        info.innerHTML =
          `<span>当前筛选结果：<strong>${x.toLocaleString()}</strong> / ${n.toLocaleString()} 篇</span>` +
          `<button type="button" class="search-clear-link" onclick="onSearchClear()">清除筛选 Clear</button>`;
      });
    } else {
      boxes.forEach((info) => {
        info.style.display = "none";
        info.innerHTML = "";
      });
    }
  };

  // update tags based on query
  const updateTags = (query) => {
    const hasQuery = Boolean(query.trim());
    const { tags } = splitQuery(query);
    document.querySelectorAll(tagSelector).forEach((tag) => {
      if (tags.includes(normalizeTag(tag.innerText)))
        tag.setAttribute("data-active", "");
      else tag.removeAttribute("data-active");
    });
    document.querySelectorAll("[data-clear-filter]").forEach((resetBtn) => {
      if (!hasQuery) resetBtn.setAttribute("data-active", "");
      else resetBtn.removeAttribute("data-active");
    });
  };

  // run search with query
  const runSearch = (query = "", preservePage = false, syncInput = true) => {
    const hasQuery = Boolean(query.trim());
    const parts = splitQuery(query);
    const [x, n] = filterElements(parts, hasQuery);
    updateSearchBox(query, syncInput);
    updateInfoBox(query, x, n);
    updateTags(query);
    highlightMatches(parts);
    window.dispatchEvent(
      new CustomEvent("searchupdated", { detail: { query, preservePage } })
    );
  };

  // update url based on query
  const updateUrl = (query = "") => {
    const url = new URL(window.location);
    const params = new URLSearchParams(url.search);
    if (query.trim()) params.set("search", query);
    else params.delete("search");
    params.delete("page");
    url.search = params.toString();
    window.history.replaceState(null, "", url);
  };

  // search based on url param
  const searchFromUrl = () => {
    const query =
      new URLSearchParams(window.location.search).get("search") || "";
    runSearch(query, true, true);
  };

  const debounce = (callback, delay = 160) => {
    let timeout;
    return (...args) => {
      window.clearTimeout(timeout);
      timeout = window.setTimeout(() => callback(...args), delay);
    };
  };

  const debouncedRunSearch = debounce((value) => {
    runSearch(value, false, false);
  }, 160);

  window.onSearchInput = (target) => {
    updateSearchBox(target.value, false);
    debouncedRunSearch(target.value);
    updateUrl(target.value);
  };

  window.onSearchClear = () => {
    runSearch("", false, true);
    updateUrl("");
  };

  // Intercept tag clicks on pages that already have a search-box for instant zero-reload filtering
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    const tagLink = event.target.closest("a.tag[href*='search=']");
    if (!tagLink || !document.querySelector(searchBoxSelector)) return;

    const targetUrl = new URL(tagLink.href, window.location.origin);
    if (targetUrl.pathname !== window.location.pathname) return;

    event.preventDefault();
    if (tagLink.hasAttribute("data-active")) {
      window.onSearchClear();
    } else {
      const nextQuery = targetUrl.searchParams.get("search") || "";
      updateUrl(nextQuery);
      runSearch(nextQuery, false, true);
    }
  });

  window.addEventListener("DOMContentLoaded", searchFromUrl);
  window.addEventListener("load", searchFromUrl);
  window.addEventListener("tagsfetched", searchFromUrl);
}
