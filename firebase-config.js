const firebaseConfig = {
  apiKey: "AIzaSyDk65AoHrmb4vfsNWaIUeNSQF1nclpsQDw",
  authDomain: "portfolio-3a8cc.firebaseapp.com",
  projectId: "portfolio-3a8cc",
  storageBucket: "portfolio-3a8cc.firebasestorage.app",
  messagingSenderId: "824792403280",
  appId: "1:824792403280:web:c82b44360b7313a331b055"
};

// Initialisation Firebase
firebase.initializeApp(firebaseConfig);

// Initialisation Cloud Firestore
const db = firebase.firestore();