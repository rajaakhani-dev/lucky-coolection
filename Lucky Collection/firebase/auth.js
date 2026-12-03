// ==================================================
// FIREBASE AUTHENTICATION
// ==================================================

import { app } from "./config.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut
} from "https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js";


// ==================================================
// AUTH
// ==================================================

const auth = getAuth(app);


// ==================================================
// REGISTER USER
// ==================================================

const registerUser = async (email, password) => {

    const userCredential =
        await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

    return userCredential.user;
};


// ==================================================
// LOGIN USER
// ==================================================

const loginUser = async (email, password) => {

    const userCredential =
        await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

    return userCredential.user;
};


// ==================================================
// LOGOUT USER
// ==================================================

const logoutUser = async () => {

    await signOut(auth);

};


// ==================================================
// EXPORT
// ==================================================

export {

    auth,

    registerUser,

    loginUser,

    logoutUser

};