// port.js - Enhanced Animation Version with Viewport Detection

document.addEventListener('DOMContentLoaded', function () {
  console.log('Portfolio loaded! All animations enabled.');
  
  // Disable scroll restoration to prevent jumping
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  
  // ========== MOBILE MENU FUNCTIONALITY ==========
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const navLinks = document.querySelectorAll('.nav-link');
  
  // Toggle mobile menu
  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      this.classList.toggle('active');
      mobileNav.classList.toggle('active');
      document.body.style.overflow = this.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuToggle.classList.remove('active');
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
        
        // Update active link
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      });
    });
  }
  
  // ========== TYPING ANIMATION ==========
  const homeText = document.getElementById('hometext');
  let typingAnimationStarted = false;
  
  function startTypingAnimation() {
    if (typingAnimationStarted) return;
    
    const text = "Software Developer";
    let i = 0;
    
    function typeWriter() {
      if (i < text.length) {
        homeText.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
      } else {
        // Add blinking cursor effect
        homeText.classList.add('typing-cursor');
      }
    }
    
    // Clear any existing text
    homeText.textContent = '';
    typeWriter();
    typingAnimationStarted = true;
  }
  
  // ========== ENHANCED VIEWPORT DETECTION ==========
  class AnimationObserver {
    constructor() {
      this.observer = null;
      this.animatedElements = new Set();
      this.init();
    }
    
    init() {
      // Create Intersection Observer with proper settings
      const options = {
        root: null, // viewport
        rootMargin: '50px', // start animation slightly before element enters viewport
        threshold: 0.1 // trigger when 10% of element is visible
      };
      
      this.observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const element = entry.target;
            
            // Add appropriate animation class based on element type
            if (element.classList.contains('reveal')) {
              element.classList.add('visible');
              
              // Special handling for home section elements
              if (element.id === 'home' && homeText && !typingAnimationStarted) {
                setTimeout(startTypingAnimation, 500);
              }
              
              // Animate left and right children
              const leftElements = element.querySelectorAll('.left:not(.visible)');
              const rightElements = element.querySelectorAll('.right:not(.visible)');
              
              leftElements.forEach((el, index) => {
                setTimeout(() => el.classList.add('visible'), index * 150);
              });
              
              rightElements.forEach((el, index) => {
                setTimeout(() => el.classList.add('visible'), index * 150 + 200);
              });
              
              // Animate about image
              const aboutImage = element.querySelector('.sdimg:not(.visible)');
              if (aboutImage) {
                setTimeout(() => aboutImage.classList.add('visible'), 500);
              }
            }
            
            // Animate project cards
            if (element.classList.contains('project-card')) {
              setTimeout(() => element.classList.add('visible'), 100);
            }
            
            // Animate skill cards
            if (element.classList.contains('skill-card')) {
              setTimeout(() => element.classList.add('show'), 100);
            }
            
            // Stop observing after animation is triggered
            this.observer.unobserve(element);
            this.animatedElements.delete(element);
          }
        });
      }, options);
    }
    
    observe(element) {
      if (!this.animatedElements.has(element)) {
        this.observer.observe(element);
        this.animatedElements.add(element);
      }
    }
    
    observeAll(selector) {
      document.querySelectorAll(selector).forEach(element => {
        this.observe(element);
      });
    }
  }
  
  // Initialize animation observer
  const animationObserver = new AnimationObserver();
  
  // Observe all elements that need animation
  function setupAnimations() {
    // Observe sections
    animationObserver.observeAll('.reveal');
    
    // Observe individual cards
    animationObserver.observeAll('.project-card');
    animationObserver.observeAll('.skill-card');
    
    // Special handling for home section - check if it's already in viewport
    const homeSection = document.getElementById('home');
    if (homeSection) {
      const rect = homeSection.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom >= 0) {
        // Home section is already visible
        homeSection.classList.add('visible');
        if (homeText && !typingAnimationStarted) {
          setTimeout(startTypingAnimation, 500);
        }
        
        // Animate left/right elements in home section
        const leftElements = homeSection.querySelectorAll('.left:not(.visible)');
        const rightElements = homeSection.querySelectorAll('.right:not(.visible)');
        
        leftElements.forEach((el, index) => {
          setTimeout(() => el.classList.add('visible'), index * 150);
        });
        
        rightElements.forEach((el, index) => {
          setTimeout(() => el.classList.add('visible'), index * 150 + 200);
        });
      }
    }
  }
  
  // ========== BACK TO TOP BUTTON ==========
  const backToTopButton = document.querySelector('.back-to-top');
  if (backToTopButton) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backToTopButton.classList.add('visible');
      } else {
        backToTopButton.classList.remove('visible');
      }
    });
    
    backToTopButton.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
  
  // ========== CONTACT FORM ==========
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Simple validation
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      
      if (!name || !email || !message) {
        alert('Please fill in all fields.');
        return;
      }
      
      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
      }
      
      // Show success message
      const submitBtn = contactForm.querySelector('.submit-btn');
      const originalText = submitBtn.innerHTML;
      const originalBackground = submitBtn.style.background;
      
      submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
      submitBtn.style.background = 'linear-gradient(135deg, #28a745, #20c997)';
      submitBtn.disabled = true;
      
      // Simulate sending data
      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.style.background = originalBackground;
        submitBtn.disabled = false;
        contactForm.reset();
        
        // Show thank you message
        alert('Thank you for your message! I\'ll get back to you soon.');
      }, 2000);
    });
  }
  
  // ========== NAVBAR SCROLL EFFECT ==========
  const navbar = document.querySelector('.site-nav');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }
  
  // ========== ENHANCED HOVER EFFECTS ==========
  const projectCards = document.querySelectorAll('.project-card');
  projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.zIndex = '10';
    });
    
    card.addEventListener('mouseleave', () => {
      setTimeout(() => {
        card.style.zIndex = '1';
      }, 300);
    });
  });
  
  // ========== ACTIVE NAV LINK ON SCROLL ==========
  const sections = document.querySelectorAll('section[id]');
  
  function updateActiveNavLink() {
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      
      if (scrollY >= (sectionTop - 100)) {
        current = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }
  
  // ========== INITIAL SETUP ==========
  // Set initial scroll position to top to prevent jumping
  window.scrollTo(0, 0);
  
  // Set up animations after a short delay
  setTimeout(() => {
    setupAnimations();
  }, 100);
  
  // Check animations on scroll
  window.addEventListener('scroll', () => {
    updateActiveNavLink();
  });
  
  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (mobileNav && mobileNav.classList.contains('active') && 
        !mobileNav.contains(e.target) && 
        !mobileMenuToggle.contains(e.target)) {
      mobileMenuToggle.classList.remove('active');
      mobileNav.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
  
  // Close mobile menu on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav && mobileNav.classList.contains('active')) {
      mobileMenuToggle.classList.remove('active');
      mobileNav.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
  
  // Re-run setupAnimations when window is resized
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      // Re-observe elements after resize
      setupAnimations();
    }, 250);
  });
  
  console.log('All animation systems initialized successfully with Intersection Observer!');
});