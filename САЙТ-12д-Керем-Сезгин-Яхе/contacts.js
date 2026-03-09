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

// Initialize Google Maps
function initMap() {
  const location = { lat: 42.6977, lng: 23.3219 }; // Example location (Sofia, Bulgaria)
  const map = new google.maps.Map(document.getElementById('map'), {
    zoom: 15,
    center: location,
  });

  const marker = new google.maps.Marker({
    position: location,
    map: map,
    title: 'Сладкарница Vanilla'
  });
}

window.onload = initMap;

// Form Validation
document.getElementById('contactForm').addEventListener('submit', function(event) {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  let errorMessage = '';

  if (name.length < 3) {
    errorMessage += 'Името трябва да бъде поне 3 символа.\n';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    errorMessage += 'Моля, въведете валиден имейл адрес.\n';
  }

  if (message.length < 10) {
    errorMessage += 'Съобщението трябва да бъде поне 10 символа.\n';
  }

  if (errorMessage) {
    alert(errorMessage);
    event.preventDefault();
  } else {
    alert('Вашето съобщение беше изпратено успешно!');
  }
});


// Toggle FAQ Answers
document.querySelectorAll(".faq-question").forEach(button => {
  button.addEventListener("click", function () {
    const answer = this.nextElementSibling;
    if (answer.style.display === "block") {
      answer.style.display = "none";
      this.textContent = this.textContent.replace("−", "+");
    } else {
      answer.style.display = "block";
      this.textContent = this.textContent.replace("+", "−");
    }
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
