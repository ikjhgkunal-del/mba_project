import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDNnPIzKN0VIe9YE8-R9egYN6hSkIdUflI",
  authDomain: "mbaproject-53e0b.firebaseapp.com",
  projectId: "mbaproject-53e0b",
  storageBucket: "mbaproject-53e0b.firebasestorage.app",
  messagingSenderId: "842422631758",
  appId: "1:842422631758:web:132f8e920be03c4bceb21f",
  measurementId: "G-8EH2DELFZX"
};

// Initialize Firebase
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);

// Analytics - only load on client side, wrapped in try-catch to prevent errors
let analytics;
if (typeof window !== "undefined") {
  try {
    import("firebase/analytics").then(({ getAnalytics, isSupported }) => {
      isSupported().then(yes => {
        if (yes) analytics = getAnalytics(app);
      }).catch(() => {});
    }).catch(() => {});
  } catch (e) {
    // Analytics not available, that's fine
  }
}

export { app, db, analytics };