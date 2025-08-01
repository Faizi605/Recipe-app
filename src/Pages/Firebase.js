
import { initializeApp } from "firebase/app";
import { getAuth , GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA552W_mee50VIewZZF3HZr_bzew9dOFME",
  authDomain: "login-auth-f932e.firebaseapp.com",
  projectId: "login-auth-f932e",
  storageBucket: "login-auth-f932e.firebasestorage.app",
  messagingSenderId: "558087740395",
  appId: "1:558087740395:web:bde3f31ea3debb6e9597ae"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
 const auth=getAuth();
const provider = new GoogleAuthProvider();
export const db =getFirestore(app);
export { auth, provider };
export default app;