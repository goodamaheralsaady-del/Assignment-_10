

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const body = document.body;
  const html = document.documentElement;

  const navbar = document.getElementById("navbar");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenuClose = document.getElementById("mobile-menu-close");

  const scrollTopBtn = document.getElementById("scroll-to-top");

  const themeToggle = document.getElementById("theme-toggle");

  const settingsToggle = document.getElementById("settings-toggle");
  const settingsSidebar = document.getElementById("settings-sidebar");
  const closeSettings = document.getElementById("close-settings");
  const resetSettings = document.getElementById("reset-settings");

  const portfolioItems = document.querySelectorAll(".portfolio-item");
  const filterButtons = document.querySelectorAll(".filter-btn");

  const counters = document.querySelectorAll("[data-counter]");

  window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    if (loader) {
      loader.classList.add("opacity-0");

      setTimeout(() => {
        loader.remove();
      }, 500);
    }
  });

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      mobileMenu.classList.remove("translate-x-full");
      body.classList.add("overflow-hidden");
    });
  }

  if (mobileMenuClose && mobileMenu) {
    mobileMenuClose.addEventListener("click", () => {
      mobileMenu.classList.add("translate-x-full");
      body.classList.remove("overflow-hidden");
    });
  }

  document.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("translate-x-full");
      body.classList.remove("overflow-hidden");
    });
  });

  window.addEventListener("scroll", () => {
    if (!navbar) return;

    if (window.scrollY > 30) {
      navbar.classList.add(
        "backdrop-blur-xl",
        "shadow-lg",
        "bg-white/90",
        "dark:bg-slate-900/90"
      );
    } else {
      navbar.classList.remove(
        "backdrop-blur-xl",
        "shadow-lg",
        "bg-white/90",
        "dark:bg-slate-900/90"
      );
    }
  });

  window.addEventListener("scroll", () => {
    if (!scrollTopBtn) return;

    if (window.scrollY > 500) {
      scrollTopBtn.classList.remove("opacity-0", "invisible");
    } else {
      scrollTopBtn.classList.add("opacity-0", "invisible");
    }
  });

  scrollTopBtn?.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));

      if (!target) return;

      e.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  });
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    html.classList.add("dark");
  }

  themeToggle?.addEventListener("click", () => {
    html.classList.toggle("dark");

    if (html.classList.contains("dark")) {
      localStorage.setItem("theme", "dark");
    } else {
      localStorage.setItem("theme", "light");
    }
  });

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.dataset.filter;

      filterButtons.forEach((btn) => {
        btn.classList.remove("active");
      });

      button.classList.add("active");

      portfolioItems.forEach((item) => {
        if (
          category === "all" ||
          item.dataset.category === category
        ) {
          item.classList.remove("hidden");

          setTimeout(() => {
            item.classList.remove("opacity-0", "scale-90");
          }, 100);
        } else {
          item.classList.add("opacity-0", "scale-90");

          setTimeout(() => {
            item.classList.add("hidden");
          }, 250);
        }
      });
    });
  });

  const animateCounter = (counter) => {
    const target = +counter.dataset.counter;
    const speed = 200;
    const increment = Math.ceil(target / speed);

    let current = 0;

    const updateCounter = () => {
      current += increment;

      if (current >= target) {
        counter.innerText = target + "+";
      } else {
        counter.innerText = current + "+";
        requestAnimationFrame(updateCounter);
      }
    };

    updateCounter();
  };

  if (counters.length) {
    const observer = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.5,
      }
    );

    counters.forEach((counter) => observer.observe(counter));
  }

  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;

      if (
        window.scrollY >= sectionTop &&
        window.scrollY < sectionTop + sectionHeight
      ) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("text-primary");

      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("text-primary");
      }
    });
  });

  const revealElements = document.querySelectorAll(
    ".portfolio-item, .service-card, .timeline-card-left, .timeline-card-right"
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("opacity-100", "translate-y-0");
          entry.target.classList.remove("opacity-0", "translate-y-8");
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  revealElements.forEach((el) => {
    el.classList.add(
      "opacity-0",
      "translate-y-8",
      "transition-all",
      "duration-700"
    );

    revealObserver.observe(el);
  });

  const customSelects = document.querySelectorAll(".custom-select");

  customSelects.forEach((select) => {
    const wrapper = select.parentElement;
    const options = wrapper.querySelector(".custom-options");
    const selectedText = select.querySelector(".selected-text");

    select.addEventListener("click", () => {
      document.querySelectorAll(".custom-options").forEach((menu) => {
        if (menu !== options) menu.classList.add("hidden");
      });

      options.classList.toggle("hidden");
      select.setAttribute(
        "aria-expanded",
        !options.classList.contains("hidden")
      );
    });

    options.querySelectorAll(".custom-option").forEach((option) => {
      option.addEventListener("click", () => {
        selectedText.textContent = option.dataset.value;
        options.classList.add("hidden");
        select.setAttribute("aria-expanded", "false");
      });
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".custom-select-wrapper")) {
      document.querySelectorAll(".custom-options").forEach((menu) => {
        menu.classList.add("hidden");
      });
    }
  });
    

const carousel = document.getElementById("testimonials-carousel");
const nextBtn = document.getElementById("next-testimonial");
const prevBtn = document.getElementById("prev-testimonial");
const indicators = document.querySelectorAll(".carousel-indicator");

if (carousel) {
  const cards = carousel.querySelectorAll(".testimonial-card");

  let currentIndex = 0;
  let cardsPerView = 3;
  let autoPlay;

  function getCardsPerView() {
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  }

  function updateCarousel() {
    cardsPerView = getCardsPerView();

    const maxIndex = Math.max(cards.length - cardsPerView, 0);

    if (currentIndex > maxIndex) {
      currentIndex = maxIndex;
    }

    const move = (100 / cardsPerView) * currentIndex;

    carousel.style.transform = `translateX(${move}%)`;

    indicators.forEach((dot, i) => {
      dot.classList.remove("bg-accent");
      dot.classList.add("bg-slate-400", "dark:bg-slate-600");

      if (i === currentIndex) {
        dot.classList.add("bg-accent");
        dot.classList.remove("bg-slate-400", "dark:bg-slate-600");
      }
    });
  }

  function nextSlide() {
    cardsPerView = getCardsPerView();

    const maxIndex = Math.max(cards.length - cardsPerView, 0);

    currentIndex++;

    if (currentIndex > maxIndex) {
      currentIndex = 0;
    }

    updateCarousel();
  }

  function prevSlide() {
    cardsPerView = getCardsPerView();

    const maxIndex = Math.max(cards.length - cardsPerView, 0);

    currentIndex--;

    if (currentIndex < 0) {
      currentIndex = maxIndex;
    }

    updateCarousel();
  }

  nextBtn?.addEventListener("click", () => {
    nextSlide();
    restartAutoPlay();
  });

  prevBtn?.addEventListener("click", () => {
    prevSlide();
    restartAutoPlay();
  });

  indicators.forEach((dot) => {
    dot.addEventListener("click", () => {
      currentIndex = Number(dot.dataset.index);
      updateCarousel();
      restartAutoPlay();
    });
  });

  function startAutoPlay() {
    autoPlay = setInterval(nextSlide, 4000);
  }

  function stopAutoPlay() {
    clearInterval(autoPlay);
  }

  function restartAutoPlay() {
    stopAutoPlay();
    startAutoPlay();
  }

  carousel.addEventListener("mouseenter", stopAutoPlay);
  carousel.addEventListener("mouseleave", startAutoPlay);

  window.addEventListener("resize", updateCarousel);

  updateCarousel();
  startAutoPlay();
}


  settingsToggle?.addEventListener("click", () => {
    settingsSidebar.classList.remove("translate-x-full");
    settingsToggle.setAttribute("aria-expanded", "true");
  });

  closeSettings?.addEventListener("click", () => {
    settingsSidebar.classList.add("translate-x-full");
    settingsToggle.setAttribute("aria-expanded", "false");
  });

  document.addEventListener("click", (e) => {
  if (
    settingsSidebar &&
    settingsToggle &&
    !settingsSidebar.contains(e.target) &&
    !settingsToggle.contains(e.target)
  ) {
    settingsSidebar.classList.add("translate-x-full");
    settingsToggle.setAttribute("aria-expanded", "false");
  }
});
    

const colors = [
  "#6366f1",
  "#3b82f6",
  "#8b5cf6",
  "#06b6d4",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#ec4899",
];

const colorsGrid = document.getElementById("theme-colors-grid");

if (colorsGrid) {

  const applyColor = (color) => {

    document.documentElement.style.setProperty("--color-primary", color);

    document.documentElement.style.setProperty("--color-secondary", color);

    document.documentElement.style.setProperty("--color-accent", color);

    localStorage.setItem("theme-color", color);
  };

  colors.forEach((color) => {

    const btn = document.createElement("button");

    btn.type = "button";

    btn.className =
      "w-12 h-12 rounded-xl border-2 border-white dark:border-slate-700 shadow-md hover:scale-110 transition-all duration-300";

    btn.style.backgroundColor = color;

    btn.addEventListener("click", () => {
      applyColor(color);
    });

    colorsGrid.appendChild(btn);

  });

  const savedColor = localStorage.getItem("theme-color");

  if (savedColor) {
    applyColor(savedColor);
  }

}


  resetSettings?.addEventListener("click", () => {
    localStorage.removeItem("theme");
    localStorage.removeItem("theme-color");

    html.classList.remove("dark");
    document.documentElement.style.removeProperty("--primary");

    location.reload();
  });

  const year = document.getElementById("current-year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  console.log("Portfolio Loaded Successfully 🚀");
  
});
  
