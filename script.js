// e:/0.1 Antigravity Repo/Hadi Cv website/script.js
(function () {
  "use strict";

  const root = document.documentElement;
  const siteNav = document.getElementById("siteNav");
  const themeToggle = document.getElementById("themeToggle");
  const burgerBtn = document.getElementById("burgerBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const yearSpan = document.getElementById("yearSpan");

  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }

  // Sticky Navbar Backdrop on Scroll
  function updateNav() {
    if (!siteNav) return;
    if (window.scrollY > 36) {
      siteNav.classList.add("scrolled");
    } else {
      siteNav.classList.remove("scrolled");
    }
  }
  window.addEventListener("scroll", updateNav, { passive: true });
  updateNav();

  // Light / Dark Theme Toggle
  const storedTheme = localStorage.getItem("zh-portfolio-theme");
  if (storedTheme === "dark" || storedTheme === "light") {
    root.setAttribute("data-theme", storedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      localStorage.setItem("zh-portfolio-theme", next);
    });
  }

  // Mobile Menu Drawer
  if (burgerBtn && mobileDrawer) {
    burgerBtn.addEventListener("click", function () {
      const open = mobileDrawer.classList.toggle("is-open");
      burgerBtn.classList.toggle("is-open", open);
      burgerBtn.setAttribute("aria-expanded", String(open));
    });

    mobileDrawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileDrawer.classList.remove("is-open");
        burgerBtn.classList.remove("is-open");
        burgerBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Interactive 3D Coverflow Showcase Deck
  const showcaseItems = [
    {
      tag: "Web Dev",
      icon: "💻",
      gradient: "linear-gradient(135deg, rgba(14,165,233,0.14), rgba(37,99,235,0.08))",
      title: "Responsive Website Development",
      desc: "Clean, fast-loading personal portfolios, business pages, and modern web layouts."
    },
    {
      tag: "Mobile UI",
      icon: "📱",
      gradient: "linear-gradient(135deg, rgba(99,102,241,0.14), rgba(14,165,233,0.08))",
      title: "Mobile App Layouts & Software",
      desc: "User-friendly mobile application interfaces paired with mobile & PC software setup."
    },
    {
      tag: "Automation",
      icon: "⚡",
      gradient: "linear-gradient(135deg, rgba(16,185,129,0.15), rgba(14,165,233,0.08))",
      title: "Workflow & Task Automation",
      desc: "Streamlining repetitive online operations and digital workflows to save hours daily."
    },
    {
      tag: "E-Commerce",
      icon: "🛒",
      gradient: "linear-gradient(135deg, rgba(245,158,11,0.15), rgba(16,185,129,0.08))",
      title: "Dropshipping & Store Support",
      desc: "Accurate product listing, storefront management, and reliable daily store execution."
    },
    {
      tag: "YouTube",
      icon: "▶️",
      gradient: "linear-gradient(135deg, rgba(239,68,68,0.14), rgba(245,158,11,0.08))",
      title: "YouTube Channel Operations",
      desc: "Assisting with video content publishing, channel optimization, and online media work."
    },
    {
      tag: "Growth",
      icon: "📈",
      gradient: "linear-gradient(135deg, rgba(168,85,247,0.14), rgba(59,130,246,0.08))",
      title: "Social Media, Blogging & Photo",
      desc: "Online brand promotion, structured blog articles, and clean visual photography."
    }
  ];

  const deckCardsEl = document.getElementById("deckCards");
  const deckDotsEl = document.getElementById("deckDots");
  const deckStageEl = document.getElementById("deckStage");
  const deckTitleEl = document.getElementById("deckTitle");
  const deckDescEl = document.getElementById("deckDesc");
  const deckCountEl = document.getElementById("deckCount");
  const deckProgressBar = document.getElementById("deckProgressBar");
  const deckPrevBtn = document.getElementById("deckPrev");
  const deckNextBtn = document.getElementById("deckNext");

  let activeIdx = 0;
  let paused = false;
  let pointerStartX = 0;
  let autoTimer = null;
  const total = showcaseItems.length;

  function relativePos(index, active) {
    let diff = index - active;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  }

  function buildDeck() {
    if (!deckCardsEl || !deckDotsEl) return;
    deckCardsEl.innerHTML = "";
    deckDotsEl.innerHTML = "";

    showcaseItems.forEach(function (item, i) {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "deck-card";
      card.setAttribute("aria-label", item.title);
      card.innerHTML =
        '<div class="deck-card__top">' +
          '<span class="deck-card__num">' + String(i + 1).padStart(2, "0") + "</span>" +
          '<span class="deck-card__tag">' + item.tag + "</span>" +
        "</div>" +
        '<div class="deck-card__art" style="background:' + item.gradient + '">' +
          "<span>" + item.icon + "</span>" +
        "</div>" +
        "<div>" +
          '<h3 class="deck-card__title">' + item.title + "</h3>" +
          '<p class="deck-card__text">' + item.desc + "</p>" +
        "</div>";

      card.addEventListener("click", function () {
        setActive(i);
      });
      deckCardsEl.appendChild(card);

      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "deck-dot";
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", item.title);
      dot.addEventListener("click", function () {
        setActive(i);
      });
      deckDotsEl.appendChild(dot);
    });
  }

  function renderDeck() {
    if (!deckCardsEl || !deckDotsEl) return;
    const cards = deckCardsEl.querySelectorAll(".deck-card");
    const dots = deckDotsEl.querySelectorAll(".deck-dot");

    cards.forEach(function (card, i) {
      const pos = relativePos(i, activeIdx);
      if (Math.abs(pos) > 2) {
        card.style.display = "none";
      } else {
        card.style.display = "flex";
        card.setAttribute("data-pos", String(pos));
      }
    });

    dots.forEach(function (dot, i) {
      dot.classList.toggle("active", i === activeIdx);
      dot.setAttribute("aria-selected", String(i === activeIdx));
    });

    const current = showcaseItems[activeIdx];
    if (deckTitleEl) deckTitleEl.textContent = current.title;
    if (deckDescEl) deckDescEl.textContent = current.desc;
    if (deckCountEl) {
      deckCountEl.textContent =
        String(activeIdx + 1).padStart(2, "0") + " / " + String(total).padStart(2, "0");
    }

    if (deckProgressBar) {
      deckProgressBar.style.animation = "none";
      void deckProgressBar.offsetWidth;
      deckProgressBar.style.animation = "";
    }
  }

  function setActive(index) {
    activeIdx = (index + total) % total;
    renderDeck();
    restartAuto();
  }

  function restartAuto() {
    if (autoTimer) clearInterval(autoTimer);
    autoTimer = window.setInterval(function () {
      if (!paused) {
        activeIdx = (activeIdx + 1) % total;
        renderDeck();
      }
    }, 4200);
  }

  buildDeck();
  renderDeck();
  restartAuto();

  if (deckPrevBtn) {
    deckPrevBtn.addEventListener("click", function () {
      setActive(activeIdx - 1);
    });
  }

  if (deckNextBtn) {
    deckNextBtn.addEventListener("click", function () {
      setActive(activeIdx + 1);
    });
  }

  if (deckStageEl) {
    deckStageEl.addEventListener("mouseenter", function () {
      paused = true;
      if (deckProgressBar) deckProgressBar.classList.add("paused");
    });

    deckStageEl.addEventListener("mouseleave", function () {
      paused = false;
      if (deckProgressBar) deckProgressBar.classList.remove("paused");
    });

    deckStageEl.addEventListener("pointerdown", function (e) {
      pointerStartX = e.clientX;
    });

    deckStageEl.addEventListener("pointerup", function (e) {
      const delta = e.clientX - pointerStartX;
      if (Math.abs(delta) >= 45) {
        setActive(delta < 0 ? activeIdx + 1 : activeIdx - 1);
      }
    });
  }

  // Scroll Reveal Observer
  const revealEls = document.querySelectorAll(".reveal, .reveal-left, .reveal-scale");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const target = entry.target;
            const delay = Number(target.getAttribute("data-delay") || 0);
            setTimeout(function () {
              target.classList.add("visible");
            }, delay);
            observer.unobserve(target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("visible");
    });
  }
})();
