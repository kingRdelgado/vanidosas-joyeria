/*!
 * Lumière Joyas — Animaciones Premium
 * GSAP 3 + ScrollTrigger + Canvas Particles + 3D Tilt
 */

/* ═══════════════════════════════════════════════════
   0. REGISTRO DE PLUGINS GSAP
═══════════════════════════════════════════════════ */
gsap.registerPlugin(ScrollTrigger, TextPlugin);

/* ═══════════════════════════════════════════════════
   1. CURSOR PERSONALIZADO
═══════════════════════════════════════════════════ */
(function initCursor() {
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  if (!cursor || !follower) return;

  // Solo en dispositivos con mouse
  if (window.matchMedia('(hover: none)').matches) {
    cursor.style.display   = 'none';
    follower.style.display = 'none';
    return;
  }

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    gsap.to(cursor, { x: mouseX, y: mouseY, duration: 0.08, ease: 'none' });
  });

  // Follower con inercia suave
  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    gsap.set(follower, { x: followerX, y: followerY });
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Hover sobre elementos interactivos
  const hoverEls = document.querySelectorAll(
    'a, button, [data-tilt], .collection-item, .testimonial-card, .stat-card'
  );
  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('active');
      follower.classList.add('active');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('active');
      follower.classList.remove('active');
    });
  });
})();

/* ═══════════════════════════════════════════════════
   2. LUXURY LOADER
═══════════════════════════════════════════════════ */
(function initLoader() {
  const loader = document.getElementById('luxuryLoader');
  if (!loader) return;

  // Bloquear scroll mientras carga
  document.body.style.overflow = 'hidden';

  const tl = gsap.timeline({
    onComplete: () => {
      document.body.style.overflow = '';
      initHeroEntrance();
    }
  });

  tl.to(loader, {
    opacity: 0,
    duration: 0.7,
    ease: 'power2.inOut',
    delay: 1.8,
    onComplete: () => {
      loader.style.display = 'none';
    }
  });
})();

/* ═══════════════════════════════════════════════════
   3. HERO — ENTRADA ORQUESTADA CON GSAP
═══════════════════════════════════════════════════ */
function initHeroEntrance() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  // Header
  tl.fromTo('#header',
    { y: -60, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.9 },
    0
  );

  // Tagline
  tl.fromTo('.hero-tagline',
    { y: 18, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8 },
    0.5
  );

  // Título línea 1
  tl.fromTo('.hero-title .line-1',
    { y: 50, opacity: 0, rotateX: -15 },
    { y: 0, opacity: 1, rotateX: 0, duration: 1, ease: 'expo.out' },
    0.7
  );

  // Título línea 2 (italic dorada)
  tl.fromTo('.hero-title .line-2',
    { y: 50, opacity: 0, rotateX: -15 },
    { y: 0, opacity: 1, rotateX: 0, duration: 1, ease: 'expo.out' },
    0.9
  );

  // Descripción
  tl.fromTo('.hero-description',
    { y: 20, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8 },
    1.1
  );

  // Botones
  tl.fromTo('.hero-actions',
    { y: 20, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8 },
    1.3
  );

  // Badge lateral
  tl.fromTo('.hero-badge-3d',
    { y: 30, opacity: 0, scale: 0.7 },
    { y: 0, opacity: 1, scale: 1, duration: 1, ease: 'back.out(1.7)' },
    1.4
  );

  // Tarjeta de colección
  tl.fromTo('#heroCard',
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.9, ease: 'power2.out' },
    1.2
  );

  // Ornamento esquina
  tl.fromTo('.hero-corner-ornament',
    { scale: 0.5, opacity: 0, rotation: -90 },
    { scale: 1, opacity: 1, rotation: 0, duration: 1.2, ease: 'back.out(1.4)' },
    1.0
  );

  // Scroll indicator
  tl.fromTo('#scrollIndicator',
    { opacity: 0 },
    { opacity: 1, duration: 0.6 },
    1.8
  );
}

