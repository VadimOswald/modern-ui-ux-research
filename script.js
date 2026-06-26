document.addEventListener('DOMContentLoaded', async () => {
  let content;
  try {
    const res = await fetch('content.json');
    if (!res.ok) throw new Error('Fetch failed');
    content = await res.json();
  } catch {
    content = null;
  }

  if (!content) {
    document.body.innerHTML = '<p style="text-align:center;padding:100px 20px;font-size:18px;">Контент временно недоступен</p>';
    return;
  }

  renderHeader(content.nav);
  renderHero(content.hero);
  renderForWhom(content.forWhom);
  renderSkills(content.skills);
  renderProgram(content.program);
  renderFormat(content.format);
  renderTeachers(content.teachers);
  renderPricing(content.pricing);
  renderFAQ(content.faq);
  renderFooter(content.footer);

  initHeaderScroll();
  initBurger();
  initAccordions();
  initCarousel();
  initSkillsAnimation();
  initParallax();
  initModal();
});

/* ---- Header ---- */
function renderHeader(nav) {
  document.getElementById('header-logo').textContent = nav.logo;

  const navEl = document.getElementById('header-nav');
  nav.links.forEach(link => {
    const a = document.createElement('a');
    a.href = link.href;
    a.textContent = link.label;
    navEl.appendChild(a);
  });

  const support = document.createElement('a');
  support.href = '#';
  support.className = 'header__support';
  support.textContent = nav.support;
  navEl.appendChild(support);

  const cta = document.createElement('a');
  cta.href = '#';
  cta.className = 'header__cta';
  cta.textContent = nav.cta;
  navEl.appendChild(cta);

  const mobileInner = document.getElementById('mobile-menu-inner');
  nav.links.forEach(link => {
    const a = document.createElement('a');
    a.href = link.href;
    a.textContent = link.label;
    a.addEventListener('click', closeBurger);
    mobileInner.appendChild(a);
  });

  const sup = document.createElement('div');
  sup.className = 'mobile-menu__support';
  const supLink = document.createElement('a');
  supLink.href = '#';
  supLink.textContent = nav.support + ' · ' + nav.telegram;
  sup.appendChild(supLink);
  mobileInner.appendChild(sup);

  const ctaMobile = document.createElement('a');
  ctaMobile.href = '#';
  ctaMobile.className = 'mobile-menu__cta';
  ctaMobile.textContent = nav.cta;
  ctaMobile.addEventListener('click', closeBurger);
  mobileInner.appendChild(ctaMobile);
}

function initHeaderScroll() {
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

function initBurger() {
  const burger = document.getElementById('burger');
  burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    document.getElementById('mobile-menu').classList.toggle('active');
    document.body.style.overflow = burger.classList.contains('active') ? 'hidden' : '';
  });
}

function closeBurger() {
  document.getElementById('burger').classList.remove('active');
  document.getElementById('mobile-menu').classList.remove('active');
  document.body.style.overflow = '';
}

/* ---- Hero ---- */
function renderHero(hero) {
  document.getElementById('hero-title').textContent = hero.title;
  document.getElementById('hero-subtitle').textContent = hero.subtitle;
  const btn = document.getElementById('hero-btn');
  btn.textContent = hero.button;
  btn.href = hero.buttonHref;
}

/* ---- For Whom ---- */
function renderForWhom(data) {
  document.getElementById('for-whom-title').textContent = data.title;
  document.getElementById('for-whom-subtitle').textContent = data.subtitle;

  const grid = document.getElementById('for-whom-cards');
  data.cards.forEach(card => {
    const el = document.createElement('div');
    el.className = 'card';
    el.innerHTML = `
      <div class="card__icon">${card.icon}</div>
      <h3 class="card__title">${card.title}</h3>
      <p class="card__text">${card.text}</p>
    `;
    grid.appendChild(el);
  });
}

