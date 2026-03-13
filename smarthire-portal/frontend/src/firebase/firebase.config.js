import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBz5nByjBsHmJWerQn5Km98uz4NtyT2zCY",
  authDomain: "signin-01-ccc4c.firebaseapp.com",
  projectId: "signin-01-ccc4c",
  storageBucket: "signin-01-ccc4c.firebasestorage.app",
  messagingSenderId: "441852753080",
  appId: "1:441852753080:web:0eee2543091b1bf344304d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
