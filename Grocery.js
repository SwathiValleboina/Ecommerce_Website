document.addEventListener("DOMContentLoaded", function () {
    // Buttons
    const searchBtn = document.querySelector("#search-btn");
    const cartBtn = document.querySelector("#cart-btn");
    const loginBtn = document.querySelector("#login-btn");
    const menuBtn = document.querySelector("#menu-btn");

    // Elements
    const searchForm = document.querySelector(".search-form");
    const shoppingCart = document.querySelector(".shopping-cart");
    const loginForm = document.querySelector(".login-form");
    const navbar = document.querySelector(".navbar");

    // Search Button
    searchBtn.addEventListener("click", function () {
        searchForm.classList.toggle("active");
        shoppingCart.classList.remove("active");
        loginForm.classList.remove("active");
        navbar.classList.remove("active");
    });

    // Cart Button
    cartBtn.addEventListener("click", function () {
        shoppingCart.classList.toggle("active");
        searchForm.classList.remove("active");
        loginForm.classList.remove("active");
        navbar.classList.remove("active");
    });

    // Login Button
    loginBtn.addEventListener("click", function () {
        loginForm.classList.toggle("active");
        searchForm.classList.remove("active");
        shoppingCart.classList.remove("active");
        navbar.classList.remove("active");
    });

    // Menu Button
    menuBtn.addEventListener("click", function () {
        navbar.classList.toggle("active");
        searchForm.classList.remove("active");
        shoppingCart.classList.remove("active");
        loginForm.classList.remove("active");
    });

    // On Scroll -> close everything
    window.addEventListener("scroll", function () {
        searchForm.classList.remove("active");
        shoppingCart.classList.remove("active");
        loginForm.classList.remove("active");
        navbar.classList.remove("active");
    });

    
});

var swiper = new Swiper(".product-slider", {
  loop: true,
  spaceBetween: 20,
  autoplay: {
    delay: 7500,
    disableOnInteraction: false,
  },
  centeredSlides: true,
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1020: {
      slidesPerView: 3,
    },
  },
});


var swiper = new Swiper(".review-slider", {
  loop: true,
  spaceBetween: 20,
  autoplay: {
    delay: 7500,
    disableOnInteraction: false,
  },
  centeredSlides: true,
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1020: {
      slidesPerView: 3,
    },
  },
});


