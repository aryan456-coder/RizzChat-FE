// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCUqNJOx0efitGj8UEtCzRjx88dY6mFjf4",
  authDomain: "auth-0903-a30b6.firebaseapp.com",
  projectId: "auth-0903-a30b6",
  storageBucket: "auth-0903-a30b6.firebasestorage.app",
  messagingSenderId: "907889537308",
  appId: "1:907889537308:web:afef89c075ebb5ceb00ad9",
  measurementId: "G-FTYNWSV6NZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;