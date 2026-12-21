
import { initializeApp } from
"https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup
} from "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";

// Firebase configuration
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Registration
const form = document.getElementById("registerForm");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const terms = document.getElementById("terms").checked;
    const message = document.getElementById("message");

    message.style.color = "#ff3333";

    if (password.length < 8) {
        message.textContent =
            "Password must be at least 8 characters!";
        return;
    }

    if (!terms) {
        message.textContent =
            "Please accept Terms and Conditions!";
        return;
    }

    try {
        const userCredential =
            await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

        message.style.color = "#00ff88";
        message.textContent = "Registration successful!";

        console.log("User:", userCredential.user);

    } catch (error) {
        message.style.color = "#ff3333";

        if (error.code === "auth/email-already-in-use") {
            message.textContent = "Email already exists!";
        } else if (error.code === "auth/invalid-email") {
            message.textContent = "Invalid email address!";
        } else if (error.code === "auth/weak-password") {
            message.textContent = "Password is too weak!";
        } else {
            message.textContent = error.message;
        }
    }
});

// Google Login
const googleButton = document.getElementById("googleLogin");

googleButton.addEventListener("click", async () => {

    const provider = new GoogleAuthProvider();
    const message = document.getElementById("message");

    try {
        const result = await signInWithPopup(auth, provider);

        message.style.color = "#00ff88";
        message.textContent = "Google login successful!";

        console.log("Google user:", result.user);

    } catch (error) {
        message.style.color = "#ff3333";
        message.textContent = error.message;
    }
});
