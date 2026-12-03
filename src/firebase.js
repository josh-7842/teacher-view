import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyClMBTu3pGctsHWYTdCjhThdorWeTkP_O8",
  authDomain: "piano-a443d.firebaseapp.com",
  projectId: "piano-a443d",
  storageBucket: "piano-a443d.firebasestorage.app",
  messagingSenderId: "999329976947",
  appId: "1:999329976947:web:011cbc58fb4ded69601006",
  measurementId: "G-738HSPSZ5Z"
};

const app = initializeApp(firebaseConfig);
export const db= getFirestore(app);