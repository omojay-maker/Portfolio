// ============================================
// Portfolio JavaScript
// Organized and improved version
// ============================================

(function() {
  'use strict';

  // Initialize EmailJS (if available)
  // Replace with your EmailJS Public Key, Service ID, and Template ID
  // Get these from: https://www.emailjs.com/
  if (typeof emailjs !== 'undefined') {
    emailjs.init("YOUR_PUBLIC_KEY"); // Replace with your EmailJS public key
  }

  // ============================================
  // Auto Typewriter Effect
  // ============================================
  function initTypewriter() {
    const words = ["Website Developer", "Frontend Developer", "Backend Developer"];
    const el = document.querySelector(".auto-type");
    
    if (!el) return;

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const wait = 2000;

    function type() {
      const current = words[wordIndex];
      const typed = current.substring(0, charIndex);
      el.textContent = typed;

      if (!isDeleting && charIndex < current.length) {
        charIndex++;
        setTimeout(type, 100);
      } else if (isDeleting && charIndex > 0) {
        charIndex--;
        setTimeout(type, 50);
      } else {
        isDeleting = !isDeleting;
        if (!isDeleting) wordIndex = (wordIndex + 1) % words.length;
        setTimeout(type, wait);
      }
    }

    type();
  }

  // ============================================
  // Active Navigation Link Highlighting
  // ============================================
  function initActiveNavigation() {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll("header .navbar a");

    if (!sections.length || !navLinks.length) return;

    function updateActiveLink() {
      let current = "";
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
          current = section.getAttribute("id");
        }
      });

      navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
          link.classList.add("active");
        }
      });
    }

    window.addEventListener("scroll", updateActiveLink);
    updateActiveLink(); // Initial call
  }

  // ============================================
  // Mobile Navigation Menu
  // ============================================
  function initMobileMenu() {
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("nav-menu");

    if (!hamburger || !navMenu) return;

    hamburger.addEventListener("click", () => {
      const isOpen = navMenu.classList.contains("show");
      navMenu.classList.toggle("show");
      hamburger.setAttribute("aria-expanded", !isOpen);
    });

    // Close menu when clicking a link
    document.querySelectorAll(".navbar a").forEach(link => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("show");
        hamburger.setAttribute("aria-expanded", "false");
      });
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
      if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove("show");
        hamburger.setAttribute("aria-expanded", "false");
      }
    });
  }

  // ============================================
  // Contact Form Handler with EmailJS
  // ============================================
  function initContactForm() {
    const form = document.getElementById("contact-form");
    const formMessage = document.getElementById("form-message");
    const submitBtn = document.getElementById("submit-btn");
    const btnText = submitBtn?.querySelector(".btn-text");
    const btnLoader = submitBtn?.querySelector(".btn-loader");

    if (!form) return;

    function showMessage(message, type = "success") {
      if (!formMessage) return;
      
      formMessage.textContent = message;
      formMessage.className = `form-message ${type}`;
      formMessage.style.display = "block";
      
      setTimeout(() => {
        formMessage.style.display = "none";
      }, 5000);
    }

    function setLoading(isLoading) {
      if (!submitBtn || !btnText || !btnLoader) return;
      
      submitBtn.disabled = isLoading;
      if (isLoading) {
        btnText.style.display = "none";
        btnLoader.style.display = "inline-block";
      } else {
        btnText.style.display = "inline-block";
        btnLoader.style.display = "none";
      }
    }

    form.addEventListener("submit", async function(e) {
      e.preventDefault();

      const formData = new FormData(form);
      const name = formData.get("name")?.trim();
      const email = formData.get("email")?.trim();
      const phone = formData.get("phone")?.trim();
      const message = formData.get("message")?.trim();

      // Validation
      if (!name || !email || !phone || !message) {
        showMessage("Please fill out all fields.", "error");
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showMessage("Please enter a valid email address.", "error");
        return;
      }

      setLoading(true);

      try {
        // Option 1: Using EmailJS (recommended)
        // Replace these with your actual EmailJS credentials
        const serviceID = "YOUR_SERVICE_ID";
        const templateID = "YOUR_TEMPLATE_ID";
        
        // Fallback to mailto if EmailJS is not configured or not available
        if (!window.emailjs || serviceID === "YOUR_SERVICE_ID" || templateID === "YOUR_TEMPLATE_ID") {
          // Fallback: Open mail client
          const mailtoLink = `mailto:omojolae6@gmail.com?subject=Portfolio Contact: ${encodeURIComponent(name)}&body=Name: ${encodeURIComponent(name)}%0D%0AEmail: ${encodeURIComponent(email)}%0D%0APhone: ${encodeURIComponent(phone)}%0D%0A%0D%0AMessage:%0D%0A${encodeURIComponent(message)}`;
          window.location.href = mailtoLink;
          
          showMessage("Opening your email client... You can send the message directly.", "success");
          form.reset();
          setLoading(false);
          return;
        }

        // EmailJS integration
        const templateParams = {
          from_name: name,
          from_email: email,
          phone: phone,
          message: message,
          to_email: "omojolae6@gmail.com"
        };

        if (!window.emailjs) {
          throw new Error("EmailJS not loaded");
        }
        
        await emailjs.send(serviceID, templateID, templateParams);
        
        showMessage("Message sent successfully! I'll get back to you soon.", "success");
        form.reset();
      } catch (error) {
        console.error("Form submission error:", error);
        showMessage("Failed to send message. Please try again or contact me directly via email.", "error");
      } finally {
        setLoading(false);
      }
    });
  }

  // ============================================
  // Scroll to Top Button
  // ============================================
  function initScrollToTop() {
    const scrollBtn = document.querySelector('.scroll-top');

    if (!scrollBtn) return;

    function toggleScrollButton() {
      if (window.scrollY > 300) {
        scrollBtn.classList.add('show');
      } else {
        scrollBtn.classList.remove('show');
      }
    }

    window.addEventListener('scroll', toggleScrollButton);
    
    scrollBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ============================================
  // Initialize all functions on DOM ready
  // ============================================
  document.addEventListener("DOMContentLoaded", function() {
    initTypewriter();
    initActiveNavigation();
    initMobileMenu();
    initContactForm();
    initScrollToTop();
  });

})();