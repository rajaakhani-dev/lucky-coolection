
// ===============================
// Lucky Styles - Returns Admin JS
// ===============================

document.addEventListener("DOMContentLoaded", function () {

    // 1. Admin profile name
    const adminName = document.querySelector(".profile-info h4");
    const adminRole = document.querySelector(".profile-info p");
    const adminAvatar = document.querySelector(".profile-avatar");

    if (adminName) {
        adminName.textContent = "Store Admin";
    }

    if (adminRole) {
        adminRole.textContent = "Administrator";
    }

    if (adminAvatar) {
        adminAvatar.textContent = "LS";
    }

    // 2. Mobile sidebar toggle
    const menuBtn = document.getElementById("mobileMenuBtn");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebarOverlay");

    function openSidebar() {
        if (sidebar) sidebar.classList.add("active");
        if (overlay) overlay.classList.add("active");
    }

    function closeSidebar() {
        if (sidebar) sidebar.classList.remove("active");
        if (overlay) overlay.classList.remove("active");
    }

    if (menuBtn) {
        menuBtn.addEventListener("click", openSidebar);
    }

    if (overlay) {
        overlay.addEventListener("click", closeSidebar);
    }

    // 3. Close mobile sidebar after clicking a link
    document.querySelectorAll(".sidebar .nav-link").forEach(function (link) {
        link.addEventListener("click", closeSidebar);
    });

    // 4. Notification button
    const notificationBtn = document.querySelector(".notification-btn");

    if (notificationBtn) {
        notificationBtn.addEventListener("click", function () {
            alert("You are all caught up! No new notifications.");
        });
    }

    // 5. Admin profile dropdown
    const profile = document.querySelector(".admin-profile");
    const profileChevron = document.querySelector(".profile-chevron");

    if (profile && profileChevron) {
        profile.style.cursor = "pointer";
        profile.setAttribute("role", "button");
        profile.setAttribute("tabindex", "0");

        function toggleProfileMessage() {
            alert("Logged in as Store Admin.");
        }

        profile.addEventListener("click", toggleProfileMessage);

        profile.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                toggleProfileMessage();
            }
        });
    }

    // 6. Return table search
    const searchInput = document.querySelector(
        ".global-search input"
    );

    const returnRows = document.querySelectorAll(
        "tbody tr"
    );

    if (searchInput && returnRows.length > 0) {
        searchInput.addEventListener("input", function () {
            const searchText = searchInput.value
                .trim()
                .toLowerCase();

            returnRows.forEach(function (row) {
                const rowText = row.textContent.toLowerCase();

                row.style.display = rowText.includes(searchText)
                    ? ""
                    : "none";
            });
        });
    }

    // 7. Confirm return action buttons
    document.querySelectorAll(
        ".approve-btn, .reject-btn"
    ).forEach(function (button) {
        button.addEventListener("click", function () {
            const isApprove = button.classList.contains("approve-btn");

            const action = isApprove ? "approve" : "reject";

            const confirmed = confirm(
                `Are you sure you want to ${action} this return request?`
            );

            if (!confirmed) return;

            alert(
                `Demo action: return request ${action} selected.`
            );
        });
    });

    console.log("Lucky Styles Returns Admin JS loaded successfully.");

});
