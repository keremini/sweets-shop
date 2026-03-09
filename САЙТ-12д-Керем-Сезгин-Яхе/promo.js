document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const dropdowns = document.querySelectorAll('.dropdown');
  const navbar = document.querySelector('.navbar');
  const links = document.querySelectorAll('.nav-links a');

  // Toggle Mobile Menu
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    menuToggle.classList.toggle('active');
  });

  // Smooth Scrolling for Links
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      if (link.hash) {
        e.preventDefault();
        const target = document.querySelector(link.hash);
        window.scrollTo({
          top: target.offsetTop - navbar.offsetHeight,
          behavior: 'smooth',
        });
      }
    });
  });

  // Dropdown Animation
  dropdowns.forEach(dropdown => {
    const menu = dropdown.querySelector('.dropdown-menu');
    dropdown.addEventListener('mouseenter', () => {
      menu.style.display = 'block';
      menu.style.opacity = '0';
      menu.style.transform = 'translateY(10px)';
      setTimeout(() => {
        menu.style.opacity = '1';
        menu.style.transform = 'translateY(0)';
      }, 0);
    });

    dropdown.addEventListener('mouseleave', () => {
      menu.style.opacity = '0';
      menu.style.transform = 'translateY(10px)';
      setTimeout(() => {
        menu.style.display = 'none';
      }, 300);
    });
  });

  // Sticky Navbar
  const stickyOffset = navbar.offsetTop;
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > stickyOffset) {
      navbar.classList.add('sticky');
    } else {
      navbar.classList.remove('sticky');
    }

    // Highlight Active Link
    let current = '';
    document.querySelectorAll('section').forEach(section => {
      const sectionTop = section.offsetTop - navbar.offsetHeight;
      if (window.pageYOffset >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    links.forEach(link => {
      link.classList.remove('active');
      if (link.hash === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
});

// Quantity Selector Functionality
document.querySelectorAll(".product-card").forEach(card => {
  const decreaseBtn = card.querySelector(".decrease");
  const increaseBtn = card.querySelector(".increase");
  const quantityInput = card.querySelector(".quantity-input");

  decreaseBtn.addEventListener("click", () => {
    let quantity = parseInt(quantityInput.value);
    if (quantity > 1) {
      quantityInput.value = quantity - 1;
    }
  });

  increaseBtn.addEventListener("click", () => {
    let quantity = parseInt(quantityInput.value);
    quantityInput.value = quantity + 1;
  });
});

// Show/hide scroll-to-top button
window.addEventListener("scroll", function () {
  const btn = document.getElementById("scrollToTopBtn");
  if (window.scrollY > 300) {
    btn.style.display = "block";
  } else {
    btn.style.display = "none";
  }
});

// Scroll smoothly to top
document.getElementById("scrollToTopBtn").addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
