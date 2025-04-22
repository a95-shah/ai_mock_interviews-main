// Import the functions you need from the SDKs you need
import { getApp, getApps, initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCwC33RXVbzco6ZhOg2Jk6Ki3RvN5czuyI",
  authDomain: "ai-mock-interviews-16fb3.firebaseapp.com",
  projectId: "ai-mock-interviews-16fb3",
  storageBucket: "ai-mock-interviews-16fb3.firebasestorage.app",
  messagingSenderId: "27470801552",
  appId: "1:27470801552:web:f21b6d4cb2b88dd89cc615",
  measurementId: "G-MVMDPR2K0Z",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
// const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db = getFirestore(app);
