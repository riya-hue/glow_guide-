document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menu-toggle"); // If you add hamburger menu

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      navbar.classList.toggle("active");
    });
  }

  // Add to cart button click handler
  const cartButtons = document.querySelectorAll(".pro a");

  cartButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const productDiv = btn.closest(".pro");
      const productName = productDiv.querySelector(".des h5").innerText;
      const productPrice = productDiv.querySelector(".des h4").innerText;
      alert(`Added to cart: ${productName} - ${productPrice}`);
      console.log(`Product added: ${productName}, Price: ${productPrice}`);
      // Add actual cart logic here if desired
    });
  });

  // Buy Now button handler (fixed id)
  const buyNowBtn = document.getElementById("buy-now-btn");
  if (buyNowBtn) {
    buyNowBtn.addEventListener("click", () => {
      window.location.href = "shop.html";
    });
  }

  // Smooth scroll for internal anchor links (optional)
  const navLinks = document.querySelectorAll("nav ul li a[href^='#']");
  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href").substring(1);
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Fade-out animation on internal page navigation
  document.body.style.opacity = "1"; // Ensure visible on load

  document.querySelectorAll("a[href]").forEach(anchor => {
    anchor.addEventListener("click", e => {
      const href = anchor.getAttribute("href");
      // Only fade out for internal links (not external or anchor jump)
      if (href && !href.startsWith("http") && !href.startsWith("#")) {
        e.preventDefault();
        document.body.classList.add("fade-out");
        setTimeout(() => {
          window.location = href;
        }, 500); // Match CSS transition duration
      }
    });
  });
});
