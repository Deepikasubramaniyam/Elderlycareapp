// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyB_J6Gt1wDdn6WGVbVYdvSaQSpO5QKqLh8",
  authDomain: "elderlycareapp2026.firebaseapp.com",
  databaseURL: "https://elderlycareapp2026-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "elderlycareapp2026",
  storageBucket: "elderlycareapp2026.firebasestorage.app",
  messagingSenderId: "664255745093",
  appId: "1:664255745093:web:67dacc571196e1d656672c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Services
const auth = getAuth(app);
const db = getDatabase(app);

// Export
export { auth, db };