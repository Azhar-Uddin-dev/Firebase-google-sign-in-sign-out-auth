
import { getAuth } from "firebase/auth";
// Import the functions you need from the SDKs you need

import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBl2HDFcNJZwcWgSZYdTEZMbSOOtwMRYWM",
  authDomain: "simple-firebase-auth-f6f41.firebaseapp.com",
  projectId: "simple-firebase-auth-f6f41",
  storageBucket: "simple-firebase-auth-f6f41.firebasestorage.app",
  messagingSenderId: "242722053029",
  appId: "1:242722053029:web:69e44113937cad353c664c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);