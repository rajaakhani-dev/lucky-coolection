
/* =====================================================
   LUCKY STYLES - ORDERS MANAGEMENT
   File: js/orders.js
   Storage: localStorage (temporary demo)
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    const STORAGE_KEY = "luckyStylesAdminOrders";
    const $ = selector => document.querySelector(selector);

    const ORDER_STATUSES = [
        "Pending",
        "Confirmed",
        "Processing",
        "Packed",
        "Shipped",
        "Out for Delivery",
        "Delivered",
        "Cancelled",
        "Returned"
    ];

    const PAYMENT_STATUSES = [
        "Pending",
        "Paid",
        "Failed",
        "Refunded"
    ];

    const demoOrders = [
        {
            id: "LS-1001",
            customer: "Ayesha Khan",
            email: "ayesha@example.com",
            phone: "03001234567",
            date: "2026-10-10",
            total: 2499,
            paymentMethod: "Cash on Delivery",
            paymentStatus: "Pending",
            status: "Pending",
            address: "Karachi, Pakistan",
            items: [
                { name: "Stylish Dress", quantity: 1, price: 2499 }
            ]
        },
        {
            id: "LS-1002",
            customer: "Fatima Ali",
            email: "fatima@example.com",
            phone: "03012345678",
            date: "2026-10-09",
            total: 5298,
            paymentMethod: "Easypaisa",
            paymentStatus: "Paid",
            status: "Processing",
            address: "Hyderabad, Pakistan",
            items: [
                { name: "Beauty Collection", quantity: 1, price: 1799 },
                { name: "Premium Hand Bag", quantity: 1, price: 3499 }
            ]
        },
        {
            id: "LS-1003",
            customer: "Sara Ahmed",
            email: "sara@example.com",
            phone: "03023456789",
            date: "2026-10-08",
            total: 3499,
            paymentMethod: "Bank Transfer",
            paymentStatus: "Paid",
            status: "Delivered",
            address: "Lahore, Pakistan",
            items: [
                { name: "Premium Hand Bag", quantity: 1, price: 3499 }
            ]
        },
        {
            id: "LS-1004",
            customer: "Zainab Noor",
            email: "zainab@example.com",
            phone: "03034567890",
            date: "2026-10-07",
            total: 2999,
            paymentMethod: "Cash on Delivery",
            paymentStatus: "Pending",
            status: "Confirmed",
            address: "Islamabad, Pakistan",
            items: [
                { name: "Premium Lifestyle Item", quantity: 1, price: 2999 }
            ]
        },
        {
            id: "LS-1005",
            customer: "Hira Malik",
            email: "hira@example.com",
            phone: "03045678901",
            date: "2026-10-06",
            total: 1799,
            paymentMethod: "JazzCash",
            paymentStatus: "Paid",
            status: "Shipped",
            address: "Multan, Pakistan",
            items: [
                { name: "Beauty Collection", quantity: 1, price: 1799 }
            ]
        }
    ];

    // -------------------------------------------------
    // LOAD AND SAVE
    // -------------------------------------------------

    function loadOrders() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);

            if (saved !== null) {
                const parsed = JSON.parse(saved);

                if (Array.isArray(parsed)) {
                    return parsed;
                }
            } else {
                localStorage.setItem(
                    STORAGE_KEY,
                    JSON.stringify(demoOrders)
                );

                return demoOrders.map(order => ({
                    ...order,
                    items: order.items.map(item => ({ ...item }))
                }));
            }
        } catch (error) {
            console.error("Could not load orders:", error);
            alert("Orders load nahi huay. Browser storage check karo.");
        }

        return [];
    }

    let orders = loadOrders();
    let selectedOrderId = null;

    function saveOrders() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
            return true;
        } catch (error) {
            console.error("Could not save orders:", error);
            alert("Order save nahi hua. Browser storage check karo.");
            return false;
        }
    }

    // -------------------------------------------------
    // HELPERS
    // -------------------------------------------------

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]);
    }

    function money(value) {
        return "Rs. " + Number(value || 0).toLocaleString("en-PK");
    }

    function formatDate(value) {
        if (!value) return "—";

        const date = new Date(value + "T00:00:00");

        if (Number.isNaN(date.getTime())) {
            return escapeHTML(value);
        }

        return date.toLocaleDateString("en-PK", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    }

    function statusClass(status) {
        return String(status || "")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");
    }

    // -------------------------------------------------
    // STATS
    // -------------------------------------------------

    function renderStats() {
        $("#ordersTotal").textContent = orders.length;

        $("#ordersPending").textContent = orders.filter(
            order => order.status === "Pending"
        ).length;

        $("#ordersProcessing").textContent = orders.filter(
            order => order.status === "Processing"
        ).length;

        $("#ordersDelivered").textContent = orders.filter(
            order => order.status === "Delivered"
        ).length;
    }

    // -------------------------------------------------
    // SEARCH AND FILTER
    // -------------------------------------------------

    function getFilteredOrders() {
        const search = $("#ordersSearch").value.trim().toLowerCase();
        const orderStatus = $("#ordersStatusFilter").value;
        const paymentStatus = $("#ordersPaymentFilter").value;

        return orders.filter(order => {
            const searchableText = [
                order.id,
                order.customer,
                order.email,
                order.phone
            ].join(" ").toLowerCase();

            return searchableText.includes(search)
                && (orderStatus === "All" || order.status === orderStatus)
                && (paymentStatus === "All" ||
                    order.paymentStatus === paymentStatus);
        });
    }

    // -------------------------------------------------
    // RENDER TABLE
    // -------------------------------------------------

    function renderOrders() {
        const filtered = getFilteredOrders();

        $("#ordersTableBody").innerHTML = filtered.map(order => `
            <tr>
                <td>
                    <span class="orders-id">${escapeHTML(order.id)}</span>
                </td>

                <td>
                    <div class="orders-customer">
                        <strong>${escapeHTML(order.customer)}</strong>
                        <small>${escapeHTML(order.email)}</small>
                    </div>
                </td>

                <td class="orders-date">${formatDate(order.date)}</td>

                <td>
                    <strong class="orders-amount">${money(order.total)}</strong>
                </td>

                <td>
                    <span class="orders-badge orders-payment-${statusClass(order.paymentStatus)}">
                        ${escapeHTML(order.paymentStatus)}
                    </span>
                </td>

                <td>
                    <span class="orders-badge orders-status-${statusClass(order.status)}">
                        ${escapeHTML(order.status)}
                    </span>
                </td>

                <td>
                    <div class="orders-actions">
                        <button type="button"
                                class="orders-row-btn"
                                data-action="view"
                                data-id="${escapeHTML(order.id)}">
                            View
                        </button>

                        <button type="button"
                                class="orders-row-btn delete"
                                data-action="delete"
                                data-id="${escapeHTML(order.id)}">
                            Delete
                        </button>
                    </div>
                </td>
            </tr>
        `).join("");

        $("#ordersEmpty").hidden = filtered.length > 0;

        $("#ordersRecordCount").textContent =
            `${filtered.length} order${filtered.length === 1 ? "" : "s"}`;

        $("#ordersShowingText").textContent =
            `Showing ${filtered.length} of ${orders.length} orders`;

        renderStats();
    }

    // -------------------------------------------------
    // ORDER DETAILS
    // -------------------------------------------------

    function showOrderDetails(order) {
        selectedOrderId = order.id;

        const items = Array.isArray(order.items) ? order.items : [];

        const productsHTML = items.length
            ? `<ul class="orders-detail-products">
                ${items.map(item => `
                    <li>
                        ${escapeHTML(item.name)}
                        × ${Number(item.quantity) || 0}
                        — ${money(item.price)}
                    </li>
                `).join("")}
               </ul>`
            : "<p>No product details recorded.</p>";

        $("#ordersDetailsSubtitle").textContent =
            `Order ${order.id}`;

        $("#ordersDetailsContent").innerHTML = `
            <div class="orders-details-grid">

                <section class="orders-detail-card">
                    <h3>Customer Information</h3>

                    <div class="orders-detail-line">
                        <span>Customer</span>
                        <strong>${escapeHTML(order.customer)}</strong>
                    </div>

                    <div class="orders-detail-line">
                        <span>Email</span>
                        <strong>${escapeHTML(order.email)}</strong>
                    </div>

                    <div class="orders-detail-line">
                        <span>Phone</span>
                        <strong>${escapeHTML(order.phone || "—")}</strong>
                    </div>

                    <div class="orders-detail-line">
                        <span>Address</span>
                        <strong>${escapeHTML(order.address || "—")}</strong>
                    </div>
                </section>

                <section class="orders-detail-card">
                    <h3>Order Summary</h3>

                    <div class="orders-detail-line">
                        <span>Order ID</span>
                        <strong>${escapeHTML(order.id)}</strong>
                    </div>

                    <div class="orders-detail-line">
                        <span>Order Date</span>
                        <strong>${formatDate(order.date)}</strong>
                    </div>

                    <div class="orders-detail-line">
                        <span>Total Amount</span>
                        <strong>${money(order.total)}</strong>
                    </div>

                    <div class="orders-detail-line">
                        <span>Payment Method</span>
                        <strong>${escapeHTML(order.paymentMethod || "—")}</strong>
                    </div>

                    <div class="orders-detail-line">
                        <span>Payment Status</span>
                        <strong>${escapeHTML(order.paymentStatus)}</strong>
                    </div>
                </section>

                <section class="orders-detail-card">
                    <h3>Ordered Products</h3>
                    ${productsHTML}
                </section>

                <section class="orders-detail-card">
                    <h3>Update Order</h3>

                    <div class="orders-detail-line">
                        <span>Current Status</span>
                        <strong>${escapeHTML(order.status)}</strong>
                    </div>

                    <div class="orders-detail-actions">
                        <label>
                            Order Status
                            <select id="ordersDetailStatus">
                                ${ORDER_STATUSES.map(status => `
                                    <option value="${escapeHTML(status)}"
                                        ${status === order.status ? "selected" : ""}>
                                        ${escapeHTML(status)}
                                    </option>
                                `).join("")}
                            </select>
                        </label>

                        <button type="button"
                                id="ordersSaveStatusBtn"
                                class="orders-btn orders-btn-light">
                            Save Status
                        </button>
                    </div>

                    <div class="orders-detail-actions">
                        <label>
                            Payment Status
                            <select id="ordersDetailPayment">
                                ${PAYMENT_STATUSES.map(status => `
                                    <option value="${escapeHTML(status)}"
                                        ${status === order.paymentStatus ? "selected" : ""}>
                                        ${escapeHTML(status)}
                                    </option>
                                `).join("")}
                            </select>
                        </label>

                        <button type="button"
                                id="ordersSavePaymentBtn"
                                class="orders-btn orders-btn-light">
                            Save Payment
                        </button>
                    </div>
                </section>

            </div>
        `;

        $("#ordersDetailsPanel").hidden = false;

        $("#ordersSaveStatusBtn").addEventListener("click", saveOrderStatus);
        $("#ordersSavePaymentBtn").addEventListener("click", savePaymentStatus);

        $("#ordersDetailsPanel").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    function saveOrderStatus() {
        const order = orders.find(item => item.id === selectedOrderId);
        if (!order) return;

        const nextStatus = $("#ordersDetailStatus").value;

        if (!ORDER_STATUSES.includes(nextStatus)) {
            alert("Invalid order status.");
            return;
        }

        if (order.status === nextStatus) {
            alert("Order already has this status.");
            return;
        }

        if (
            nextStatus === "Cancelled" &&
            !confirm("Kya tum is order ko cancel karna chahte ho?")
        ) {
            return;
        }

        order.status = nextStatus;

        if (saveOrders()) {
            renderOrders();

            const updatedOrder = orders.find(
                item => item.id === selectedOrderId
            );

            if (updatedOrder) showOrderDetails(updatedOrder);

            alert("Order status update ho gaya.");
        }
    }

    function savePaymentStatus() {
        const order = orders.find(item => item.id === selectedOrderId);
        if (!order) return;

        const nextStatus = $("#ordersDetailPayment").value;

        if (!PAYMENT_STATUSES.includes(nextStatus)) {
            alert("Invalid payment status.");
            return;
        }

        if (order.paymentStatus === nextStatus) {
            alert("Payment already has this status.");
            return;
        }

        if (
            nextStatus === "Refunded" &&
            !confirm("Confirm karo ke refund process ho chuka hai.")
        ) {
            return;
        }

        order.paymentStatus = nextStatus;

        if (saveOrders()) {
            renderOrders();

            const updatedOrder = orders.find(
                item => item.id === selectedOrderId
            );

            if (updatedOrder) showOrderDetails(updatedOrder);

            alert("Payment status update ho gaya.");
        }
    }

    // -------------------------------------------------
    // TABLE ACTIONS
    // -------------------------------------------------

    $("#ordersTableBody").addEventListener("click", event => {
        const button = event.target.closest("button[data-action]");
        if (!button) return;

        const order = orders.find(item => item.id === button.dataset.id);
        if (!order) return;

        if (button.dataset.action === "view") {
            showOrderDetails(order);
        }

        if (button.dataset.action === "delete") {
            const confirmed = confirm(
                `Demo order ${order.id} ko delete karna hai?`
            );

            if (!confirmed) return;

            orders = orders.filter(item => item.id !== order.id);

            if (selectedOrderId === order.id) {
                selectedOrderId = null;
                $("#ordersDetailsPanel").hidden = true;
            }

            if (saveOrders()) renderOrders();
        }
    });

    $("#ordersCloseDetails").addEventListener("click", () => {
        $("#ordersDetailsPanel").hidden = true;
        selectedOrderId = null;
    });

    // -------------------------------------------------
    // FILTER EVENTS
    // -------------------------------------------------

    $("#ordersSearch").addEventListener("input", renderOrders);

    $("#ordersStatusFilter").addEventListener("change", renderOrders);

    $("#ordersPaymentFilter").addEventListener("change", renderOrders);

    $("#ordersGlobalSearch").addEventListener("input", event => {
        $("#ordersSearch").value = event.target.value;
        renderOrders();
    });

    $("#ordersResetBtn").addEventListener("click", () => {
        $("#ordersSearch").value = "";
        $("#ordersGlobalSearch").value = "";
        $("#ordersStatusFilter").value = "All";
        $("#ordersPaymentFilter").value = "All";

        renderOrders();
    });

    // -------------------------------------------------
    // EXPORT CSV
    // -------------------------------------------------

    $("#ordersExportBtn").addEventListener("click", () => {
        const filtered = getFilteredOrders();

        if (!filtered.length) {
            alert("Export ke liye koi order nahi mila.");
            return;
        }

        const headers = [
            "Order ID",
            "Customer",
            "Email",
            "Phone",
            "Date",
            "Total PKR",
            "Payment Method",
            "Payment Status",
            "Order Status",
            "Address"
        ];

        function csvCell(value) {
            let text = String(value ?? "");

            // Prevent spreadsheet formula execution in exported cells.
            if (/^[\s]*[=+\-@]/.test(text)) {
                text = "'" + text;
            }

            return '"' + text.replace(/"/g, '""') + '"';
        }

        const rows = [
            headers.map(csvCell).join(","),
            ...filtered.map(order => [
                order.id,
                order.customer,
                order.email,
                order.phone,
                order.date,
                order.total,
                order.paymentMethod,
                order.paymentStatus,
                order.status,
                order.address
            ].map(csvCell).join(","))
        ];

        const blob = new Blob(
            ["\uFEFF" + rows.join("\r\n")],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "lucky-styles-orders.csv";
        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);
    });

    // -------------------------------------------------
    // RESPONSIVE SIDEBAR
    // -------------------------------------------------

    const sidebar = $("#ordersSidebar");
    const overlay = $("#ordersOverlay");
    const menuButton = $("#ordersMenuBtn");

    function closeSidebar() {
        sidebar.classList.remove("active");
        overlay.classList.remove("active");
        menuButton.setAttribute("aria-expanded", "false");
    }

    menuButton.addEventListener("click", () => {
        const isOpen = sidebar.classList.toggle("active");

        overlay.classList.toggle("active", isOpen);
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    overlay.addEventListener("click", closeSidebar);

    sidebar.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeSidebar);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeSidebar();
    });

    // FIRST RENDER
    renderOrders();
});
