document.addEventListener("DOMContentLoaded", () => {
  const RESUME_PATH = "public/assets/Vipin_Singh_Panwar_AI_Software_Engineer_Intern.pdf";

  // 1. Dynamic Footer Year
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Header Scroll State
  const header = document.getElementById("header");
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 20);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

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

  // 6. Lightweight Scroll Reveal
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
