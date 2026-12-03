// ==================================================
// ORDER DETAILS PAGE
// ==================================================


// ==================================================
// GET ORDER ID FROM URL
// ==================================================

const urlParams =
    new URLSearchParams(window.location.search);

const orderId =
    urlParams.get("id");


// ==================================================
// GET ORDERS FROM LOCAL STORAGE
// ==================================================

let orders =
    JSON.parse(localStorage.getItem("orders")) || [];


// ==================================================
// GET ELEMENTS
// ==================================================

const orderDetailsContainer =
    document.querySelector("#orderDetailsContainer");

const cartCount =
    document.querySelector("#cartCount");


// ==================================================
// UPDATE CART COUNT
// ==================================================

function updateCartCount() {

    if (!cartCount) return;

    const cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    let count = 0;

    cart.forEach(function(item) {

        count += Number(item.quantity);

    });

    cartCount.textContent = count;
}


// ==================================================
// FORMAT DATE
// ==================================================

function formatDate(date) {

    const orderDate =
        new Date(date);

    return orderDate.toLocaleDateString(
        "en-PK",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );
}


// ==================================================
// FIND ORDER
// ==================================================

const order =
    orders.find(function(item) {

        return String(item.orderId) === String(orderId);

    });


// ==================================================
// DISPLAY ORDER
// ==================================================

function displayOrder() {

    if (!orderDetailsContainer) return;


    // ---------- ORDER NOT FOUND ----------

    if (!order) {

        orderDetailsContainer.innerHTML = `
            <div class="order-not-found">

                <h2>Order Not Found</h2>

                <p>
                    Sorry, we couldn't find this order.
                </p>

                <a href="orders.html"
                   class="back-orders-btn">

                    Back to Orders

                </a>

            </div>
        `;

        return;
    }


    // ==================================================
    // PRODUCTS HTML
    // ==================================================

    let productsHTML = "";


    order.products.forEach(function(item) {

        const price =
            Number(item.price);

        const quantity =
            Number(item.quantity);

        const itemTotal =
            price * quantity;


        productsHTML += `

            <div class="detail-product">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                >

                <div class="detail-product-info">

                    <h4>
                        ${item.name}
                    </h4>

                    <p>
                        Quantity: ${quantity}
                    </p>

                    <span>
                        Rs. ${price.toLocaleString()}
                    </span>

                </div>

                <strong class="detail-product-price">

                    Rs. ${itemTotal.toLocaleString()}

                </strong>

            </div>

        `;
    });


    // ==================================================
    // DISPLAY COMPLETE ORDER
    // ==================================================

    orderDetailsContainer.innerHTML = `

        <div class="order-details-card">


            <!-- ORDER HEADER -->

            <div class="order-info-header">

                <div>

                    <h2>
                        Order #${order.orderId}
                    </h2>

                    <p>
                        Placed on ${formatDate(order.date)}
                    </p>

                </div>


                <span class="order-status">

                    ${order.status}

                </span>

            </div>


            <!-- ORDER INFORMATION -->

            <div class="order-info-grid">

                <div class="info-box">

                    <span>Order Date</span>

                    <strong>
                        ${formatDate(order.date)}
                    </strong>

                </div>


                <div class="info-box">

                    <span>Payment Method</span>

                    <strong>
                        ${order.paymentMethod || "Cash on Delivery"}
                    </strong>

                </div>


                <div class="info-box">

                    <span>Order Status</span>

                    <strong>
                        ${order.status}
                    </strong>

                </div>


                <div class="info-box">

                    <span>Total Amount</span>

                    <strong>
                        Rs. ${Number(order.total).toLocaleString()}
                    </strong>

                </div>

            </div>


            <!-- PRODUCTS -->

            <div class="products-title">

                <h3>
                    Order Items
                </h3>

            </div>


            <div class="detail-products">

                ${productsHTML}

            </div>


            <!-- ORDER SUMMARY -->

            <div class="order-summary">

                <div class="summary-row">

                    <span>
                        Subtotal
                    </span>

                    <strong>
                        Rs. ${Number(order.subtotal || order.total).toLocaleString()}
                    </strong>

                </div>


                <div class="summary-row">

                    <span>
                        Delivery
                    </span>

                    <strong>
                        Rs. ${Number(order.delivery || 0).toLocaleString()}
                    </strong>

                </div>


                <div class="summary-total">

                    <span>
                        Total
                    </span>

                    <strong>
                        Rs. ${Number(order.total).toLocaleString()}
                    </strong>

                </div>

            </div>


            <!-- PAYMENT STATUS -->

            <div class="payment-status">

                <span>
                    Payment Status
                </span>

                <strong>
                    ${order.paymentStatus || "Pending"}
                </strong>

            </div>


            <!-- BACK BUTTON -->

            <a href="orders.html"
               class="back-orders-btn">

                ← Back to Orders

            </a>

        </div>

    `;
}


// ==================================================
// RUN
// ==================================================

displayOrder();

updateCartCount();