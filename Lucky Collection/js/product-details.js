// ==========================================
// PRODUCT DETAILS
// ==========================================

const productImage =
    document.querySelector("#productImage");

const productName =
    document.querySelector("#productName");

const productCategory =
    document.querySelector("#productCategory");

const productPrice =
    document.querySelector("#productPrice");

const productRating =
    document.querySelector("#productRating");

const productDescription =
    document.querySelector("#productDescription");


// ==========================================
// GET PRODUCT ID FROM URL
// ==========================================

const urlParams =
    new URLSearchParams(window.location.search);

const productId =
    Number(urlParams.get("id"));


// ==========================================
// FIND PRODUCT
// ==========================================

const product =
    products.find(function(item) {

        return item.id === productId;

    });


// ==========================================
// DISPLAY PRODUCT
// ==========================================

if (product) {

    productImage.src = product.image;

    productImage.alt = product.name;

    productName.textContent =
        product.name;

    productCategory.textContent =
        product.category;

    productPrice.textContent =
        "Rs. " + product.price;

    productRating.textContent =
        "⭐⭐⭐⭐⭐";

    productDescription.textContent =
        "Premium quality " +
        product.name +
        " from Lucky Styles. " +
        "Perfect choice for your style and everyday needs.";

}


// ==========================================
// QUANTITY
// ==========================================

let quantity = 1;

const quantityDisplay =
    document.querySelector("#quantity");

const decreaseQty =
    document.querySelector("#decreaseQty");

const increaseQty =
    document.querySelector("#increaseQty");


increaseQty.addEventListener("click", function() {

    quantity++;

    quantityDisplay.textContent =
        quantity;

});


decreaseQty.addEventListener("click", function() {

    if (quantity > 1) {

        quantity--;

        quantityDisplay.textContent =
            quantity;

    }

});