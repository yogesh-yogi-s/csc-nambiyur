// ==========================================
// MODERN CSC NAMBIYUR - ADVANCED ANIMATIONS & INTERACTIONS
// ==========================================

(function() {
  'use strict';

  // ==========================================
  // MAGNETIC CURSOR EFFECT
  // ==========================================
  class MagneticCursor {
    constructor() {
      this.cursor = document.createElement('div');
      this.cursor.className = 'magnetic-cursor';
      this.follower = document.createElement('div');
      this.follower.className = 'cursor-follower';

      document.body.appendChild(this.cursor);
      document.body.appendChild(this.follower);

      this.cursorPos = { x: 0, y: 0 };
      this.followerPos = { x: 0, y: 0 };

      this.init();
    }

    init() {
      document.addEventListener('mousemove', (e) => {
        this.cursorPos.x = e.clientX;
        this.cursorPos.y = e.clientY;
      });

      // Animate cursor
      const animateCursor = () => {
        this.cursor.style.left = this.cursorPos.x + 'px';
        this.cursor.style.top = this.cursorPos.y + 'px';

        // Smooth follower
        this.followerPos.x += (this.cursorPos.x - this.followerPos.x) * 0.15;
        this.followerPos.y += (this.cursorPos.y - this.followerPos.y) * 0.15;

        this.follower.style.left = this.followerPos.x + 'px';
        this.follower.style.top = this.followerPos.y + 'px';

        requestAnimationFrame(animateCursor);
      };
      animateCursor();

      // Hover effects
      const interactiveElements = document.querySelectorAll('a, button, .course-overview-item, .whychoose-card');
      interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
          this.cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
          this.cursor.style.borderColor = '#f59e0b';
        });
        el.addEventListener('mouseleave', () => {
          this.cursor.style.transform = 'translate(-50%, -50%) scale(1)';
          this.cursor.style.borderColor = '#6366f1';
        });
      });
    }
  }

  // ==========================================
  // RIPPLE EFFECT ON CLICK
  // ==========================================
  function createRipple(event) {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();

    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');

    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
  }

  // ==========================================
  // FLOATING PARTICLES IN HERO SECTION
  // ==========================================
  class ParticleSystem {
    constructor(container) {
      this.container = container;
      this.particles = [];
      this.particleCount = 30;
      this.init();
    }

    init() {
      const particlesDiv = document.createElement('div');
      particlesDiv.className = 'hero-particles';
      this.container.appendChild(particlesDiv);

      for (let i = 0; i < this.particleCount; i++) {
        this.createParticle(particlesDiv);
      }
    }

    createParticle(container) {
      const particle = document.createElement('div');
      particle.className = 'particle';

      const size = Math.random() * 8 + 2;
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const duration = Math.random() * 10 + 8;
      const delay = Math.random() * 5;

      particle.style.width = size + 'px';
      particle.style.height = size + 'px';
      particle.style.left = x + '%';
      particle.style.top = y + '%';
      particle.style.animationDuration = duration + 's';
      particle.style.animationDelay = delay + 's';

      container.appendChild(particle);
    }
  }

  // ==========================================
  // SCROLL ANIMATIONS
  // ==========================================
  class ScrollAnimations {
    constructor() {
      this.elements = document.querySelectorAll('.course-overview-item, .whychoose-card, .trending-course-card');
      this.init();
    }

    init() {
      // Add class for animation
      this.elements.forEach(el => {
        el.classList.add('animate-on-scroll');
      });

      // Intersection Observer for scroll animations
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('visible');
            }, index * 100);
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
      });

      this.elements.forEach(el => observer.observe(el));
    }
  }

  // ==========================================
  // PARALLAX SCROLL EFFECT
  // ==========================================
  class ParallaxEffect {
    constructor() {
      this.parallaxElements = [];
      this.init();
    }

    init() {
      // Add parallax to images and cards
      const elements = document.querySelectorAll('.course-overview-image, .itemperumal, .trending-course-img');

      elements.forEach((el, index) => {
        this.parallaxElements.push({
          element: el,
          speed: 0.5 + (index % 3) * 0.3
        });
      });

      window.addEventListener('scroll', () => this.onScroll());
    }

    onScroll() {
      const scrolled = window.pageYOffset;

      this.parallaxElements.forEach(item => {
        const rect = item.element.getBoundingClientRect();
        const elementTop = rect.top + scrolled;
        const elementVisible = elementTop < (scrolled + window.innerHeight);

        if (elementVisible) {
          const yPos = -(scrolled - elementTop) * item.speed;
          item.element.style.transform = `translateY(${yPos}px)`;
        }
      });
    }
  }

  // ==========================================
  // NAVBAR SCROLL EFFECT
  // ==========================================
  class NavbarScroll {
    constructor() {
      this.navbar = document.querySelector('.navbar');
      this.init();
    }

    init() {
      let lastScroll = 0;

      window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
          this.navbar.classList.add('scrolled');
        } else {
          this.navbar.classList.remove('scrolled');
        }

        // Hide navbar on scroll down
        if (currentScroll > lastScroll && currentScroll > 500) {
          this.navbar.style.transform = 'translateY(-100%)';
        } else {
          this.navbar.style.transform = 'translateY(0)';
        }

        lastScroll = currentScroll;
      });
    }
  }

  // ==========================================
  // 3D TILT EFFECT FOR CARDS
  // ==========================================
  class TiltEffect {
    constructor(elements) {
      this.elements = elements;
      this.init();
    }

    init() {
      this.elements.forEach(element => {
        element.addEventListener('mousemove', (e) => this.handleMove(e, element));
        element.addEventListener('mouseleave', () => this.handleLeave(element));
      });
    }

    handleMove(e, element) {
      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;

      element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    }

    handleLeave(element) {
      element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    }
  }

  // ==========================================
  // SMOOTH SCROLL TO SECTIONS
  // ==========================================
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }

  // ==========================================
  // TEXT ANIMATION - TYPING EFFECT
  // ==========================================
  class TypingAnimation {
    constructor(element, text, speed = 100) {
      this.element = element;
      this.text = text;
      this.speed = speed;
      this.charIndex = 0;
      this.init();
    }

    init() {
      this.element.textContent = '';
      this.type();
    }

    type() {
      if (this.charIndex < this.text.length) {
        this.element.textContent += this.text.charAt(this.charIndex);
        this.charIndex++;
        setTimeout(() => this.type(), this.speed);
      }
    }
  }

  // ==========================================
  // ANIMATED COUNTER
  // ==========================================
  class AnimatedCounter {
    constructor(element, target, duration = 2000) {
      this.element = element;
      this.target = target;
      this.duration = duration;
      this.current = 0;
      this.init();
    }

    init() {
      const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          this.animate();
          observer.disconnect();
        }
      });
      observer.observe(this.element);
    }

    animate() {
      const increment = this.target / (this.duration / 16);
      const timer = setInterval(() => {
        this.current += increment;
        if (this.current >= this.target) {
          this.current = this.target;
          clearInterval(timer);
        }
        this.element.textContent = Math.floor(this.current);
      }, 16);
    }
  }

  // ==========================================
  // MAGNETIC BUTTON EFFECT
  // ==========================================
  class MagneticButton {
    constructor(element) {
      this.element = element;
      this.init();
    }

    init() {
      this.element.addEventListener('mousemove', (e) => {
        const rect = this.element.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        this.element.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
      });

      this.element.addEventListener('mouseleave', () => {
        this.element.style.transform = 'translate(0, 0)';
      });
    }
  }

  // ==========================================
  // GRADIENT ANIMATION ON HOVER
  // ==========================================
  function initGradientAnimation() {
    const cards = document.querySelectorAll('.whychoose-card, .trending-course-card');

    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;

        card.style.background = `
          radial-gradient(circle at ${x}% ${y}%,
          rgba(99, 102, 241, 0.1) 0%,
          rgba(255, 255, 255, 0.03) 50%)
        `;
      });

      card.addEventListener('mouseleave', () => {
        card.style.background = 'rgba(255, 255, 255, 0.03)';
      });
    });
  }

  // ==========================================
  // LAZY LOADING IMAGES
  // ==========================================
  function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      });
    });

    images.forEach(img => imageObserver.observe(img));
  }

  // ==========================================
  // STAGGER ANIMATION FOR LISTS
  // ==========================================
  function staggerAnimation(elements, delay = 100) {
    elements.forEach((element, index) => {
      element.style.opacity = '0';
      element.style.transform = 'translateY(20px)';

      setTimeout(() => {
        element.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
      }, index * delay);
    });
  }

  // ==========================================
  // REVEAL ANIMATION ON SCROLL
  // ==========================================
  class RevealOnScroll {
    constructor() {
      this.sections = document.querySelectorAll('section');
      this.init();
    }

    init() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }
        });
      }, { threshold: 0.1 });

      this.sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'all 1s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(section);
      });
    }
  }

  // ==========================================
  // MOUSE TRAIL EFFECT
  // ==========================================
  class MouseTrail {
    constructor() {
      this.trail = [];
      this.maxTrail = 10;
      this.init();
    }

    init() {
      document.addEventListener('mousemove', (e) => {
        this.createTrailDot(e.clientX, e.clientY);
      });
    }

    createTrailDot(x, y) {
      const dot = document.createElement('div');
      dot.style.position = 'fixed';
      dot.style.left = x + 'px';
      dot.style.top = y + 'px';
      dot.style.width = '5px';
      dot.style.height = '5px';
      dot.style.borderRadius = '50%';
      dot.style.background = 'rgba(99, 102, 241, 0.5)';
      dot.style.pointerEvents = 'none';
      dot.style.zIndex = '9999';
      dot.style.transition = 'all 0.5s ease-out';

      document.body.appendChild(dot);

      setTimeout(() => {
        dot.style.opacity = '0';
        dot.style.transform = 'scale(2)';
      }, 10);

      setTimeout(() => dot.remove(), 500);
    }
  }

  // ==========================================
  // GLITCH EFFECT FOR TEXT
  // ==========================================
  function addGlitchEffect(element) {
    const text = element.textContent;
    element.setAttribute('data-text', text);

    element.addEventListener('mouseenter', () => {
      let iterations = 0;
      const interval = setInterval(() => {
        element.textContent = text
          .split('')
          .map((char, index) => {
            if (index < iterations) {
              return text[index];
            }
            return String.fromCharCode(33 + Math.floor(Math.random() * 94));
          })
          .join('');

        if (iterations >= text.length) {
          clearInterval(interval);
        }
        iterations += 1 / 3;
      }, 30);
    });
  }

  // ==========================================
  // INITIALIZE ALL EFFECTS
  // ==========================================
  function init() {
    // Wait for DOM to be fully loaded
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initializeEffects);
    } else {
      initializeEffects();
    }
  }

  function initializeEffects() {
    // Only on desktop for cursor effects
    if (window.innerWidth > 768) {
      new MagneticCursor();
      new MouseTrail();
    }

    // Hero particles
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
      new ParticleSystem(heroSection);
    }

    // Scroll animations
    new ScrollAnimations();
    new NavbarScroll();
    new RevealOnScroll();

    // Parallax (only on desktop)
    if (window.innerWidth > 768) {
      new ParallaxEffect();
    }

    // 3D Tilt for cards
    const tiltCards = document.querySelectorAll('.whychoose-card, .glass-box');
    if (window.innerWidth > 768) {
      new TiltEffect(tiltCards);
    }

    // Magnetic buttons
    const magneticButtons = document.querySelectorAll('.E-course, .explore-course-btn');
    magneticButtons.forEach(btn => new MagneticButton(btn));

    // Ripple effect
    const buttons = document.querySelectorAll('button, .btn, .E-course');
    buttons.forEach(btn => {
      btn.addEventListener('click', createRipple);
    });

    // Smooth scroll
    initSmoothScroll();

    // Gradient animation
    initGradientAnimation();

    // Lazy loading
    initLazyLoading();

    // Stagger animation for nav links
    const navLinks = document.querySelectorAll('.nav-link');
    staggerAnimation(navLinks, 80);

    // Glitch effect on hover for headings
    const headings = document.querySelectorAll('.course-heading, .whychoose-title');
    headings.forEach(heading => {
      if (window.innerWidth > 768) {
        addGlitchEffect(heading);
      }
    });

    // Mobile menu smooth close
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');

    if (navbarToggler && navbarCollapse) {
      document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
          if (window.innerWidth < 992) {
            navbarCollapse.classList.remove('show');
          }
        });
      });
    }

    console.log('🎨 Modern CSC Nambiyur - All animations initialized!');
  }

  // Start initialization
  init();

})();

// ==========================================
// GSAP SCROLL TRIGGER ANIMATIONS (if GSAP is loaded)
// ==========================================
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);

  // Course cards entrance animation
  gsap.from('.course-overview-item', {
    scrollTrigger: {
      trigger: '.course-section',
      start: 'top 80%',
      toggleActions: 'play none none reverse'
    },
    opacity: 0,
    y: 100,
    stagger: 0.1,
    duration: 0.8,
    ease: 'power3.out'
  });

  // Why Choose Us cards
  gsap.from('.whychoose-card', {
    scrollTrigger: {
      trigger: '.whychoose-us',
      start: 'top 80%',
      toggleActions: 'play none none reverse'
    },
    opacity: 0,
    scale: 0.8,
    stagger: 0.15,
    duration: 0.6,
    ease: 'back.out(1.7)'
  });

  // Hero content animation
  gsap.from('.glass-box', {
    opacity: 0,
    scale: 0.8,
    y: 50,
    duration: 1.2,
    ease: 'elastic.out(1, 0.5)',
    delay: 0.5
  });
}
