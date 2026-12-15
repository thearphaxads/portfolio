// =========================================================================
// EASY UPDATE CONFIG — Edit your details here anytime to update the whole site
// =========================================================================
const SITE_CONFIG = {
  availability: "Open to Engineering Roles, Internships & Technical Builds",
  location: "Nairobi & Nyeri, Kenya",
  email: "arphaxad@example.com",
  phoneDisplay: "+254 700 000 000",
  phoneHref: "tel:+254700000000",
  github: "https://github.com/thearphaxads",
  githubHandle: "@thearphaxads",
  linkedin: "https://linkedin.com/in/arphaxad-nyakundi",
  linkedinHandle: "linkedin.com/in/arphaxad-nyakundi",
  twitter: "https://x.com/thearphaxads",
  twitterHandle: "@thearphaxads"
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Hydrate all contact details & handles from SITE_CONFIG
  document.querySelectorAll("[data-config]").forEach((el) => {
    const key = el.dataset.config;
    if (SITE_CONFIG[key]) {
      el.textContent = SITE_CONFIG[key];
    }
  });

  const hrefMap = {
    email: `mailto:${SITE_CONFIG.email}`,
    phone: SITE_CONFIG.phoneHref,
    github: SITE_CONFIG.github,
    linkedin: SITE_CONFIG.linkedin,
    twitter: SITE_CONFIG.twitter
  };

  document.querySelectorAll("[data-config-href]").forEach((el) => {
    const key = el.dataset.configHref;
    if (hrefMap[key]) {
      el.setAttribute("href", hrefMap[key]);
    }
  });

  // 2. Mobile navigation toggle
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Project category filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // 4. One-click copy email
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(SITE_CONFIG.email);
        copyEmailBtn.textContent = "Copied!";
        setTimeout(() => {
          copyEmailBtn.textContent = "Copy";
        }, 2000);
      } catch {
        copyEmailBtn.textContent = SITE_CONFIG.email;
      }
    });
  }

  // 5. Save / Print page as PDF CV
  const printCvBtn = document.getElementById("printCvBtn");
  if (printCvBtn) {
    printCvBtn.addEventListener("click", () => window.print());
  }

  // 6. Direct mailto form composer
  const quickMailForm = document.getElementById("quickMailForm");
  if (quickMailForm) {
    quickMailForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const subject = document.getElementById("mailSubject").value.trim();
      const body = document.getElementById("mailBody").value.trim();
      const fullBody = `From: ${name}\n\n${body}`;
      window.location.href = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullBody)}`;
    });
  }
});