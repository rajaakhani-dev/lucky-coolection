// ==================================================
// WISHLIST
// ==================================================


// ==================================================
// ELEMENTS
// ==================================================

const wishlistGrid =
    document.querySelector("#wishlistGrid");

const wishlistEmpty =
    document.querySelector("#wishlistEmpty");


// ==================================================
// GET WISHLIST
// ==================================================

let wishlist =
    JSON.parse(
        localStorage.getItem("wishlist")
    ) || [];


// ==================================================
// DISPLAY WISHLIST
// ==================================================

function displayWishlist() {

    wishlistGrid.innerHTML = "";


    // ------------------------------------------
    // EMPTY
    // ------------------------------------------

    if (wishlist.length === 0) {

        wishlistEmpty.classList.add("show");

        return;

    }


    wishlistEmpty.classList.remove("show");


    // ------------------------------------------
    // PRODUCTS
    // ------------------------------------------

    wishlist.forEach(product => {

        const card =
            document.createElement("div");

        card.classList.add("wishlist-card");


        card.innerHTML = `

            <div class="wishlist-image">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >


                <button
                    class="wishlist-remove"
                    data-id="${product.id}"
                    title="Remove from wishlist">

                    ×

                </button>

            </div>


            <div class="wishlist-info">

                <p class="wishlist-category">
                    ${product.category}
                </p>


                <h3>
                    ${product.name}
                </h3>


                <p class="wishlist-description">
                    ${product.description || ""}
                </p>


                <div class="wishlist-bottom">

                    <span class="wishlist-price">
                        Rs. ${Number(product.price).toLocaleString()}
                    </span>


                    <button
                        class="wishlist-cart-btn"
                        data-id="${product.id}">

                        Add to Cart

                    </button>

                </div>

            </div>

        `;


        wishlistGrid.appendChild(card);

    });


    // ==================================================
    // REMOVE BUTTONS
    // ==================================================

    const removeButtons =
        document.querySelectorAll(
            ".wishlist-remove"
        );


    removeButtons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const productId =
                    Number(button.dataset.id);


                wishlist =
                    wishlist.filter(
                        product =>
                            product.id !== productId
                    );


                localStorage.setItem(
                    "wishlist",
                    JSON.stringify(wishlist)
                );


                displayWishlist();

            }
        );

    });


    // ==================================================
    // ADD TO CART BUTTONS
    // ==================================================

    const cartButtons =
        document.querySelectorAll(
            ".wishlist-cart-btn"
        );


    cartButtons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const productId =
                    Number(button.dataset.id);


                const product =
                    wishlist.find(
                        item =>
                            item.id === productId
                    );


                if (!product) {
                    return;
                }


                addToCart(product);

            }
        );

    });

}


// ==================================================
// ADD TO CART
// ==================================================

function addToCart(product) {

    let cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];


    const existingProduct =
        cart.find(
            item =>
                item.id === product.id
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
// INITIAL LOAD
// ==================================================

displayWishlist();