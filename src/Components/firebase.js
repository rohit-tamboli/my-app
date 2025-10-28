// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";
import {getFirestore} from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBmUF9F1faBLVjoD30PgdCm5k-S8UBqgvY",
  authDomain: "reactfirebase-71434.firebaseapp.com",
  databaseURL: "https://reactfirebase-71434-default-rtdb.firebaseio.com",
  projectId: "reactfirebase-71434",
  storageBucket: "reactfirebase-71434.firebasestorage.app",
  messagingSenderId: "663448996733",
  appId: "1:663448996733:web:c6cb4ff43fd7a77ba1da14"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth=getAuth();
export const db = getFirestore(app)
export default app