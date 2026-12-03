
/* ==================================================
   FILE: js/admin-products.js
   PAGE: Lucky Styles Admin Products
   FEATURES: CRUD, Search, Filters, Image Preview,
             Stock Management, CSV Export
   STORAGE: localStorage demo
   ================================================== */

   import { db } from "../firebase/config.js";

import {
    collection,
    getDocs,
    addDoc,
    updateDoc,
    deleteDoc,
    doc
} from "https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js";

document.addEventListener("DOMContentLoaded", () => {

    
    // 01. STORAGE
    const STORAGE_KEY = "luckyStylesAdminProducts";

    const $ = (id) => document.getElementById(id);

    const form = $("productForm");
    const panel = $("productFormPanel");
    const tableBody = $("productTableBody");
    const emptyState = $("productEmpty");
    const searchInput = $("productSearch");
    const categoryFilter = $("categoryFilter");
    const stockFilter = $("stockFilter");
    const statusFilter = $("statusFilter");
    const imageInput = $("productImage");
    const imagePreview = $("productImagePreview");

    const fields = {
        id: $("productId"),
        name: $("productName"),
        sku: $("productSku"),
        category: $("productCategory"),
        price: $("productPrice"),
        salePrice: $("productSalePrice"),
        stock: $("productStock"),
        status: $("productStatus"),
        image: $("productImage"),
        description: $("productDescription")
    };

    // 02. INITIAL DEMO PRODUCTS
    // Ye sirf pehli dafa empty storage par add honge.
    const sampleProducts = [
        {
            id: "sample-dress",
            name: "Stylish Dress",
            sku: "LS-FASH-001",
            category: "Fashion",
            price: 2499,
            salePrice: null,
            stock: 3,
            status: "active",
            image: "",
            description: "Stylish fashion dress.",
            createdAt: new Date().toISOString()
        },
        {
            id: "sample-beauty",
            name: "Beauty Collection",
            sku: "LS-BEAU-002",
            category: "Beauty",
            price: 1799,
            salePrice: null,
            stock: 5,
            status: "active",
            image: "",
            description: "Beauty and personal care collection.",
            createdAt: new Date().toISOString()
        },
        {
            id: "sample-bag",
            name: "Premium Hand Bag",
            sku: "LS-ACC-003",
            category: "Accessories",
            price: 3499,
            salePrice: null,
            stock: 15,
            status: "active",
            image: "",
            description: "Premium everyday handbag.",
            createdAt: new Date().toISOString()
        },
        {
            id: "sample-lifestyle",
            name: "Premium Lifestyle Item",
            sku: "LS-LIFE-004",
            category: "Lifestyle",
            price: 2999,
            salePrice: null,
            stock: 0,
            status: "draft",
            image: "",
            description: "Premium lifestyle product.",
            createdAt: new Date().toISOString()
        }
    ];

   
    // Firebase se products load karna

    let products = [];

    async function loadProducts() {
        try {
            const snapshot = await getDocs(
                collection(db, "products")
            );

            products = snapshot.docs.map((item) => {
                const data = item.data();

                return {
                    id: item.id,
                    name: data.name || data.productName || "",
                    sku: data.sku || "",
                    category: data.category || "",
                    price: Number(data.price || 0),
                    salePrice: data.salePrice ?? null,
                    stock: Number(data.stock || 0),
                    status: data.status || "active",
                    image: data.image || "",
                    description: data.description || "",
                    createdAt: data.createdAt || "",
                    updatedAt: data.updatedAt || ""
                };
            });

            renderProducts();

            console.log("Firebase products loaded:", products);

        } catch (error) {
            console.error("Firebase products error:", error);

            alert(
                "Firebase se products load nahi hue. Console mein error check karo."
            );
        }
    }


  function createId() {
    return crypto.randomUUID
        ? crypto.randomUUID()
        : Date.now().toString(36) +
          Math.random().toString(36).slice(2);
}


    // 03. FORM OPEN / CLOSE
    function openForm() {
        panel.hidden = false;

        panel.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    function resetForm() {
        form.reset();
        fields.id.value = "";

        $("productFormTitle").textContent = "Add New Product";
        $("saveProductBtn").textContent = "Save Product";

        fields.stock.value = "0";
        fields.status.value = "active";

        resetImagePreview();
    }

    function closeForm() {
        resetForm();
        panel.hidden = true;
    }

    $("addProductBtn").addEventListener("click", () => {
        resetForm();
        openForm();
    });

    $("closeProductForm").addEventListener("click", closeForm);
    $("cancelProductBtn").addEventListener("click", closeForm);


    // 04. IMAGE PREVIEW
    function resetImagePreview() {
        imagePreview.replaceChildren();

        const icon = document.createElement("span");
        icon.textContent = "◇";

        const message = document.createElement("p");
        message.textContent = "Product image will appear here";

        imagePreview.append(icon, message);
    }

    function showImagePreview(url) {
        imagePreview.replaceChildren();

        if (!url) {
            resetImagePreview();
            return;
        }

        try {
            const parsed = new URL(url);

            if (!["http:", "https:"].includes(parsed.protocol)) {
                resetImagePreview();
                return;
            }
        } catch {
            resetImagePreview();
            return;
        }

        const img = document.createElement("img");
        img.src = url;
        img.alt = "Product preview";
        img.referrerPolicy = "no-referrer";

        img.addEventListener("error", resetImagePreview, { once: true });
        imagePreview.appendChild(img);
    }

    imageInput.addEventListener("input", () => {
        showImagePreview(imageInput.value.trim());
    });


    // 05. HELPER FUNCTIONS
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
        return "Rs " + Number(value || 0).toLocaleString("en-PK", {
            maximumFractionDigits: 2
        });
    }

    function validImageUrl(value) {
        if (!value) return "";

        try {
            const url = new URL(value);

            return ["http:", "https:"].includes(url.protocol)
                ? url.href
                : "";
        } catch {
            return "";
        }
    }

    function stockStatus(product) {
        const stock = Number(product.stock);

        if (stock <= 0) return "out";
        if (stock <= 5) return "low";

        return "good";
    }

    function stockLabel(product) {
        const status = stockStatus(product);

        if (status === "out") return "Out of Stock";
        if (status === "low") return `${product.stock} left`;

        return `${product.stock} in stock`;
    }

    function effectivePrice(product) {
        const sale = Number(product.salePrice);

        if (
            product.salePrice !== null &&
            product.salePrice !== "" &&
            Number.isFinite(sale) &&
            sale > 0 &&
            sale < Number(product.price)
        ) {
            return sale;
        }

        return Number(product.price);
    }


   
// ==================================================
// 06. ADD / UPDATE PRODUCT — FIREBASE
// ==================================================

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = fields.name.value.trim();
    const sku = fields.sku.value.trim().toUpperCase();
    const category = fields.category.value;
    const price = Number(fields.price.value);
    const saleText = fields.salePrice.value.trim();
    const salePrice = saleText === "" ? null : Number(saleText);
    const stock = Number(fields.stock.value);
    const status = fields.status.value;
    const image = fields.image.value.trim();
    const description = fields.description.value.trim();

    // Validate product name
    if (!name) {
        alert("Product name enter karo.");
        fields.name.focus();
        return;
    }

    // Validate category
    if (!category) {
        alert("Product category select karo.");
        fields.category.focus();
        return;
    }

    // Validate regular price
    if (!Number.isFinite(price) || price <= 0) {
        alert("Price zero se zyada hona chahiye.");
        fields.price.focus();
        return;
    }

    // Validate sale price
    if (
        salePrice !== null &&
        (!Number.isFinite(salePrice) ||
            salePrice <= 0 ||
            salePrice >= price)
    ) {
        alert("Sale price, regular price se kam honi chahiye.");
        fields.salePrice.focus();
        return;
    }

    // Validate stock quantity
    if (!Number.isInteger(stock) || stock < 0) {
        alert("Stock quantity zero ya positive whole number honi chahiye.");
        fields.stock.focus();
        return;
    }

    // Validate product status
    if (status !== "active" && status !== "draft") {
        alert("Valid product status select karo.");
        return;
    }

    // Validate image URL
    if (image && !validImageUrl(image)) {
        alert("Image ke liye valid HTTP/HTTPS URL enter karo.");
        fields.image.focus();
        return;
    }

    // Check duplicate SKU
    const editingId = fields.id.value;

    const duplicateSku = sku && products.some(product =>
        product.sku &&
        product.sku.toUpperCase() === sku &&
        product.id !== editingId
    );

    if (duplicateSku) {
        alert("Ye SKU kisi aur product ke saath use ho raha hai.");
        fields.sku.focus();
        return;
    }

    // Find existing product
    const existing = products.find(
        product => product.id === editingId
    );

    // Prepare Firebase product data
    const now = new Date().toISOString();

    const record = {
        name,
        sku,
        category,
        price,
        salePrice,
        stock,
        status,
        image: validImageUrl(image),
        description,
        createdAt: existing ? existing.createdAt : now,
        updatedAt: now
    };

    // Save new product or update existing product
    try {
        if (existing) {
            await updateDoc(
                doc(db, "products", editingId),
                record
            );
        } else {
            await addDoc(
                collection(db, "products"),
                record
            );
        }

        await loadProducts();
        closeForm();

        alert(
            existing
                ? "Product Firebase mein update ho gaya!"
                : "Product Firebase mein add ho gaya!"
        );

    } catch (error) {
        console.error("Product save error:", error);
        alert("Product save nahi hua. Console mein error check karo.");
    }
});


