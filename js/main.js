// =========================================================================
// EASY UPDATE CONFIG — Edit your details, handles & photos anytime here
// =========================================================================
const SITE_CONFIG = {
  availability: "Open to Engineering Attachments, Roles & Collaborations",
  headline: "BSc. Telecommunications & Information Engineering Candidate",
  bio: "Engineering undergraduate at Dedan Kimathi University of Technology with hands-on laboratory attachment training in electrical and electronic systems, circuit diagnostics, and technical documentation.",
  location: "Nyeri, Kenya",
  languages: "English, Kiswahili",
  institution: "Dedan Kimathi University of Technology (DeKUT)",
  email: "arphaxadnyakundi@gmail.com",
  phoneDisplay: "+254 795 672 360",
  phoneHref: "tel:+254750725861",
  github: "https://github.com/thearphaxads",
  githubHandle: "@thearphaxads",
  linkedin: "https://linkedin.com/in/arphaxad-nyakundi",
  linkedinHandle: "linkedin.com/in/arphaxad-nyakundi",
  twitter: "https://x.com/arpha_2",
  twitterHandle: "@thearphaxads",

  // Add or update photos by dropping files into assets/ and editing captions below
  gallery: [
    {
      src: "assets/gallery-1.jpg",
      caption: "Engineering & Laboratory Work — DeKUT"
    },
    {
      src: "assets/gallery-2.jpg",
      caption: "Academic & Technical Milestones"
    },
    {
      src: "assets/gallery-3.jpg",
      caption: "Campus & Leadership Activities"
    }
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Populate personal details & handles from SITE_CONFIG
  document.querySelectorAll("[data-config]").forEach((el) => {
    const key = el.dataset.config;
    if (SITE_CONFIG[key]) el.textContent = SITE_CONFIG[key];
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
    if (hrefMap[key]) el.setAttribute("href", hrefMap[key]);
  });

  // 2. Render Photo Gallery
  const galleryGrid = document.getElementById("galleryGrid");
  if (galleryGrid && Array.isArray(SITE_CONFIG.gallery)) {
    galleryGrid.innerHTML = SITE_CONFIG.gallery
      .map(
        (item, idx) => `
        <figure class="photo-tile">
          <div class="photo-frame">
            <img
              src="${item.src}"
              alt="${item.caption}"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
            />
            <div class="photo-placeholder" style="display:none;">
              Photo ${idx + 1}<br />Upload ${item.src}
            </div>
          </div>
          <figcaption class="photo-caption">${item.caption}</figcaption>
        </figure>
      `
      )
      .join("");
  }

  // 3. Mobile Menu Toggle
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((link) =>
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  // 4. Copy Email Button
  const copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(SITE_CONFIG.email);
        copyBtn.textContent = "Copied";
        setTimeout(() => (copyBtn.textContent = "Copy"), 1800);
      } catch {
        copyBtn.textContent = SITE_CONFIG.email;
      }
    });
  }

  // 5. Save / Print CV as PDF
  const printBtn = document.getElementById("printCvBtn");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  // 6. Direct Mailto Form Composer
  const mailForm = document.getElementById("quickMailForm");
  if (mailForm) {
    mailForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const subject = document.getElementById("mailSubject").value.trim();
      const body = document.getElementById("mailBody").value.trim();
      window.location.href = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name}\n\n${body}`)}`;
    });
  }
});