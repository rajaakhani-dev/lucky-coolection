
// ============================================
// LUCKY STYLES - PAYMENTS MANAGEMENT
// Demo version: localStorage
// ============================================

const STORAGE_KEY = "luckyStylesAdminPayments";

const defaultPayments = [
    {
        id: "TXN-1001",
        orderId: "ORD-1001",
        customer: "Ayesha Khan",
        email: "ayesha@example.com",
        method: "COD",
        amount: 2499,
        date: "2026-10-08",
        status: "Pending"
    },
    {
        id: "TXN-1002",
        orderId: "ORD-1002",
        customer: "Sara Ahmed",
        email: "sara@example.com",
        method: "EasyPaisa",
        amount: 1799,
        date: "2026-10-09",
        status: "Paid"
    },
    {
        id: "TXN-1003",
        orderId: "ORD-1003",
        customer: "Fatima Ali",
        email: "fatima@example.com",
        method: "Bank Transfer",
        amount: 3499,
        date: "2026-10-09",
        status: "Pending"
    },
    {
        id: "TXN-1004",
        orderId: "ORD-1004",
        customer: "Hina Malik",
        email: "hina@example.com",
        method: "JazzCash",
        amount: 2999,
        date: "2026-10-10",
        status: "Paid"
    },
    {
        id: "TXN-1005",
        orderId: "ORD-1005",
        customer: "Zara Noor",
        email: "zara@example.com",
        method: "EasyPaisa",
        amount: 1999,
        date: "2026-10-10",
        status: "Failed"
    }
];

let payments = loadPayments();
let selectedPaymentId = null;


// ============================================
// ELEMENTS
// ============================================

const tableBody = document.getElementById("paymentsTableBody");
const searchInput = document.getElementById("paymentSearch");
const methodFilter = document.getElementById("methodFilter");
const statusFilter = document.getElementById("statusFilter");

const paymentModal = document.getElementById("paymentModal");
const paymentDetails = document.getElementById("paymentDetails");
const newPaymentStatus = document.getElementById("newPaymentStatus");


// ============================================
// LOCAL STORAGE
// ============================================

function loadPayments() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (saved === null) {
            return defaultPayments.map(payment => ({ ...payment }));
        }

        const parsed = JSON.parse(saved);

        if (!Array.isArray(parsed)) {
            return defaultPayments.map(payment => ({ ...payment }));
        }

        return parsed;
    } catch (error) {
        console.error("Could not load payment records:", error);
        return defaultPayments.map(payment => ({ ...payment }));
    }
}

function savePayments() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payments));
        return true;
    } catch (error) {
        console.error("Could not save payment records:", error);
        alert("Data save nahi ho saka. Browser storage check karo.");
        return false;
    }
}


// ============================================
// FORMAT HELPERS
// ============================================

