// ==========================================
// LUCKY STYLES - HOMEPAGE JAVASCRIPT
// ==========================================


// ================= CART COUNT =================

let cartCount = 0;

const cartNumber = document.querySelector(".cart-count");

const addCartButtons = document.querySelectorAll(".add-cart-btn");


addCartButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        cartCount++;

        cartNumber.textContent = cartCount;

        alert("Product added to cart!");

    });

});


// ================= WISHLIST =================

const wishlistButtons = document.querySelectorAll(".wishlist-btn");


wishlistButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        button.textContent = "♥";

        alert("Product added to wishlist!");

    });

});


// ================= SEARCH =================

const searchInput = document.querySelector("#searchInput");

const searchBtn = document.querySelector("#searchBtn");


searchBtn.addEventListener("click", function() {

    let searchText = searchInput.value.trim();

    if (searchText === "") {

        alert("Please enter a product name.");

    } else {

        alert("You searched for: " + searchText);

    }

});


// ================= SEARCH WITH ENTER =================

searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        searchBtn.click();

    }

});