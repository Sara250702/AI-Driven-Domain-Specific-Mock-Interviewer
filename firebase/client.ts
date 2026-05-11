// Import the functions you need from the SDKs you need
import { getApp, getApps, initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyBKrv0azanw7MGQuttim5kNeW9L44ehdx4",
    authDomain: "prepwise-1cad3.firebaseapp.com",
    projectId: "prepwise-1cad3",
    storageBucket: "prepwise-1cad3.firebasestorage.app",
    messagingSenderId: "1051734377028",
    appId: "1:1051734377028:web:7fe772799fa4441768f211",
    measurementId: "G-3D6E4C7K4D"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
// const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db = getFirestore(app);
