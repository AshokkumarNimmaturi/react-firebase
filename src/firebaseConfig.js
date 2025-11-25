// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth, signInAnonymously } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBWdccMcqtVSiGuyt1i5LOAOZDWNvgYCg0",
  authDomain: "react-crud-d10dd.firebaseapp.com",
  projectId: "react-crud-d10dd",
  storageBucket: "react-crud-d10dd.firebaseapp.com", // optional: ok but often "...appspot.com"
  messagingSenderId: "1089720063794",
  appId: "1:1089720063794:web:56b2ff39bccae1aa6ce92b",
  measurementId: "G-PFV1CVGZ0Z",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// sign in anonymously on app load — ensure Anonymous sign-in is enabled in Firebase Console
signInAnonymously(auth).catch((err) =>
  console.error("anonymous sign-in failed: ", err)
);
