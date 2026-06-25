// Ensure DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {

  // --- 1. Sticky Navbar & Mobile Menu ---
  const header = document.getElementById('header');
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-links li a');

  // Sticky Header on Scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile Menu Toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close Mobile Menu when clicking a link
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });


  // --- 2. Scroll Reveal Animations ---
  const revealElements = document.querySelectorAll('.reveal');

  const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Animate only once
      }
    });
  }, revealOptions);

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });


  // --- 3. Animated Counters ---
  const counters = document.querySelectorAll('.counter');
  let hasCounted = false;

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasCounted) {
        counters.forEach(counter => {
          const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;

            // Increment logic based on target size
            const inc = target / 100;

            if (count < target) {
              counter.innerText = Math.ceil(count + inc);
              setTimeout(updateCount, 20);
            } else {
              // Add a '+' sign for effect
              counter.innerText = target + '+';
            }
          };
          updateCount();
        });
        hasCounted = true; // Prevent running again
      }
    });
  }, { threshold: 0.5 });

  const statsSection = document.getElementById('stats');
  if (statsSection) {
    counterObserver.observe(statsSection);
  }


  // --- 4. Simple Form Submission Preventer (UX Demo) ---
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button');
      const originalText = btn.innerText;

      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      btn.style.backgroundColor = '#25D366'; // Turn green temporarily

      // Simulate API call
      setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-check"></i> Message Sent';
        contactForm.reset();

        setTimeout(() => {
          btn.innerText = originalText;
          btn.style.backgroundColor = ''; // Reset color
        }, 3000);
      }, 1500);
    });
  }
});