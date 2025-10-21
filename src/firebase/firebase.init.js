// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCVc2q7XRVt0py1vn4EAnMqUOOZlNwo90g",
    authDomain: "react-firebase-authinteg-707b2.firebaseapp.com",
    projectId: "react-firebase-authinteg-707b2",
    storageBucket: "react-firebase-authinteg-707b2.firebasestorage.app",
    messagingSenderId: "492684470407",
    appId: "1:492684470407:web:360af0c92201dab6fa7022"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app)