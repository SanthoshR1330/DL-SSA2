function byId(id) {
  return document.getElementById(id);
}

function setupPageEnterTransition() {
  window.addEventListener("load", () => {
    document.body.classList.add("page-ready");
  });
}

function setupReadingProgress() {
  const progress = byId("readingProgress");
  if (!progress) return;

  function updateProgress() {
    const doc = document.documentElement;
    const scrollable = doc.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progress.style.width = `${Math.min(100, Math.max(0, ratio))}%`;
  }

  window.addEventListener("scroll", updateProgress);
  window.addEventListener("resize", updateProgress);
  updateProgress();
}

function setupTocHighlight() {
  const toc = byId("tocNav");
  if (!toc) return;

  const links = Array.from(toc.querySelectorAll("a"));
  const sections = links
    .map((link) => {
      const id = link.getAttribute("href")?.replace("#", "");
      return id ? byId(id) : null;
    })
    .filter(Boolean);

  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const id = entry.target.id;
        links.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      });
    },
    {
      threshold: 0.3,
      rootMargin: "-20% 0px -55% 0px",
    }
  );

  sections.forEach((section) => observer.observe(section));
}

function setupCopyCode() {
  const button = byId("copyCodeBtn");
  const snippet = byId("pythonSnippet");
  if (!button || !snippet) return;

  button.addEventListener("click", async () => {
    const codeText = snippet.textContent || "";
    try {
      await navigator.clipboard.writeText(codeText);
      button.textContent = "Copied";
      setTimeout(() => {
        button.textContent = "Copy";
      }, 1200);
    } catch (error) {
      button.textContent = "Failed";
      setTimeout(() => {
        button.textContent = "Copy";
      }, 1200);
    }
  });
}

function setupScrollReveal() {
  const sections = document.querySelectorAll(".section-block");
  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        obs.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -8% 0px",
    }
  );

  sections.forEach((section) => observer.observe(section));
}

function setupBackToTop() {
  const button = byId("backToTop");
  if (!button) return;

  // Show the button after the reader scrolls down.
  function toggleVisibility() {
    if (window.scrollY > 280) {
      button.classList.add("show");
    } else {
      button.classList.remove("show");
    }
  }

  window.addEventListener("scroll", toggleVisibility);
  toggleVisibility();

  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function setFooterYear() {
  const yearEl = byId("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear().toString();
  }
}

setupPageEnterTransition();
setupReadingProgress();
setupTocHighlight();
setupCopyCode();
setupScrollReveal();
setupBackToTop();
setFooterYear();