/* ---- Skills ---- */
function renderSkills(data) {
  document.getElementById('skills-title').textContent = data.title;
  const list = document.getElementById('skills-list');
  data.items.forEach(text => {
    const el = document.createElement('div');
    el.className = 'skills-list__item';
    el.innerHTML = `
      <div class="skills-list__icon">✓</div>
      <span class="skills-list__text">${text}</span>
    `;
    list.appendChild(el);
  });
}

function initSkillsAnimation() {
  const items = document.querySelectorAll('.skills-list__item');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 100);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  items.forEach(item => observer.observe(item));
}

/* ---- Program (Accordion) ---- */
function renderProgram(data) {
  document.getElementById('program-title').textContent = data.title;
  const accordion = document.getElementById('program-accordion');

  data.modules.forEach((mod, i) => {
    const item = document.createElement('div');
    item.className = 'accordion__item' + (i === 0 ? ' active' : '');

    const topicsHTML = mod.topics.length
      ? `<ul class="accordion__topics">${mod.topics.map(t => `<li>${t}</li>`).join('')}</ul>`
      : '';

    item.innerHTML = `
      <button class="accordion__header" aria-expanded="${i === 0}">
        <span>${mod.title}</span>
        <span class="accordion__icon"></span>
      </button>
      <div class="accordion__body">
        <div class="accordion__content">
          ${topicsHTML}
        </div>
      </div>
    `;
    accordion.appendChild(item);
  });
}

/* ---- Format ---- */
function renderFormat(data) {
  document.getElementById('format-title').textContent = data.title;
  document.getElementById('format-subtitle').textContent = data.subtitle;

  const grid = document.getElementById('format-cards');
  data.cards.forEach(card => {
    const el = document.createElement('div');
    el.className = 'format-card';
    el.innerHTML = `
      <div class="format-card__icon">${card.icon}</div>
      <h3 class="format-card__title">${card.title}</h3>
      <p class="format-card__text">${card.text}</p>
    `;
    grid.appendChild(el);
  });
}

/* ---- Teachers (Carousel) ---- */
function renderTeachers(data) {
  document.getElementById('teachers-title').textContent = data.title;
  document.getElementById('teachers-team').textContent = data.team;

  const track = document.getElementById('carousel-track');
  const dots = document.getElementById('carousel-dots');

  data.list.forEach((teacher, i) => {
    const slide = document.createElement('div');
    slide.className = 'carousel__slide';
    const initials = teacher.name.split(' ').map(n => n[0]).join('');
    slide.innerHTML = `
      <div class="teacher-card">
        <div class="teacher-card__avatar">${initials}</div>
        <div class="teacher-card__info">
          <h3 class="teacher-card__name">${teacher.name}</h3>
          <p class="teacher-card__role">${teacher.role}</p>
        </div>
      </div>
    `;
    track.appendChild(slide);

    const dot = document.createElement('button');
    dot.className = 'carousel__dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Слайд ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    dots.appendChild(dot);
  });
}

let currentSlide = 0;
let autoplayInterval;

function goToSlide(index) {
  const track = document.getElementById('carousel-track');
  const dots = document.querySelectorAll('.carousel__dot');
  const total = dots.length;

  currentSlide = (index + total) % total;
  track.style.transform = `translateX(-${currentSlide * 100}%)`;

  dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
}

function initCarousel() {
  document.getElementById('carousel-prev').addEventListener('click', () => goToSlide(currentSlide - 1));
  document.getElementById('carousel-next').addEventListener('click', () => goToSlide(currentSlide + 1));

  autoplayInterval = setInterval(() => goToSlide(currentSlide + 1), 4000);

  const viewport = document.querySelector('.carousel__viewport');
  viewport.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
  viewport.addEventListener('mouseleave', () => {
    autoplayInterval = setInterval(() => goToSlide(currentSlide + 1), 4000);
  });

  let touchStartX = 0;
  viewport.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  viewport.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      goToSlide(currentSlide + (diff > 0 ? 1 : -1));
    }
  }, { passive: true });
}

