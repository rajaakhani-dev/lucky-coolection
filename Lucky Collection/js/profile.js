// ==================================================
// PROFILE PAGE
// ==================================================

import {
    auth,
    logoutUser
} from "../firebase/auth.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js";


// ==================================================
// ELEMENTS
// ==================================================

const profileName =
    document.querySelector("#profileName");

const profileEmail =
    document.querySelector("#profileEmail");

const profileInitial =
    document.querySelector("#profileInitial");

const accountStatus =
    document.querySelector("#accountStatus");

const logoutBtn =
    document.querySelector("#logoutBtn");

const profileMessage =
    document.querySelector("#profileMessage");

const navLogin =
    document.querySelector("#navLogin");


// ==================================================
// CHECK LOGIN USER
// ==================================================

onAuthStateChanged(auth, (user) => {

    if (user) {

        console.log(
            "Logged in user:",
            user
        );


        // ------------------------------------------
        // EMAIL
        // ------------------------------------------

        profileEmail.textContent =
            user.email || "No email available";


        // ------------------------------------------
        // NAME
        // ------------------------------------------

        const name =
            user.displayName || "Lucky Customer";

        profileName.textContent =
            name;


        // ------------------------------------------
        // INITIAL
        // ------------------------------------------

        profileInitial.textContent =
            name.charAt(0).toUpperCase();


        // ------------------------------------------
        // STATUS
        // ------------------------------------------

        accountStatus.textContent =
            "Account Active";


        // ------------------------------------------
        // NAV
        // ------------------------------------------

        navLogin.textContent =
            "Logout";

    }

    else {

        console.log(
            "No user logged in."
        );


        profileName.textContent =
            "Guest User";

        profileEmail.textContent =
            "Please login to view your account.";

        profileInitial.textContent =
            "G";

        accountStatus.textContent =
            "Not Logged In";


        navLogin.textContent =
            "Login";

    }

});


// ==================================================
// LOGOUT
// ==================================================

logoutBtn.addEventListener(
    "click",
    async () => {

        try {

            await logoutUser();

            profileMessage.textContent =
                "Logout successful!";

            setTimeout(() => {

                window.location.href =
                    "login.html";

            }, 800);

        }

        catch (error) {

            console.error(
                "Logout Error:",
                error
            );

            profileMessage.textContent =
                "Logout failed. Please try again.";

        }

    }
);