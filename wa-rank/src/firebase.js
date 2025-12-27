import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDLE2ol-C1jlDbzUUPOmz9F3Kt7WsIRV6Y",
  authDomain: "wa-rank.firebaseapp.com",
  projectId: "wa-rank",
  storageBucket: "wa-rank.firebasestorage.app",
  messagingSenderId: "760781216386",
  appId: "1:760781216386:web:795dd02e08025b9030f29b",
  measurementId: "G-08BX33EHCN"
};

console.log('🔥 Initializing Firebase...');
console.log('Project ID:', firebaseConfig.projectId);

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

console.log('✅ Firebase initialized successfully');
console.log('Firestore instance:', db);
