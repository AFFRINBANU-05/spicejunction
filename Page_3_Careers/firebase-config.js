import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAYlemrddbHs32PeKc-uVViWUn0oagbo9I",
  authDomain: "restaurant-16379.firebaseapp.com",
  projectId: "restaurant-16379",
  storageBucket: "restaurant-16379.firebasestorage.app",
  messagingSenderId: "267649987984",
  appId: "1:267649987984:web:5c2111321b8a02cdc16f15",
  measurementId: "G-VCZ2RZYL72"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
