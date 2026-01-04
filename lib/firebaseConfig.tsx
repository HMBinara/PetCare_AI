import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDumXTIeR6B47UN1AM5jKvAMj0kyCTmRTo",
  authDomain: "petcare-ai-115c3.firebaseapp.com",
  projectId: "petcare-ai-115c3",
  storageBucket: "petcare-ai-115c3.firebasestorage.app",
  messagingSenderId: "366912371540",
  appId: "1:366912371540:web:321e211911d7923d2e26c1",
  measurementId: "G-GQ4DYBKCX3"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
