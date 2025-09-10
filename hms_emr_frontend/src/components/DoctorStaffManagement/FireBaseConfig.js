import { initializeApp } from "firebase/app";
import { getMessaging, onMessage, getToken } from "firebase/messaging";

const firebaseConfig = {
    apiKey: "AIzaSyCD1AkbOJbGkMJ5OuV7iiMphbZ0RamCQlo",
    authDomain: "hmsvcnotification.firebaseapp.com",
    projectId: "hmsvcnotification",
    storageBucket: "hmsvcnotification.appspot.com",  // Fixed the typo here
    messagingSenderId: "156701038505",
    appId: "1:156701038505:web:c8864c3bed48cce5c516b8",
    measurementId: "G-DJHTYK4YLH"
};

// ✅ Initialize Firebase app
const app = initializeApp(firebaseConfig);

// ✅ Initialize messaging
const messaging = getMessaging(app);

// ✅ Export properly
export { messaging, onMessage, getToken };

// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyCD1AkbOJbGkMJ5OuV7iiMphbZ0RamCQlo",
//   authDomain: "hmsvcnotification.firebaseapp.com",
//   projectId: "hmsvcnotification",
//   storageBucket: "hmsvcnotification.firebasestorage.app",
//   messagingSenderId: "156701038505",
//   appId: "1:156701038505:web:c8864c3bed48cce5c516b8",
//   measurementId: "G-DJHTYK4YLH"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);