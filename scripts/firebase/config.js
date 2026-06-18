import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
    initializeAuth,
    indexedDBLocalPersistence,
    browserPopupRedirectResolver
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyCXcV8yNw5CZ2IuVDQ7tACas58s3jKi9MU",
    authDomain: "so2-game-e5f43.firebaseapp.com",
    projectId: "so2-game-e5f43",
    storageBucket: "so2-game-e5f43.firebasestorage.app",
    messagingSenderId: "930910330540",
    appId: "1:930910330540:web:70809a9c26d5917d5b8909",
    measurementId: "G-8G7EZJT8XR",
    databaseURL: "https://so2-game-e5f43-default-rtdb.firebaseio.com"
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
    persistence: indexedDBLocalPersistence,
    popupRedirectResolver: browserPopupRedirectResolver
});
export const db = getDatabase(app);
