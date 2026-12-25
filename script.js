/* ==========================================================================
   Sri Durga Communications — Interactive Behavior
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const navItems = Array.from(document.querySelectorAll('.nav-link'));

  /* Sticky header elevation on scroll */
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Mobile menu toggle */
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.classList.toggle('open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navItems.forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (e) => {
      if (!header.contains(e.target) && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        menuToggle.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* Active navigation highlighting on scroll */
  const sectionIds = ['home', 'cctv-packages', 'internet-plans', 'maintenance', 'about', 'contact'];
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navItems.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  /* CCTV package filter tabs */
  const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));
  const packageCards = Array.from(document.querySelectorAll('.pkg-card'));

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;
      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });

      packageCards.forEach((card) => {
        const cats = (card.dataset.category || '').split(' ');
        const show = filter === 'all' || cats.includes(filter);
        card.classList.toggle('hidden-card', !show);
      });
    });
  });

  /* Pre-select service dropdown when clicking shortcut CTAs */
  document.querySelectorAll('[data-preselect]').forEach((el) => {
    el.addEventListener('click', () => {
      const serviceSelect = document.getElementById('service');
      if (serviceSelect) {
        serviceSelect.value = el.dataset.preselect;
      }
    });
  });

  /* Gallery Lightbox */
  const galleryItems = Array.from(document.querySelectorAll('.gallery-card[data-lightbox-src]'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  let activeIndex = 0;

  const openLightbox = (index) => {
    activeIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[activeIndex];
    lightboxImg.src = item.dataset.lightboxSrc;
    lightboxImg.alt = item.querySelector('img')?.alt || '';
    lightboxCaption.textContent = item.dataset.lightboxCaption || '';
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    lightboxImg.src = '';
    document.body.style.overflow = '';
  };

  if (lightbox && galleryItems.length) {
    galleryItems.forEach((item, idx) => {
      item.addEventListener('click', () => openLightbox(idx));
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(idx);
        }
      });
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', () => openLightbox(activeIndex - 1));
    lightboxNext.addEventListener('click', () => openLightbox(activeIndex + 1));

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') openLightbox(activeIndex - 1);
      if (e.key === 'ArrowRight') openLightbox(activeIndex + 1);
    });
  }

  /* Inquiry / Free Site Survey Form */
  const form = document.getElementById('inquiryForm');
  const formSuccess = document.getElementById('formSuccess');
  const confirmService = document.getElementById('confirmService');
  const confirmPhone = document.getElementById('confirmPhone');
  const confirmWhatsappBtn = document.getElementById('confirmWhatsappBtn');
  const resetFormBtn = document.getElementById('resetFormBtn');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const fullName = document.getElementById('fullName');
      const phone = document.getElementById('phone');
      const service = document.getElementById('service');
      const area = document.getElementById('area');
      const message = document.getElementById('message');

      const nameErr = document.getElementById('fullNameError');
      const phoneErr = document.getElementById('phoneError');

      let valid = true;

      if (fullName.value.trim().length < 2) {
        nameErr.textContent = 'Please enter your full name.';
        fullName.classList.add('invalid');
        valid = false;
      } else {
        nameErr.textContent = '';
        fullName.classList.remove('invalid');
      }

      const digits = phone.value.replace(/\D/g, '');
      if (digits.length < 10) {
        phoneErr.textContent = 'Please enter a valid 10-digit mobile number.';
        phone.classList.add('invalid');
        valid = false;
      } else {
        phoneErr.textContent = '';
        phone.classList.remove('invalid');
      }

      if (!valid) return;

      const nameVal = fullName.value.trim();
      const phoneVal = phone.value.trim();
      const serviceVal = service.value;
      const areaVal = area.value.trim() || 'Amangal';
      const msgVal = message.value.trim();

      confirmService.textContent = serviceVal;
      confirmPhone.textContent = phoneVal;

      const waLines = [
        'Hello Sri Durga Communications,',
        `Name: ${nameVal}`,
        `Phone: ${phoneVal}`,
        `Service: ${serviceVal}`,
        `Area/Colony: ${areaVal}`,
      ];
      if (msgVal) waLines.push(`Message: ${msgVal}`);

      confirmWhatsappBtn.href = `https://wa.me/917702534774?text=${encodeURIComponent(waLines.join('\n'))}`;

      form.hidden = true;
      formSuccess.hidden = false;
    });

    resetFormBtn.addEventListener('click', () => {
      form.reset();
      form.hidden = false;
      formSuccess.hidden = true;
      document.getElementById('fullName')?.focus();
    });
  }
});
