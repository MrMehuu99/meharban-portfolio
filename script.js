// Meharban Ahmad Portfolio — Interactive Logic
(() => {
  const html = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const cursorGlow = document.getElementById('cursorGlow');
  const roleDynamic = document.getElementById('roleDynamic');
  const yearNow = document.getElementById('yearNow');

  if (yearNow) yearNow.textContent = new Date().getFullYear();

  // 1. Theme Switcher (persists in localStorage)
  const savedTheme = localStorage.getItem('ma-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    html.setAttribute('data-theme', savedTheme);
  }
  const syncThemeIcon = () => {
    const isLight = html.getAttribute('data-theme') === 'light';
    if (themeIcon) themeIcon.textContent = isLight ? '☾' : '☀';
  };
  syncThemeIcon();

  themeToggle?.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', next);
    localStorage.setItem('ma-theme', next);
    syncThemeIcon();
  });

  // 2. Mobile Navigation Drawer
  const closeDrawer = () => {
    menuToggle?.classList.remove('open');
    mobileDrawer?.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    mobileDrawer?.setAttribute('aria-hidden', 'true');
  };

  menuToggle?.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('open');
    menuToggle.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
  });

  document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  // 3. Desktop Cursor Glow
  if (window.matchMedia('(pointer: fine)').matches && cursorGlow) {
    window.addEventListener('mousemove', (e) => {
      cursorGlow.style.opacity = '1';
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    });
  }

  // 4. Dynamic Role Phrase Rotator
  const phrases = [
    'Code, Design & Convert',
    'Scale Local & Global Brands',
    'Blend UI/UX With Performance'
  ];
  let phraseIdx = 0;
  if (roleDynamic) {
    setInterval(() => {
      phraseIdx = (phraseIdx + 1) % phrases.length;
      roleDynamic.textContent = phrases[phraseIdx];
    }, 3200);
  }

  // 5. Unique Focus Lens Filter (dim non-matching skills & projects)
  const lensButtons = document.querySelectorAll('.lens-btn');
  const filterTargets = document.querySelectorAll('.skill-card, .project-card');

  lensButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      lensButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const lens = btn.dataset.lens;

      filterTargets.forEach((el) => {
        if (lens === 'all' || el.dataset.category === lens) {
          el.classList.remove('is-dimmed');
        } else {
          el.classList.add('is-dimmed');
        }
      });
    });
  });

  // 6. Copy to Clipboard Buttons
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        const label = btn.querySelector('.copy-text') || btn;
        const original = label.textContent;
        label.textContent = 'Copied!';
        setTimeout(() => {
          label.textContent = original;
        }, 1800);
      } catch {
        // Fallback if clipboard blocked
        window.location.href = value.includes('@') ? `mailto:${value}` : `tel:${value}`;
      }
    });
  });

  // 7. Scroll Reveal IntersectionObserver
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // 8. Project Case Study Modal
  const projectData = {
    'business-web': {
      category: 'WEB DEVELOPMENT',
      title: 'Business Website Design & Development',
      period: '2023 – Present',
      desc: 'End-to-end website design and frontend/backend development for small and growing businesses.',
      bullets: [
        'Designed and developed complete business websites including landing pages, contact forms, and responsive layouts.',
        'Applied UI/UX best practices to deliver clean, fast, and professional web experiences for clients.'
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'Responsive UI/UX']
    },
    'personal-portfolio': {
      category: 'FRONTEND UI/UX',
      title: 'Personal Portfolio Website',
      period: '2022 – Present',
      desc: 'A mobile-first personal portfolio architecture engineered to showcase frontend craftsmanship and smooth interaction.',
      bullets: [
        'Designed and developed a fully responsive personal portfolio website showcasing frontend development skills.',
        'Implemented clean UI/UX design principles with smooth animations and mobile-first approach.'
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Mobile-First']
    },
    'social-ads': {
      category: 'DIGITAL MARKETING',
      title: 'Social Media Ad Campaign Design',
      period: '2022 – Present',
      desc: 'Full-funnel social media creatives and paid campaign management tailored for local business growth.',
      bullets: [
        'Created professional ad creatives and managed Facebook & Instagram campaigns for local businesses.',
        'Designed eye-catching graphics, banners, and promotional materials that improved brand visibility.'
      ],
      tags: ['Adobe Photoshop', 'CorelDRAW', 'Facebook Ads Manager', 'Instagram Ads']
    },
    'yt-design': {
      category: 'GRAPHIC DESIGN',
      title: 'YouTube Thumbnail & Graphic Design Projects',
      period: '2018 – Present',
      desc: 'High-CTR visual assets, brand identities, and precision photo retouching for Fiverr and direct clients.',
      bullets: [
        'Designed 100+ YouTube thumbnails, logos, and brand identity materials for various clients.',
        'Specialized in skin retouching, background removal, and high-end photo editing using Photoshop.'
      ],
      tags: ['Canva', 'Adobe Photoshop (6+ yrs)', 'CorelDRAW', 'Brand Identity']
    },
    'yt-automation': {
      category: 'PYTHON • AUTOMATION',
      title: 'YouTube Automation & Upload Pipeline',
      period: '2026',
      desc: 'Modular Python workflow that automates YouTube content research, script generation, voiceover synthesis, video assembly, and OAuth-authenticated uploads.',
      bullets: [
        'Automated end-to-end video production pipeline using Python and YouTube Data API v3.',
        'Integrated OAuth 2.0 credential handling and health checks for reliable unattended publishing.'
      ],
      tags: ['Python', 'YouTube Data API', 'OAuth 2.0', 'Automation']
    },
    'local-restaurant': {
      category: 'WEB DEVELOPMENT',
      title: 'Local Retail & Restaurant Booking Site',
      period: '2024',
      desc: 'Mobile-first business landing page engineered for local restaurants and retail shops to convert visitors into direct bookings and WhatsApp orders.',
      bullets: [
        'Built responsive menu showcase, interactive reservation form in PHP, and instant WhatsApp CTA.',
        'Optimized layout speed and mobile typography for seamless smartphone browsing.'
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'Mobile-First']
    },
    'fiverr-branding': {
      category: 'BRANDING • FIVERR',
      title: 'Fiverr Brand Identity & Logo Suite',
      period: '2020 – Present',
      desc: 'Complete brand identity packages delivered for startups, creators, and small businesses on Fiverr.',
      bullets: [
        'Crafted scalable vector logos, color palettes, typography pairings, and social media kits.',
        'Combined CorelDRAW precision vectors with Photoshop mockups for client-ready presentations.'
      ],
      tags: ['CorelDRAW', 'Adobe Photoshop', 'Canva', 'Logo Design']
    },
    'meta-funnel': {
      category: 'PERFORMANCE ADS',
      title: 'E-Commerce Festive Meta Ads Funnel',
      period: '2023 – Present',
      desc: 'Full-funnel paid social advertising campaigns combining high-impact creatives with targeted Meta & Google Ads management.',
      bullets: [
        'Designed A/B tested carousel & story creatives tailored to festive and local promotions.',
        'Managed audience targeting, retargeting, and budget pacing via Meta Business Suite.'
      ],
      tags: ['Meta Business Suite', 'Facebook Ads', 'Instagram Ads', 'Google Ads']
    },
    'photo-retouch': {
      category: 'ADOBE PHOTOSHOP',
      title: 'Studio Photo Retouching & Cutout',
      period: '6+ Years Craft',
      desc: 'Commercial-grade photo editing service specializing in natural skin retouching, product cutouts, and color grading.',
      bullets: [
        '6+ years of hands-on Adobe Photoshop mastery for portraits, thumbnails, and product catalogs.',
        'Clean hair-masking background removal and balanced studio lighting adjustments.'
      ],
      tags: ['Adobe Photoshop', 'Skin Retouching', 'Background Removal', 'Color Grading']
    },
    'saas-dashboard': {
      category: 'UI/UX • FRONTEND',
      title: 'Interactive Agency Analytics Dashboard',
      period: '2025',
      desc: 'Modern responsive web dashboard UI built to visualize marketing KPIs, client campaigns, and traffic trends cleanly across devices.',
      bullets: [
        'Designed dark and light theme modes with accessible contrast and fluid CSS Grid cards.',
        'Implemented interactive filters and lightweight vanilla JavaScript state management.'
      ],
      tags: ['HTML5', 'CSS Grid', 'JavaScript', 'UI/UX']
    }
  };

  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalCta = document.getElementById('modalCta');

  const openModal = (key) => {
    const data = projectData[key];
    if (!data || !modal) return;
    document.getElementById('modalCategory').textContent = data.category;
    document.getElementById('modalTitle').textContent = data.title;
    document.getElementById('modalPeriod').textContent = data.period;
    document.getElementById('modalDesc').textContent = data.desc;

    const bulletsEl = document.getElementById('modalBullets');
    bulletsEl.innerHTML = '';
    data.bullets.forEach((b) => {
      const li = document.createElement('li');
      li.textContent = b;
      bulletsEl.appendChild(li);
    });

    const tagsEl = document.getElementById('modalTags');
    tagsEl.innerHTML = '';
    data.tags.forEach((t) => {
      const span = document.createElement('span');
      span.textContent = t;
      tagsEl.appendChild(span);
    });

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  };

  const closeModal = () => {
    modal?.classList.remove('open');
    modal?.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('click', () => openModal(card.dataset.project));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(card.dataset.project);
      }
    });
  });

  modalClose?.addEventListener('click', closeModal);
  modalCta?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // 9. Contact Form Handler (mailto fallback + instant feedback)
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const service = contactForm.service.value;
    const message = contactForm.message.value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = 'Please fill in your name, email, and project details.';
      return;
    }

    const subject = encodeURIComponent(`[Portfolio Inquiry] ${service} — from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nService: ${service}\n\nMessage:\n${message}`);
    window.location.href = `mailto:ameharban87@gmail.com?subject=${subject}&body=${body}`;
    formStatus.textContent = 'Opening your email client to send the inquiry to ameharban87@gmail.com!';
    contactForm.reset();
  });
})();
