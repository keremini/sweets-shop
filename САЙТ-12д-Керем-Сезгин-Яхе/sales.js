const canvas = document.getElementById("salesChart");
const ctx = canvas.getContext("2d");

// Increase resolution for high-quality rendering
canvas.width = 1200; /* Double resolution */
canvas.height = 700;
canvas.style.width = "600px"; /* Maintain UI size */
canvas.style.height = "350px"; 

const salesChart = new Chart(ctx, {
  type: "line",
  data: {
    labels: ["Ян", "Фев", "Март", "Апр", "Май", "Юни", "Юли", "Авг", "Сеп", "Окт", "Ное", "Дек"],
    datasets: [{
      label: "Продажби (лв.)",
      data: [500, 700, 850, 1200, 1500, 1900, 2400, 3000, 3500, 4200, 5000, 6000],
      borderColor: "#ff3366",
      backgroundColor: "rgba(255, 51, 102, 0.2)",
      borderWidth: 4, /* Thicker line for better visibility */
      pointBackgroundColor: "#ff0033",
      pointRadius: 5, /* Larger data points */
      tension: 0.3 /* Smooth curve */
    }]
  },
  options: {
    responsive: false, /* Keep fixed size */
    maintainAspectRatio: false, /* Prevent distortion */
    animation: {
      duration: 1200, /* Smoother animation */
      easing: "easeOutQuart"
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: "Приходи (лв.)",
          color: "#ff5e5b",
          font: { size: 16, weight: "bold" }
        }
      },
      x: {
        title: {
          display: true,
          text: "Месеци",
          color: "#ff5e5b",
          font: { size: 16, weight: "bold" }
        }
      }
    }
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
