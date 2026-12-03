
/* =====================================================
   LUCKY STYLES - CUSTOMERS MANAGEMENT
   File: js/customers.js
   Storage: localStorage (demo version)
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    const STORAGE_KEY = "luckyStylesAdminCustomers";

    const $ = (selector) => document.querySelector(selector);

    const formPanel = $("#customerFormPanel");
    const form = $("#customerForm");
    const tableBody = $("#customerTableBody");
    const emptyState = $("#customerEmpty");
    const detailsDialog = $("#customerDetailsDialog");

    let customers = loadCustomers();

    // -----------------------------------------
    // LOAD SAVED DATA OR CREATE DEMO DATA
    // -----------------------------------------

    function loadCustomers() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);

            if (saved !== null) {
                const parsed = JSON.parse(saved);
                return Array.isArray(parsed) ? parsed : [];
            }
        } catch (error) {
            console.error("Customer data could not be loaded:", error);
        }

        const today = new Date();
        const date = (daysAgo) => {
            const d = new Date(today);
            d.setDate(d.getDate() - daysAgo);
            return d.toISOString().slice(0, 10);
        };

        const demoCustomers = [
            {
                id: "demo-1",
                name: "Ali Ahmed",
                email: "ali@example.com",
                phone: "03001234567",
                address: "Karachi, Pakistan",
                status: "Active",
                spent: 15450,
                joined: date(12)
            },
            {
                id: "demo-2",
                name: "Ayesha Khan",
                email: "ayesha@example.com",
                phone: "03111234567",
                address: "Hyderabad, Pakistan",
                status: "Active",
                spent: 8200,
                joined: date(8)
            },
            {
                id: "demo-3",
                name: "Sara Malik",
                email: "sara@example.com",
                phone: "03211234567",
                address: "Lahore, Pakistan",
                status: "Inactive",
                spent: 3499,
                joined: date(30)
            },
            {
                id: "demo-4",
                name: "Usman Raza",
                email: "usman@example.com",
                phone: "03331234567",
                address: "Islamabad, Pakistan",
                status: "Active",
                spent: 11750,
                joined: date(4)
            },
            {
                id: "demo-5",
                name: "Fatima Noor",
                email: "fatima@example.com",
                phone: "03451234567",
                address: "Multan, Pakistan",
                status: "Inactive",
                spent: 0,
                joined: date(45)
            }
        ];

        localStorage.setItem(STORAGE_KEY, JSON.stringify(demoCustomers));
        return demoCustomers;
    }

    function saveCustomers() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(customers));
            return true;
        } catch (error) {
            console.error("Customer data could not be saved:", error);
            alert("Data save nahi ho saka. Browser storage check karo.");
            return false;
        }
    }

    // -----------------------------------------
    // HELPERS
    // -----------------------------------------

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, (character) => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[character]);
    }

    function formatMoney(amount) {
        return "Rs. " + Number(amount || 0).toLocaleString("en-PK");
    }

    function formatDate(dateString) {
        if (!dateString) return "—";

        const date = new Date(dateString + "T00:00:00");

        if (Number.isNaN(date.getTime())) return "—";

        return date.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    }

    function getInitials(name) {
        return String(name || "?")
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map(part => part.charAt(0))
            .join("")
            .toUpperCase();
    }

    function makeId() {
        if (window.crypto && typeof window.crypto.randomUUID === "function") {
            return window.crypto.randomUUID();
        }

        return "customer-" + Date.now() + "-" +
            Math.random().toString(36).slice(2, 9);
    }

    function findCustomer(id) {
        return customers.find(customer => customer.id === id);
    }

    // -----------------------------------------
    // STATISTICS
    // -----------------------------------------

    function renderStats() {
        const active = customers.filter(
            customer => customer.status === "Active"
        ).length;

        const inactive = customers.length - active;

        const spent = customers.reduce(
            (total, customer) => total + Math.max(0, Number(customer.spent) || 0),
            0
        );

        $("#totalCustomers").textContent = customers.length;
        $("#activeCustomers").textContent = active;
        $("#inactiveCustomers").textContent = inactive;
        $("#totalCustomerSpent").textContent = formatMoney(spent);
    }

    // -----------------------------------------
    // SEARCH + STATUS FILTER
    // -----------------------------------------

    function getFilteredCustomers() {
        const search = $("#customerSearch").value.trim().toLowerCase();
        const status = $("#customerStatusFilter").value;

        return customers.filter(customer => {
            const searchableText = [
                customer.name,
                customer.email,
                customer.phone,
                customer.address
            ].join(" ").toLowerCase();

            const matchesSearch = searchableText.includes(search);
            const matchesStatus =
                status === "All" || customer.status === status;

            return matchesSearch && matchesStatus;
        });
    }

    // -----------------------------------------
    // RENDER CUSTOMER TABLE
    // -----------------------------------------

    function renderCustomers() {
        const filtered = getFilteredCustomers();

        tableBody.innerHTML = filtered.map(customer => {
            const statusClass =
                customer.status === "Active" ? "active" : "inactive";

            return `
                <tr>
                    <td>
                        <div class="customer-identity">
                            <div class="customer-table-avatar">
                                ${escapeHTML(getInitials(customer.name))}
                            </div>

                            <div class="customer-identity-text">
                                <strong>${escapeHTML(customer.name)}</strong>
                                <small>ID: ${escapeHTML(customer.id)}</small>
                            </div>
                        </div>
                    </td>

                    <td>
                        <div class="customer-contact">
                            <span>${escapeHTML(customer.email)}</span>
                            <small>${escapeHTML(customer.phone || "No phone")}</small>
                        </div>
                    </td>

                    <td><strong>${formatMoney(customer.spent)}</strong></td>

                    <td>${formatDate(customer.joined)}</td>

                    <td>
                        <span class="customer-status ${statusClass}">
                            ${escapeHTML(customer.status)}
                        </span>
                    </td>

                    <td>
                        <div class="customer-row-actions">
                            <button class="customer-row-btn"
                                    type="button"
                                    data-action="view"
                                    data-id="${escapeHTML(customer.id)}"
                                    title="View details"
                                    aria-label="View ${escapeHTML(customer.name)}">
                                View
                            </button>

                            <button class="customer-row-btn"
                                    type="button"
                                    data-action="edit"
                                    data-id="${escapeHTML(customer.id)}"
                                    title="Edit customer"
                                    aria-label="Edit ${escapeHTML(customer.name)}">
                                Edit
                            </button>

                            <button class="customer-row-btn"
                                    type="button"
                                    data-action="toggle"
                                    data-id="${escapeHTML(customer.id)}"
                                    title="Change status">
                                ${customer.status === "Active" ? "Disable" : "Activate"}
                            </button>

                            <button class="customer-row-btn delete"
                                    type="button"
                                    data-action="delete"
                                    data-id="${escapeHTML(customer.id)}"
                                    title="Delete customer"
                                    aria-label="Delete ${escapeHTML(customer.name)}">
                                Delete
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join("");

        emptyState.hidden = filtered.length !== 0;

        $("#customerRecordCount").textContent =
            `${filtered.length} record${filtered.length === 1 ? "" : "s"}`;

        $("#customerShowingText").textContent =
            `Showing ${filtered.length} of ${customers.length} customers`;

        renderStats();
    }

    // -----------------------------------------
    // OPEN / CLOSE FORM
    // -----------------------------------------

    function openForm(customer = null) {
        form.reset();
        $("#customerId").value = "";

        $("#customerStatus").value = "Active";
        $("#customerSpent").value = "0";

        if (customer) {
            $("#customerFormTitle").textContent = "Edit Customer";

            $("#customerId").value = customer.id;
            $("#customerName").value = customer.name || "";
            $("#customerEmail").value = customer.email || "";
            $("#customerPhone").value = customer.phone || "";
            $("#customerAddress").value = customer.address || "";
            $("#customerStatus").value = customer.status || "Active";
            $("#customerSpent").value = Number(customer.spent) || 0;
        } else {
            $("#customerFormTitle").textContent = "Add New Customer";
        }

        formPanel.hidden = false;
        formPanel.scrollIntoView({ behavior: "smooth", block: "start" });
        $("#customerName").focus();
    }

    function closeForm() {
        formPanel.hidden = true;
        form.reset();
    }

    $("#addCustomerBtn").addEventListener("click", () => openForm());

    $("#closeCustomerForm").addEventListener("click", closeForm);
    $("#cancelCustomerForm").addEventListener("click", closeForm);

    // -----------------------------------------
    // ADD / UPDATE CUSTOMER
    // -----------------------------------------

    form.addEventListener("submit", event => {
        event.preventDefault();

        const id = $("#customerId").value;
        const name = $("#customerName").value.trim();
        const email = $("#customerEmail").value.trim().toLowerCase();
        const phone = $("#customerPhone").value.trim();
        const address = $("#customerAddress").value.trim();
        const status = $("#customerStatus").value;
        const spent = Number($("#customerSpent").value);

        if (!name || !email) {
            alert("Name aur email required hain.");
            return;
        }

        if (!Number.isFinite(spent) || spent < 0) {
            alert("Total spent valid non-negative number hona chahiye.");
            return;
        }

        const duplicateEmail = customers.some(customer =>
            customer.email.toLowerCase() === email && customer.id !== id
        );

        if (duplicateEmail) {
            alert("Is email ka customer pehle se mojood hai.");
            return;
        }

        if (id) {
            const index = customers.findIndex(customer => customer.id === id);

            if (index === -1) {
                alert("Customer record nahi mila.");
                return;
            }

            customers[index] = {
                ...customers[index],
                name,
                email,
                phone,
                address,
                status,
                spent
            };
        } else {
            customers.unshift({
                id: makeId(),
                name,
                email,
                phone,
                address,
                status,
                spent,
                joined: new Date().toISOString().slice(0, 10)
            });
        }

        if (!saveCustomers()) return;

        closeForm();
        renderCustomers();
        alert(id ? "Customer update ho gaya." : "Customer add ho gaya.");
    });

    // -----------------------------------------
    // TABLE ACTIONS
    // -----------------------------------------

    tableBody.addEventListener("click", event => {
        const button = event.target.closest("button[data-action]");
        if (!button) return;

        const customer = findCustomer(button.dataset.id);
        if (!customer) {
            alert("Customer record nahi mila.");
            return;
        }

        const action = button.dataset.action;

        if (action === "edit") {
            openForm(customer);
            return;
        }

        if (action === "view") {
            showDetails(customer);
            return;
        }

        if (action === "toggle") {
            const nextStatus =
                customer.status === "Active" ? "Inactive" : "Active";

            const confirmed = confirm(
                `${customer.name} ka status ${nextStatus} karna hai?`
            );

            if (!confirmed) return;

            customer.status = nextStatus;

            if (saveCustomers()) renderCustomers();
            return;
        }

        if (action === "delete") {
            const confirmed = confirm(
                `Kya tum ${customer.name} ka record delete karna chahte ho?`
            );

            if (!confirmed) return;

            customers = customers.filter(item => item.id !== customer.id);

            if (saveCustomers()) {
                renderCustomers();
                alert("Customer record delete ho gaya.");
            }
        }
    });

    // -----------------------------------------
    // CUSTOMER DETAILS
    // -----------------------------------------

    function showDetails(customer) {
        $("#customerDetailsBody").innerHTML = `
            <div class="customer-detail-row">
                <span>Name</span>
                <strong>${escapeHTML(customer.name)}</strong>
            </div>
            <div class="customer-detail-row">
                <span>Customer ID</span>
                <strong>${escapeHTML(customer.id)}</strong>
            </div>
            <div class="customer-detail-row">
                <span>Email</span>
                <strong>${escapeHTML(customer.email)}</strong>
            </div>
            <div class="customer-detail-row">
                <span>Phone</span>
                <strong>${escapeHTML(customer.phone || "Not provided")}</strong>
            </div>
            <div class="customer-detail-row">
                <span>Address</span>
                <strong>${escapeHTML(customer.address || "Not provided")}</strong>
            </div>
            <div class="customer-detail-row">
                <span>Total spent</span>
                <strong>${formatMoney(customer.spent)}</strong>
            </div>
            <div class="customer-detail-row">
                <span>Joined</span>
                <strong>${formatDate(customer.joined)}</strong>
            </div>
            <div class="customer-detail-row">
                <span>Status</span>
                <strong>${escapeHTML(customer.status)}</strong>
            </div>
        `;

        if (typeof detailsDialog.showModal === "function") {
            detailsDialog.showModal();
        } else {
            alert(
                `${customer.name}\n${customer.email}\n` +
                `${customer.phone || "No phone"}\n${formatMoney(customer.spent)}`
            );
        }
    }

    $("#closeCustomerDetails").addEventListener("click", () => {
        detailsDialog.close();
    });

    detailsDialog.addEventListener("click", event => {
        if (event.target === detailsDialog) detailsDialog.close();
    });

    // -----------------------------------------
    // SEARCH + FILTER EVENTS
    // -----------------------------------------

    $("#customerSearch").addEventListener("input", renderCustomers);
    $("#customerStatusFilter").addEventListener("change", renderCustomers);

    $("#globalCustomerSearch").addEventListener("input", event => {
        $("#customerSearch").value = event.target.value;
        renderCustomers();
    });

    $("#resetCustomerFilters").addEventListener("click", () => {
        $("#customerSearch").value = "";
        $("#globalCustomerSearch").value = "";
        $("#customerStatusFilter").value = "All";
        renderCustomers();
    });

    // -----------------------------------------
    // CSV EXPORT
    // -----------------------------------------

    $("#exportCustomersBtn").addEventListener("click", () => {
        const rows = getFilteredCustomers();

        if (!rows.length) {
            alert("Export karne ke liye koi customer record nahi hai.");
            return;
        }

        const headers = [
            "Customer ID",
            "Name",
            "Email",
            "Phone",
            "Address",
            "Status",
            "Total Spent (PKR)",
            "Joined"
        ];

        const csvCell = value =>
            '"' + String(value ?? "").replace(/"/g, '""') + '"';

        const csv = [
            headers.map(csvCell).join(","),
            ...rows.map(customer => [
                customer.id,
                customer.name,
                customer.email,
                customer.phone,
                customer.address,
                customer.status,
                Number(customer.spent) || 0,
                customer.joined
            ].map(csvCell).join(","))
        ].join("\r\n");

        const blob = new Blob(["\uFEFF" + csv], {
            type: "text/csv;charset=utf-8;"
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "lucky-styles-customers.csv";
        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);
    });

    // -----------------------------------------
    // MOBILE SIDEBAR
    // -----------------------------------------

    const sidebar = $("#customerSidebar");
    const overlay = $("#customerSidebarOverlay");
    const toggle = $("#customerMenuToggle");

    function closeSidebar() {
        sidebar.classList.remove("active");
        overlay.classList.remove("active");
        toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", () => {
        const isOpen = sidebar.classList.toggle("active");
        overlay.classList.toggle("active", isOpen);
        toggle.setAttribute("aria-expanded", String(isOpen));
    });

    overlay.addEventListener("click", closeSidebar);

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeSidebar();
    });

    sidebar.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeSidebar);
    });

    // FIRST RENDER
    renderCustomers();
});
