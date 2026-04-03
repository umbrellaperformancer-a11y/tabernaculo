import { getFirestore } from "firebase/firestore";
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDwo4P1Wis_223FnupRzFjPW9MGwfF6-8g",
  authDomain: "tabernaculo-1be1d.firebaseapp.com",
  projectId: "tabernaculo-1be1d",
  storageBucket: "tabernaculo-1be1d.firebasestorage.app",
  messagingSenderId: "650881961254",
  appId: "1:650881961254:web:5d9b002d3afeedabc005e7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };