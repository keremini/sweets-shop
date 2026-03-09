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


// Ensure the script runs only after the page is fully loaded
document.addEventListener("DOMContentLoaded", function () {
  // Retrieve product details from URL
  const urlParams = new URLSearchParams(window.location.search);
  const productName = urlParams.get("name");
  const productPrice = parseFloat(urlParams.get("price").replace(",", "."));
  const productImage = urlParams.get("image");
  let quantity = parseInt(urlParams.get("quantity")) || 1;

  // Ensure elements exist before modifying them
  const productNameElement = document.getElementById("product-name");
  const productImageElement = document.getElementById("product-image");
  const quantityDisplayElement = document.getElementById("quantity-display");
  const priceElement = document.getElementById("product-price");

  if (!productNameElement || !productImageElement || !priceElement) {
    console.error("One or more elements not found on the page.");
    return;
  }

  // Set product details on the page
  productNameElement.textContent = productName;
  productImageElement.src = productImage;
  quantityDisplayElement.textContent = quantity;

  // Calculate correct total price
  let basePrice = productPrice * quantity;
  let finalPrice = basePrice;

  // Function to update displayed price
  function updatePrice(price) {
    priceElement.innerHTML = `<strong>${price.toFixed(2).replace(".", ",")} лв.</strong>`;
  }

  // Set the initial price
  updatePrice(finalPrice);

  // Payment Form Submission - Show Thank You Message and Redirect
  document.getElementById("paymentForm").addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent default form submission


     // Get form values
     const cardName = document.getElementById("card-name").value.trim();
     const cardNumber = document.getElementById("card-number").value.trim();
     const expiry = document.getElementById("expiry").value.trim();
     const cvv = document.getElementById("cvv").value.trim();
     let errorMessage = "";
 
     // Validate Name (No numbers allowed)
     if (!/^[a-zA-Zа-яА-Я\s]+$/.test(cardName) || cardName.length < 3) {
       errorMessage += "Името трябва да съдържа само букви и да бъде поне 3 символа.\n";
     }
 
     // Validate Card Number (16 digits, no letters or symbols)
     if (!/^\d{16}$/.test(cardNumber)) {
       errorMessage += "Номерът на картата трябва да съдържа точно 16 цифри (без букви или символи).\n";
     }
 
     // Validate Expiry Date (MM/YY format, exactly 5 characters, only numbers)
     if (!/^\d{2}\/\d{2}$/.test(expiry)) {
       errorMessage += "Валидността трябва да бъде в правилен формат MM/YY.\n";
     }
 
     // Validate CVV (Exactly 3 digits, only numbers)
     if (!/^\d{3}$/.test(cvv)) {
       errorMessage += "CVV трябва да съдържа точно 3 цифри.\n";
     }
 
     // Show error message if validation fails
     if (errorMessage) {
       alert(errorMessage);
       return;
     }
 

    // Show pop-up message
    alert("Благодарим ви за покупката! Очаквайте потвърждение по имейл.");

    // Ensure the pop-up is processed before redirecting
    setTimeout(() => {
      window.location.href = "index.html"; // Redirect to homepage
    }, 500); // Delay redirection slightly to ensure the alert is seen
  });
});




// Quantity Selector Logic
document.querySelector(".decrease").addEventListener("click", () => {
  if (quantity > 1) {
    quantity--;
    quantityInput.value = quantity;
    updatePrice();
  }
});

document.querySelector(".increase").addEventListener("click", () => {
  quantity++;
  quantityInput.value = quantity;
  updatePrice();
});


// Payment Validation
document.getElementById("paymentForm").addEventListener("submit", function (event) {
  const cardName = document.getElementById("card-name").value.trim();
  const cardNumber = document.getElementById("card-number").value.trim();
  const expiry = document.getElementById("expiry").value.trim();
  const cvv = document.getElementById("cvv").value.trim();
  let errorMessage = "";

  if (cardName.length < 3) {
    errorMessage += "Името трябва да съдържа поне 3 символа.\n";
  }

  if (!/^\d{4} \d{4} \d{4} \d{4}$/.test(cardNumber)) {
    errorMessage += "Моля, въведете валиден номер на карта (**** **** **** ****).\n";
  }

  if (!/^\d{2}\/\d{2}$/.test(expiry)) {
    errorMessage += "Моля, въведете валиден срок на валидност (MM/YY).\n";
  }

  if (!/^\d{3}$/.test(cvv)) {
    errorMessage += "Моля, въведете валиден CVV (3 цифри).\n";
  }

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
