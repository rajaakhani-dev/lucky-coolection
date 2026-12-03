// ==================================================
// CHECKOUT
// ==================================================


// ==================================================
// GET CART FROM LOCAL STORAGE
// ==================================================

let cart =
    JSON.parse(localStorage.getItem("cart")) || [];


// ==================================================
// ELEMENTS
// ==================================================

const checkoutForm =
    document.querySelector("#checkoutForm");

const checkoutItems =
    document.querySelector("#checkoutItems");

const checkoutSubtotal =
    document.querySelector("#checkoutSubtotal");

const checkoutDelivery =
    document.querySelector("#checkoutDelivery");

const checkoutTotal =
    document.querySelector("#checkoutTotal");

const cartCount =
    document.querySelector("#cartCount");

const bankDetails =
    document.querySelector("#bankDetails");

const onlineDetails =
    document.querySelector("#onlineDetails");


// ==================================================
// DELIVERY CHARGE
// ==================================================

const deliveryCharge = 200;


// ==================================================
// UPDATE CART COUNT
// ==================================================

function updateCartCount() {

    if (!cartCount) return;

    let count = 0;

    cart.forEach(function(item) {

        count += Number(item.quantity);

    });

    cartCount.textContent = count;
}


// ==================================================
// DISPLAY CHECKOUT ITEMS
// ==================================================

function displayCheckoutItems() {

    if (!checkoutItems) return;

    checkoutItems.innerHTML = "";


    // Cart empty
    if (cart.length === 0) {

        checkoutItems.innerHTML = `
            <p class="empty-cart">
                Your cart is empty.
            </p>
        `;

        return;
    }


    // Display products
    cart.forEach(function(item) {

        const price =
            Number(item.price);

        const quantity =
            Number(item.quantity);

        const itemTotal =
            price * quantity;


        const checkoutItem =
            document.createElement("div");

        checkoutItem.classList.add(
            "checkout-item"
        );


        checkoutItem.innerHTML = `

            <img
                src="${item.image}"
                alt="${item.name}"
            >

            <div class="checkout-item-info">

                <h4>
                    ${item.name}
                </h4>

                <p>
                    Qty: ${quantity}
                </p>

            </div>

            <strong class="checkout-item-price">

                Rs. ${itemTotal.toLocaleString()}

            </strong>

        `;


        checkoutItems.appendChild(
            checkoutItem
        );

    });
}


// ==================================================
// CALCULATE TOTAL
// ==================================================

function calculateCheckoutTotal() {

    let subtotal = 0;


    cart.forEach(function(item) {

        const price =
            Number(item.price);

        const quantity =
            Number(item.quantity);

        subtotal += price * quantity;

    });


    let delivery = 0;


    if (cart.length > 0) {

        delivery = deliveryCharge;

    }


    const total =
        subtotal + delivery;


    // Show subtotal
    if (checkoutSubtotal) {

        checkoutSubtotal.textContent =
            `Rs. ${subtotal.toLocaleString()}`;

    }


    // Show delivery
    if (checkoutDelivery) {

        checkoutDelivery.textContent =
            `Rs. ${delivery.toLocaleString()}`;

    }


    // Show total
    if (checkoutTotal) {

        checkoutTotal.textContent =
            `Rs. ${total.toLocaleString()}`;

    }


    return {

        subtotal: subtotal,

        delivery: delivery,

        total: total

    };

}


// ==================================================
// PAYMENT METHOD
// ==================================================

function handlePaymentMethod() {

    const selectedPayment =
        document.querySelector(
            'input[name="paymentMethod"]:checked'
        );


    if (!selectedPayment) return;


    const paymentMethod =
        selectedPayment.value;


    // Hide both
    if (bankDetails) {

        bankDetails.style.display =
            "none";

    }


    if (onlineDetails) {

        onlineDetails.style.display =
            "none";

    }


    // Bank transfer
    if (
        paymentMethod === "bank" &&
        bankDetails
    ) {

        bankDetails.style.display =
            "block";

    }


    // Easypaisa / JazzCash
    if (
        paymentMethod === "online" &&
        onlineDetails
    ) {

        onlineDetails.style.display =
            "block";

    }

}


// ==================================================
// PAYMENT RADIO BUTTONS
// ==================================================

const paymentOptions =
    document.querySelectorAll(
        'input[name="paymentMethod"]'
    );


paymentOptions.forEach(function(option) {

    option.addEventListener(
        "change",
        handlePaymentMethod
    );

});


// ==================================================
// PLACE ORDER
// ==================================================

