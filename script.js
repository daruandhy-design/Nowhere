const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Tutup navigasi' : 'Buka navigasi');
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Buka navigasi');
    });
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

// Nowhere Motion Language: scroll-triggered section reveals
const revealGroups = [
  { selector: '#about > .section-kicker, #about .intro-content', stagger: 120 },
  { selector: '#approach .approach-heading, #approach .cycle-card', stagger: 150 },
  { selector: '#services .section-heading, #services .service-card', stagger: 90 },
  { selector: '#programs .section-heading, #programs .program-card', stagger: 110 },
  { selector: '.belief > *', stagger: 110 },
  { selector: '#contact .contact-inner > *', stagger: 120 }
];

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealElements = [];

revealGroups.forEach(({ selector, stagger }) => {
  document.querySelectorAll(selector).forEach((element, index) => {
    element.classList.add('motion-reveal');
    element.style.setProperty('--reveal-delay', `${index * stagger}ms`);
    revealElements.push(element);
  });
});

if (reduceMotion || !('IntersectionObserver' in window)) {
  revealElements.forEach((element) => element.classList.add('is-visible'));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach((element) => revealObserver.observe(element));
}

// NOWHERELAND hero slideshow: gentle crossfade, 4.5 seconds per photo
const heroPhotos = Array.from(document.querySelectorAll('.hero-art .hero-photo'));
if (heroPhotos.length > 1) {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activePhoto = 0;
  let slideshowTimer;

  const showNextHeroPhoto = () => {
    heroPhotos[activePhoto].classList.remove('is-active');
    heroPhotos[activePhoto].setAttribute('aria-hidden', 'true');
    activePhoto = (activePhoto + 1) % heroPhotos.length;
    heroPhotos[activePhoto].classList.add('is-active');
    heroPhotos[activePhoto].removeAttribute('aria-hidden');
  };

  const startHeroSlideshow = () => {
    if (prefersReducedMotion || document.hidden || slideshowTimer) return;
    slideshowTimer = window.setInterval(showNextHeroPhoto, 4500);
  };

  const stopHeroSlideshow = () => {
    window.clearInterval(slideshowTimer);
    slideshowTimer = undefined;
  };

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopHeroSlideshow();
    else startHeroSlideshow();
  });

  startHeroSlideshow();
}
