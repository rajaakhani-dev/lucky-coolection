// ==========================================
// SHOP PRODUCTS
// ==========================================

const products = [

    {
        id: 1,
        name: "Stylish Dress",
        category: "Fashion",
        price: 2499,
        image: "assets/images/product-1.jpg",
        rating: 5
    },

    {
        id: 2,
        name: "Beauty Collection",
        category: "Beauty",
        price: 1799,
        image: "assets/images/product-2.jpg",
        rating: 5
    },

    {
        id: 3,
        name: "Premium Hand Bag",
        category: "Accessories",
        price: 3499,
        image: "assets/images/product-3.jpg",
        rating: 5
    },

    {
        id: 4,
        name: "Premium Lifestyle Item",
        category: "Lifestyle",
        price: 2999,
        image: "assets/images/product-4.jpg",
        rating: 5
    }

];


// ==========================================
// PRODUCT GRID
// ==========================================

const productGrid =
    document.querySelector(".shop-product-grid");


// ==========================================
// DISPLAY PRODUCTS
// ==========================================

function displayProducts(productList) {

    // Agar Shop page par product grid nahi hai
    if (!productGrid) {
        return;
    }


    // Purane products remove
    productGrid.innerHTML = "";


    // Products loop
    productList.forEach(function(product) {

        // ==========================================
        // CREATE CARD
        // ==========================================

        const card =
            document.createElement("div");


        card.classList.add(
            "product-card"
        );


        // ==========================================
        // PRODUCT HTML
        // ==========================================

        card.innerHTML = `

            <div class="product-image">

                <button
                    class="wishlist-btn"
                    type="button">

                    ♡

                </button>


                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

            </div>


            <div class="product-info">

                <p class="product-category">
                    ${product.category}
                </p>


                <h3>
                    ${product.name}
                </h3>


                <div class="product-rating">
                    ⭐⭐⭐⭐⭐
                </div>


                <div class="product-bottom">

                    <strong>
                        Rs. ${product.price}
                    </strong>


                    <button
                        class="add-cart-btn"
                        type="button"
                        data-id="${product.id}">

                        Add to Cart

                    </button>

                </div>

            </div>

        `;


        // ==========================================
        // ADD TO CART
        // ==========================================

        const addCartBtn =
            card.querySelector(
                ".add-cart-btn"
            );


        addCartBtn.addEventListener(
            "click",
            function(event) {

                // Card click ko rokna
                event.stopPropagation();


                // Existing cart get karo
                let cart =
                    JSON.parse(
                        localStorage.getItem("cart")
                    ) || [];


                // Check karo product already cart mein hai
                const existingProduct =
                    cart.find(function(item) {

                        return item.id === product.id;

                    });


                // Agar product already hai
                if (existingProduct) {

                    existingProduct.quantity++;

                }

                // Agar product new hai
                else {

                    cart.push({

                        id: product.id,

                        name: product.name,

                        price: product.price,

                        image: product.image,

                        quantity: 1

                    });

                }


                // Cart save karo
                localStorage.setItem(
                    "cart",
                    JSON.stringify(cart)
                );


                // Success message
                alert(
                    product.name +
                    " added to cart!"
                );

            }
        );


        // ==========================================
        // WISHLIST BUTTON
        // ==========================================

        const wishlistBtn =
            card.querySelector(
                ".wishlist-btn"
            );


        wishlistBtn.addEventListener(
            "click",
            function(event) {

                event.stopPropagation();

                alert(
                    product.name +
                    " added to wishlist!"
                );

            }
        );


        // ==========================================
        // PRODUCT CARD CLICK
        // ==========================================

        card.addEventListener(
            "click",
            function() {

                window.location.href =
                    "product.html?id=" +
                    product.id;

            }
        );


        // ==========================================
        // ADD CARD TO GRID
        // ==========================================

        productGrid.appendChild(card);

    });

}


// ==========================================
// SHOW PRODUCTS
// ==========================================

displayProducts(products);


// ==========================================
// CATEGORY AND PRICE FILTER
// ==========================================

const categoryFilters = document.querySelectorAll(".category-filter");
const priceFilters = document.querySelectorAll(".price-filter");


// ==========================================
// FILTER PRODUCTS
// ==========================================

function filterProducts() {

    // Selected categories
    const selectedCategories = Array.from(categoryFilters)
        .filter(function(checkbox) {
            return checkbox.checked;
        })
        .map(function(checkbox) {
            return checkbox.value;
        });


    // Selected prices
    const selectedPrices = Array.from(priceFilters)
        .filter(function(checkbox) {
            return checkbox.checked;
        })
        .map(function(checkbox) {
            return checkbox.value;
        });


    // Filter products
    const filteredProducts = products.filter(function(product) {

        // Category check
        const categoryMatch =
            selectedCategories.length === 0 ||
            selectedCategories.includes(product.category);


        // Price check
        const priceMatch =
            selectedPrices.length === 0 ||
            selectedPrices.some(function(price) {

                if (price === "under-1000") {
                    return product.price < 1000;
                }

                if (price === "1000-3000") {
                    return product.price >= 1000 &&
                           product.price <= 3000;
                }

                if (price === "3000-5000") {
                    return product.price > 3000 &&
                           product.price <= 5000;
                }

                if (price === "above-5000") {
                    return product.price > 5000;
                }

                return false;
            });


        return categoryMatch && priceMatch;

    });


    // Show filtered products
    displayProducts(filteredProducts);

}


// ==========================================
// CATEGORY EVENTS
// ==========================================

categoryFilters.forEach(function(checkbox) {

    checkbox.addEventListener("change", filterProducts);

});


// ==========================================
// PRICE EVENTS
// ==========================================

priceFilters.forEach(function(checkbox) {

    checkbox.addEventListener("change", filterProducts);

});
