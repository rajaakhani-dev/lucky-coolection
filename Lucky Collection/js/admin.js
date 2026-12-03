
// =======================================
// LUCKY STYLES ADMIN DASHBOARD
// UI DEMO DATA - FIREBASE NOT CONNECTED YET
// =======================================

const orders = [
    {
        id: "LS-1001",
        customer: "Ayesha Malik",
        date: "2026-10-09",
        amount: 4500,
        payment: "COD",
        status: "Pending"
    },
    {
        id: "LS-1002",
        customer: "Sana Khan",
        date: "2026-10-08",
        amount: 2800,
        payment: "Bank Transfer",
        status: "Confirmed"
    },
    {
        id: "LS-1003",
        customer: "Zara Fatima",
        date: "2026-10-08",
        amount: 6200,
        payment: "Easypaisa",
        status: "Shipped"
    },
    {
        id: "LS-1004",
        customer: "Hina Ahmed",
        date: "2026-10-07",
        amount: 1950,
        payment: "JazzCash",
        status: "Delivered"
    },
    {
        id: "LS-1005",
        customer: "Maham Raza",
        date: "2026-10-07",
        amount: 3400,
        payment: "COD",
        status: "Cancelled"
    }
];

const products = [
    { name: "Stylish Dress", category: "Fashion", stock: 3 },
    { name: "Beauty Collection", category: "Beauty", stock: 5 },
    { name: "Premium Hand Bag", category: "Accessories", stock: 7 },
    { name: "Casual Shoes", category: "Footwear", stock: 9 },
    { name: "Women Watch", category: "Accessories", stock: 12 }
];

const orderStatuses = [
    { name: "Pending", count: 12, color: "#ffba42" },
    { name: "Confirmed", count: 28, color: "#4b8df8" },
    { name: "Shipped", count: 16, color: "#a855f7" },
    { name: "Delivered", count: 95, color: "#27b994" },
    { name: "Cancelled", count: 5, color: "#f05278" }
];


// =======================================
// HELPER FUNCTIONS
// =======================================

function formatCurrency(amount) {
    return "Rs. " + Number(amount).toLocaleString("en-PK");
}

function formatDate(dateString) {
    const date = new Date(dateString + "T12:00:00");

    return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}

function getInitials(name) {
    return name
        .split(" ")
        .map(part => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
}


// =======================================
// DATE + FOOTER
// =======================================

function updateDate() {
    const currentDate = document.getElementById("currentDate");
    const currentYear = document.getElementById("currentYear");

    if (currentDate) {
        currentDate.textContent = new Date().toLocaleDateString(
            "en-GB",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );
    }

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }
}


// =======================================
// STATISTICS
// =======================================

function updateStatistics() {
    const totalRevenue = orders
        .filter(order => order.status !== "Cancelled")
        .reduce((sum, order) => sum + order.amount, 0);

    const pendingCount = orders.filter(
        order => order.status === "Pending"
    ).length;

    document.getElementById("totalRevenue").textContent =
        formatCurrency(totalRevenue);

    document.getElementById("totalOrders").textContent =
        orders.length;

    document.getElementById("totalProducts").textContent =
        48;

    document.getElementById("pendingOrders").textContent =
        pendingCount;

    document.getElementById("pendingBadge").textContent =
        pendingCount;
}


// =======================================
// ORDERS TABLE
// =======================================

