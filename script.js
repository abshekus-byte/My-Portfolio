// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-database.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC0OdgVvUNwAczzBoywbh7XNK4Qnm_RpEI",
  authDomain: "my-portfolio-8f0f5.firebaseapp.com",
  databaseURL: "https://my-portfolio-8f0f5-default-rtdb.firebaseio.com",
  projectId: "my-portfolio-8f0f5",
  storageBucket: "my-portfolio-8f0f5.firebasestorage.app",
  messagingSenderId: "117769291414",
  appId: "1:117769291414:web:4d0dcb66c5416189b424b7",
  measurementId: "G-3ZSY6L254T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const database = getDatabase(app);

// Console check
console.log("🔥 Firebase connected successfully");