
// 1. Firebase App
import { initializeApp } from
    "https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js";

// 2. Firebase Authentication
import { getAuth } from
    "https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js";

// 3. Firestore Database
import { getFirestore } from
    "https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js";

// 4. Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyDI86LrdqV9Ffl6rQBqgnyrQub-yj8ZjoQ",
    authDomain: "lucky-collection-fa7b6.firebaseapp.com",
    projectId: "lucky-collection-fa7b6",
    storageBucket: "lucky-collection-fa7b6.firebasestorage.app",
    messagingSenderId: "793799245328",
    appId: "1:793799245328:web:01f10dece01618652b5495"
};

// 5. Initialize Firebase
const app = initializeApp(firebaseConfig);

// 6. Connect Authentication
const auth = getAuth(app);

// 7. Connect Firestore
const db = getFirestore(app);

// 8. Export Everything
export { app, auth, db };
