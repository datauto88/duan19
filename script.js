document.addEventListener("DOMContentLoaded", function () {
  // Toggle category scroll on "Sản phẩm" menu click
  const menuProducts = document.getElementById("menu-products");
  const categoryScroll = document.getElementById("category-scroll");
  let categoryVisible = false;

  menuProducts.addEventListener("click", function (e) {
    e.preventDefault();
    categoryVisible = !categoryVisible;
    categoryScroll.style.display = categoryVisible ? "flex" : "none";
  });

  // Banner slider auto play
  const slides = document.querySelectorAll("#banner-slider .banner-slide");
  let currentSlide = 0;
  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
    });
  }
  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }
  setInterval(nextSlide, 3000);

  // Hide category scroll when clicking outside
  document.addEventListener("click", function (e) {
    if (!categoryScroll.contains(e.target) && e.target !== menuProducts) {
      categoryScroll.style.display = "none";
      categoryVisible = false;
    }
  });
});
document.addEventListener("DOMContentLoaded", function () {
  var loginBtn = document.getElementById("login-btn");
  var loginModal = document.getElementById("login-modal");
  var closeLogin = document.getElementById("close-login");
  var loginForm = document.getElementById("login-form");

  if (loginBtn && loginModal && closeLogin && loginForm) {
    loginBtn.onclick = function (e) {
      e.preventDefault();
      loginModal.style.display = "flex";
    };
    closeLogin.onclick = function () {
      loginModal.style.display = "none";
    };
    window.onclick = function (event) {
      if (event.target === loginModal) loginModal.style.display = "none";
    };
    loginForm.onsubmit = function (e) {
      e.preventDefault();
      alert("Đăng nhập thành công!");
      loginModal.style.display = "none";
    };
  }
});
