
/* =====================================================
   LUCKY STYLES - INVENTORY MANAGEMENT
   File: js/inventory.js
   Demo storage: localStorage
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    const STORAGE_KEY = "luckyStylesInventory";
    const $ = selector => document.querySelector(selector);

    const formPanel = $("#inventoryFormPanel");
    const form = $("#inventoryForm");
    const tableBody = $("#inventoryTableBody");
    const emptyState = $("#inventoryEmpty");

    let items = loadInventory();

    // -------------------------------------------------
    // LOAD / SAVE DATA
    // -------------------------------------------------

    function loadInventory() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);

            if (saved !== null) {
                const parsed = JSON.parse(saved);
                return Array.isArray(parsed) ? parsed : [];
            }
        } catch (error) {
            console.error("Inventory loading error:", error);
        }

        const demoItems = [
            {
                id: "inv-1",
                name: "Stylish Dress",
                sku: "LS-DRESS-001",
                category: "Fashion",
                price: 2499,
                quantity: 18,
                reorderLevel: 5,
                status: "Active"
            },
            {
                id: "inv-2",
                name: "Beauty Collection",
                sku: "LS-BEAUTY-002",
                category: "Beauty",
                price: 1799,
                quantity: 4,
                reorderLevel: 5,
                status: "Active"
            },
            {
                id: "inv-3",
                name: "Premium Hand Bag",
                sku: "LS-BAG-003",
                category: "Accessories",
                price: 3499,
                quantity: 12,
                reorderLevel: 5,
                status: "Active"
            },
            {
                id: "inv-4",
                name: "Premium Lifestyle Item",
                sku: "LS-LIFE-004",
                category: "Lifestyle",
                price: 2999,
                quantity: 0,
                reorderLevel: 5,
                status: "Active"
            }
        ];

        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(demoItems));
        } catch (error) {
            console.error("Could not initialize inventory:", error);
        }

        return demoItems;
    }

    function saveInventory() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
            return true;
        } catch (error) {
            console.error("Inventory saving error:", error);
            alert("Data save nahi ho saka. Browser storage check karo.");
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

    function makeId() {
        if (window.crypto && typeof window.crypto.randomUUID === "function") {
            return window.crypto.randomUUID();
        }

        return "inv-" + Date.now() + "-" +
            Math.random().toString(36).slice(2, 8);
    }

    function stockStatus(item) {
        const quantity = Number(item.quantity);
        const reorder = Number(item.reorderLevel);

        if (quantity <= 0) return "Out of Stock";
        if (quantity <= reorder) return "Low Stock";

        return "In Stock";
    }

    function stockClass(status) {
        if (status === "Out of Stock") return "out-stock";
        if (status === "Low Stock") return "low-stock";
        return "in-stock";
    }

    // -------------------------------------------------
    // STATISTICS + ALERT
    // -------------------------------------------------

    function renderStats() {
        const inStock = items.filter(
            item => stockStatus(item) === "In Stock"
        ).length;

        const lowStock = items.filter(
            item => stockStatus(item) === "Low Stock"
        ).length;

        const outOfStock = items.filter(
            item => stockStatus(item) === "Out of Stock"
        ).length;

        $("#inventoryTotal").textContent = items.length;
        $("#inventoryInStock").textContent = inStock;
        $("#inventoryLowStock").textContent = lowStock;
        $("#inventoryOutStock").textContent = outOfStock;

        const needsAttention = items.filter(
            item => stockStatus(item) !== "In Stock"
        );

        $("#inventoryAlert").hidden = needsAttention.length === 0;

        $("#inventoryAlertText").textContent = needsAttention.length
            ? `${needsAttention.length} product(s) need restocking or stock review.`
            : "";
    }

    // -------------------------------------------------
    // SEARCH + FILTER
    // -------------------------------------------------

    function getFilteredItems() {
        const search = $("#inventorySearch").value.trim().toLowerCase();
        const category = $("#inventoryCategoryFilter").value;
        const status = $("#inventoryStatusFilter").value;

        return items.filter(item => {
            const text = [
                item.name,
                item.sku,
                item.category
            ].join(" ").toLowerCase();

            const matchesSearch = text.includes(search);
            const matchesCategory =
                category === "All" || item.category === category;
            const matchesStatus =
                status === "All" || stockStatus(item) === status;

            return matchesSearch && matchesCategory && matchesStatus;
        });
    }

    // -------------------------------------------------
    // RENDER TABLE
    // -------------------------------------------------

    function renderInventory() {
        const filtered = getFilteredItems();

        tableBody.innerHTML = filtered.map(item => {
            const status = stockStatus(item);

            return `
                <tr>
                    <td>
                        <div class="inventory-product">
                            <strong>${escapeHTML(item.name)}</strong>
                            <small>Inventory ID: ${escapeHTML(item.id)}</small>
                        </div>
                    </td>

                    <td>${escapeHTML(item.sku)}</td>
                    <td>${escapeHTML(item.category)}</td>
                    <td>${money(item.price)}</td>

                    <td>
                        <div class="inventory-quantity">
                            <button class="inventory-qty-btn"
                                    type="button"
                                    data-action="decrease"
                                    data-id="${escapeHTML(item.id)}"
                                    aria-label="Decrease stock">−</button>

                            <strong>${Number(item.quantity)}</strong>

                            <button class="inventory-qty-btn"
                                    type="button"
                                    data-action="increase"
                                    data-id="${escapeHTML(item.id)}"
                                    aria-label="Increase stock">+</button>
                        </div>
                    </td>

                    <td>
                        <span class="inventory-stock-badge ${stockClass(status)}">
                            ${status}
                        </span>
                    </td>

                    <td>
                        <span class="inventory-product-badge ${
                            item.status === "Active" ? "active" : "inactive"
                        }">
                            ${escapeHTML(item.status)}
                        </span>
                    </td>

                    <td>
                        <div class="inventory-actions">
                            <button class="inventory-row-btn"
                                    type="button"
                                    data-action="edit"
                                    data-id="${escapeHTML(item.id)}">
                                Edit
                            </button>

                            <button class="inventory-row-btn delete"
                                    type="button"
                                    data-action="delete"
                                    data-id="${escapeHTML(item.id)}">
                                Delete
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join("");

        emptyState.hidden = filtered.length > 0;

        $("#inventoryRecordCount").textContent =
            `${filtered.length} record${filtered.length === 1 ? "" : "s"}`;

        $("#inventoryShowingText").textContent =
            `Showing ${filtered.length} of ${items.length} products`;

        renderStats();
    }

    // -------------------------------------------------
    // ADD / EDIT FORM
    // -------------------------------------------------

    function openForm(item = null) {
        form.reset();

        $("#inventoryItemId").value = "";
        $("#inventoryReorderLevel").value = "5";
        $("#inventoryStatus").value = "Active";

        if (item) {
            $("#inventoryFormTitle").textContent = "Edit Inventory Item";
            $("#inventoryItemId").value = item.id;
            $("#inventoryProductName").value = item.name;
            $("#inventorySku").value = item.sku;
            $("#inventoryCategory").value = item.category;
            $("#inventoryPrice").value = item.price;
            $("#inventoryQuantity").value = item.quantity;
            $("#inventoryReorderLevel").value = item.reorderLevel;
            $("#inventoryStatus").value = item.status;
        } else {
            $("#inventoryFormTitle").textContent = "Add Inventory Item";
        }

        formPanel.hidden = false;
        formPanel.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        $("#inventoryProductName").focus();
    }

    function closeForm() {
        formPanel.hidden = true;
        form.reset();
    }

    $("#inventoryAddBtn").addEventListener("click", () => openForm());

    $("#inventoryCloseForm").addEventListener("click", closeForm);
    $("#inventoryCancelBtn").addEventListener("click", closeForm);

    // -------------------------------------------------
    // SAVE PRODUCT
    // -------------------------------------------------

    form.addEventListener("submit", event => {
        event.preventDefault();

        const id = $("#inventoryItemId").value;
        const name = $("#inventoryProductName").value.trim();
        const sku = $("#inventorySku").value.trim().toUpperCase();
        const category = $("#inventoryCategory").value;
        const price = Number($("#inventoryPrice").value);
        const quantity = Number($("#inventoryQuantity").value);
        const reorderLevel = Number($("#inventoryReorderLevel").value);
        const status = $("#inventoryStatus").value;

        if (!name || !sku || !category) {
            alert("Product name, SKU aur category required hain.");
            return;
        }

        if (
            !Number.isFinite(price) || price < 0 ||
            !Number.isInteger(quantity) || quantity < 0 ||
            !Number.isInteger(reorderLevel) || reorderLevel < 0
        ) {
            alert("Price aur stock values sahi enter karo.");
            return;
        }

        const duplicateSku = items.some(item =>
            String(item.sku).toUpperCase() === sku && item.id !== id
        );

        if (duplicateSku) {
            alert("Ye SKU pehle se use ho raha hai.");
            return;
        }

        if (id) {
            const index = items.findIndex(item => item.id === id);

            if (index === -1) {
                alert("Inventory item nahi mila.");
                return;
            }

            items[index] = {
                ...items[index],
                name,
                sku,
                category,
                price,
                quantity,
                reorderLevel,
                status
            };
        } else {
            items.unshift({
                id: makeId(),
                name,
                sku,
                category,
                price,
                quantity,
                reorderLevel,
                status
            });
        }

        if (!saveInventory()) return;

        closeForm();
        renderInventory();

        alert(id ? "Inventory update ho gayi." : "Inventory item add ho gaya.");
    });

    // -------------------------------------------------
    // TABLE ACTIONS
    // -------------------------------------------------

    tableBody.addEventListener("click", event => {
        const button = event.target.closest("button[data-action]");
        if (!button) return;

        const item = items.find(product => product.id === button.dataset.id);
        if (!item) return;

        const action = button.dataset.action;

        if (action === "edit") {
            openForm(item);
            return;
        }

        if (action === "delete") {
            const confirmed = confirm(
                `Kya tum "${item.name}" ko inventory se delete karna chahte ho?`
            );

            if (!confirmed) return;

            items = items.filter(product => product.id !== item.id);

            if (saveInventory()) renderInventory();
            return;
        }

        if (action === "increase" || action === "decrease") {
            const change = action === "increase" ? 1 : -1;

            if (change < 0 && item.quantity <= 0) return;

            item.quantity += change;

            if (saveInventory()) renderInventory();
        }
    });

    // -------------------------------------------------
    // SEARCH + FILTER EVENTS
    // -------------------------------------------------

    $("#inventorySearch").addEventListener("input", renderInventory);
    $("#inventoryCategoryFilter").addEventListener("change", renderInventory);
    $("#inventoryStatusFilter").addEventListener("change", renderInventory);

    $("#inventoryGlobalSearch").addEventListener("input", event => {
        $("#inventorySearch").value = event.target.value;
        renderInventory();
    });

    $("#inventoryResetFilters").addEventListener("click", () => {
        $("#inventorySearch").value = "";
        $("#inventoryGlobalSearch").value = "";
        $("#inventoryCategoryFilter").value = "All";
        $("#inventoryStatusFilter").value = "All";

        renderInventory();
    });

    $("#inventoryShowLowBtn").addEventListener("click", () => {
        $("#inventorySearch").value = "";
        $("#inventoryGlobalSearch").value = "";
        $("#inventoryCategoryFilter").value = "All";
        $("#inventoryStatusFilter").value = "Low Stock";

        renderInventory();

        document.querySelector(".inventory-table-wrap")
            .scrollIntoView({ behavior: "smooth", block: "start" });
    });

    // -------------------------------------------------
    // EXPORT CSV
    // -------------------------------------------------

    $("#inventoryExportBtn").addEventListener("click", () => {
        const rows = getFilteredItems();

        if (!rows.length) {
            alert("Export karne ke liye koi inventory item nahi hai.");
            return;
        }

        const headers = [
            "Product",
            "SKU",
            "Category",
            "Price PKR",
            "Quantity",
            "Reorder Level",
            "Stock Status",
            "Product Status"
        ];

        const cell = value =>
            '"' + String(value ?? "").replace(/"/g, '""') + '"';

        const csv = [
            headers.map(cell).join(","),
            ...rows.map(item => [
                item.name,
                item.sku,
                item.category,
                item.price,
                item.quantity,
                item.reorderLevel,
                stockStatus(item),
                item.status
            ].map(cell).join(","))
        ].join("\r\n");

        const blob = new Blob(["\uFEFF" + csv], {
            type: "text/csv;charset=utf-8;"
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "lucky-styles-inventory.csv";
        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);
    });

    // -------------------------------------------------
    // RESPONSIVE SIDEBAR
    // -------------------------------------------------

    const sidebar = $("#inventorySidebar");
    const overlay = $("#inventoryOverlay");
    const menuButton = $("#inventoryMenuBtn");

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

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeSidebar();
    });

    sidebar.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeSidebar);
    });

    // INITIAL RENDER
    renderInventory();
});