/* ---- Pricing ---- */
function renderPricing(data) {
  document.getElementById('pricing-title').textContent = data.title;
  const grid = document.getElementById('pricing-cards');

  data.plans.forEach(plan => {
    const el = document.createElement('div');
    el.className = 'pricing-card' + (plan.highlighted ? ' pricing-card--highlighted' : '');

    const badge = plan.highlighted ? '<div class="pricing-card__badge">Выбор студентов</div>' : '';

    el.innerHTML = `
      ${badge}
      <h3 class="pricing-card__name">${plan.name}</h3>
      <div class="pricing-card__price">${plan.price}</div>
      <ul class="pricing-card__features">
        ${plan.features.map(f => `<li>${f}</li>`).join('')}
      </ul>
      <a href="#" class="btn ${plan.highlighted ? 'btn--accent' : 'btn--outline'}" style="color:${plan.highlighted ? 'var(--text-main)' : 'var(--text-light)'}; border-color: ${plan.highlighted ? 'var(--accent)' : 'rgba(255,255,255,0.3)'}; background:${plan.highlighted ? 'var(--accent)' : 'transparent'}">
        ${plan.button} →
      </a>
    `;
    grid.appendChild(el);
  });
}

/* ---- FAQ (Accordion) ---- */
function renderFAQ(data) {
  document.getElementById('faq-title').textContent = data.title;
  const accordion = document.getElementById('faq-accordion');

  data.items.forEach((item, i) => {
    const el = document.createElement('div');
    el.className = 'accordion__item';
    el.innerHTML = `
      <button class="accordion__header" aria-expanded="false">
        <span>${item.question}</span>
        <span class="accordion__icon"></span>
      </button>
      <div class="accordion__body">
        <div class="accordion__content">
          <p class="accordion__text">${item.answer}</p>
        </div>
      </div>
    `;
    accordion.appendChild(el);
  });
}

/* ---- Accordion Logic ---- */
function initAccordions() {
  document.querySelectorAll('.accordion').forEach(acc => {
    acc.querySelectorAll('.accordion__header').forEach(header => {
      header.addEventListener('click', () => {
        const item = header.parentElement;
        const isActive = item.classList.contains('active');

        acc.querySelectorAll('.accordion__item').forEach(i => {
          i.classList.remove('active');
          i.querySelector('.accordion__header').setAttribute('aria-expanded', 'false');
        });

        if (!isActive) {
          item.classList.add('active');
          header.setAttribute('aria-expanded', 'true');
        }
      });
    });
  });
}

/* ---- Footer ---- */
function renderFooter(data) {
  document.getElementById('footer-logo').textContent = data.logo;
  document.getElementById('footer-company').textContent = data.company;
  document.getElementById('footer-address').textContent = data.address;
  document.getElementById('footer-phone').textContent = data.phone;
  document.getElementById('footer-email').textContent = data.email;
  document.getElementById('footer-inn').textContent = data.inn;
  document.getElementById('footer-ogrnip').textContent = data.ogrnip;

  const docs = document.getElementById('footer-docs');
  data.docs.forEach(doc => {
    const a = document.createElement('a');
    a.href = '#';
    a.textContent = doc.label;
    a.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(doc.label, doc.label + '\n\nДокумент доступен по запросу. Свяжитесь с нами по email: ' + data.email);
    });
    docs.appendChild(a);
  });
}

/* ---- Modal ---- */
function initModal() {
  document.getElementById('modal-overlay').addEventListener('click', closeModal);
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
}

function openModal(title, text) {
  document.getElementById('modal-body').innerHTML = `<h3>${title}</h3><p>${text}</p>`;
  document.getElementById('modal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modal').classList.remove('active');
  document.body.style.overflow = '';
}

/* ---- Parallax ---- */
function initParallax() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY < window.innerHeight) {
      hero.style.setProperty('--parallax', `${scrollY * 0.3}px`);
      const bg = hero.querySelector('.hero__bg');
      if (bg) bg.style.transform = `translateY(${scrollY * 0.5}px)`;
    }
  }, { passive: true });
}
