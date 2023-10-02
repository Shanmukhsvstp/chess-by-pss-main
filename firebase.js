import { initializeApp } from 'firebase-admin';
import "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyCvHY4mha0VDv2KOdhjOy0Ce6XawdvZ61k",
  authDomain: "chess-by-pss.firebaseapp.com",
  databaseURL: "https://chess-by-pss-default-rtdb.firebaseio.com",
  projectId: "chess-by-pss",
  storageBucket: "chess-by-pss.appspot.com",
  messagingSenderId: "74266662946",
  appId: "1:74266662946:web:4a33c5a183fe89d113d27b",
  measurementId: "G-H5SB4LTW7Z"
};
 
const app = initializeApp(firebaseConfig);

const db = app.firestore();

export { db };