// ==================================================
// 07. EDIT PRODUCT — FIREBASE
// ==================================================

function editProduct(id) {
    const product = products.find(item => item.id === id);

    if (!product) return;

    fields.id.value = product.id;
    fields.name.value = product.name;
    fields.sku.value = product.sku || "";
    fields.category.value = product.category;
    fields.price.value = product.price;
    fields.salePrice.value = product.salePrice ?? "";
    fields.stock.value = product.stock;
    fields.status.value = product.status;
    fields.image.value = product.image || "";
    fields.description.value = product.description || "";

    $("productFormTitle").textContent = "Edit Product";
    $("saveProductBtn").textContent = "Update Product";

    showImagePreview(product.image || "");
    openForm();
}


// ==================================================
// 08. DELETE PRODUCT — FIREBASE
// ==================================================

async function deleteProduct(id) {
    const product = products.find(item => item.id === id);

    if (!product) return;

    const confirmed = confirm(
        `Kya tum "${product.name}" ko Firebase se delete karna chahte ho?`
    );

    if (!confirmed) return;

    try {
        await deleteDoc(doc(db, "products", id));

        await loadProducts();

        alert("Product Firebase se delete ho gaya!");

    } catch (error) {
        console.error("Product delete error:", error);
        alert("Product delete nahi hua. Console mein error check karo.");
    }
}


