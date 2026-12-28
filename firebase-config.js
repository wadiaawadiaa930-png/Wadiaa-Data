// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC7no9G8E9uhrmeRTc7_iI5MlV6dq16gBI",
  authDomain: "wadiaa-e1cfb.firebaseapp.com",
  projectId: "wadiaa-e1cfb",
  storageBucket: "wadiaa-e1cfb.firebasestorage.app",
  messagingSenderId: "720622985678",
  appId: "1:720622985678:web:d0e43c77a951068d9a4b9f",
  measurementId: "G-8KH30YTMGS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