function displayOrders(orderList) {
    const tableBody = document.getElementById("ordersTableBody");

    if (!tableBody) return;

    if (orderList.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="empty-state">
                    No matching orders found.
                </td>
            </tr>
        `;
        return;
    }

    tableBody.innerHTML = orderList.map(order => {
        const statusClass = order.status.toLowerCase();

        return `
            <tr>
                <td>#${order.id}</td>

                <td>
                    <div class="customer-cell">
                        <span class="customer-avatar">
                            ${getInitials(order.customer)}
                        </span>
                        <span>${order.customer}</span>
                    </div>
                </td>

                <td>${formatDate(order.date)}</td>

                <td>${formatCurrency(order.amount)}</td>

                <td>${order.payment}</td>

                <td>
                    <span class="status ${statusClass}">
                        ${order.status}
                    </span>
                </td>
            </tr>
        `;
    }).join("");
}


// =======================================
// SEARCH ORDERS
// =======================================

const searchInput = document.getElementById("globalSearch");

if (searchInput) {
    searchInput.addEventListener("input", function () {
        const searchTerm = this.value.trim().toLowerCase();

        const filteredOrders = orders.filter(order => {
            return (
                order.id.toLowerCase().includes(searchTerm) ||
                order.customer.toLowerCase().includes(searchTerm) ||
                order.payment.toLowerCase().includes(searchTerm) ||
                order.status.toLowerCase().includes(searchTerm)
            );
        });

        displayOrders(filteredOrders);

        const message = document.getElementById("searchMessage");

        if (message) {
            message.hidden = filteredOrders.length !== 0;
        }
    });
}


// =======================================
// LOW STOCK PRODUCTS
// =======================================

function displayLowStock() {
    const stockList = document.getElementById("lowStockList");

    if (!stockList) return;

    const lowStockProducts = products.filter(
        product => product.stock <= 10
    );

    stockList.innerHTML = lowStockProducts.map(product => {
        let badgeClass = "stock-badge";

        if (product.stock <= 3) {
            badgeClass += " critical";
        }

        return `
            <div class="stock-item">
                <div class="stock-info">
                    <strong>${product.name}</strong>
                    <small>${product.category}</small>
                </div>

                <span class="${badgeClass}">
                    ${product.stock} left
                </span>
            </div>
        `;
    }).join("");
}


// =======================================
// SALES CHART
// =======================================

let salesChart = null;

function getSalesByDay(numberOfDays) {
    const labels = [];
    const values = [];
    const today = new Date();

    for (let i = numberOfDays - 1; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);

        const key =
            date.getFullYear() + "-" +
            String(date.getMonth() + 1).padStart(2, "0") + "-" +
            String(date.getDate()).padStart(2, "0");

        labels.push(date.toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short"
        }));

        const dailySales = orders
            .filter(order =>
                order.date === key &&
                order.status !== "Cancelled"
            )
            .reduce((sum, order) => sum + order.amount, 0);

        values.push(dailySales);
    }

    return { labels, values };
}

function renderSalesChart() {
    const canvas = document.getElementById("salesChart");

    if (!canvas || typeof Chart === "undefined") return;

    const days = Number(
        document.getElementById("chartPeriod").value
    );

    const data = getSalesByDay(days);

    if (salesChart) {
        salesChart.destroy();
    }

    salesChart = new Chart(canvas, {
        type: "line",

        data: {
            labels: data.labels,
            datasets: [{
                label: "Sales",
                data: data.values,
                borderColor: "#e83e8c",
                backgroundColor: "rgba(232,62,140,0.10)",
                borderWidth: 2,
                fill: true,
                tension: 0.35,
                pointRadius: 3,
                pointHoverRadius: 6,
                pointBackgroundColor: "#e83e8c"
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    display: false
                },

                tooltip: {
                    callbacks: {
                        label: context =>
                            formatCurrency(context.parsed.y)
                    }
                }
            },

            scales: {
                y: {
                    beginAtZero: true,

                    ticks: {
                        font: { size: 9 },
                        callback: value =>
                            "Rs. " + Number(value).toLocaleString("en-PK")
                    },

                    grid: {
                        color: "#eceef7"
                    }
                },

                x: {
                    ticks: {
                        font: { size: 9 }
                    },

                    grid: {
                        color: "#f0f1f7"
                    }
                }
            }
        }
    });
}

document.getElementById("chartPeriod")
    .addEventListener("change", renderSalesChart);


// =======================================
// ORDER STATUS DONUT CHART
// =======================================

let statusChart = null;

function renderStatusChart() {
    const canvas = document.getElementById("orderStatusChart");

    if (!canvas || typeof Chart === "undefined") return;

    const total = orderStatuses.reduce(
        (sum, item) => sum + item.count, 0
    );

    document.getElementById("statusOrderTotal").textContent = total;

    statusChart = new Chart(canvas, {
        type: "doughnut",

        data: {
            labels: orderStatuses.map(item => item.name),

            datasets: [{
                data: orderStatuses.map(item => item.count),

                backgroundColor: orderStatuses.map(item => item.color),

                borderWidth: 2,
                borderColor: "#ffffff",
                hoverOffset: 5
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: "68%",

            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });

    const legend = document.getElementById("statusLegend");

    legend.innerHTML = orderStatuses.map(item => {
        const percentage = ((item.count / total) * 100).toFixed(1);

        return `
            <div class="legend-item">
                <span class="legend-dot"
                    style="background:${item.color}"></span>

                <div class="legend-label">
                    <span>${item.name}</span>
                    <span>${item.count} (${percentage}%)</span>
                </div>
            </div>
        `;
    }).join("");
}


// =======================================
// EXPORT ORDERS AS CSV
// =======================================

function exportOrders() {
    const headings = [
        "Order ID",
        "Customer",
        "Date",
        "Amount",
        "Payment Method",
        "Status"
    ];

    const rows = orders.map(order => [
        order.id,
        order.customer,
        order.date,
        order.amount,
        order.payment,
        order.status
    ]);

    function escapeCSV(value) {
        return '"' + String(value).replace(/"/g, '""') + '"';
    }

    const csv = [headings, ...rows]
        .map(row => row.map(escapeCSV).join(","))
        .join("\r\n");

    const blob = new Blob(
        ["\uFEFF" + csv],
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
}

document.getElementById("exportBtn")
    .addEventListener("click", exportOrders);


// =======================================
// MOBILE SIDEBAR
// =======================================

const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");
const menuToggle = document.getElementById("menuToggle");

function closeSidebar() {
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("show");
}

menuToggle.addEventListener("click", function () {
    sidebar.classList.toggle("open");
    sidebarOverlay.classList.toggle("show");
});

sidebarOverlay.addEventListener("click", closeSidebar);


// =======================================
// REFRESH BUTTON
// =======================================

document.getElementById("refreshBtn")?.addEventListener("click", () => {
    updateDate();
    updateStatistics();
    displayOrders(orders);
    displayLowStock();

    renderSalesChart();

    if (statusChart) {
        statusChart.destroy();
    }

    renderStatusChart();
});


// =======================================
// INITIALIZE DASHBOARD
// =======================================

function initializeDashboard() {
    updateDate();
    updateStatistics();
    displayOrders(orders);
    displayLowStock();
    renderSalesChart();
    renderStatusChart();
}

initializeDashboard();
