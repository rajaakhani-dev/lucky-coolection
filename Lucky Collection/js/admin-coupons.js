
/* ==================================================
   FILE: js/admin-coupons.js
   PAGE: Admin Coupons Management
   FEATURES:
   Add, Edit, Delete, Search, Filter, CSV Export
   Demo storage: localStorage
   ================================================== */

document.addEventListener("DOMContentLoaded", function () {

    // 01. SELECT HTML ELEMENTS
    const form = document.getElementById("couponForm");
    const formPanel = document.getElementById("couponFormPanel");

    const idInput = document.getElementById("couponId");
    const codeInput = document.getElementById("couponCode");
    const typeInput = document.getElementById("discountType");
    const valueInput = document.getElementById("discountValue");
    const minOrderInput = document.getElementById("minOrder");
    const startInput = document.getElementById("startDate");
    const endInput = document.getElementById("expiryDate");
    const limitInput = document.getElementById("usageLimit");
    const statusInput = document.getElementById("couponStatus");

    const tableBody = document.getElementById("couponTableBody");
    const emptyState = document.getElementById("couponEmpty");
    const searchInput = document.getElementById("couponSearch");
    const filterInput = document.getElementById("statusFilter");

    const totalEl = document.getElementById("totalCoupons");
    const activeEl = document.getElementById("activeCoupons");
    const expiredEl = document.getElementById("expiredCoupons");
    const usageEl = document.getElementById("totalUsage");

    const heading = document.getElementById("formHeading");
    const saveBtn = document.getElementById("saveCouponBtn");
    const resultsCount = document.getElementById("couponResultsCount");

    const STORAGE_KEY = "luckyStylesCoupons";


    // 02. DATE HELPERS
    function today() {
        const date = new Date();

        return [
            date.getFullYear(),
            String(date.getMonth() + 1).padStart(2, "0"),
            String(date.getDate()).padStart(2, "0")
        ].join("-");
    }

    function isExpired(coupon) {
        return coupon.endDate < today();
    }

    function hasStarted(coupon) {
        return coupon.startDate <= today();
    }

    function usageLimitReached(coupon) {
        return coupon.usageLimit !== null &&
            Number(coupon.usageCount || 0) >= Number(coupon.usageLimit);
    }

    function getStatus(coupon) {
        if (isExpired(coupon)) return "expired";
        if (coupon.status !== "active") return "inactive";
        if (!hasStarted(coupon)) return "inactive";
        if (usageLimitReached(coupon)) return "inactive";

        return "active";
    }

    function statusLabel(status) {
        return {
            active: "Active",
            inactive: "Inactive",
            expired: "Expired"
        }[status];
    }


    // 03. SAFE STORAGE
    function loadCoupons() {
        try {
            const data = JSON.parse(
                localStorage.getItem(STORAGE_KEY) || "[]"
            );

            if (!Array.isArray(data)) return [];

            return data.filter(function (item) {
                return item &&
                    typeof item.id === "string" &&
                    typeof item.code === "string";
            });

        } catch (error) {
            console.error("Coupon storage read error:", error);
            return [];
        }
    }

    let coupons = loadCoupons();

    function saveCoupons() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(coupons));
            return true;
        } catch (error) {
            console.error("Coupon storage save error:", error);

            alert(
                "Coupons save nahi ho sake. Browser storage available hai ya nahi check karo."
            );

            return false;
        }
    }

    function newId() {
        if (crypto.randomUUID) {
            return crypto.randomUUID();
        }

        return Date.now().toString(36) +
            Math.random().toString(36).slice(2);
    }


    // 04. FORM SHOW AND HIDE
    function openForm() {
        formPanel.hidden = false;

        formPanel.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        codeInput.focus();
    }

    function resetForm() {
        form.reset();

        idInput.value = "";
        heading.textContent = "Add New Coupon";
        saveBtn.textContent = "Save Coupon";

        startInput.min = today();
        endInput.min = today();
    }

    function closeForm() {
        resetForm();
        formPanel.hidden = true;
    }

    document.getElementById("addCouponBtn").addEventListener(
        "click",
        function () {
            resetForm();
            openForm();
        }
    );

    document.getElementById("closeFormBtn").addEventListener(
        "click", closeForm
    );

    document.getElementById("cancelCouponBtn").addEventListener(
        "click", closeForm
    );


    // 05. DATE VALIDATION
    startInput.min = today();
    endInput.min = today();

    startInput.addEventListener("change", function () {
        endInput.min = startInput.value || today();

        if (endInput.value && endInput.value < startInput.value) {
            endInput.value = "";
        }
    });


    // 06. ADD OR UPDATE COUPON
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const code = codeInput.value.trim().toUpperCase();
        const type = typeInput.value;
        const value = Number(valueInput.value);
        const minimum = Number(minOrderInput.value || 0);
        const start = startInput.value;
        const end = endInput.value;
        const limitText = limitInput.value.trim();
        const status = statusInput.value;

        if (!/^[A-Z0-9_-]{3,30}$/.test(code)) {
            alert("Coupon code 3-30 characters ka ho: letters, numbers, _ ya -.");
            codeInput.focus();
            return;
        }

        if (!Number.isFinite(value) || value <= 0) {
            alert("Discount value zero se zyada enter karo.");
            valueInput.focus();
            return;
        }

        if (type === "percentage" && value > 100) {
            alert("Percentage discount 100 se zyada nahi ho sakta.");
            valueInput.focus();
            return;
        }

        if (!Number.isFinite(minimum) || minimum < 0) {
            alert("Minimum order valid amount enter karo.");
            minOrderInput.focus();
            return;
        }

        if (!start || !end || end < start) {
            alert("End date, start date ke barabar ya uske baad honi chahiye.");
            return;
        }

        if (limitText !== "" &&
            (!Number.isInteger(Number(limitText)) || Number(limitText) < 1)) {
            alert("Usage limit positive whole number honi chahiye.");
            limitInput.focus();
            return;
        }

        const duplicate = coupons.some(function (coupon) {
            return coupon.code.toUpperCase() === code &&
                coupon.id !== idInput.value;
        });

        if (duplicate) {
            alert("Ye coupon code pehle se mojood hai.");
            codeInput.focus();
            return;
        }

        const oldCoupon = coupons.find(function (coupon) {
            return coupon.id === idInput.value;
        });

        const record = {
            id: oldCoupon ? oldCoupon.id : newId(),
            code: code,
            discountType: type,
            discountValue: value,
            minOrder: minimum,
            startDate: start,
            endDate: end,
            usageLimit: limitText === "" ? null : Number(limitText),
            usageCount: oldCoupon ? Number(oldCoupon.usageCount || 0) : 0,
            status: status,
            createdAt: oldCoupon
                ? oldCoupon.createdAt
                : new Date().toISOString()
        };

        const previous = [...coupons];

        if (oldCoupon) {
            coupons = coupons.map(function (coupon) {
                return coupon.id === oldCoupon.id ? record : coupon;
            });
        } else {
            coupons.unshift(record);
        }

        if (!saveCoupons()) {
            coupons = previous;
            return;
        }

        renderCoupons();
        closeForm();

        alert(oldCoupon ? "Coupon update ho gaya!" : "Coupon create ho gaya!");
    });


    // 07. EDIT COUPON
    function editCoupon(id) {
        const coupon = coupons.find(function (item) {
            return item.id === id;
        });

        if (!coupon) return;

        idInput.value = coupon.id;
        codeInput.value = coupon.code;
        typeInput.value = coupon.discountType;
        valueInput.value = coupon.discountValue;
        minOrderInput.value = coupon.minOrder ?? 0;
        startInput.value = coupon.startDate;
        endInput.value = coupon.endDate;
        limitInput.value = coupon.usageLimit ?? "";
        statusInput.value = coupon.status;

        startInput.min = today();
        endInput.min = coupon.startDate || today();

        heading.textContent = "Edit Coupon";
        saveBtn.textContent = "Update Coupon";

        openForm();
    }


    // 08. DELETE COUPON
    function deleteCoupon(id) {
        const coupon = coupons.find(function (item) {
            return item.id === id;
        });

        if (!coupon) return;

        if (!confirm(`Delete "${coupon.code}"? This cannot be undone.`)) {
            return;
        }

        const previous = [...coupons];

        coupons = coupons.filter(function (item) {
            return item.id !== id;
        });

        if (!saveCoupons()) {
            coupons = previous;
            return;
        }

        renderCoupons();
    }


    // 09. ACTIVATE / DEACTIVATE
    function toggleCoupon(id) {
        const coupon = coupons.find(function (item) {
            return item.id === id;
        });

        if (!coupon) return;

        if (isExpired(coupon)) {
            alert("Ye coupon expire ho gaya hai. Pehle end date update karo.");
            return;
        }

        if (usageLimitReached(coupon)) {
            alert("Is coupon ki usage limit complete ho chuki hai.");
            return;
        }

        const previous = coupon.status;

        coupon.status = coupon.status === "active"
            ? "inactive"
            : "active";

        if (!saveCoupons()) {
            coupon.status = previous;
            return;
        }

        renderCoupons();
    }


    // 10. FORMAT HELPERS
    function money(amount) {
        return "Rs " + Number(amount || 0).toLocaleString("en-PK", {
            maximumFractionDigits: 2
        });
    }

    function displayDate(date) {
        if (!date) return "—";

        const parts = date.split("-");
        return parts.length === 3
            ? `${parts[0]}-${parts[1]}-${parts[2]}`
            : date;
    }

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, function (char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[char];
        });
    }

    function discountText(coupon) {
        return coupon.discountType === "percentage"
            ? `${coupon.discountValue}% OFF`
            : `${money(coupon.discountValue)} OFF`;
    }


    // 11. RENDER COUPON TABLE
    function renderCoupons() {
        const query = searchInput.value.trim().toLowerCase();
        const selected = filterInput.value;

        const filtered = coupons.filter(function (coupon) {
            const matchesSearch = coupon.code.toLowerCase().includes(query);
            const status = getStatus(coupon);
            const matchesStatus = selected === "all" || status === selected;

            return matchesSearch && matchesStatus;
        });

        tableBody.innerHTML = "";

        filtered.forEach(function (coupon, index) {
            const status = getStatus(coupon);

            const usage = coupon.usageLimit === null
                ? `${Number(coupon.usageCount || 0)} / ∞`
                : `${Number(coupon.usageCount || 0)} / ${coupon.usageLimit}`;

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${index + 1}</td>

                <td>
                    <div class="coupon-code-name">
                        <strong>${escapeHTML(coupon.code)}</strong>
                        <small>Discount coupon</small>
                    </div>
                </td>

                <td>
                    <span class="coupon-discount-tag">
                        ${escapeHTML(discountText(coupon))}
                    </span>
                </td>

                <td>${escapeHTML(money(coupon.minOrder))}</td>
                <td>${escapeHTML(displayDate(coupon.startDate))}</td>
                <td>${escapeHTML(displayDate(coupon.endDate))}</td>

                <td>
                    <span class="coupon-status ${status}">
                        ${statusLabel(status)}
                    </span>
                </td>

                <td>${escapeHTML(usage)}</td>

                <td>
                    <div class="coupon-actions">
                        <button type="button"
                                class="coupon-action-btn"
                                data-action="edit"
                                data-id="${escapeHTML(coupon.id)}"
                                aria-label="Edit coupon">Edit</button>

                        <button type="button"
                                class="coupon-action-btn"
                                data-action="toggle"
                                data-id="${escapeHTML(coupon.id)}"
                                ${status === "expired" || usageLimitReached(coupon) ? "disabled" : ""}>
                            ${coupon.status === "active" ? "Off" : "On"}
                        </button>

                        <button type="button"
                                class="coupon-action-btn delete"
                                data-action="delete"
                                data-id="${escapeHTML(coupon.id)}"
                                aria-label="Delete coupon">×</button>
                    </div>
                </td>
            `;

            tableBody.appendChild(row);
        });

        emptyState.hidden = filtered.length !== 0;
        resultsCount.textContent =
            `${filtered.length} coupon${filtered.length === 1 ? "" : "s"}`;

        updateStats();
    }


    // 12. TABLE ACTIONS
    tableBody.addEventListener("click", function (event) {
        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const id = button.dataset.id;

        if (button.dataset.action === "edit") {
            editCoupon(id);
        }

        if (button.dataset.action === "delete") {
            deleteCoupon(id);
        }

        if (button.dataset.action === "toggle") {
            toggleCoupon(id);
        }
    });


    // 13. SEARCH AND FILTER
    searchInput.addEventListener("input", renderCoupons);
    filterInput.addEventListener("change", renderCoupons);


    // 14. UPDATE STATISTICS
    function updateStats() {
        totalEl.textContent = coupons.length;

        activeEl.textContent = coupons.filter(function (coupon) {
            return getStatus(coupon) === "active";
        }).length;

        expiredEl.textContent = coupons.filter(function (coupon) {
            return isExpired(coupon);
        }).length;

        usageEl.textContent = coupons.reduce(function (sum, coupon) {
            return sum + Number(coupon.usageCount || 0);
        }, 0).toLocaleString("en-PK");
    }


    // 15. EXPORT CSV
    document.getElementById("exportCouponsBtn").addEventListener(
        "click",
        function () {
            if (coupons.length === 0) {
                alert("Export karne ke liye koi coupon nahi hai.");
                return;
            }

            const headers = [
                "Code", "Discount Type", "Discount Value",
                "Minimum Order", "Start Date", "End Date",
                "Usage Limit", "Usage Count", "Status"
            ];

            function csvCell(value) {
                let text = String(value ?? "");

                if (/^[\s]*[=+\-@]/.test(text)) {
                    text = "'" + text;
                }

                return '"' + text.replace(/"/g, '""') + '"';
            }

            const rows = coupons.map(function (coupon) {
                return [
                    coupon.code,
                    coupon.discountType,
                    coupon.discountValue,
                    coupon.minOrder,
                    coupon.startDate,
                    coupon.endDate,
                    coupon.usageLimit === null ? "Unlimited" : coupon.usageLimit,
                    coupon.usageCount || 0,
                    getStatus(coupon)
                ];
            });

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
            link.download = "lucky-styles-coupons.csv";

            document.body.appendChild(link);
            link.click();
            link.remove();

            URL.revokeObjectURL(url);
        }
    );


    // 16. MOBILE SIDEBAR
    const sidebar = document.getElementById("adminSidebar");
    const toggle = document.getElementById("sidebarToggle");

    toggle.addEventListener("click", function () {
        sidebar.classList.toggle("active");
    });

    document.addEventListener("click", function (event) {
        if (
            window.innerWidth <= 850 &&
            sidebar.classList.contains("active") &&
            !sidebar.contains(event.target) &&
            !toggle.contains(event.target)
        ) {
            sidebar.classList.remove("active");
        }
    });


    // 17. INITIAL RENDER
    formPanel.hidden = true;
    renderCoupons();

});
