// ============================================
// KALYNA SOCIAL CORP. — Shared site behavior
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initScrollReveal();
  initHeaderShrink();
  markActiveNav();
  initStatRotator();
  initWinsCarousels();
  initReviewsCarousel();
});

function initNav() {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (!toggle || !links) return;
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    links.classList.toggle('open');
    document.body.style.overflow = links.classList.contains('open') ? 'hidden' : '';
  });
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      toggle.classList.remove('open');
      links.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

function initHeaderShrink() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  let lastY = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y > 40) header.style.padding = '0.7rem var(--pad)';
    else header.style.padding = '1.1rem var(--pad)';
    lastY = y;
  }, { passive: true });
}

function markActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.classList.contains('nav-cta')) return;
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

function initStatRotator() {
  const card = document.querySelector('.stat-rotator');
  if (!card) return;

  const stats = [
    { client: 'Cossack Earthworks', platform: 'Social media', value: '$90,000', label: 'job closed directly off social media', avatar: 'images/clients/cossack-earthworks.png' },
    { client: 'Sherwood Flooring', platform: 'Social media', value: '$40,000', label: 'job booked in month two of management', avatar: 'images/avatars/sherwood-flooring.jpg' },
    { client: 'Braden Tidball, CPA', platform: 'Social media', value: '4 clients', label: 'secured directly through social media in 2 months', avatar: 'images/clients/braden-tidball.jpg' },
    { client: 'Black Sails BJJ', platform: 'Meta ads', value: '9 sign-ups', label: 'from 15 trials in one month of ads', avatar: 'images/ads/black-sails-women-ad.png' },
    { client: 'Lasting Color', platform: 'Meta ads', value: '281', label: 'enquiries in one month, about 9 a day', avatar: 'images/ads/lasting-color-brow-ad.jpg' },
    { client: 'ATOM Builders', platform: 'Meta ads', value: '885', label: 'homeowners on the contact page in 13 days', avatar: 'images/ads/atom-sherwood-park-ad.jpg' },
    { client: 'R.A. Mechanical', platform: 'Featured', value: 'Napoleon', label: 'featured on Napoleon\'s website', avatar: 'images/avatars/ra-mechanical.jpg' },
    { client: 'Countertop Expressions', platform: 'Instagram', value: '+337%', label: 'views growth in November, 18,946 views', avatar: 'images/clients/countertop-expressions.jpg' },
  ];

  const avatarEl = card.querySelector('.hc-avatar img');
  const clientEl = card.querySelector('.hc-client');
  const platformEl = card.querySelector('.hc-platform');
  const statEl = card.querySelector('.hc-big-stat');
  const labelEl = card.querySelector('.hc-big-label');
  const dotsWrap = card.querySelector('.stat-dots');
  dotsWrap.innerHTML = stats.map(() => '<span class="stat-dot"></span>').join('');
  const dots = card.querySelectorAll('.stat-dot');

  let i = 0;

  function render(index) {
    avatarEl.src = stats[index].avatar;
    clientEl.textContent = stats[index].client;
    platformEl.textContent = stats[index].platform;
    statEl.textContent = stats[index].value;
    labelEl.textContent = stats[index].label;
    dots.forEach((d, di) => d.classList.toggle('active', di === index));
  }

  setInterval(() => {
    card.classList.add('fading');
    setTimeout(() => {
      i = (i + 1) % stats.length;
      render(i);
      card.classList.remove('fading');
    }, 450);
  }, 3400);
}

function initScrollReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-stagger');
  if (!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => obs.observe(el));
}

function initWinsCarousels() {
  document.querySelectorAll('[data-wins-carousel]').forEach(carousel => {
    const track = carousel.querySelector('.wins-track');
    const slides = track.children.length;
    if (!slides) return;
    const dotsWrap = carousel.parentElement.querySelector('.wins-dots');
    if (dotsWrap) dotsWrap.innerHTML = Array.from({ length: slides }, () => '<span class="wins-dot"></span>').join('');
    const dots = dotsWrap ? dotsWrap.querySelectorAll('.wins-dot') : [];
    let i = 0;
    let timer = null;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function render() {
      track.style.transform = 'translateX(-' + (i * 100) + '%)';
      dots.forEach((d, di) => d.classList.toggle('active', di === i));
    }
    function go(step) {
      i = (i + step + slides) % slides;
      render();
      restart();
    }
    function restart() {
      if (reduced) return;
      clearInterval(timer);
      timer = setInterval(() => { i = (i + 1) % slides; render(); }, 7000);
    }
    carousel.querySelector('.wins-prev').addEventListener('click', () => go(-1));
    carousel.querySelector('.wins-next').addEventListener('click', () => go(1));
    carousel.addEventListener('mouseenter', () => clearInterval(timer));
    carousel.addEventListener('mouseleave', restart);
    carousel.addEventListener('focusin', () => clearInterval(timer));
    carousel.addEventListener('focusout', restart);
    render();
    restart();
  });
}

function initReviewsCarousel() {
  const carousel = document.querySelector('[data-reviews-carousel]');
  if (!carousel) return;
  const track = carousel.querySelector('.reviews-track');
  const slides = track.children.length;
  if (!slides) return;
  const dotsWrap = carousel.parentElement.querySelector('.reviews-dots');
  if (dotsWrap) dotsWrap.innerHTML = Array.from({ length: slides }, () => '<span class="reviews-dot"></span>').join('');
  const dots = dotsWrap ? dotsWrap.querySelectorAll('.reviews-dot') : [];
  let i = 0;
  let timer = null;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function render() {
    track.style.transform = 'translateX(-' + (i * 100) + '%)';
    dots.forEach((d, di) => d.classList.toggle('active', di === i));
  }
  function go(step) { i = (i + step + slides) % slides; render(); restart(); }
  function restart() {
    if (reduced) return;
    clearInterval(timer);
    timer = setInterval(() => { i = (i + 1) % slides; render(); }, 7000);
  }
  carousel.querySelector('.reviews-prev').addEventListener('click', () => go(-1));
  carousel.querySelector('.reviews-next').addEventListener('click', () => go(1));
  carousel.addEventListener('mouseenter', () => clearInterval(timer));
  carousel.addEventListener('mouseleave', restart);
  carousel.addEventListener('focusin', () => clearInterval(timer));
  carousel.addEventListener('focusout', restart);
  render();
  restart();
}