function formatMoney(amount) {
    return "Rs " + Number(amount || 0).toLocaleString("en-PK");
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function formatDate(date) {
    if (!date) return "—";

    const parsedDate = new Date(date + "T00:00:00");

    if (Number.isNaN(parsedDate.getTime())) {
        return escapeHTML(date);
    }

    return parsedDate.toLocaleDateString("en-PK", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}

function statusClass(status) {
    const classes = {
        Paid: "status-paid",
        Pending: "status-pending",
        Failed: "status-failed",
        Refunded: "status-refunded"
    };

    return classes[status] || "status-pending";
}


// ============================================
// DASHBOARD STATS
// ============================================

function updateStats() {
    const total = payments.reduce(
        (sum, payment) => sum + Number(payment.amount || 0),
        0
    );

    const paid = payments
        .filter(payment => payment.status === "Paid")
        .reduce((sum, payment) => sum + Number(payment.amount || 0), 0);

    const pending = payments
        .filter(payment => payment.status === "Pending")
        .reduce((sum, payment) => sum + Number(payment.amount || 0), 0);

    document.getElementById("totalAmount").textContent = formatMoney(total);
    document.getElementById("paidAmount").textContent = formatMoney(paid);
    document.getElementById("pendingAmount").textContent = formatMoney(pending);
    document.getElementById("transactionCount").textContent = payments.length;

    document.getElementById("codTotal").textContent =
        formatMoney(getMethodTotal("COD"));

    document.getElementById("bankTotal").textContent =
        formatMoney(getMethodTotal("Bank Transfer"));

    document.getElementById("easypaisaTotal").textContent =
        formatMoney(getMethodTotal("EasyPaisa"));

    document.getElementById("jazzcashTotal").textContent =
        formatMoney(getMethodTotal("JazzCash"));
}

function getMethodTotal(method) {
    return payments
        .filter(payment => payment.method === method)
        .reduce((sum, payment) => sum + Number(payment.amount || 0), 0);
}


// ============================================
// SEARCH AND FILTER
// ============================================

function getFilteredPayments() {
    const search = searchInput.value.trim().toLowerCase();
    const method = methodFilter.value;
    const status = statusFilter.value;

    return payments.filter(payment => {
        const searchableText = [
            payment.id,
            payment.orderId,
            payment.customer,
            payment.email,
            payment.method
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(search);
        const matchesMethod = method === "all" || payment.method === method;
        const matchesStatus = status === "all" || payment.status === status;

        return matchesSearch && matchesMethod && matchesStatus;
    });
}


// ============================================
// RENDER TABLE
// ============================================

function renderPayments() {
    const filteredPayments = getFilteredPayments();

    tableBody.innerHTML = filteredPayments.map(payment => `
        <tr>
            <td>
                <span class="transaction-id">
                    ${escapeHTML(payment.id)}
                </span>
                <span class="sub-text">
                    Order: ${escapeHTML(payment.orderId)}
                </span>
            </td>

            <td>
                <span class="customer-name">
                    ${escapeHTML(payment.customer)}
                </span>
                <span class="sub-text">
                    ${escapeHTML(payment.email || "")}
                </span>
            </td>

            <td>${escapeHTML(payment.method)}</td>

            <td>${formatDate(payment.date)}</td>

            <td><strong>${formatMoney(payment.amount)}</strong></td>

            <td>
                <span class="status-badge ${statusClass(payment.status)}">
                    ${escapeHTML(payment.status)}
                </span>
            </td>

            <td>
                <button class="action-btn"
                        type="button"
                        data-action="view"
                        data-id="${escapeHTML(payment.id)}">
                    View / Edit
                </button>
            </td>
        </tr>
    `).join("");

    document.getElementById("emptyState").hidden =
        filteredPayments.length !== 0;

    document.getElementById("resultCount").textContent =
        `Showing ${filteredPayments.length} of ${payments.length} transactions`;
}


// ============================================
// OPEN PAYMENT DETAILS
// ============================================

function openPaymentDetails(paymentId) {
    const payment = payments.find(item => item.id === paymentId);

    if (!payment) {
        alert("Payment record nahi mila.");
        return;
    }

    selectedPaymentId = payment.id;

    document.getElementById("modalTitle").textContent =
        "Payment " + payment.id;

    const rows = [
        ["Transaction ID", payment.id],
        ["Order ID", payment.orderId],
        ["Customer", payment.customer],
        ["Email", payment.email || "Not provided"],
        ["Payment Method", payment.method],
        ["Date", formatDate(payment.date)],
        ["Amount", formatMoney(payment.amount)],
        ["Current Status", payment.status]
    ];

    paymentDetails.innerHTML = rows.map(([label, value]) => `
        <div class="detail-row">
            <span>${escapeHTML(label)}</span>
            <strong>${escapeHTML(value)}</strong>
        </div>
    `).join("");

    newPaymentStatus.value = payment.status;
    paymentModal.hidden = false;
}

function closePaymentDetails() {
    paymentModal.hidden = true;
    selectedPaymentId = null;
}


// ============================================
// SAVE STATUS
// ============================================

function savePaymentStatus() {
    if (!selectedPaymentId) return;

    const allowedStatuses = ["Pending", "Paid", "Failed", "Refunded"];
    const newStatus = newPaymentStatus.value;

    if (!allowedStatuses.includes(newStatus)) {
        alert("Invalid payment status.");
        return;
    }

    const payment = payments.find(
        item => item.id === selectedPaymentId
    );

    if (!payment) {
        alert("Payment record nahi mila.");
        return;
    }

    // Demo status update only.
    // This does NOT verify a real bank or wallet payment.
    payment.status = newStatus;

    if (!savePayments()) return;

    closePaymentDetails();
    updatePage();

    alert("Demo payment status update ho gaya.");
}


// ============================================
// CSV EXPORT
// ============================================

function exportCSV() {
    const filteredPayments = getFilteredPayments();

    if (filteredPayments.length === 0) {
        alert("Export karne ke liye koi payment nahi hai.");
        return;
    }

    const columns = [
        "Transaction ID",
        "Order ID",
        "Customer",
        "Email",
        "Method",
        "Date",
        "Amount",
        "Status"
    ];

    const rows = filteredPayments.map(payment => [
        payment.id,
        payment.orderId,
        payment.customer,
        payment.email || "",
        payment.method,
        payment.date,
        payment.amount,
        payment.status
    ]);

    function csvCell(value) {
        return '"' + String(value ?? "").replace(/"/g, '""') + '"';
    }

    const csvContent = [columns, ...rows]
        .map(row => row.map(csvCell).join(","))
        .join("\r\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "lucky-styles-payments.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
}


// ============================================
// RESET DEMO DATA
// ============================================

function resetDemoPayments() {
    const confirmed = confirm(
        "Demo payments ko default data par reset karna hai?"
    );

    if (!confirmed) return;

    payments = defaultPayments.map(payment => ({ ...payment }));

    if (!savePayments()) return;

    closePaymentDetails();
    updatePage();

    alert("Demo payments reset ho gaye.");
}


// ============================================
// PAGE UPDATE
// ============================================

function updatePage() {
    updateStats();
    renderPayments();
}


// ============================================
// EVENT LISTENERS
// ============================================

searchInput.addEventListener("input", renderPayments);
methodFilter.addEventListener("change", renderPayments);
statusFilter.addEventListener("change", renderPayments);

tableBody.addEventListener("click", event => {
    const button = event.target.closest("[data-action='view']");

    if (!button) return;

    openPaymentDetails(button.dataset.id);
});

document.getElementById("savePaymentStatus")
    .addEventListener("click", savePaymentStatus);

document.getElementById("closeModal")
    .addEventListener("click", closePaymentDetails);

paymentModal.addEventListener("click", event => {
    if (event.target === paymentModal) {
        closePaymentDetails();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closePaymentDetails();
    }
});

document.getElementById("exportPayments")
    .addEventListener("click", exportCSV);

document.getElementById("resetPayments")
    .addEventListener("click", resetDemoPayments);


// ============================================
// MOBILE SIDEBAR
// ============================================

const menuToggle = document.getElementById("menuToggle");
const sidebarOverlay = document.getElementById("sidebarOverlay");

function closeSidebar() {
    document.body.classList.remove("sidebar-open");
}

menuToggle.addEventListener("click", () => {
    document.body.classList.toggle("sidebar-open");
});

sidebarOverlay.addEventListener("click", closeSidebar);

document.querySelectorAll(".admin-nav a, .back-store")
    .forEach(link => {
        link.addEventListener("click", closeSidebar);
    });


// ============================================
// INITIALIZE
// ============================================

updatePage();
