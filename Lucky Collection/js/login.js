// ==================================================
// LOGIN
// ==================================================

import {
    loginUser
} from "../firebase/auth.js";


// ==================================================
// ELEMENTS
// ==================================================

const loginForm =
    document.querySelector("#loginForm");

const loginEmail =
    document.querySelector("#loginEmail");

const loginPassword =
    document.querySelector("#loginPassword");

const loginError =
    document.querySelector("#loginError");

const loginSuccess =
    document.querySelector("#loginSuccess");


// ==================================================
// LOGIN FORM
// ==================================================

loginForm.addEventListener("submit", async (event) => {

    event.preventDefault();


    // Clear old messages

    loginError.textContent = "";

    loginSuccess.textContent = "";


    // Get values

    const email =
        loginEmail.value.trim();

    const password =
        loginPassword.value;


    // ==================================================
    // VALIDATION
    // ==================================================

    if (email === "") {

        loginError.textContent =
            "Please enter your email.";

        return;
    }


    if (password === "") {

        loginError.textContent =
            "Please enter your password.";

        return;
    }


    // ==================================================
    // FIREBASE LOGIN
    // ==================================================

    try {

        const user =
            await loginUser(
                email,
                password
            );


        console.log(
            "Login Successful:",
            user
        );


        loginSuccess.textContent =
            "Login successful!";


        loginForm.reset();


    } catch (error) {

        console.error(
            "Login Error:",
            error
        );


        // ==================================================
        // FIREBASE ERRORS
        // ==================================================

        if (
            error.code ===
            "auth/invalid-credential"
        ) {

            loginError.textContent =
                "Email or password is incorrect.";

        }

        else if (
            error.code ===
            "auth/user-not-found"
        ) {

            loginError.textContent =
                "No account found with this email.";

        }

        else if (
            error.code ===
            "auth/wrong-password"
        ) {

            loginError.textContent =
                "Incorrect password.";

        }

        else if (
            error.code ===
            "auth/invalid-email"
        ) {

            loginError.textContent =
                "Please enter a valid email.";

        }

        else {

            loginError.textContent =
                "Login failed. Please try again.";

        }

    }

});