/* ═══════════════════════════════════════════════════
   4. CANVAS — PARTÍCULAS DORADAS (HERO)
═══════════════════════════════════════════════════ */
(function initHeroParticles() {
  const canvas = document.getElementById('particlesCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const PARTICLE_COUNT = 55;
  const particles = [];

  const goldColors = [
    'rgba(212,170,106,',
    'rgba(192,144,64,',
    'rgba(232,213,168,',
    'rgba(154,112,48,',
  ];

  class Particle {
    constructor() { this.reset(true); }

    reset(init = false) {
      this.x    = Math.random() * canvas.width;
      this.y    = init ? Math.random() * canvas.height : canvas.height + 10;
      this.size = Math.random() * 2.5 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = -(Math.random() * 0.6 + 0.2);
      this.life   = 0;
      this.maxLife = Math.random() * 200 + 150;
      this.color  = goldColors[Math.floor(Math.random() * goldColors.length)];
      this.shape  = Math.random() > 0.6 ? 'diamond' : 'circle';
      this.rotation = Math.random() * Math.PI * 2;
      this.rotSpeed = (Math.random() - 0.5) * 0.04;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.life++;
      this.rotation += this.rotSpeed;
      if (this.life >= this.maxLife || this.y < -10) this.reset();
    }

    draw() {
      const alpha = Math.sin((this.life / this.maxLife) * Math.PI) * 0.75;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle   = this.color + alpha + ')';
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);

      if (this.shape === 'diamond') {
        const s = this.size * 1.5;
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.lineTo(s, 0);
        ctx.lineTo(0, s);
        ctx.lineTo(-s, 0);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animateParticles);
  }
  animateParticles();
})();

/* ═══════════════════════════════════════════════════
   5. CANVAS — PARTÍCULAS STORY (FONDO OSCURO)
═══════════════════════════════════════════════════ */
(function initStoryParticles() {
  const canvas = document.getElementById('storyCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // Estrellas doradas tenues + partículas
  const stars = Array.from({ length: 80 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.2 + 0.2,
    alpha: Math.random() * 0.5 + 0.1,
    speed: Math.random() * 0.008 + 0.003,
    phase: Math.random() * Math.PI * 2,
  }));

  function drawStars(time) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      const a = s.alpha * (0.6 + 0.4 * Math.sin(time * s.speed + s.phase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(192,144,64,${a})`;
      ctx.fill();
    });
    requestAnimationFrame(t => drawStars(t));
  }
  requestAnimationFrame(t => drawStars(t));
})();

/* ═══════════════════════════════════════════════════
   6. HERO SLIDESHOW AVANZADO
═══════════════════════════════════════════════════ */
(function initSlideshow() {
  const slides    = document.querySelectorAll('.hero-slide');
  const titleEl   = document.getElementById('heroTitle');
  const priceEl   = document.getElementById('heroPrice');
  const dots      = document.querySelectorAll('.card-dots .dot');
  if (!slides.length) return;

  let current = 0;
  let timer   = null;

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current]?.classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current]?.classList.add('active');

    // Animar el texto de la tarjeta
    gsap.to([titleEl, priceEl], {
      opacity: 0, y: -8, duration: 0.3, ease: 'power2.in',
      onComplete: () => {
        if (titleEl) titleEl.textContent = slides[current].dataset.title || '';
        if (priceEl) priceEl.textContent = slides[current].dataset.price || '';
        gsap.to([titleEl, priceEl], {
          opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', stagger: 0.1
        });
      }
    });
  }

  function startTimer() {
    timer = setInterval(() => goTo(current + 1), 4500);
  }

  startTimer();

  // Pausa al hacer hover sobre la imagen
  const heroVisual = document.querySelector('.hero-visual');
  if (heroVisual) {
    heroVisual.addEventListener('mouseenter', () => clearInterval(timer));
    heroVisual.addEventListener('mouseleave', () => startTimer());
  }
})();

/* ═══════════════════════════════════════════════════
   7. 3D TILT EN TARJETAS (mouse-tracking)
═══════════════════════════════════════════════════ */
(function initTilt() {
  if (window.matchMedia('(hover: none)').matches) return;

  document.querySelectorAll('[data-tilt]').forEach(el => {
    const isDark = el.hasAttribute('data-tilt-dark');
    const maxTilt = parseFloat(el.dataset.tiltMax) || 8;
    const glowEl  = el.querySelector('.tcard-accent, .stat-glow');

    el.addEventListener('mousemove', e => {
      const rect   = el.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) / (rect.width  / 2);
      const dy     = (e.clientY - cy) / (rect.height / 2);
      const rotateX = -dy * maxTilt;
      const rotateY =  dx * maxTilt;

      gsap.to(el, {
        rotateX, rotateY,
        transformPerspective: 800,
        ease: 'power1.out',
        duration: 0.25,
        transformOrigin: 'center center',
      });

      // Sombra dinámica
      const shadowX = dx * 15;
      const shadowY = dy * 15;
      el.style.boxShadow = `${shadowX}px ${shadowY}px 40px rgba(14,10,6,${isDark ? 0.5 : 0.15})`;
    });

    el.addEventListener('mouseleave', () => {
      gsap.to(el, {
        rotateX: 0, rotateY: 0, duration: 0.6,
        ease: 'elastic.out(1, 0.5)',
      });
      el.style.boxShadow = '';
    });
  });
})();

/* ═══════════════════════════════════════════════════
   8. PARALLAX EN SCROLL (imágenes hero y secciones)
═══════════════════════════════════════════════════ */
(function initParallax() {
  // Hero visual parallax
  ScrollTrigger.create({
    trigger: '.hero',
    start: 'top top',
    end: 'bottom top',
    onUpdate: self => {
      const p = self.progress;
      gsap.set('.hero-slides-wrapper', { y: p * 80 });
      gsap.set('.hero-content', { y: p * -40 });
    }
  });

  // Story images parallax
  gsap.to('.story-img-1 img', {
    y: -22,
    ease: 'none',
    scrollTrigger: {
      trigger: '.story',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1.8,
    }
  });

  gsap.to('.story-img-2 img', {
    y: 18,
    ease: 'none',
    scrollTrigger: {
      trigger: '.story',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1.8,
    }
  });

  // Featured image parallax
  gsap.to('#featuredImg', {
    y: -40,
    ease: 'none',
    scrollTrigger: {
      trigger: '#featured',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1,
    }
  });
})();

/* ═══════════════════════════════════════════════════
   9. SCROLL REVEAL — SECCIONES COMPLETAS
═══════════════════════════════════════════════════ */
(function initScrollReveal() {

  // ── FEATURED PIECE ──
  const featuredTl = gsap.timeline({
    scrollTrigger: {
      trigger: '#featured',
      start: 'top 78%',
      once: true,
    }
  });

  featuredTl
    .to('#featured', { opacity: 1, duration: 0.1 })
    .fromTo('#featuredImgWrap',
      { x: -80, opacity: 0, rotateY: -12 },
      { x: 0, opacity: 1, rotateY: 0, duration: 1.2, ease: 'expo.out' },
      0
    )
    .fromTo('.featured-label',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7 },
      0.3
    )
    .fromTo('.featured-title',
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: 'expo.out' },
      0.45
    )
    .fromTo('.featured-description',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7 },
      0.6
    )
    .fromTo('.featured-details .detail-row',
      { x: 20, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.5, stagger: 0.1 },
      0.75
    )
    .fromTo('.featured-price',
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.7, ease: 'back.out(1.5)' },
      1.0
    )
    .fromTo('.btn-featured',
      { y: 15, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6 },
      1.15
    );

  // ── COLLECTIONS ──
  const collTl = gsap.timeline({
    scrollTrigger: {
      trigger: '#collections',
      start: 'top 80%',
      once: true,
    }
  });

  collTl
    .to('#collections', { opacity: 1, duration: 0.1 })
    .fromTo('.section-header',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8 },
      0
    )
    .fromTo('.collection-item',
      { y: 60, opacity: 0, scale: 0.95 },
      { y: 0, opacity: 1, scale: 1, duration: 0.9, ease: 'expo.out', stagger: 0.1 },
      0.3
    );

  // ── STORY ──
  const storyTl = gsap.timeline({
    scrollTrigger: {
      trigger: '#story',
      start: 'top 78%',
      once: true,
    }
  });

  storyTl
    .to('#story', { opacity: 1, duration: 0.1 })
    .fromTo('.story-label',
      { x: -20, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.6 },
      0.1
    )
    .fromTo('.story-title',
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out' },
      0.25
    )
    .fromTo('.story-text',
      { y: 25, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.15 },
      0.5
    )
    .fromTo('.story-signature',
      { y: 15, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7 },
      0.9
    )
    .fromTo('.story-img-1',
      { y: 40, opacity: 0, scale: 0.94, filter: 'blur(6px)', clipPath: 'inset(8% 6% 12% 6% round 20px)' },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        clipPath: 'inset(0% 0% 0% 0% round 18px)',
        duration: 1.6,
        ease: 'power4.out',
        onComplete: () => document.querySelector('.story-img-1')?.classList.add('reveal-active')
      },
      0.3
    )
    .fromTo('.story-img-2',
      { y: 50, opacity: 0, scale: 0.94, filter: 'blur(6px)', clipPath: 'inset(10% 8% 14% 8% round 20px)' },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        clipPath: 'inset(0% 0% 0% 0% round 18px)',
        duration: 1.7,
        ease: 'power4.out',
        onComplete: () => document.querySelector('.story-img-2')?.classList.add('reveal-active')
      },
      0.5
    )
    .fromTo('.year-badge-3d',
      { scale: 0, opacity: 0, rotation: -15 },
      { scale: 1, opacity: 1, rotation: 0, duration: 0.9, ease: 'back.out(2)' },
      1.0
    );

  // ── CRAFTSMANSHIP ──
  const craftTl = gsap.timeline({
    scrollTrigger: {
      trigger: '#craftsmanship',
      start: 'top 78%',
      once: true,
    }
  });

  craftTl
    .to('#craftsmanship', { opacity: 1, duration: 0.1 })
    .fromTo('.craft-title',
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'expo.out' },
      0
    )
    .fromTo('.craft-text',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7 },
      0.3
    )
    .fromTo('.craft-list li',
      { x: -20, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.5, stagger: 0.12, ease: 'power2.out' },
      0.5
    )
    .fromTo('#craftImgWrap',
      { x: 80, opacity: 0, rotateY: 12 },
      { x: 0, opacity: 1, rotateY: 0, duration: 1.2, ease: 'expo.out' },
      0.2
    )
    .fromTo('.stat-card',
      { y: 40, opacity: 0, rotateX: -15 },
      { y: 0, opacity: 1, rotateX: 0, duration: 0.8, stagger: 0.15, ease: 'back.out(1.4)' },
      0.8
    );

  // ── TESTIMONIALS ──
  const testTl = gsap.timeline({
    scrollTrigger: {
      trigger: '.testimonials',
      start: 'top 80%',
      once: true,
    }
  });

  testTl
    .to('.testimonials', { opacity: 1, duration: 0.1 })
    .fromTo('.testimonials-header',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9 },
      0
    )
    .fromTo('.testimonial-card',
      { y: 60, opacity: 0, rotateX: -8 },
      { y: 0, opacity: 1, rotateX: 0, duration: 1, ease: 'expo.out', stagger: 0.15 },
      0.4
    );

  // ── CONTACT ──
  const contactTl = gsap.timeline({
    scrollTrigger: {
      trigger: '#contact',
      start: 'top 78%',
      once: true,
    }
  });

  contactTl
    .to('#contact', { opacity: 1, duration: 0.1 })
    .fromTo('.contact-content',
      { x: -50, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: 'expo.out' },
      0
    )
    .fromTo('.contact-item',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.12 },
      0.4
    )
    .fromTo('.contact-form-wrapper',
      { x: 50, opacity: 0, rotateY: -8 },
      { x: 0, opacity: 1, rotateY: 0, duration: 1.1, ease: 'expo.out' },
      0.2
    )
    .fromTo('.form-group',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.1 },
      0.7
    );

  // ── FOOTER ──
  ScrollTrigger.create({
    trigger: '.site-footer',
    start: 'top 90%',
    once: true,
    onEnter: () => {
      gsap.fromTo('.footer-top',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
      );
      gsap.fromTo('.footer-bottom',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.3 }
      );
    }
  });

})();

/* ═══════════════════════════════════════════════════
   10. CONTADORES ANIMADOS DE ESTADÍSTICAS
═══════════════════════════════════════════════════ */
(function initCounters() {
  const statCards = document.querySelectorAll('.stat-card');

  ScrollTrigger.create({
    trigger: '#craftStats',
    start: 'top 85%',
    once: true,
    onEnter: () => {
      statCards.forEach(card => {
        const target  = parseInt(card.dataset.count, 10);
        const suffix  = card.dataset.suffix || '';
        const numEl   = card.querySelector('.stat-number');
        if (!numEl) return;

        const isLarge = target >= 1000;
        const display = isLarge ? Math.round(target / 1000) : target;
        const unit    = isLarge ? 'K' : '';

        const obj = { val: 0 };
        gsap.to(obj, {
          val: display,
          duration: 2.2,
          ease: 'power2.out',
          delay: 0.3,
          onUpdate: () => {
            numEl.textContent = Math.round(obj.val) + unit + suffix;
          },
          onComplete: () => {
            numEl.textContent = display + unit + suffix;
          }
        });
      });
    }
  });
})();

/* ═══════════════════════════════════════════════════
   11. HEADER — SCROLL EFFECT
═══════════════════════════════════════════════════ */
(function initHeaderScroll() {
  const header = document.getElementById('header');
  if (!header) return;

  ScrollTrigger.create({
    start: 'top -80',
    end: 99999,
    onUpdate: self => {
      if (self.progress > 0) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  });
})();

/* ═══════════════════════════════════════════════════
   12. MOBILE NAVIGATION
═══════════════════════════════════════════════════ */
(function initMobileNav() {
  const toggle  = document.getElementById('menuToggle');
  const nav     = document.getElementById('mobileNav');
  const overlay = document.getElementById('mobileOverlay');
 
  const closeBtn = document.getElementById('mobileNavClose');
  const links   = document.querySelectorAll('.mobile-nav-links a');
  if (!toggle || !nav) return;

  function open() {
    nav.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Animar links con stagger
    gsap.fromTo('.mobile-nav-links li',
      { x: 40, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power2.out', delay: 0.3 }
    );
    gsap.fromTo('.mobile-nav-cta',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, delay: 0.65 }
    );
  }

  function closeFn() {
    nav.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  toggle.addEventListener('click', open);
  closeBtn.addEventListener('click', closeFn);
  
  overlay.addEventListener('click', closeFn);
links.forEach(link=>{
    link.addEventListener('click', e=>{
      const href=link.getAttribute('href');
      if(href && href.startsWith('#') && href.length>1){
        e.preventDefault();
        closeFn();
        setTimeout(()=>{
          const target=document.querySelector(href);
          if(!target) return;
          const header=document.getElementById('header');
          const offset=header ? header.offsetHeight+16 : 80;
          const top=target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior:'smooth' });
        }, 400);
      } else {
        closeFn();
      }
    });
  });
})();

/* ═══════════════════════════════════════════════════
   13. SMOOTH SCROLL PARA ANCLAS
═══════════════════════════════════════════════════ */
(function initSmoothScroll() {
  const header = document.getElementById('header');

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const offset = header ? header.offsetHeight + 20 : 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

/* ═══════════════════════════════════════════════════
   14. MARQUEE — PAUSA AL HOVER
═══════════════════════════════════════════════════ */
(function initMarquee() {
  const ribbon = document.querySelector('.marquee-ribbon');
  const track  = document.querySelector('.marquee-track');
  if (!ribbon || !track) return;

  ribbon.addEventListener('mouseenter', () => {
    gsap.to(track, { animationPlayState: 'paused', duration: 0 });
    track.style.animationPlayState = 'paused';
  });
  ribbon.addEventListener('mouseleave', () => {
    track.style.animationPlayState = 'running';
  });
})();

/* ═══════════════════════════════════════════════════
   15. SHIMMER EN BOTONES AL HOVER (refuerzo JS)
═══════════════════════════════════════════════════ */
(function initButtonShimmer() {
  document.querySelectorAll('.btn-primary, .btn-submit, .nav-cta').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
      const shimmer = btn.querySelector('.btn-shimmer');
      if (shimmer) {
        gsap.fromTo(shimmer,
          { scaleX: 0, transformOrigin: 'left' },
          { scaleX: 1, duration: 0.48, ease: 'power2.inOut' }
        );
      }
    });
    btn.addEventListener('mouseleave', () => {
      const shimmer = btn.querySelector('.btn-shimmer');
      if (shimmer) {
        gsap.to(shimmer, {
          scaleX: 0, transformOrigin: 'right',
          duration: 0.38, ease: 'power2.in'
        });
      }
    });
  });
})();

/* ═══════════════════════════════════════════════════
   16. FORMULARIO — SUBMIT CON ANIMACIÓN
═══════════════════════════════════════════════════ */
(function initForm() {
  const form = document.getElementById('appointmentForm');
  if (!form) return;

  const submitBtn = form.querySelector('.btn-submit');

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    if (!submitBtn) return;

    // Animación de envío
    const originalText = submitBtn.querySelector('.btn-text');
    const arrow = submitBtn.querySelector('.btn-arrow');

    gsap.timeline()
      .to(submitBtn, { scale: 0.97, duration: 0.1 })
      .to(submitBtn, { scale: 1, duration: 0.3, ease: 'back.out(2)' })
      .to([originalText, arrow], { opacity: 0, y: -10, duration: 0.25 }, 0)
      .call(() => {
        if (originalText) originalText.textContent = '✓ Solicitud Enviada';
        if (arrow) arrow.textContent = '';
      })
      .to([originalText, arrow], { opacity: 1, y: 0, duration: 0.35 });

    // Reset después de 3s
    setTimeout(() => {
      form.reset();
      if (originalText) originalText.textContent = 'Solicitar Cita';
      if (arrow) arrow.textContent = '→';
      gsap.fromTo([originalText, arrow],
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.4 }
      );
    }, 3000);
  });

  // Float label effect
  form.querySelectorAll('.form-input, .form-textarea').forEach(input => {
    input.addEventListener('focus', () => {
      const label = input.closest('.form-group')?.querySelector('.form-label');
      if (label) gsap.to(label, { color: '#C09040', duration: 0.3 });
    });
    input.addEventListener('blur', () => {
      const label = input.closest('.form-group')?.querySelector('.form-label');
      if (label) gsap.to(label, { color: '#7A6050', duration: 0.3 });
    });
  });
})();

/* ═══════════════════════════════════════════════════
   17. SCROLL PINNING — NÚMERO DECORATIVO EN STORY
═══════════════════════════════════════════════════ */
(function initStoryPin() {
  if (window.innerWidth < 900) return;

  gsap.fromTo('.year-badge-3d',
    { rotation: -5 },
    {
      rotation: 5,
      ease: 'none',
      scrollTrigger: {
        trigger: '.story',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 2,
      }
    }
  );
})();

/* ═══════════════════════════════════════════════════
   18. HERO MOUSE PARALLAX (movimiento sutil 3D)
═══════════════════════════════════════════════════ */
(function initHeroMouseParallax() {
  if (window.matchMedia('(hover: none)').matches) return;

  const hero = document.getElementById('hero');
  const bg   = document.getElementById('heroBg3d');
  if (!hero || !bg) return;

  hero.addEventListener('mousemove', e => {
    const rect = hero.getBoundingClientRect();
    const cx   = rect.width  / 2;
    const cy   = rect.height / 2;
    const dx   = (e.clientX - rect.left - cx) / cx;
    const dy   = (e.clientY - rect.top  - cy) / cy;

    gsap.to('.bg-plane.plane-1', { x: dx * -18, y: dy * -12, duration: 1.2, ease: 'power1.out' });
    gsap.to('.bg-plane.plane-2', { x: dx *  12, y: dy *   8, duration: 1.4, ease: 'power1.out' });
    gsap.to('.bg-plane.plane-3', { x: dx *  24, y: dy *  16, duration: 1.0, ease: 'power1.out' });
    gsap.to('.hero-content',     { x: dx *  -6, y: dy *  -4, duration: 1.5, ease: 'power1.out' });
    gsap.to('.hero-corner-ornament', { x: dx * 10, y: dy * 8, duration: 1.2, ease: 'power1.out' });
  });

  hero.addEventListener('mouseleave', () => {
    gsap.to(['.bg-plane', '.hero-content', '.hero-corner-ornament'], {
      x: 0, y: 0, duration: 1.5, ease: 'elastic.out(1, 0.4)'
    });
  });
})();

/* ═══════════════════════════════════════════════════
   19. COLECCIONES — REVEAL ESCALONADO CON SCRUB
═══════════════════════════════════════════════════ */
(function initCollectionLines() {
  if (window.innerWidth < 768) return;

  document.querySelectorAll('.collection-item').forEach((item, i) => {
    gsap.fromTo(item,
      { clipPath: 'inset(100% 0 0 0)' },
      {
        clipPath: 'inset(0% 0 0 0)',
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 88%',
          once: true,
        },
        delay: i * 0.07,
      }
    );
  });
})();

/* ═══════════════════════════════════════════════════
   20. FEATURED IMAGE — FRAME CORNERS ANIMADOS AL SCROLL
═══════════════════════════════════════════════════ */
(function initFrameCorners() {
  ScrollTrigger.create({
    trigger: '#featuredImgWrap',
    start: 'top 80%',
    once: true,
    onEnter: () => {
      const corners = document.querySelectorAll('.frame-corner');
      gsap.fromTo(corners,
        { opacity: 0, scale: 0.5 },
        { opacity: 1, scale: 1, duration: 0.8, stagger: 0.12, ease: 'back.out(2)' }
      );
    }
  });
})();

/* ═══════════════════════════════════════════════════
   21. GSAP ScrollTo plugin polyfill mínimo
═══════════════════════════════════════════════════ */
// Fallback por si ScrollToPlugin no está disponible
if (!gsap.plugins || !gsap.plugins.scrollTo) {
  gsap.registerPlugin({
    name: 'scrollTo',
    init(target, value) {
      this.target = target === window ? document.documentElement : target;
      this.prop   = 'scrollTop';
      if (typeof value === 'object' && value.y !== undefined) {
        const el  = typeof value.y === 'string' ? document.querySelector(value.y) : value.y;
        const off = value.offsetY || 0;
        this.end  = el
          ? el.getBoundingClientRect().top + window.scrollY - off
          : value.y;
      } else {
        this.end = value;
      }
      this.start = this.target.scrollTop;
    },
    render(progress) {
      this.target.scrollTop = this.start + (this.end - this.start) * progress;
    }
  });
}

/* ═══════════════════════════════════════════════════
   22. RESIZE — REFRESH SCROLL TRIGGERS
═══════════════════════════════════════════════════ */
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    ScrollTrigger.refresh();
  }, 250);
});

/* ═══════════════════════════════════════════════════
   23. REDUCED MOTION — ACCESIBILIDAD
═══════════════════════════════════════════════════ */
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.globalTimeline.timeScale(3);
  ScrollTrigger.getAll().forEach(st => st.kill());

  // Mostrar todo visible de inmediato
  document.querySelectorAll('.reveal-section, .hero-tagline, .hero-title .line-1, .hero-title .line-2, .hero-description, .hero-actions').forEach(el => {
    el.style.opacity  = '1';
    el.style.transform = 'none';
  });
}

/* ═══════════════════════════════════════════════════
   FIN — Lumière Joyas Animations v2.0
═══════════════════════════════════════════════════ */