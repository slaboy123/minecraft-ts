/* ===================== APP CORE ===================== */
const App = (() => {

  /* ===================== UTIL ===================== */
  const Utils = {
    smoothScroll(target) {
      document.querySelector(target)?.scrollIntoView({
        behavior: "smooth"
      });
    },

    debounce(fn, delay = 300) {
      let timeout;
      return (...args) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => fn(...args), delay);
      };
    }
  };

  /* ===================== NAVIGATION ===================== */
  const Navigation = (() => {
    const links = document.querySelectorAll("nav a");

    const handleClick = (e) => {
      const href = e.target.getAttribute("href");

      if (href.startsWith("#")) {
        e.preventDefault();
        Utils.smoothScroll(href);
      }
    };

    const init = () => {
      links.forEach(link => {
        link.addEventListener("click", handleClick);
      });
    };

    return { init };
  })();

  /* ===================== CTA ===================== */
  const CTA = (() => {
    const primaryBtn = document.getElementById("cta-button");
    const secondaryBtn = document.getElementById("cta-secondary");

    const handleClick = (label) => {
      console.log(`CTA clicado: ${label}`);

      // Simulação de ação real
      alert("🚀 Entrando no mundo de Minecraft...");
    };

    const init = () => {
      primaryBtn?.addEventListener("click", () => handleClick("primary"));
      secondaryBtn?.addEventListener("click", () => handleClick("secondary"));
    };

    return { init };
  })();

  /* ===================== SCROLL EFFECTS ===================== */
  const ScrollEffects = (() => {
    const cards = document.querySelectorAll(".card");

    const revealOnScroll = () => {
      const triggerBottom = window.innerHeight * 0.85;

      cards.forEach(card => {
        const rect = card.getBoundingClientRect();

        if (rect.top < triggerBottom) {
          card.style.opacity = "1";
          card.style.transform = "translateY(0)";
        }
      });
    };

    const init = () => {
      cards.forEach(card => {
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";
        card.style.transition = "all 0.6s ease";
      });

      window.addEventListener("scroll", Utils.debounce(revealOnScroll, 50));
      revealOnScroll();
    };

    return { init };
  })();

  /* ===================== ACCESSIBILITY ===================== */
  const Accessibility = (() => {
    const enableKeyboardNav = () => {
      document.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && document.activeElement.tagName === "A") {
          document.activeElement.click();
        }
      });
    };

    const init = () => {
      enableKeyboardNav();
    };

    return { init };
  })();

  /* ===================== INIT ===================== */
  const init = () => {
    Navigation.init();
    CTA.init();
    ScrollEffects.init();
    Accessibility.init();

    console.log("🔥 App inicializado com sucesso");
  };

  return { init };

})();

/* ===================== BOOTSTRAP ===================== */
document.addEventListener("DOMContentLoaded", App.init);