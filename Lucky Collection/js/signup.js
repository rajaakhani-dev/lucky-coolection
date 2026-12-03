// ==================================================
// SIGNUP
// ==================================================

import {
    registerUser
} from "../firebase/auth.js";


// ==================================================
// ELEMENTS
// ==================================================

const signupForm =
    document.querySelector("#signupForm");

const signupName =
    document.querySelector("#signupName");

const signupEmail =
    document.querySelector("#signupEmail");

const signupPassword =
    document.querySelector("#signupPassword");

const confirmPassword =
    document.querySelector("#confirmPassword");

const signupError =
    document.querySelector("#signupError");

const signupSuccess =
    document.querySelector("#signupSuccess");


// ==================================================
// SIGNUP FORM
// ==================================================

signupForm.addEventListener("submit", async (event) => {

    event.preventDefault();


    // Clear old messages

    signupError.textContent = "";

    signupSuccess.textContent = "";


    // Get values

    const name =
        signupName.value.trim();

    const email =
        signupEmail.value.trim();

    const password =
        signupPassword.value;

    const confirm =
        confirmPassword.value;


    // ==================================================
    // VALIDATION
    // ==================================================

    if (name === "") {

        signupError.textContent =
            "Please enter your name.";

        return;
    }


    if (password !== confirm) {

        signupError.textContent =
            "Passwords do not match.";

        return;
    }


    if (password.length < 6) {

        signupError.textContent =
            "Password must be at least 6 characters.";

        return;
    }


    // ==================================================
    // FIREBASE SIGNUP
    // ==================================================

    try {

        const user =
            await registerUser(
                email,
                password
            );


        console.log(
            "User Created:",
            user
        );


        signupSuccess.textContent =
            "Account created successfully!";


        signupForm.reset();


    } catch (error) {

        console.error(
            "Signup Error:",
            error
        );


        // ==================================================
        // FIREBASE ERRORS
        // ==================================================

        if (
            error.code ===
            "auth/email-already-in-use"
        ) {

            signupError.textContent =
                "This email is already registered.";

        }

        else if (
            error.code ===
            "auth/invalid-email"
        ) {

            signupError.textContent =
                "Please enter a valid email.";

        }

        else if (
            error.code ===
            "auth/weak-password"
        ) {

            signupError.textContent =
                "Password is too weak.";

        }

        else {

            signupError.textContent =
                "Signup failed. Please try again.";

        }

    }

});