// ==================================================
// 09. TOGGLE PRODUCT STATUS — FIREBASE
// ==================================================

async function toggleStatus(id) {
    const product = products.find(item => item.id === id);

    if (!product) return;

    const newStatus = product.status === "active"
        ? "draft"
        : "active";

    try {
        await updateDoc(
            doc(db, "products", id),
            {
                status: newStatus,
                updatedAt: new Date().toISOString()
            }
        );

        await loadProducts();

    } catch (error) {
        console.error("Product status error:", error);
        alert("Product status change nahi hua. Console check karo.");
    }
}


    // 10. RENDER PRODUCTS
    function renderProducts() {
        const query = searchInput.value.trim().toLowerCase();
        const category = categoryFilter.value;
        const stockFilterValue = stockFilter.value;
        const status = statusFilter.value;

        const filtered = products.filter(product => {
            const searchable = [
                product.name,
                product.sku,
                product.category
            ].join(" ").toLowerCase();

            const matchesSearch = searchable.includes(query);
            const matchesCategory =
                category === "all" || product.category === category;

            const stock = stockStatus(product);

            const matchesStock =
                stockFilterValue === "all" ||
                (stockFilterValue === "in" && stock === "good") ||
                (stockFilterValue === "low" && stock === "low") ||
                (stockFilterValue === "out" && stock === "out");

            const matchesStatus =
                status === "all" || product.status === status;

            return matchesSearch &&
                matchesCategory &&
                matchesStock &&
                matchesStatus;
        });

        tableBody.replaceChildren();

        filtered.forEach(product => {
            const row = document.createElement("tr");
            const safeImage = validImageUrl(product.image || "");
            const safeId = escapeHTML(product.id);
            const stock = stockStatus(product);

            const imageMarkup = safeImage
                ? `<img src="${escapeHTML(safeImage)}" alt=""
                        loading="lazy" referrerpolicy="no-referrer">`
                : "◇";

            const priceMarkup = product.salePrice &&
                Number(product.salePrice) > 0 &&
                Number(product.salePrice) < Number(product.price)
                ? `<div class="product-price-cell">
                        <strong>${escapeHTML(money(product.salePrice))}</strong>
                        <del>${escapeHTML(money(product.price))}</del>
                   </div>`
                : `<div class="product-price-cell">
                        <strong>${escapeHTML(money(product.price))}</strong>
                   </div>`;

            row.innerHTML = `
                <td>
                    <div class="product-name-cell">
                        <div class="product-thumb">${imageMarkup}</div>
                        <div class="product-name-text">
                            <strong>${escapeHTML(product.name)}</strong>
                            <small>${escapeHTML(product.description || "No description")}</small>
                        </div>
                    </div>
                </td>

                <td>${escapeHTML(product.sku || "—")}</td>
                <td>${escapeHTML(product.category)}</td>
                <td>${priceMarkup}</td>

                <td>
                    <span class="product-stock ${stock}">
                        ${escapeHTML(stockLabel(product))}
                    </span>
                </td>

                <td>
                    <span class="product-status ${escapeHTML(product.status)}">
                        ${product.status === "active" ? "Active" : "Draft"}
                    </span>
                </td>

                <td>
                    <div class="product-actions">
                        <button type="button"
                                class="product-action-btn"
                                data-action="edit"
                                data-id="${safeId}"
                                aria-label="Edit product">Edit</button>

                        <button type="button"
                                class="product-action-btn"
                                data-action="toggle"
                                data-id="${safeId}">
                            ${product.status === "active" ? "Draft" : "Activate"}
                        </button>

                        <button type="button"
                                class="product-action-btn delete"
                                data-action="delete"
                                data-id="${safeId}"
                                aria-label="Delete product">×</button>
                    </div>
                </td>
            `;

            // If a remote image fails, display a neutral placeholder.
            const thumbImage = row.querySelector(".product-thumb img");

            if (thumbImage) {
                thumbImage.addEventListener("error", () => {
                    const thumb = thumbImage.parentElement;
                    thumb.replaceChildren();
                    thumb.textContent = "◇";
                }, { once: true });
            }

            tableBody.appendChild(row);
        });

        emptyState.hidden = filtered.length > 0;

        $("productResultsCount").textContent =
            `${filtered.length} product${filtered.length === 1 ? "" : "s"}`;

        updateStats();
    }


    // 11. TABLE ACTIONS
    tableBody.addEventListener("click", event => {
        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const { action, id } = button.dataset;

        if (action === "edit") editProduct(id);
        if (action === "delete") deleteProduct(id);
        if (action === "toggle") toggleStatus(id);
    });


    // 12. SEARCH AND FILTERS
    searchInput.addEventListener("input", renderProducts);
    categoryFilter.addEventListener("change", renderProducts);
    stockFilter.addEventListener("change", renderProducts);
    statusFilter.addEventListener("change", renderProducts);


    // 13. DASHBOARD STATS
    function updateStats() {
        $("totalProducts").textContent = products.length;

        $("activeProducts").textContent = products.filter(
            product => product.status === "active"
        ).length;

        $("lowStockProducts").textContent = products.filter(
            product => Number(product.stock) > 0 &&
                       Number(product.stock) <= 5
        ).length;

        $("outOfStockProducts").textContent = products.filter(
            product => Number(product.stock) <= 0
        ).length;
    }


    // 14. CSV EXPORT
    $("exportProductsBtn").addEventListener("click", () => {
        if (!products.length) {
            alert("Export karne ke liye products nahi hain.");
            return;
        }

        const headers = [
            "Name", "SKU", "Category", "Price",
            "Sale Price", "Stock", "Status",
            "Image URL", "Description"
        ];

        function csvCell(value) {
            let text = String(value ?? "");

            // Prevent common spreadsheet formula injection.
            if (/^[\s]*[=+\-@]/.test(text)) {
                text = "'" + text;
            }

            return '"' + text.replace(/"/g, '""') + '"';
        }

        const rows = products.map(product => [
            product.name,
            product.sku,
            product.category,
            product.price,
            product.salePrice ?? "",
            product.stock,
            product.status,
            product.image,
            product.description
        ]);

        const csv = [headers, ...rows]
            .map(row => row.map(csvCell).join(","))
            .join("\r\n");

        const blob = new Blob(
            ["\uFEFF" + csv],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "lucky-styles-products.csv";

        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);
    });


    // 15. MOBILE SIDEBAR
    const sidebar = $("adminSidebar");
    const sidebarToggle = $("sidebarToggle");

    sidebarToggle.addEventListener("click", () => {
        sidebar.classList.toggle("active");
    });

    document.addEventListener("click", event => {
        if (
            window.innerWidth <= 850 &&
            sidebar.classList.contains("active") &&
            !sidebar.contains(event.target) &&
            !sidebarToggle.contains(event.target)
        ) {
            sidebar.classList.remove("active");
        }
    });


    // 16. INITIAL RENDER
  panel.hidden = true;
loadProducts();

});
