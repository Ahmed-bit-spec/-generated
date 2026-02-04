// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getStorage} from 'firebase/storage'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: "attendance-systm.firebaseapp.com",
  projectId: "attendance-systm",
  storageBucket: "attendance-systm.firebasestorage.app",
  messagingSenderId: "506392095368",
  appId: "1:506392095368:web:ea50815259ca08f9ec8d3d",
  measurementId: "G-KY4DFX4594"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const storage = getStorage(app);