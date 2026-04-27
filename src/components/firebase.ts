import { initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAFYsFcKjs81PrEU8lGVWrq1jfxUJ3O5ww",
  authDomain: "college-society.firebaseapp.com",
  projectId: "college-society",
  storageBucket: "college-society.firebasestorage.app",
  messagingSenderId: "1045243957698",
  appId: "1:1045243957698:web:4592b54a0081d1b399c65b",
};

export const firebaseApp: FirebaseApp = initializeApp(firebaseConfig);
export const auth: Auth = getAuth(firebaseApp);
export const db: Firestore = getFirestore(firebaseApp);

