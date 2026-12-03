// ==================================================
// ORDERS PAGE
// ==================================================


// ==================================================
// GET ORDERS
// ==================================================

let orders =
    JSON.parse(localStorage.getItem("orders")) || [];


// ==================================================
// ELEMENTS
// ==================================================

const ordersContainer =
    document.querySelector("#ordersContainer");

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
// DISPLAY ORDERS
// ==================================================

function displayOrders() {

    if (!ordersContainer) return;

    ordersContainer.innerHTML = "";


    // ==================================================
    // NO ORDERS
    // ==================================================

    if (orders.length === 0) {

        ordersContainer.innerHTML = `

            <div class="empty-orders">

                <h2>
                    No Orders Yet
                </h2>

                <p>
                    You haven't placed any orders yet.
                </p>

                <a
                    href="shop.html"
                    class="shop-now-btn">

                    Start Shopping

                </a>

            </div>

        `;

        return;
    }


    // ==================================================
    // DISPLAY ORDERS
    // ==================================================

    orders.forEach(function(order) {


        // ==================================================
        // CREATE ORDER CARD
        // ==================================================

        const orderCard =
            document.createElement("div");

        orderCard.classList.add(
            "order-card"
        );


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

                <div class="order-product">

                    <img
                        src="${item.image}"
                        alt="${item.name}"
                    >


                    <div class="order-product-info">

                        <h4>
                            ${item.name}
                        </h4>

                        <p>
                            Qty: ${quantity}
                        </p>

                    </div>


                    <strong class="order-product-price">

                        Rs.
                        ${itemTotal.toLocaleString()}

                    </strong>

                </div>

            `;

        });


        // ==================================================
        // ORDER CARD HTML
        // ==================================================

        orderCard.innerHTML = `

            <!-- ORDER HEADER -->

            <div class="order-header">

                <div class="order-id">

                    <h3>
                        Order #${order.orderId}
                    </h3>

                    <p class="order-date">

                        ${formatDate(order.date)}

                    </p>

                </div>


                <span class="order-status">

                    ${order.status}

                </span>

            </div>


            <!-- PRODUCTS -->

            <div class="order-products">

                ${productsHTML}

            </div>


            <!-- ORDER FOOTER -->

            <div class="order-footer">

                <div class="order-total">

                    <span>
                        Total Amount
                    </span>

                    <strong>
                        Rs.
                        ${Number(order.total).toLocaleString()}
                    </strong>

                </div>


                <a
                    href="order-details.html?id=${order.orderId}"
                    class="view-order-btn">

                    View Details

                </a>

            </div>

        `;


        // ==================================================
        // ADD CARD TO PAGE
        // ==================================================

        ordersContainer.appendChild(
            orderCard
        );

    });

}


// ==================================================
// RUN FUNCTIONS
// ==================================================

displayOrders();

updateCartCount();