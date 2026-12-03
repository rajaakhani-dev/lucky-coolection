
// ========================================
// LUCKY STYLES - SETTINGS PAGE JAVASCRIPT
// ========================================

document.addEventListener("DOMContentLoaded", function () {
    const settingsForm = document.getElementById("settingsForm");
    const saveMessage = document.getElementById("saveMessage");
    const resetButton = document.getElementById("resetSettings");
    const tabs = document.querySelectorAll(".settings-tab");
    const panels = document.querySelectorAll(".settings-panel");

    const STORAGE_KEY = "luckyStylesAdminSettings";

    // ------------------------------------
    // 1. SETTINGS TABS
    // ------------------------------------

    function activateTab(tabName) {
        const selectedPanel = document.getElementById(tabName);

        if (!selectedPanel) return;

        tabs.forEach(function (tab) {
            const isActive = tab.dataset.tab === tabName;

            tab.classList.toggle("active", isActive);
            tab.setAttribute("aria-selected", String(isActive));
        });

        panels.forEach(function (panel) {
            panel.classList.toggle("active", panel.id === tabName);
        });
    }

    tabs.forEach(function (tab) {
        tab.setAttribute(
            "aria-selected",
            String(tab.classList.contains("active"))
        );

        tab.addEventListener("click", function () {
            activateTab(tab.dataset.tab);
            clearMessage();
        });
    });

    // ------------------------------------
    // 2. SHOW STATUS MESSAGE
    // ------------------------------------

    function showMessage(message, isError = false) {
        saveMessage.textContent = message;
        saveMessage.classList.toggle("error", isError);
    }

    function clearMessage() {
        saveMessage.textContent = "";
        saveMessage.classList.remove("error");
    }

    // ------------------------------------
    // 3. COLLECT FORM SETTINGS
    // ------------------------------------

    function collectSettings() {
        const settings = {};

        const fields = settingsForm.querySelectorAll(
            "input[name], select[name], textarea[name]"
        );

        fields.forEach(function (field) {
            if (field.type === "checkbox") {
                settings[field.name] = field.checked;
            } else {
                settings[field.name] = field.value;
            }
        });

        return settings;
    }

    // ------------------------------------
    // 4. APPLY SAVED SETTINGS
    // ------------------------------------

    function applySettings(settings) {
        const fields = settingsForm.querySelectorAll(
            "input[name], select[name], textarea[name]"
        );

        fields.forEach(function (field) {
            if (!Object.prototype.hasOwnProperty.call(
                settings,
                field.name
            )) {
                return;
            }

            if (field.type === "checkbox") {
                field.checked = settings[field.name] === true;
            } else {
                field.value = String(settings[field.name]);
            }
        });
    }

    // ------------------------------------
    // 5. LOAD SETTINGS FROM LOCAL STORAGE
    // ------------------------------------

    function loadSettings() {
        try {
            const savedSettings = localStorage.getItem(STORAGE_KEY);

            if (!savedSettings) return;

            const settings = JSON.parse(savedSettings);

            if (
                settings &&
                typeof settings === "object" &&
                !Array.isArray(settings)
            ) {
                applySettings(settings);
            }
        } catch (error) {
            console.error("Settings load error:", error);
            showMessage("Could not load saved settings.", true);
        }
    }

    // ------------------------------------
    // 6. SAVE SETTINGS
    // ------------------------------------

    settingsForm.addEventListener("submit", function (event) {
        event.preventDefault();
        clearMessage();

        if (!settingsForm.reportValidity()) return;

        try {
            const settings = collectSettings();

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(settings)
            );

            showMessage("Settings saved successfully!");
        } catch (error) {
            console.error("Settings save error:", error);

            showMessage(
                "Unable to save settings. Please check browser storage.",
                true
            );
        }
    });

    // ------------------------------------
    // 7. RESET SETTINGS
    // ------------------------------------

    resetButton.addEventListener("click", function () {
        const confirmed = window.confirm(
            "Reset all settings to their default values?"
        );

        if (!confirmed) return;

        settingsForm.reset();

        try {
            localStorage.removeItem(STORAGE_KEY);
            showMessage("Settings reset to defaults.");
        } catch (error) {
            console.error("Settings reset error:", error);

            showMessage(
                "Settings reset in the form, but browser storage could not be cleared.",
                true
            );
        }

        activateTab("general");
    });

    // ------------------------------------
    // 8. MOBILE SIDEBAR
    // ------------------------------------

    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebarOverlay");

    function closeSidebar() {
        if (sidebar) sidebar.classList.remove("active");
        if (overlay) overlay.classList.remove("active");
        document.body.classList.remove("sidebar-open");
    }

    function toggleSidebar() {
        if (!sidebar || !overlay) return;

        sidebar.classList.toggle("active");
        overlay.classList.toggle("active");
        document.body.classList.toggle(
            "sidebar-open",
            sidebar.classList.contains("active")
        );
    }

    if (menuToggle) {
        menuToggle.addEventListener("click", toggleSidebar);
    }

    if (overlay) {
        overlay.addEventListener("click", closeSidebar);
    }

    if (sidebar) {
        sidebar.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", closeSidebar);
        });
    }

    // ------------------------------------
    // 9. INITIALIZE PAGE
    // ------------------------------------

    loadSettings();
    activateTab("general");
});
