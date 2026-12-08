{
  const article = document.querySelector(".learning-article");
  const tocNav = document.querySelector(".learning-toc-nav");

  // Clear any legacy collapsed-menu state from earlier versions
  try {
    sessionStorage.removeItem("metaindux.learning.menu");
  } catch {
    // Ignore storage access errors.
  }

  // 1. OI Wiki-style Right-side Table of Contents ("目录": h2 + indented h3/h4)
  if (article && tocNav) {
    const headings = [
      ...article.querySelectorAll(
        ".learning-prose h2[id], .learning-prose h3[id], .learning-prose h4[id]"
      ),
    ];

    if (headings.length > 0) {
      const fragment = document.createDocumentFragment();
      const tocLinks = new Map();

      headings.forEach((heading) => {
        const clone = heading.cloneNode(true);
        clone.querySelectorAll(".anchor").forEach((el) => el.remove());
        const label = clone.textContent.trim();
        if (!label) return;

        const link = document.createElement("a");
        link.href = `#${heading.id}`;
        link.textContent = label;
        if (heading.tagName === "H3") {
          link.classList.add("learning-toc-h3");
        } else if (heading.tagName === "H4") {
          link.classList.add("learning-toc-h4");
        }
        tocLinks.set(heading.id, link);
        fragment.append(link);
      });

      if (tocLinks.size > 0) {
        tocNav.replaceChildren(fragment);

        const updateActiveHeading = () => {
          let activeId = headings[0].id;
          for (const heading of headings) {
            if (heading.getBoundingClientRect().top <= 128) {
              activeId = heading.id;
            }
          }
          tocLinks.forEach((link, id) => {
            if (id === activeId) link.setAttribute("data-active", "");
            else link.removeAttribute("data-active");
          });
        };

        updateActiveHeading();
        window.addEventListener("scroll", updateActiveHeading, { passive: true });
      }
    }
  }

  // 2. One-click copy button on code/prompt blocks inside learning articles
  if (article) {
    article.querySelectorAll("div.highlighter-rouge").forEach((block) => {
      const code = block.querySelector("pre code, pre");
      if (!code) return;

      const button = document.createElement("button");
      button.type = "button";
      button.className = "learning-copy-btn";
      button.setAttribute("aria-label", "复制文本内容");
      button.innerHTML =
        '<i class="icon fa-regular fa-copy" aria-hidden="true"></i><span>复制</span>';

      button.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(code.innerText.trimEnd());
          button.dataset.copied = "true";
          button.innerHTML =
            '<i class="icon fa-solid fa-check" aria-hidden="true"></i><span>已复制</span>';
          window.setTimeout(() => {
            delete button.dataset.copied;
            button.innerHTML =
              '<i class="icon fa-regular fa-copy" aria-hidden="true"></i><span>复制</span>';
          }, 1800);
        } catch {
          // Clipboard API unavailable
        }
      });

      block.append(button);
    });
  }
}
