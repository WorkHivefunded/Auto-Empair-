// Firebase SDK

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

// Firebase Config

const firebaseConfig = {
  apiKey: "AIzaSyAkkd5MjNEVpB4jOZ5nD5FQaqbOQOkIIDo",
  authDomain: "auto-empair.firebaseapp.com",
  databaseURL: "https://auto-empair-default-rtdb.firebaseio.com",
  projectId: "auto-empair",
  storageBucket: "auto-empair.firebasestorage.app",
  messagingSenderId: "317597266169",
  appId: "1:317597266169:web:052ffd876e3d39fdeb7228"
};

// Initialize Firebase

const app = initializeApp(firebaseConfig);

// Firebase Services

const auth = getAuth(app);
const db = getDatabase(app);

// Export

export { app, auth, db };