document.addEventListener("DOMContentLoaded", () => {
  const RESUME_PATH = "public/assets/Vipin_Singh_Panwar_AI_Software_Engineer_Intern.pdf";

  // 0. Curated Color Theme Switcher
  const THEMES = [
    { id: "indigo", label: "Indigo" },
    { id: "emerald", label: "Emerald" },
    { id: "amber", label: "Amber" },
    { id: "light", label: "Light" },
  ];
  const themeBtn = document.getElementById("theme-switcher");
  const themeLabel = document.getElementById("theme-label");

  const applyTheme = (themeId) => {
    const valid = THEMES.find((t) => t.id === themeId) || THEMES[0];
    if (valid.id === "indigo") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", valid.id);
    }
    if (themeLabel) themeLabel.textContent = valid.label;
    localStorage.setItem("portfolio-theme", valid.id);
  };

  applyTheme(localStorage.getItem("portfolio-theme") || "indigo");

  themeBtn?.addEventListener("click", () => {
    const current = localStorage.getItem("portfolio-theme") || "indigo";
    const nextIdx = (THEMES.findIndex((t) => t.id === current) + 1) % THEMES.length;
    applyTheme(THEMES[nextIdx].id);
  });

  // 1. Dynamic Footer Year
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Header Scroll State, Scroll Progress & Back-to-Top
  const header = document.getElementById("header");
  const scrollProgress = document.getElementById("scroll-progress");
  const backToTop = document.getElementById("back-to-top");

  const updateScrollUI = () => {
    const scrollY = window.scrollY;
    header?.classList.toggle("scrolled", scrollY > 20);
    backToTop?.classList.toggle("visible", scrollY > 420);

    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
      scrollProgress.style.width = `${pct}%`;
    }
  };

  updateScrollUI();
  window.addEventListener("scroll", updateScrollUI, { passive: true });

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // 3. Mobile Navigation Drawer
  const menuToggle = document.getElementById("menu-icon");
  const navbar = document.getElementById("navbar");
  const menuIcon = menuToggle?.querySelector("i");

  const closeMenu = () => {
    if (!navbar || !menuToggle || !menuIcon) return;
    navbar.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuIcon.className = "fa-solid fa-bars";
  };

  if (menuToggle && navbar && menuIcon) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navbar.classList.toggle("active");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuIcon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
    });

    navbar.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  // 4. Active Nav Scrollspy
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = [...navLinks]
    .map((link) => {
      const id = link.getAttribute("href")?.slice(1);
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);

  if (sections.length > 0) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => spyObserver.observe(section));
  }

  // 5. Interactive Hero Code Window Tabs
  const windowTabs = document.querySelectorAll(".window-tab");
  const codePanels = document.querySelectorAll(".code-panel");

  windowTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-tab");

      windowTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });

      codePanels.forEach((panel) => {
        const match = panel.id === `tab-${target}`;
        panel.classList.toggle("active", match);
        panel.hidden = !match;
      });
    });
  });

  // 6. Lightweight Scroll Reveal, Scroll Focus & Spotlight
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  const focusCards = document.querySelectorAll(".project-card, .exp-card");
  if ("IntersectionObserver" in window && focusCards.length > 0) {
    const cardFocusObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("card-in-focus", entry.isIntersecting);
        });
      },
      { rootMargin: "-28% 0px -28% 0px", threshold: 0.15 }
    );

    focusCards.forEach((card) => cardFocusObserver.observe(card));
  }

  document.querySelectorAll(".project-card, .info-card, .exp-card, .cert-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("vp755523900@gmail.com");
        copyEmailBtn.classList.add("copied");
        copyEmailBtn.innerHTML = `<i class="fa-solid fa-check" aria-hidden="true"></i><span>Copied</span>`;
        setTimeout(() => {
          copyEmailBtn.classList.remove("copied");
          copyEmailBtn.innerHTML = `<i class="fa-regular fa-copy" aria-hidden="true"></i><span>Copy</span>`;
        }, 2200);
      } catch {
        window.location.href = "mailto:vp755523900@gmail.com";
      }
    });
  }

  // 7. Resume Preview Modal & Graceful Missing-File Handling
  const resumeModal = document.getElementById("resume-modal");
  const resumeIframe = document.getElementById("resume-iframe");
  const resumeFallback = document.getElementById("resume-fallback");
  const openModalTriggers = [
    document.getElementById("open-resume-modal"),
    document.getElementById("hero-view-resume"),
  ].filter(Boolean);
  const closeResumeBtn = document.getElementById("close-resume-modal");

  const openResumeModal = async () => {
    if (!resumeModal || !resumeIframe || !resumeFallback) return;
    resumeModal.hidden = false;
    document.body.style.overflow = "hidden";

    try {
      const res = await fetch(RESUME_PATH, { method: "HEAD" });
      if (res.ok) {
        resumeIframe.src = RESUME_PATH;
        resumeIframe.hidden = false;
        resumeFallback.hidden = true;
      } else {
        resumeIframe.hidden = true;
        resumeFallback.hidden = false;
      }
    } catch {
      resumeIframe.hidden = true;
      resumeFallback.hidden = false;
    }
  };

  const closeResumeModal = () => {
    if (!resumeModal) return;
    resumeModal.hidden = true;
    document.body.style.overflow = "";
    if (resumeIframe) resumeIframe.src = "";
  };

  openModalTriggers.forEach((btn) => btn.addEventListener("click", openResumeModal));
  closeResumeBtn?.addEventListener("click", closeResumeModal);

  resumeModal?.addEventListener("click", (e) => {
    if (e.target === resumeModal) closeResumeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (resumeModal && !resumeModal.hidden) closeResumeModal();
      closeMenu();
    }
  });

  // 8. EmailJS Contact Form (Preserved Configuration)
  const EMAILJS_PUBLIC_KEY = "QdPHznZHEMKdV87vw";
  const EMAILJS_SERVICE_ID = "service_byr3mli";
  const EMAILJS_TEMPLATE_ID = "template_gpeai2r";

  if (typeof emailjs !== "undefined" && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }

  const form = document.getElementById("contact-form");
  const result = document.getElementById("form-result");
  const submitBtn = document.getElementById("submit-btn");
  const btnText = document.getElementById("btn-text");

  const getBtnIcon = () => document.getElementById("btn-icon");

  const showResult = (type, icon, message) => {
    if (!result) return;
    result.className = `${type} visible`;
    result.innerHTML = `<i class="fa-solid ${icon}" aria-hidden="true"></i><span>${message}</span>`;
    setTimeout(() => {
      result.className = "";
      result.innerHTML = "";
    }, 7000);
  };

  const setLoading = (isLoading) => {
    if (!submitBtn || !btnText) return;
    submitBtn.disabled = isLoading;
    const currentIcon = getBtnIcon();
    if (isLoading) {
      btnText.textContent = "Sending…";
      if (currentIcon) currentIcon.outerHTML = `<span class="spinner" id="btn-icon" aria-hidden="true"></span>`;
    } else {
      btnText.textContent = "Send Message";
      if (currentIcon) currentIcon.outerHTML = `<i class="fa-solid fa-paper-plane" id="btn-icon" aria-hidden="true"></i>`;
    }
  };

  if (form && result && submitBtn) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name = document.getElementById("form-name")?.value.trim();
      const email = document.getElementById("form-email")?.value.trim();
      const subject = document.getElementById("form-subject")?.value.trim();
      const message = document.getElementById("form-message")?.value.trim();

      if (!name || !email || !message) {
        showResult("error", "fa-triangle-exclamation", "Please fill in all required fields.");
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showResult("error", "fa-triangle-exclamation", "Please enter a valid email address.");
        return;
      }

      if (typeof emailjs === "undefined") {
        showResult("error", "fa-circle-xmark", "Email service unavailable. Please email vp755523900@gmail.com");
        return;
      }

      setLoading(true);

      try {
        const timeString = new Date().toLocaleString("en-IN", {
          dateStyle: "medium",
          timeStyle: "short",
        });

        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
          name,
          email,
          reply_to: email,
          subject: subject || "Portfolio Inquiry",
          message,
          time: timeString,
        });

        showResult(
          "success",
          "fa-circle-check",
          `Thanks ${name}! Your message has been sent. I'll reply to ${email} shortly.`
        );
        form.reset();
      } catch (error) {
        console.error("EmailJS error:", error);
        showResult(
          "error",
          "fa-circle-xmark",
          "Message couldn't be sent right now. Please email vp755523900@gmail.com"
        );
      } finally {
        setLoading(false);
      }
    });
  }
});
