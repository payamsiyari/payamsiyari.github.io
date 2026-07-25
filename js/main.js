/**
 * Main JavaScript for payamsiyari.github.io
 * Handles Theme Selector (Dark/Light mode) & Interactive Click Animations
 */

(function () {
  'use strict';

  // --- 1. Theme Selector Logic ---
  const THEME_STORAGE_KEY = 'theme-preference';
  const themeToggleBtn = document.getElementById('theme-toggle');

  /**
   * Get preferred color theme (Stored > Dark default)
   */
  function getPreferredTheme() {
    const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (storedTheme) {
      return storedTheme;
    }
    return 'dark';
  }

  /**
   * Apply theme attribute to html element
   */
  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeToggleBtn) {
      const isDark = theme === 'dark';
      themeToggleBtn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      themeToggleBtn.setAttribute('aria-label', isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme');
    }
  }

  // Initialize theme immediately to prevent flash
  const currentTheme = getPreferredTheme();
  setTheme(currentTheme);

  document.addEventListener('DOMContentLoaded', () => {
    // Re-verify toggle button exists
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.addEventListener('click', () => {
        const activeTheme = document.documentElement.getAttribute('data-theme');
        const nextTheme = activeTheme === 'dark' ? 'light' : 'dark';
        localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
        setTheme(nextTheme);
      });
    }

    // Listen for OS theme updates if user hasn't manually overridden
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem(THEME_STORAGE_KEY)) {
        setTheme(e.matches ? 'dark' : 'light');
      }
    });

    // --- 2. Interactive Click Ripple Effect ---
    function createRipple(event) {
      const element = event.currentTarget;
      const circle = document.createElement('span');
      const diameter = Math.max(element.clientWidth, element.clientHeight);
      const radius = diameter / 2;

      const rect = element.getBoundingClientRect();
      circle.style.width = circle.style.height = `${diameter}px`;
      circle.style.left = `${event.clientX - rect.left - radius}px`;
      circle.style.top = `${event.clientY - rect.top - radius}px`;
      circle.classList.add('ripple-circle');

      // Remove existing ripples if any
      const existingRipple = element.querySelector('.ripple-circle');
      if (existingRipple) {
        existingRipple.remove();
      }

      element.appendChild(circle);

      // Clean up after animation finishes
      setTimeout(() => {
        circle.remove();
      }, 600);
    }

    // Attach ripple to buttons and primary interactive elements
    const interactiveElements = document.querySelectorAll('.btn, .theme-toggle-btn, .ripple-effect');
    interactiveElements.forEach((el) => {
      el.addEventListener('click', createRipple);
    });

    // --- 3. Resume Navbar Dropdown Toggle ---
    const dropdownWrapper = document.querySelector('.nav-dropdown-wrapper');
    const dropdownBtn = document.getElementById('resume-dropdown-btn');

    if (dropdownBtn && dropdownWrapper) {
      dropdownBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = dropdownWrapper.classList.toggle('active');
        dropdownBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });

      document.addEventListener('click', (e) => {
        if (!dropdownWrapper.contains(e.target)) {
          dropdownWrapper.classList.remove('active');
          dropdownBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    // --- 4. Persistent Navbar Scroll Shadow ---
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      const handleScroll = () => {
        if (window.scrollY > 20) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
      };
      window.addEventListener('scroll', handleScroll, { passive: true });
      handleScroll();
    }

    // --- 5. Mobile Navigation Toggle ---
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    if (navToggle && navMenu) {
      navToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const expanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', (!expanded).toString());
        navMenu.classList.toggle('active');
      });

      document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
          navMenu.classList.remove('active');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      });
    }

    // --- 5. Scroll Fade In & Fade Out Observer ---
    const revealTargets = document.querySelectorAll('.hero-card, .content-card, .edu-item, .work-item, .resume-box, .footer');
    
    revealTargets.forEach((el) => {
      el.classList.add('scroll-reveal');
    });

    if ('IntersectionObserver' in window) {
      const observerOptions = {
        threshold: 0,
        rootMargin: '120px 0px 120px 0px'
      };

      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          } else {
            entry.target.classList.remove('is-visible');
          }
        });
      }, observerOptions);

      revealTargets.forEach((target) => {
        revealObserver.observe(target);
      });
    } else {
      // Fallback for environments without IntersectionObserver
      revealTargets.forEach((el) => el.classList.add('is-visible'));
    }
  });
})();
