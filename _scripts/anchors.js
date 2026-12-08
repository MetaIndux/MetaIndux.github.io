/*
  creates link next to each heading that links to that section,
  and manages the floating back-to-top button on long pages.
*/

{
  const onLoad = () => {
    const headings = document.querySelectorAll(
      "h1[id], h2[id], h3[id], h4[id], h5[id], h6[id]"
    );
    for (const heading of headings) {
      if (heading.querySelector(".anchor")) continue;
      const link = document.createElement("a");
      link.classList.add("icon", "fa-solid", "fa-link", "anchor");
      link.href = "#" + heading.id;
      link.setAttribute("aria-label", "link to this section");
      heading.append(link);

      if (heading.matches("section > :first-child")) {
        heading.parentElement.id = heading.id;
        heading.removeAttribute("id");
      }
    }
  };

  const scrollToTarget = () => {
    const raw = window.location.hash.replace("#", "");
    if (!raw) return;
    const id = decodeURIComponent(raw);
    const target = document.getElementById(id);

    if (!target) return;
    const offset = (document.querySelector("header")?.clientHeight || 0) + 12;
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - offset,
      behavior: "smooth",
    });
  };

  window.addEventListener("DOMContentLoaded", () => {
    const backToTop = document.querySelector(".back-to-top");
    if (!backToTop) return;

    const toggleVisibility = () => {
      backToTop.dataset.visible = window.scrollY > 480 ? "true" : "false";
    };

    toggleVisibility();
    window.addEventListener("scroll", toggleVisibility, { passive: true });
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  window.addEventListener("load", onLoad);
  window.addEventListener("load", scrollToTarget);
  window.addEventListener("tagsfetched", scrollToTarget);
  window.addEventListener("hashchange", scrollToTarget);
}
