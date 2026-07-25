// ============================================================
// JAM WITH VIBE — frontend interactions
// ============================================================
document.addEventListener('DOMContentLoaded', () => {

  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- Nav: scrolled state + mobile burger ---------- */
  const nav = document.getElementById('siteNav');
  const burger = document.getElementById('burgerBtn');
  const navLinks = document.getElementById('navLinks');

  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  burger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    nav.classList.toggle('menu-open', open);
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    nav.classList.remove('menu-open');
  }));

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in-view'));
  }

  /* ---------- Hero ambient equalizer field ---------- */
  const eqField = document.getElementById('eqField');
  if (eqField) {
    const bars = 26;
    for (let i = 0; i < bars; i++) {
      const span = document.createElement('span');
      const left = (i / bars) * 100 + Math.random() * 2;
      const height = 40 + Math.random() * 160;
      const delay = Math.random() * 3.4;
      const duration = 2.6 + Math.random() * 2;
      span.style.left = `${left}%`;
      span.style.height = `${height}px`;
      span.style.animationDelay = `${delay}s`;
      span.style.animationDuration = `${duration}s`;
      eqField.appendChild(span);
    }
  }

  /* ---------- Gallery data + rendering ---------- */
  const galleryItems = [
    { type: 'photo', src: 'assets/gallery/img_1_new.jpg', caption: 'Open Mic Night — city cafe' },
    { type: 'photo', src: 'assets/gallery/img_2_new.jpg', caption: 'House Jam Session' },
    { type: 'photo', src: 'assets/gallery/img_3_new.jpg', caption: 'Rooftop Unplugged Set' },
    { type: 'photo', src: 'assets/gallery/img_4_new.jpg', caption: 'Crowd Energy' },
    { type: 'photo', src: 'assets/gallery/img_5_new.jpg', caption: 'Artist Showcase' },
    { type: 'photo', src: 'assets/gallery/img_6_new.jpg', caption: 'Backstage Moments' },
    { type: 'video', src: '', poster: 'assets/gallery/vid_7_new.jpg', caption: 'Live Gig Highlights' },
    { type: 'video', src: '', poster: 'assets/gallery/vid_8_new.jpg', caption: 'Jam Session Reel' },
  ];

  const grid = document.getElementById('galleryGrid');
  const lightbox = document.getElementById('lightbox');
  const lightboxInner = document.getElementById('lightboxInner');
  const lightboxClose = document.getElementById('lightboxClose');

  function renderGallery() {
    grid.innerHTML = '';
    const cacheBust = `?v=1.0.1`;
    galleryItems.forEach((item, idx) => {
      const el = document.createElement('div');
      el.className = 'gallery-item reveal in-view';
      el.dataset.type = item.type;

      if (item.type === 'photo') {
        el.innerHTML = `
          <img src="${item.src}${cacheBust}" alt="${item.caption}" loading="lazy">
          <div class="g-overlay"><span>${item.caption}</span></div>
        `;
      } else {
        el.innerHTML = `
          <img src="${item.poster}${cacheBust}" alt="${item.caption}" loading="lazy">
          <div class="g-play">▶</div>
          <div class="g-overlay"><span>${item.caption}</span></div>
        `;
      }
      el.addEventListener('click', () => openLightbox(item));
      grid.appendChild(el);
    });
  }
  renderGallery();

  function openLightbox(item) {
    const cacheBust = `?v=1.0.1`;
    if (item.type === 'photo') {
      lightboxInner.innerHTML = `<img src="${item.src}${cacheBust}" alt="${item.caption}">`;
    } else if (item.src) {
      lightboxInner.innerHTML = `<video src="${item.src}" controls autoplay poster="${item.poster}${cacheBust}"></video>`;
    } else {
      // No real video file wired up yet — show the poster with a note.
      lightboxInner.innerHTML = `
        <img src="${item.poster}${cacheBust}" alt="${item.caption}">
        <p style="text-align:center;color:#E9D9D2;margin-top:12px;font-size:.9rem;">
          Add this clip's file path to <code>galleryItems</code> in script.js to play it here.
        </p>`;
    }
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  }
  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxInner.innerHTML = '';
  }
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

  /* ---------- Gallery filter tabs ---------- */
  document.querySelectorAll('.gtab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.gtab').forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      const filter = tab.dataset.filter;
      document.querySelectorAll('.gallery-item').forEach(item => {
        const show = filter === 'all' || item.dataset.type === filter;
        item.classList.toggle('hidden', !show);
      });
    });
  });

  /* ---------- Pull editable links from the backend ---------- */
  fetch('/api/config')
    .then(res => res.ok ? res.json() : Promise.reject())
    .then(cfg => {
      const map = {
        performerFormLink: cfg.performerFormUrl,
        volunteerFormLink: cfg.volunteerFormUrl,
        bookmyshowLink: cfg.bookMyShowUrl,
        districtLink: cfg.districtUrl,
        instaLink: cfg.instagramUrl,
        whatsappLink: cfg.whatsappCommunityUrl,
      };
      Object.entries(map).forEach(([id, url]) => {
        if (!url) return;
        const el = document.getElementById(id);
        if (el) el.href = url;
      });
      if (cfg.contactEmail) {
        const emailEl = document.getElementById('emailLink');
        if (emailEl) {
          emailEl.href = `mailto:${cfg.contactEmail}`;
          emailEl.querySelector('.contact-value').textContent = cfg.contactEmail;
        }
      }
    })
    .catch(() => {
      // Backend not running / not reachable — the hard-coded links in index.html stay as fallback.
      console.info('Jam With Vibe: using default links (backend /api/config not reached).');
    });

  /* ---------- Contact form ---------- */
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  const submitBtn = document.getElementById('contactSubmit');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      message: form.message.value.trim(),
    };
    submitBtn.disabled = true;
    const originalLabel = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    status.textContent = '';

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (res.ok) {
        status.textContent = "Message sent — we'll get back to you soon.";
        form.reset();
      } else {
        status.textContent = result.error || 'Something went wrong. Please try again.';
      }
    } catch (err) {
      status.textContent = "Couldn't reach the server. Is the backend running?";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalLabel;
    }
  });

});
