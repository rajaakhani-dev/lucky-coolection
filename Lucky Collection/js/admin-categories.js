
"use strict";

// =========================================
// LUCKY STYLES - CATEGORY MANAGEMENT
// Storage: localStorage (demo, not Firebase)
// =========================================

(() => {
    const STORAGE_KEY = "luckyStylesCategories";

    const $ = (selector) => document.querySelector(selector);

    const formPanel = $("#categoryFormPanel");
    const form = $("#categoryForm");
    const formTitle = $("#formTitle");
    const categoryId = $("#categoryId");
    const categoryName = $("#categoryName");
    const categoryDescription = $("#categoryDescription");
    const categoryImage = $("#categoryImage");
    const categoryStatus = $("#categoryStatus");
    const tableBody = $("#categoriesTableBody");
    const emptyState = $("#emptyState");
    const resultsCount = $("#resultsCount");
    const searchInput = $("#categorySearch");
    const globalSearch = $("#globalSearch");
    const statusFilter = $("#statusFilter");
    const toastContainer = $("#toastContainer");

    let categories = loadCategories();

    // ---------- INITIAL DATA ----------

    function getDemoCategories() {
        const now = new Date().toISOString();

        return [
            {
                id: createId(),
                name: "Fashion",
                description: "Clothing and stylish outfits.",
                image: "",
                status: "active",
                createdAt: now
            },
            {
                id: createId(),
                name: "Beauty",
                description: "Beauty and personal care products.",
                image: "",
                status: "active",
                createdAt: now
            },
            {
                id: createId(),
                name: "Accessories",
                description: "Bags and fashion accessories.",
                image: "",
                status: "active",
                createdAt: now
            },
            {
                id: createId(),
                name: "Lifestyle",
                description: "Lifestyle and everyday essentials.",
                image: "",
                status: "inactive",
                createdAt: now
            }
        ];
    }

    function loadCategories() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);

            if (saved !== null) {
                const parsed = JSON.parse(saved);

                if (Array.isArray(parsed)) {
                    return parsed.filter(item =>
                        item &&
                        typeof item.id === "string" &&
                        typeof item.name === "string"
                    );
                }
            }
        } catch (error) {
            console.error("Unable to load categories:", error);
            showToast("Saved data could not be read.", true);
        }

        return getDemoCategories();
    }

    function saveCategories() {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(categories)
            );

            return true;
        } catch (error) {
            console.error("Unable to save categories:", error);
            showToast("Could not save data. Check browser storage.", true);
            return false;
        }
    }

    function createId() {
        if (window.crypto && typeof window.crypto.randomUUID === "function") {
            return window.crypto.randomUUID();
        }

        return "cat-" + Date.now() + "-" +
            Math.random().toString(36).slice(2, 9);
    }

    // ---------- SAFE HTML HELPERS ----------

    function escapeHTML(value = "") {
        return String(value).replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[character]);
    }

    function safeImageURL(value) {
        try {
            const url = new URL(value);

            if (url.protocol === "https:" || url.protocol === "http:") {
                return url.href;
            }
        } catch (_) {
            // Invalid URL: show placeholder instead.
        }

        return "";
    }

    function formatDate(value) {
        const date = new Date(value);

        if (Number.isNaN(date.getTime())) {
            return "—";
        }

        return date.toLocaleDateString("en-PK", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    }

    // ---------- NOTIFICATIONS ----------

    function showToast(message, isError = false) {
        const toast = document.createElement("div");

        toast.className = "toast-message" +
            (isError ? " error" : "");

        toast.textContent = message;
        toastContainer.appendChild(toast);

        window.setTimeout(() => toast.remove(), 3000);
    }

    // ---------- STATISTICS ----------

    function renderStats() {
        $("#totalCategories").textContent = categories.length;

        $("#activeCategories").textContent =
            categories.filter(item => item.status === "active").length;

        $("#inactiveCategories").textContent =
            categories.filter(item => item.status === "inactive").length;
    }

    // ---------- FILTERING AND TABLE ----------

    function getFilteredCategories() {
        const query = searchInput.value.trim().toLowerCase();
        const status = statusFilter.value;

        return categories.filter(category => {
            const matchesSearch =
                category.name.toLowerCase().includes(query) ||
                (category.description || "").toLowerCase().includes(query);

            const matchesStatus =
                status === "all" || category.status === status;

            return matchesSearch && matchesStatus;
        });
    }

    function renderCategories() {
        const filtered = getFilteredCategories();

        tableBody.innerHTML = filtered.map(category => {
            const imageURL = safeImageURL(category.image || "");

            const imageMarkup = imageURL
                ? `<img class="category-image"
                        src="${escapeHTML(imageURL)}"
                        alt="${escapeHTML(category.name)}"
                        loading="lazy"
                        referrerpolicy="no-referrer">`
                : `<div class="category-image category-placeholder">
                        <i class="fa-solid fa-layer-group"></i>
                   </div>`;

            return `
                <tr>
                    <td>
                        <div class="category-cell">
                            ${imageMarkup}
                            <div>
                                <div class="category-name">
                                    ${escapeHTML(category.name)}
                                </div>
                                <small style="color:#858394">
                                    Category
                                </small>
                            </div>
                        </div>
                    </td>

                    <td>
                        <div class="category-description">
                            ${escapeHTML(category.description || "No description")}
                        </div>
                    </td>

                    <td>
                        <span class="status-badge ${category.status === "active" ? "active" : "inactive"}">
                            ${category.status === "active" ? "Active" : "Inactive"}
                        </span>
                    </td>

                    <td>${formatDate(category.createdAt)}</td>

                    <td>
                        <div class="action-buttons">
                            <button class="action-btn edit"
                                    type="button"
                                    data-action="edit"
                                    data-id="${escapeHTML(category.id)}"
                                    aria-label="Edit ${escapeHTML(category.name)}"
                                    title="Edit">
                                <i class="fa-solid fa-pen"></i>
                            </button>

                            <button class="action-btn delete"
                                    type="button"
                                    data-action="delete"
                                    data-id="${escapeHTML(category.id)}"
                                    aria-label="Delete ${escapeHTML(category.name)}"
                                    title="Delete">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join("");

        emptyState.hidden = filtered.length > 0;

        resultsCount.textContent =
            `Showing ${filtered.length} of ${categories.length} categories`;

        renderStats();
    }

    // ---------- FORM ----------

    function openForm(category = null) {
        form.reset();
        categoryId.value = "";

        if (category) {
            formTitle.textContent = "Edit Category";
            categoryId.value = category.id;
            categoryName.value = category.name;
            categoryDescription.value = category.description || "";
            categoryImage.value = category.image || "";
            categoryStatus.value = category.status;
        } else {
            formTitle.textContent = "Add New Category";
            categoryStatus.value = "active";
        }

        formPanel.hidden = false;
        formPanel.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        categoryName.focus();
    }

    function closeForm() {
        formPanel.hidden = true;
        form.reset();
        categoryId.value = "";
    }

    form.addEventListener("submit", event => {
        event.preventDefault();

        const name = categoryName.value.trim();
        const description = categoryDescription.value.trim();
        const image = categoryImage.value.trim();
        const status = categoryStatus.value;
        const editingId = categoryId.value;

        if (!name) {
            showToast("Please enter a category name.", true);
            categoryName.focus();
            return;
        }

        if (!["active", "inactive"].includes(status)) {
            showToast("Please select a valid status.", true);
            return;
        }

        if (image && !safeImageURL(image)) {
            showToast("Please enter a valid HTTP or HTTPS image URL.", true);
            categoryImage.focus();
            return;
        }

        const duplicate = categories.some(category =>
            category.name.toLowerCase() === name.toLowerCase() &&
            category.id !== editingId
        );

        if (duplicate) {
            showToast("A category with this name already exists.", true);
            categoryName.focus();
            return;
        }

        if (editingId) {
            const index = categories.findIndex(
                category => category.id === editingId
            );

            if (index === -1) {
                showToast("Category not found. Please refresh.", true);
                return;
            }

            const previous = categories[index];

            categories[index] = {
                ...previous,
                name,
                description,
                image,
                status
            };
        } else {
            categories.unshift({
                id: createId(),
                name,
                description,
                image,
                status,
                createdAt: new Date().toISOString()
            });
        }

        if (!saveCategories()) {
            categories = loadCategories();
            renderCategories();
            return;
        }

        renderCategories();
        closeForm();

        showToast(editingId
            ? "Category updated successfully."
            : "Category added successfully.");
    });

    // ---------- EDIT / DELETE ----------

    tableBody.addEventListener("click", event => {
        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const id = button.dataset.id;
        const action = button.dataset.action;

        const category = categories.find(item => item.id === id);

        if (!category) {
            showToast("Category not found.", true);
            return;
        }

        if (action === "edit") {
            openForm(category);
            return;
        }

        if (action === "delete") {
            const confirmed = window.confirm(
                `Delete "${category.name}"? This cannot be undone.`
            );

            if (!confirmed) return;

            const previous = categories;
            categories = categories.filter(item => item.id !== id);

            if (!saveCategories()) {
                categories = previous;
                renderCategories();
                return;
            }

            renderCategories();
            showToast("Category deleted.");
        }
    });

    // ---------- SEARCH / FILTER ----------

    searchInput.addEventListener("input", renderCategories);

    globalSearch.addEventListener("input", () => {
        searchInput.value = globalSearch.value;
        renderCategories();
    });

    statusFilter.addEventListener("change", renderCategories);

    // ---------- BUTTONS ----------

    $("#addCategoryBtn").addEventListener("click", () => openForm());

    $("#closeFormBtn").addEventListener("click", closeForm);

    $("#cancelFormBtn").addEventListener("click", closeForm);

    // ---------- CSV EXPORT ----------

    $("#exportBtn").addEventListener("click", () => {
        const data = getFilteredCategories();

        if (!data.length) {
            showToast("No categories to export.", true);
            return;
        }

        const fields = [
            "name",
            "description",
            "status",
            "createdAt",
            "image"
        ];

        const csvCell = value =>
            '"' + String(value ?? "").replace(/"/g, '""') + '"';

        const rows = [
            fields.join(","),
            ...data.map(category =>
                fields.map(field => csvCell(category[field])).join(",")
            )
        ];

        // UTF-8 BOM helps spreadsheet programs read text correctly.
        const blob = new Blob(
            ["\uFEFF" + rows.join("\r\n")],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "lucky-styles-categories.csv";
        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);
        showToast("CSV export started.");
    });

    // ---------- MOBILE SIDEBAR ----------

    const sidebar = $("#sidebar");
    const menuToggle = $("#menuToggle");
    const overlay = $("#sidebarOverlay");

    function setSidebar(open) {
        sidebar.classList.toggle("is-open", open);
        overlay.classList.toggle("is-visible", open);
        menuToggle.setAttribute("aria-expanded", String(open));
    }

    menuToggle.addEventListener("click", () => {
        setSidebar(!sidebar.classList.contains("is-open"));
    });

    overlay.addEventListener("click", () => setSidebar(false));

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            setSidebar(false);

            if (!formPanel.hidden) {
                closeForm();
            }
        }
    });

    sidebar.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => setSidebar(false));
    });

    // ---------- START ----------

    if (!localStorage.getItem(STORAGE_KEY)) {
        saveCategories();
    }

    renderCategories();
})();
