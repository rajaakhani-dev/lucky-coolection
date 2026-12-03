
/* ==========================================
   LUCKY STYLES - REVIEWS ADMIN JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // HTML Elements
    const reviewsTableBody = document.getElementById("reviewsTableBody");
    const searchInput = document.getElementById("reviewSearch");
    const statusFilter = document.getElementById("statusFilter");
    const ratingFilter = document.getElementById("ratingFilter");

    const totalReviews = document.getElementById("totalReviews");
    const averageRating = document.getElementById("averageRating");
    const pendingReviews = document.getElementById("pendingReviews");
    const approvedReviews = document.getElementById("approvedReviews");

    const reviewCount = document.getElementById("reviewCount");
    const resultsCount = document.getElementById("resultsCount");

    const reviewModal = document.getElementById("reviewModal");
    const modalReviewDetails = document.getElementById("modalReviewDetails");
    const closeModal = document.getElementById("closeModal");

    const exportBtn = document.getElementById("exportReviews");
    const emptyState = document.getElementById("reviewsEmpty");

    // Demo Reviews
    const defaultReviews = [
        {
            id: 1,
            customer: "Ayesha Khan",
            email: "ayesha@example.com",
            product: "Stylish Dress Fashion",
            rating: 5,
            comment: "Beautiful dress! Quality bohat achi hai.",
            date: "2026-10-10",
            status: "approved"
        },
        {
            id: 2,
            customer: "Fatima Ali",
            email: "fatima@example.com",
            product: "Premium Hand Bag",
            rating: 4,
            comment: "Bag acha hai aur delivery bhi time par hui.",
            date: "2026-10-09",
            status: "pending"
        },
        {
            id: 3,
            customer: "Sara Ahmed",
            email: "sara@example.com",
            product: "Beauty Collection",
            rating: 3,
            comment: "Product theek hai, lekin packaging behtar ho sakti hai.",
            date: "2026-10-08",
            status: "pending"
        },
        {
            id: 4,
            customer: "Zainab Noor",
            email: "zainab@example.com",
            product: "Lifestyle Collection",
            rating: 5,
            comment: "Excellent product. I really love it!",
            date: "2026-10-07",
            status: "approved"
        },
        {
            id: 5,
            customer: "Hira Malik",
            email: "hira@example.com",
            product: "Stylish Dress Fashion",
            rating: 2,
            comment: "Size expected se different tha.",
            date: "2026-10-06",
            status: "rejected"
        }
    ];

    // Load reviews from localStorage
    let reviews = loadReviews();

    function loadReviews() {
        try {
            const savedReviews = localStorage.getItem("luckyStylesReviews");

            if (savedReviews !== null) {
                const parsedReviews = JSON.parse(savedReviews);

                if (Array.isArray(parsedReviews)) {
                    return parsedReviews;
                }
            }
        } catch (error) {
            console.error("Reviews load error:", error);
        }

        return defaultReviews.map(review => ({ ...review }));
    }

    // Save reviews
    function saveReviews() {
        try {
            localStorage.setItem(
                "luckyStylesReviews",
                JSON.stringify(reviews)
            );
        } catch (error) {
            console.error("Reviews save error:", error);
            showToast("Reviews save nahi ho sake!");
        }
    }

    // Capitalize status
    function formatStatus(status) {
        return status.charAt(0).toUpperCase() + status.slice(1);
    }

    // Generate stars
    function generateStars(rating) {
        return (
            "★".repeat(rating) +
            "☆".repeat(5 - rating)
        );
    }

    // Format date
    function formatDate(date) {
        const parsedDate = new Date(date + "T00:00:00");

        if (Number.isNaN(parsedDate.getTime())) {
            return date || "N/A";
        }

        return parsedDate.toLocaleDateString("en-PK", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    }

    // Prevent HTML injection when displaying text
    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, character => {
            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            };

            return entities[character];
        });
    }

    // Update dashboard statistics
    function updateStats() {
        const total = reviews.length;

        const approved = reviews.filter(
            review => review.status === "approved"
        ).length;

        const pending = reviews.filter(
            review => review.status === "pending"
        ).length;

        const ratingTotal = reviews.reduce(
            (sum, review) => sum + Number(review.rating || 0),
            0
        );

        const average = total ? (ratingTotal / total).toFixed(1) : "0.0";

        if (totalReviews) totalReviews.textContent = total;
        if (averageRating) averageRating.textContent = average;
        if (pendingReviews) pendingReviews.textContent = pending;
        if (approvedReviews) approvedReviews.textContent = approved;
        if (reviewCount) reviewCount.textContent = `${total} Reviews`;
    }

    // Get filtered reviews
    function getFilteredReviews() {
        const searchTerm = searchInput
            ? searchInput.value.trim().toLowerCase()
            : "";

        const selectedStatus = statusFilter
            ? statusFilter.value
            : "all";

        const selectedRating = ratingFilter
            ? ratingFilter.value
            : "all";

        return reviews.filter(review => {
            const matchesSearch = [
                review.customer,
                review.email,
                review.product,
                review.comment
            ].some(value =>
                String(value || "").toLowerCase().includes(searchTerm)
            );

            const matchesStatus =
                selectedStatus === "all" ||
                review.status === selectedStatus;

            const matchesRating =
                selectedRating === "all" ||
                Number(review.rating) === Number(selectedRating);

            return matchesSearch && matchesStatus && matchesRating;
        });
    }

    // Render table
    function renderReviews() {
        if (!reviewsTableBody) {
            console.error("reviewsTableBody HTML element nahi mila.");
            return;
        }

        const filteredReviews = getFilteredReviews();

        reviewsTableBody.innerHTML = filteredReviews.map(review => {
            const statusClass = {
                approved: "status-approved",
                pending: "status-pending",
                rejected: "status-rejected"
            }[review.status] || "status-pending";

            const initials = String(review.customer || "Customer")
                .trim()
                .split(/\s+/)
                .slice(0, 2)
                .map(name => name.charAt(0))
                .join("")
                .toUpperCase();

            return `
                <tr>
                    <td>
                        <div class="customer-cell">
                            <div class="customer-avatar">
                                ${escapeHTML(initials)}
                            </div>

                            <div class="customer-details">
                                <strong>${escapeHTML(review.customer)}</strong>
                                <small>${escapeHTML(review.email)}</small>
                            </div>
                        </div>
                    </td>

                    <td>
                        <div class="product-cell">
                            <strong>${escapeHTML(review.product)}</strong>
                        </div>
                    </td>

                    <td>
                        <span class="table-stars">
                            ${generateStars(Number(review.rating))}
                        </span>
                    </td>

                    <td>
                        <span class="review-text"
                              title="${escapeHTML(review.comment)}">
                            ${escapeHTML(review.comment)}
                        </span>
                    </td>

                    <td>${escapeHTML(formatDate(review.date))}</td>

                    <td>
                        <span class="review-status ${statusClass}">
                            ${escapeHTML(formatStatus(review.status))}
                        </span>
                    </td>

                    <td>
                        <div class="review-actions">
                            <button class="review-action"
                                type="button"
                                data-action="view"
                                data-id="${review.id}"
                                title="View review"
                                aria-label="View review">
                                <i class="fa-solid fa-eye"></i>
                            </button>

                            ${
                                review.status !== "approved"
                                    ? `<button class="review-action approve"
                                        type="button"
                                        data-action="approve"
                                        data-id="${review.id}"
                                        title="Approve review"
                                        aria-label="Approve review">
                                        <i class="fa-solid fa-check"></i>
                                    </button>`
                                    : ""
                            }

                            ${
                                review.status !== "rejected"
                                    ? `<button class="review-action reject"
                                        type="button"
                                        data-action="reject"
                                        data-id="${review.id}"
                                        title="Reject review"
                                        aria-label="Reject review">
                                        <i class="fa-solid fa-ban"></i>
                                    </button>`
                                    : ""
                            }

                            <button class="review-action delete"
                                type="button"
                                data-action="delete"
                                data-id="${review.id}"
                                title="Delete review"
                                aria-label="Delete review">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join("");

        if (emptyState) {
            emptyState.hidden = filteredReviews.length !== 0;
        }

        if (resultsCount) {
            resultsCount.textContent =
                `Showing ${filteredReviews.length} of ${reviews.length} reviews`;
        }

        updateStats();
    }

    // Show toast message
    let toastTimer;

    function showToast(message) {
        let toast = document.getElementById("reviewToast");

        if (!toast) {
            toast = document.createElement("div");
            toast.id = "reviewToast";
            toast.className = "review-toast";
            toast.setAttribute("role", "status");
            document.body.appendChild(toast);
        }

        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 2500);
    }

    // Find review by ID
    function findReview(id) {
        return reviews.find(review => String(review.id) === String(id));
    }

    // Change review status
    function changeStatus(id, status) {
        const review = findReview(id);

        if (!review) {
            showToast("Review nahi mili.");
            return;
        }

        review.status = status;

        saveReviews();
        renderReviews();

        showToast(`Review ${status} successfully!`);
    }

    // Delete review
    function deleteReview(id) {
        const review = findReview(id);

        if (!review) return;

        const confirmed = confirm(
            `Kya aap ${review.customer} ki review delete karna chahte hain?`
        );

        if (!confirmed) return;

        reviews = reviews.filter(
            item => String(item.id) !== String(id)
        );

        saveReviews();
        renderReviews();

        showToast("Review delete ho gayi!");
    }

    // Open review details modal
    function openReviewModal(id) {
        const review = findReview(id);

        if (!review || !reviewModal || !modalReviewDetails) return;

        modalReviewDetails.innerHTML = `
            <p>
                <strong>Customer</strong>
                ${escapeHTML(review.customer)}
            </p>

            <p>
                <strong>Email</strong>
                ${escapeHTML(review.email)}
            </p>

            <p>
                <strong>Product</strong>
                ${escapeHTML(review.product)}
            </p>

            <p>
                <strong>Rating</strong>
                <span class="table-stars">
                    ${generateStars(Number(review.rating))}
                </span>
                (${Number(review.rating)}/5)
            </p>

            <p>
                <strong>Review</strong>
                ${escapeHTML(review.comment)}
            </p>

            <p>
                <strong>Date</strong>
                ${escapeHTML(formatDate(review.date))}
            </p>

            <p>
                <strong>Status</strong>
                ${escapeHTML(formatStatus(review.status))}
            </p>

            <div class="modal-actions">
                <button class="reviews-btn reviews-btn-light"
                    type="button"
                    data-modal-action="approve"
                    data-id="${review.id}">
                    <i class="fa-solid fa-check"></i>
                    Approve
                </button>

                <button class="reviews-btn reviews-btn-light"
                    type="button"
                    data-modal-action="reject"
                    data-id="${review.id}">
                    <i class="fa-solid fa-ban"></i>
                    Reject
                </button>
            </div>
        `;

        reviewModal.hidden = false;
        document.body.style.overflow = "hidden";
    }

    // Close modal
    function hideModal() {
        if (reviewModal) {
            reviewModal.hidden = true;
        }

        document.body.style.overflow = "";
    }

    if (closeModal) {
        closeModal.addEventListener("click", hideModal);
    }

    if (reviewModal) {
        reviewModal.addEventListener("click", event => {
            if (
                event.target === reviewModal ||
                event.target.classList.contains("review-modal-backdrop")
            ) {
                hideModal();
            }
        });
    }

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            hideModal();
        }
    });

    // Handle table actions
    if (reviewsTableBody) {
        reviewsTableBody.addEventListener("click", event => {
            const button = event.target.closest("[data-action]");

            if (!button) return;

            const { action, id } = button.dataset;

            if (action === "view") {
                openReviewModal(id);
            }

            if (action === "approve") {
                changeStatus(id, "approved");
            }

            if (action === "reject") {
                changeStatus(id, "rejected");
            }

            if (action === "delete") {
                deleteReview(id);
            }
        });
    }

    // Handle modal actions
    if (modalReviewDetails) {
        modalReviewDetails.addEventListener("click", event => {
            const button = event.target.closest("[data-modal-action]");

            if (!button) return;

            changeStatus(
                button.dataset.id,
                button.dataset.modalAction
            );

            hideModal();
        });
    }

    // Search
    if (searchInput) {
        searchInput.addEventListener("input", renderReviews);
    }

    // Filters
    if (statusFilter) {
        statusFilter.addEventListener("change", renderReviews);
    }

    if (ratingFilter) {
        ratingFilter.addEventListener("change", renderReviews);
    }

    // Export reviews as CSV
    if (exportBtn) {
        exportBtn.addEventListener("click", () => {
            if (reviews.length === 0) {
                showToast("Export karne ke liye reviews nahi hain.");
                return;
            }

            const headers = [
                "Customer",
                "Email",
                "Product",
                "Rating",
                "Comment",
                "Date",
                "Status"
            ];

            const rows = reviews.map(review => [
                review.customer,
                review.email,
                review.product,
                review.rating,
                review.comment,
                review.date,
                review.status
            ]);

            const escapeCSV = value =>
                `"${String(value ?? "").replace(/"/g, '""')}"`;

            const csvContent = [
                headers,
                ...rows
            ].map(row =>
                row.map(escapeCSV).join(",")
            ).join("\r\n");

            const blob = new Blob(
                ["\uFEFF" + csvContent],
                { type: "text/csv;charset=utf-8;" }
            );

            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = url;
            link.download = "lucky-styles-reviews.csv";

            document.body.appendChild(link);
            link.click();
            link.remove();

            URL.revokeObjectURL(url);

            showToast("Reviews CSV export ho gayi!");
        });
    }

    // Mobile sidebar
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const sidebar = document.querySelector(".sidebar");
    const sidebarOverlay = document.querySelector(".sidebar-overlay");

    function closeSidebar() {
        sidebar?.classList.remove("active");
        sidebarOverlay?.classList.remove("active");
        document.body.classList.remove("sidebar-open");

        if (mobileMenuBtn) {
            mobileMenuBtn.setAttribute("aria-expanded", "false");
        }
    }

    if (mobileMenuBtn && sidebar) {
        mobileMenuBtn.addEventListener("click", () => {
            const isOpen = sidebar.classList.toggle("active");

            sidebarOverlay?.classList.toggle("active", isOpen);
            document.body.classList.toggle("sidebar-open", isOpen);

            mobileMenuBtn.setAttribute(
                "aria-expanded",
                String(isOpen)
            );
        });
    }

    sidebarOverlay?.addEventListener("click", closeSidebar);

    // Initial render
    renderReviews();

});
