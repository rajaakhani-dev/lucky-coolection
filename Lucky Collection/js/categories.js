// ==================================================
// CATEGORIES / SHOP PAGE
// ==================================================


// ==================================================
// PRODUCTS
// ==================================================

const products = [

    {
        id: 1,
        name: "Elegant Pink Dress",
        category: "women",
        price: 2499,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80",
        description: "Elegant and stylish dress for everyday wear.",
        badge: "New"
    },

    {
        id: 2,
        name: "Classic Handbag",
        category: "accessories",
        price: 1899,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80",
        description: "Stylish handbag with a modern look.",
        badge: "Popular"
    },

    {
        id: 3,
        name: "Beauty Essentials",
        category: "beauty",
        price: 1299,
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80",
        description: "Essential beauty products for your daily routine.",
        badge: "New"
    },

    {
        id: 4,
        name: "Men Casual Shirt",
        category: "men",
        price: 1799,
        image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80",
        description: "Comfortable casual shirt with a clean style.",
        badge: "Sale"
    },

    {
        id: 5,
        name: "Women's Fashion Bag",
        category: "women",
        price: 2199,
        image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=600&q=80",
        description: "Beautiful bag designed for modern fashion.",
        badge: "Popular"
    },

    {
        id: 6,
        name: "Premium Sunglasses",
        category: "accessories",
        price: 999,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80",
        description: "Modern sunglasses for a stylish everyday look.",
        badge: "New"
    }

];


// ==================================================
// ELEMENTS
// ==================================================

const productGrid =
    document.querySelector("#productGrid");

const noProducts =
    document.querySelector("#noProducts");

const searchInput =
    document.querySelector("#productSearch");

const searchBtn =
    document.querySelector("#searchBtn");

const sortProducts =
    document.querySelector("#sortProducts");

const categoryButtons =
    document.querySelectorAll(".category-filter");


// ==================================================
// CURRENT CATEGORY
// ==================================================

let currentCategory = "all";


// ==================================================
// DISPLAY PRODUCTS
// ==================================================

function displayProducts(productList) {

    productGrid.innerHTML = "";

    if (productList.length === 0) {

        noProducts.classList.add("show");

        return;
    }

    noProducts.classList.remove("show");


    productList.forEach(product => {

        const productCard =
            document.createElement("div");

        productCard.classList.add("product-card");


        productCard.innerHTML = `

            <div class="product-image">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <span class="product-badge">
                    ${product.badge}
                </span>

            </div>


            <div class="product-info">

                <p class="product-category">
                    ${product.category}
                </p>

                <h3>
                    ${product.name}
                </h3>

                <p class="product-description">
                    ${product.description}
                </p>


                <div class="product-bottom">

                    <span class="product-price">
                        Rs. ${product.price.toLocaleString()}
                    </span>

                    <button
                        class="add-cart-btn"
                        data-id="${product.id}">
                        Add to Cart
                    </button>

                </div>

            </div>

        `;


        productGrid.appendChild(productCard);

    });


    // Add Cart Buttons

    const cartButtons =
        document.querySelectorAll(".add-cart-btn");


    cartButtons.forEach(button => {

        button.addEventListener("click", () => {

            const productId =
                Number(button.dataset.id);

            addToCart(productId);

        });

    });

}


// ==================================================
// FILTER PRODUCTS
// ==================================================

function filterProducts() {

    const searchValue =
        searchInput.value
            .toLowerCase()
            .trim();


    let filteredProducts =
        products.filter(product => {

            const matchCategory =
                currentCategory === "all" ||
                product.category === currentCategory;


            const matchSearch =
                product.name
                    .toLowerCase()
                    .includes(searchValue);


            return matchCategory && matchSearch;

        });


    // SORT

    const sortValue =
        sortProducts.value;


    if (sortValue === "low") {

        filteredProducts.sort(
            (a, b) => a.price - b.price
        );

    }


    else if (sortValue === "high") {

        filteredProducts.sort(
            (a, b) => b.price - a.price
        );

    }


    else if (sortValue === "name") {

        filteredProducts.sort(
            (a, b) =>
                a.name.localeCompare(b.name)
        );

    }


    displayProducts(filteredProducts);

}


// ==================================================
// CATEGORY FILTER
// ==================================================

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn => {

            btn.classList.remove("active");

        });


        button.classList.add("active");


        currentCategory =
            button.dataset.category;


        filterProducts();

    });

});


// ==================================================
// SEARCH
// ==================================================

searchInput.addEventListener(
    "input",
    filterProducts
);


searchBtn.addEventListener(
    "click",
    filterProducts
);


// ==================================================
// SORT
// ==================================================

sortProducts.addEventListener(
    "change",
    filterProducts
);


// ==================================================
// ADD TO CART
// ==================================================

function addToCart(productId) {

    let cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];


    const product =
        products.find(
            item => item.id === productId
        );


    if (!product) {
        return;
    }


    const existingProduct =
        cart.find(
            item => item.id === productId
        );


    if (existingProduct) {

        existingProduct.quantity += 1;

    }

    else {

        cart.push({

            id: product.id,

            name: product.name,

            price: product.price,

            image: product.image,

            quantity: 1

        });

    }


    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    alert(
        `${product.name} added to cart!`
    );

}


// ==================================================
// INITIAL PRODUCTS
// ==================================================

displayProducts(products);