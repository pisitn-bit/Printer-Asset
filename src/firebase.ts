import { initializeApp } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile, signOut } from 'firebase/auth';
import { getFirestore, collection, addDoc, getDocFromServer, doc, onSnapshot, query, orderBy, deleteDoc, updateDoc, setDoc, where } from 'firebase/firestore';

// Load Firebase config from file
const firebaseConfig = {
  projectId: "gen-lang-client-0892989589",
  appId: "1:797285283558:web:c295f100c2a92199526d27",
  apiKey: "AIzaSyCBE-efkGWftVu7ukFMd3wJQG7dsksHb9Y",
  authDomain: "gen-lang-client-0892989589.firebaseapp.com",
  firestoreDatabaseId: "ai-studio-22270b11-ce12-4d36-9fd7-db35d3f9d36b",
  storageBucket: "gen-lang-client-0892989589.firebasestorage.app",
  messagingSenderId: "797285283558",
  measurementId: ""
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  signOut, 
  collection, 
  addDoc, 
  getDocFromServer, 
  doc, 
  onSnapshot, 
  query, 
  orderBy, 
  deleteDoc, 
  updateDoc,
  setDoc,
  where
};

// Test connection
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Please check your Firebase configuration. ");
    }
  }
}
testConnection();
