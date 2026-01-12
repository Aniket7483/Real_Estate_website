// script.js
document.addEventListener('DOMContentLoaded', () => {
    // Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 60,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar shadow on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Card hover effect (animated)
    document.querySelectorAll('.property-card, .project-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.classList.add('hovered');
        });
        card.addEventListener('mouseleave', () => {
            card.classList.remove('hovered');
        });
    });

    // Search Button Functionality (Mock)
    const searchButton = document.querySelector('.search-bar button');
    searchButton.addEventListener('click', () => {
        const query = document.querySelector('.search-bar input').value;
        if (query) {
            alert(`Searching for: ${query}`);
            // In a real app, this would trigger a search API call
        }
    });

    // Contact Form Submission (Mock)
    const contactForm = document.querySelector('.contact-form');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Your message has been sent! (This is a mock submission)');
        contactForm.reset();
    });

    // Hamburger menu toggle for mobile nav
    const hamburger = document.getElementById('hamburger-menu');
    const navLinks = document.getElementById('nav-links');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
});

  const mainText = "Discover Your Dream Property,";
  const subText = "Buy, Sell, Rent - Everything Real Estate in One Place";

  const mainEl = document.getElementById("typing-text");
  const subEl = document.getElementById("typing-subtext");

  let i = 0;
  let j = 0;

  function typeMain() {
    if (i < mainText.length) {
      mainEl.textContent += mainText.charAt(i);
      i++;
      setTimeout(typeMain, 80);
    } else {
      mainEl.classList.add("cursor");
      setTimeout(typeSub, 500);
    }
  }

  function typeSub() {
    mainEl.classList.remove("cursor");
    subEl.classList.add("cursor");
    if (j < subText.length) {
      subEl.textContent += subText.charAt(j);
      j++;
      setTimeout(typeSub, 80);
    } else {
      subEl.classList.remove("cursor");
    }
  }

  window.onload = typeMain;
