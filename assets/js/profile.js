(() => {
  document.querySelectorAll(".expand").forEach((button) => {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    if (!panel) return;
    panel.hidden = true;
    button.hidden = false;
    button.addEventListener("click", () => {
      panel.hidden = !panel.hidden;
      button.setAttribute("aria-expanded", String(!panel.hidden));
    });
  });
  const root = document.documentElement;
  const toggle = document.querySelector(".theme");
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  function setTheme(dark) {
    root.dataset.theme = dark ? "dark" : "light";
    toggle.setAttribute("aria-pressed", String(dark));
  }
  setTheme(root.dataset.theme ? root.dataset.theme === "dark" : system.matches);
  toggle.hidden = false;
  toggle.addEventListener("click", () => {
    setTheme(root.dataset.theme !== "dark");
    try {
      localStorage.setItem("profile-theme", root.dataset.theme);
    } catch {}
  });

  const links = Array.from(document.querySelectorAll("nav a"));
  const sections = links.map((link) => document.querySelector(link.hash));
  function markSection() {
    const end = window.innerHeight + window.scrollY >= root.scrollHeight - 2;
    const current = end
      ? sections.length - 1
      : sections.reduce((last, section, index) => (section.getBoundingClientRect().top <= 130 ? index : last), 0);
    links.forEach((link, index) => {
      if (index === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", markSection, { passive: true });
  window.addEventListener("resize", markSection);
  markSection();
})();
