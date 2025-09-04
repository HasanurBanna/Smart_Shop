// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyCKAMJckxclE9xgSA9WRAXEgcO647kBXU8",
  authDomain: "login-55a81.firebaseapp.com",
  projectId: "login-55a81",
  storageBucket: "login-55a81.firebasestorage.app",
  messagingSenderId: "1003244468101",
  appId: "1:1003244468101:web:dbe0a85ae0e592d7f776ec",
  measurementId: "G-G8FW8QCEZX",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();


export {auth, provider};