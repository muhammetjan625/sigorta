// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth"; // Bunu ekledik

const firebaseConfig = {
  apiKey: "AIzaSyCrRjyanSpzsgZe5MYP4TqSx0t3TIFMZYM",
  authDomain: "sigorta-d8af4.firebaseapp.com",
  projectId: "sigorta-d8af4",
  storageBucket: "sigorta-d8af4.firebasestorage.app",
  messagingSenderId: "1082308290334",
  appId: "1:1082308290334:web:2a2714b654b23819eb4b0f",
  measurementId: "G-R8V8FX2JWK"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app); // Bunu dışarı aktardık