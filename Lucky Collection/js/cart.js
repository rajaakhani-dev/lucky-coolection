// ==========================================
// CART
// ==========================================


// ==========================================
// GET CART
// ==========================================

let cart =
    JSON.parse(localStorage.getItem("cart")) || [];


// ==========================================
// ELEMENTS
// ==========================================

const cartItems =
    document.querySelector("#cartItems");

const cartSubtotal =
    document.querySelector("#cartSubtotal");

const cartDelivery =
    document.querySelector("#cartDelivery");

const cartTotal =
    document.querySelector("#cartTotal");

const cartCount =
    document.querySelector("#cartCount");

const checkoutBtn =
    document.querySelector("#checkoutBtn");


// ==========================================
// DISPLAY CART
// ==========================================

function displayCart() {

    if (!cartItems) {
        return;
    }


    cartItems.innerHTML = "";


    // ==========================================
    // EMPTY CART
    // ==========================================

    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <div class="empty-cart-icon">
                    🛒
                </div>

                <h2>
                    Your cart is empty
                </h2>

                <p>
                    You haven't added any products yet.
                </p>

                <a
                    href="shop.html"
                    class="continue-shopping-btn">

                    Start Shopping

                </a>

            </div>

        `;


        updateSummary();

        return;
    }


    // ==========================================
    // CART PRODUCTS
    // ==========================================

    cart.forEach(function(item) {

        const cartCard =
            document.createElement("div");


        cartCard.classList.add(
            "cart-product"
        );


        cartCard.innerHTML = `

            <div class="cart-product-image">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                >

            </div>


            <div class="cart-product-info">

                <p>
                    Product
                </p>

                <h3>
                    ${item.name}
                </h3>

                <strong>
                    Rs. ${item.price}
                </strong>


                <div class="cart-product-actions">


                    <div class="cart-quantity">

                        <button
                            class="decrease-btn"
                            data-id="${item.id}">

                            −

                        </button>


                        <span>
                            ${item.quantity}
                        </span>


                        <button
                            class="increase-btn"
                            data-id="${item.id}">

                            +

                        </button>

                    </div>


                    <button
                        class="remove-btn"
                        data-id="${item.id}">

                        Remove

                    </button>

                </div>

            </div>

        `;


        cartItems.appendChild(cartCard);

    });


    updateSummary();

}


// ==========================================
// UPDATE SUMMARY
// ==========================================

function updateSummary() {

    let subtotal = 0;

    let totalItems = 0;


    cart.forEach(function(item) {

        subtotal +=
            item.price * item.quantity;

        totalItems +=
            item.quantity;

    });


    const delivery =
        cart.length > 0 ? 200 : 0;


    const total =
        subtotal + delivery;


    if (cartSubtotal) {

        cartSubtotal.textContent =
            "Rs. " + subtotal;

    }


    if (cartDelivery) {

        cartDelivery.textContent =
            "Rs. " + delivery;

    }


    if (cartTotal) {

        cartTotal.textContent =
            "Rs. " + total;

    }


    if (cartCount) {

        cartCount.textContent =
            totalItems;

    }

}


// ==========================================
// CART CLICK EVENTS
// ==========================================

if (cartItems) {

    cartItems.addEventListener(
        "click",
        function(event) {

            const id =
                Number(
                    event.target.dataset.id
                );


            // ==================================
            // INCREASE
            // ==================================

            if (
                event.target.classList.contains(
                    "increase-btn"
                )
            ) {

                const item =
                    cart.find(function(product) {

                        return product.id === id;

                    });


                if (item) {

                    item.quantity++;

                }

            }


            // ==================================
            // DECREASE
            // ==================================

            if (
                event.target.classList.contains(
                    "decrease-btn"
                )
            ) {

                const item =
                    cart.find(function(product) {

                        return product.id === id;

                    });


                if (item && item.quantity > 1) {

                    item.quantity--;

                }

            }


            // ==================================
            // REMOVE
            // ==================================

            if (
                event.target.classList.contains(
                    "remove-btn"
                )
            ) {

                cart =
                    cart.filter(function(product) {

                        return product.id !== id;

                    });

            }


            // ==================================
            // SAVE CART
            // ==========================================

            localStorage.setItem(
                "cart",
                JSON.stringify(cart)
            );


            // ==================================
            // REFRESH CART
            // ==========================================

            displayCart();

        }
    );

}


// ==========================================
// CHECKOUT BUTTON
// ==========================================

if (checkoutBtn) {

    checkoutBtn.addEventListener(
        "click",
        function() {

            // Cart empty check

            if (cart.length === 0) {

                alert(
                    "Your cart is empty."
                );

                return;
            }


            // Go to checkout

            window.location.href =
                "checkout.html";

        }
    );

}


// ==========================================
// INITIAL LOAD
// ==========================================

displayCart();