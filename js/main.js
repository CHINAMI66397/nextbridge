document.addEventListener("DOMContentLoaded", () => {
  // モバイルメニュー開閉
  const navToggle = document.querySelector(".nav-toggle");
  const mobileMenu = document.querySelector(".mobile-menu");

  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("is-open");
      navToggle.classList.toggle("is-open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // スクロールフェードイン（IntersectionObserver）
  const fadeTargets = document.querySelectorAll(".fade-up");
  if ("IntersectionObserver" in window && fadeTargets.length > 0) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    fadeTargets.forEach((el) => observer.observe(el));
  } else {
    fadeTargets.forEach((el) => el.classList.add("is-visible"));
  }

  // FAQアコーディオン
  const faqTriggers = document.querySelectorAll(".faq-trigger");
  faqTriggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      if (!item) return;
      const isOpen = item.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  });

  // お問い合わせフォーム送信（デモ確認表示）
  const contactForm = document.getElementById("contactForm");
  const formNotice = document.getElementById("formNotice");
  if (contactForm && formNotice) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      formNotice.hidden = false;
      formNotice.textContent =
        "お問い合わせ内容を受け付けました（デモ表示）。通常1営業日以内に担当者よりご連絡いたします。";
      contactForm.reset();
    });
  }
});