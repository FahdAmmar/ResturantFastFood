/**
 * 🍽️ Food Website - Main JavaScript
 * Handles: Navigation, Scroll Effects, Form Validation, Animations
 */

document.addEventListener('DOMContentLoaded', () => {

      // ========================================
      // 📌 DOM Elements
      // ========================================
      const menuToggle = document.getElementById('menuToggle');
      const navbar = document.getElementById('navbar');
      const scrollToTopBtn = document.getElementById('scrollToTop');
      const header = document.querySelector('.header');
      const orderForm = document.getElementById('orderForm');
      const yearSpan = document.getElementById('year');

      // ========================================
      // 🔄 Update Copyright Year
      // ========================================
      if (yearSpan) {
            yearSpan.textContent = new Date().getFullYear();
      }

      // ========================================
      // 🍔 Mobile Menu Toggle
      // ========================================
      if (menuToggle && navbar) {
            menuToggle.addEventListener('click', () => {
                  navbar.classList.toggle('active');
                  menuToggle.classList.toggle('active');

                  // Toggle icon
                  const icon = menuToggle.querySelector('i');
                  if (navbar.classList.contains('active')) {
                        icon.classList.replace('bx-menu', 'bx-x');
                  } else {
                        icon.classList.replace('bx-x', 'bx-menu');
                  }
            });

            // Close menu when clicking a link
            navbar.querySelectorAll('a').forEach(link => {
                  link.addEventListener('click', () => {
                        navbar.classList.remove('active');
                        menuToggle.classList.remove('active');
                        menuToggle.querySelector('i').classList.replace('bx-x', 'bx-menu');
                  });
            });
      }

      // ========================================
      // 📜 Header Scroll Effect
      // ========================================
      const handleHeaderScroll = () => {
            if (window.scrollY > 50) {
                  header?.classList.add('scrolled');
            } else {
                  header?.classList.remove('scrolled');
            }
      };

      window.addEventListener('scroll', handleHeaderScroll);

      // ========================================
      // ⬆️ Scroll to Top Button
      // ========================================
      const handleScrollToTop = () => {
            if (window.scrollY > 300) {
                  scrollToTopBtn?.classList.add('active');
            } else {
                  scrollToTopBtn?.classList.remove('active');
            }
      };

      window.addEventListener('scroll', handleScrollToTop);

      if (scrollToTopBtn) {
            scrollToTopBtn.addEventListener('click', () => {
                  window.scrollTo({
                        top: 0,
                        behavior: 'smooth'
                  });
            });
      }

      // ========================================
      // 📝 Form Submission Handler
      // ========================================
      if (orderForm) {
            orderForm.addEventListener('submit', (e) => {
                  e.preventDefault();

                  // Get form values
                  const formData = {
                        name: orderForm.querySelector('input[type="text"]').value,
                        email: orderForm.querySelector('input[type="email"]').value,
                        phone: orderForm.querySelector('input[type="tel"]').value,
                        food: orderForm.querySelectorAll('input[type="text"]')[1]?.value,
                        address: orderForm.querySelector('textarea').value
                  };

                  // Simple validation feedback
                  if (formData.name && formData.email && formData.phone) {
                        // Show success message (replace with actual API call)
                        alert(`✅ Thank you ${formData.name}! Your order for "${formData.food}" has been received. We'll contact you at ${formData.email}`);
                        orderForm.reset();
                  } else {
                        alert('❌ Please fill in all required fields.');
                  }
            });
      }

      // ========================================
      // ✨ Smooth Scroll for Anchor Links
      // ========================================
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                  e.preventDefault();
                  const target = document.querySelector(this.getAttribute('href'));

                  if (target) {
                        // Close mobile menu if open
                        navbar?.classList.remove('active');
                        menuToggle?.classList.remove('active');
                        menuToggle?.querySelector('i')?.classList.replace('bx-x', 'bx-menu');

                        // Smooth scroll
                        target.scrollIntoView({
                              behavior: 'smooth',
                              block: 'start'
                        });

                        // Update active nav link
                        updateActiveNavLink(target.id);
                  }
            });
      });

      // ========================================
      // 🔗 Active Navigation Link on Scroll
      // ========================================
      const sections = document.querySelectorAll('section[id]');

      const updateActiveNavLink = (activeId) => {
            document.querySelectorAll('.navbar a').forEach(link => {
                  link.classList.remove('active');
                  if (link.getAttribute('href') === `#${activeId}`) {
                        link.classList.add('active');
                  }
            });
      };

      const handleSectionScroll = () => {
            let current = '';

            sections.forEach(section => {
                  const sectionTop = section.offsetTop - 100;
                  if (window.scrollY >= sectionTop) {
                        current = section.getAttribute('id');
                  }
            });

            if (current) {
                  updateActiveNavLink(current);
            }
      };

      window.addEventListener('scroll', handleSectionScroll);

      // ========================================
      // 🎨 Intersection Observer for Animations
      // ========================================
      const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
      };

      const animateOnScroll = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                  if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                  }
            });
      }, observerOptions);

      // Apply animation to boxes
      document.querySelectorAll('.box').forEach(box => {
            box.style.opacity = '0';
            box.style.transform = 'translateY(2rem)';
            box.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            animateOnScroll.observe(box);
      });

      // ========================================
      // 🖱️ Keyboard Navigation Support
      // ========================================
      document.addEventListener('keydown', (e) => {
            // Close menu with Escape key
            if (e.key === 'Escape' && navbar?.classList.contains('active')) {
                  navbar.classList.remove('active');
                  menuToggle?.classList.remove('active');
                  menuToggle?.querySelector('i')?.classList.replace('bx-x', 'bx-menu');
                  menuToggle?.focus();
            }
      });

      // ========================================
      // 📱 Touch Support Improvements
      // ========================================
      // Prevent zoom on double tap for iOS
      let lastTouchEnd = 0;
      document.addEventListener('touchend', (e) => {
            const now = Date.now();
            if (now - lastTouchEnd <= 300) {
                  e.preventDefault();
            }
            lastTouchEnd = now;
      }, false);

      // ========================================
      // 🎯 Console Info (Development Only)
      // ========================================
      console.log('🍽️ Food Website Loaded Successfully!');
      console.log('👨‍💻 Developed by Eng: Fahd Ammar');
});