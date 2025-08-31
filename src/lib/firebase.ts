// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const databaseURL = process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL;

if (!databaseURL) {
    console.error("Missing Firebase Database URL. Please set NEXT_PUBLIC_FIREBASE_DATABASE_URL in your .env file.");
}

// Your web app's Firebase configuration
const firebaseConfig = {
  databaseURL: databaseURL,
};

// Initialize Firebase
let app;
if (databaseURL) {
    app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
}

let database;
if (app) {
    database = getDatabase(app);
}

export { database };
