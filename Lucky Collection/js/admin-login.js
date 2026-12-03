
// ========================================
// LUCKY STYLES — ADMIN LOGIN
// ========================================

import { auth } from "../firebase/config.js";

import {
    signInWithEmailAndPassword,
    signOut
} from "https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js";

// HTML Elements
const loginForm = document.getElementById("adminLoginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const loginButton = document.getElementById("loginButton");
const loginMessage = document.getElementById("loginMessage");

// Show message
function showMessage(message, success = false) {
    loginMessage.textContent = message;
    loginMessage.style.color = success ? "green" : "#d00000";
}

// Admin Login
loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!email || !password) {
        showMessage("Email aur password enter karo.");
        return;
    }

    loginButton.disabled = true;
    loginButton.textContent = "Checking...";
    showMessage("");

    try {
        // Step 1: Firebase login
        const userCredential = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        const user = userCredential.user;

        console.log("Firebase login successful:", user.uid);

        // Step 2: Check admin permission
        const tokenResult = await user.getIdTokenResult(true);

        if (tokenResult.claims.admin !== true) {
            await signOut(auth);

            showMessage(
                "Login ho gaya, lekin is account ko admin permission nahi mili."
            );

            return;
        }

        // Step 3: Admin permission confirmed
        showMessage("Admin login successful! Dashboard open ho raha hai.", true);

        window.location.href = "./index.html";

    } catch (error) {
        console.error("Admin login error:", error.code, error.message);

        if (
            error.code === "auth/invalid-credential" ||
            error.code === "auth/user-not-found" ||
            error.code === "auth/wrong-password"
        ) {
            showMessage("Email ya password ghalat hai.");
        } else if (error.code === "auth/invalid-email") {
            showMessage("Email ka format check karo.");
        } else if (error.code === "auth/too-many-requests") {
            showMessage(
                "Bohat zyada attempts hue hain. Kuch dair baad try karo."
            );
        } else {
            showMessage(
                "Login mein error aya. Browser console check karo."
            );
        }
    } finally {
        loginButton.disabled = false;
        loginButton.textContent = "Login to Dashboard";
    }
});