if (checkoutForm) {

    checkoutForm.addEventListener(
        "submit",
        function(event) {

            // Stop page reload
            event.preventDefault();


            // ==========================================
            // CHECK CART
            // ==========================================

            if (cart.length === 0) {

                alert(
                    "Your cart is empty. Please add a product first."
                );

                window.location.href =
                    "shop.html";

                return;

            }


            // ==========================================
            // GET CUSTOMER DATA
            // ==========================================

            const firstName =
                document
                    .querySelector("#firstName")
                    .value
                    .trim();


            const lastName =
                document
                    .querySelector("#lastName")
                    .value
                    .trim();


            const email =
                document
                    .querySelector("#email")
                    .value
                    .trim();


            const phone =
                document
                    .querySelector("#phone")
                    .value
                    .trim();


            // ==========================================
            // GET ADDRESS
            // ==========================================

            const address =
                document
                    .querySelector("#address")
                    .value
                    .trim();


            const city =
                document
                    .querySelector("#city")
                    .value
                    .trim();


            const postalCode =
                document
                    .querySelector("#postalCode")
                    .value
                    .trim();


            
/* =========================================
   LUCKY STYLES - PAYMENT METHOD LOGIC
========================================= */

// 1. Get payment radio buttons
const paymentMethods = document.querySelectorAll(
    'input[name="paymentMethod"]'
);

// 2. Get payment detail panels
const bankDetails = document.getElementById("bankDetails");

const easypaisaDetails = document.getElementById(
    "easypaisaDetails"
);

const jazzcashDetails = document.getElementById(
    "jazzcashDetails"
);

const sadapayDetails = document.getElementById(
    "sadapayDetails"
);

// 3. Get payment proof section
const paymentProofSection = document.getElementById(
    "paymentProofSection"
);

// 4. Get receipt form fields
const transactionId = document.getElementById(
    "transactionId"
);

const paymentReceipt = document.getElementById(
    "paymentReceipt"
);


// 5. Hide all payment detail panels
function hidePaymentDetails() {
    bankDetails.hidden = true;
    easypaisaDetails.hidden = true;
    jazzcashDetails.hidden = true;
    sadapayDetails.hidden = true;
}


// 6. Update selected payment method
function updatePaymentMethod() {

    const selectedPayment = document.querySelector(
        'input[name="paymentMethod"]:checked'
    );

    // Hide all panels first
    hidePaymentDetails();

    paymentProofSection.hidden = true;

    // If no payment is selected, stop
    if (!selectedPayment) {
        return;
    }

    // Show the matching panel
    if (selectedPayment.value === "cod") {

        // Cash on Delivery:
        // No online payment proof required
        transactionId.required = false;
        paymentReceipt.required = false;

    } else if (selectedPayment.value === "bank") {

        bankDetails.hidden = false;
        paymentProofSection.hidden = false;

        transactionId.required = true;
        paymentReceipt.required = false;

    } else if (selectedPayment.value === "easypaisa") {

        easypaisaDetails.hidden = false;
        paymentProofSection.hidden = false;

        transactionId.required = true;
        paymentReceipt.required = false;

    } else if (selectedPayment.value === "jazzcash") {

        jazzcashDetails.hidden = false;
        paymentProofSection.hidden = false;

        transactionId.required = true;
        paymentReceipt.required = false;

    } else if (selectedPayment.value === "sadapay") {

        sadapayDetails.hidden = false;
        paymentProofSection.hidden = false;

        transactionId.required = true;
        paymentReceipt.required = false;
    }
}


// 7. Listen for payment selection changes
paymentMethods.forEach(function (method) {

    method.addEventListener("change", updatePaymentMethod);

});


// 8. Run when checkout page loads
updatePaymentMethod();

            // ==========================================
            // CALCULATE TOTAL
            // ==========================================

            const totals =
                calculateCheckoutTotal();


            // ==========================================
            // CREATE ORDER ID
            // ==========================================

            const orderId =
                "LS-" + Date.now();


            // ==========================================
            // PAYMENT STATUS
            // ==========================================

            let paymentStatus =
                "Pending";


            if (
                paymentMethod === "bank" ||
                paymentMethod === "online"
            ) {

                paymentStatus =
                    "Awaiting Verification";

            }


            // ==========================================
            // CREATE ORDER
            // ==========================================

            const order = {

                orderId: orderId,

                customer: {

                    firstName: firstName,

                    lastName: lastName,

                    email: email,

                    phone: phone

                },

                address: {

                    address: address,

                    city: city,

                    postalCode: postalCode

                },

                products: cart,

                subtotal: totals.subtotal,

                delivery: totals.delivery,

                total: totals.total,

                paymentMethod: paymentMethod,

                paymentStatus: paymentStatus,

                status: "Pending",

                date:
                    new Date().toISOString()

            };


            // ==========================================
            // GET OLD ORDERS
            // ==========================================

            let orders =
                JSON.parse(
                    localStorage.getItem("orders")
                ) || [];


            // ==========================================
            // ADD NEW ORDER
            // ==========================================

            orders.push(order);


            // ==========================================
            // SAVE ORDERS
            // ==========================================

            localStorage.setItem(
                "orders",
                JSON.stringify(orders)
            );


            // ==========================================
            // CLEAR CART
            // ==========================================

            localStorage.removeItem(
                "cart"
            );


            // ==========================================
            // SUCCESS MESSAGE
            // ==========================================

            alert(
                "Order placed successfully!\n\n" +
                "Order ID: " +
                orderId
            );


            // ==========================================
            // GO TO ORDERS
            // ==========================================

            window.location.href =
                "orders.html";

        }
    );

}


// ==================================================
// INITIAL LOAD
// ==================================================

displayCheckoutItems();

calculateCheckoutTotal();

updateCartCount();

handlePaymentMethod();
