// 🔴 REPLACE WITH YOUR FIREBASE CONFIG
const firebaseConfig = {
  apiKey: "AIzaSyChrPcQ0n4y9SuyA3jXq3roiddmgGTSysU",
    authDomain: "mission-t-77677.firebaseapp.com",
    projectId: "mission-t-77677",
    storageBucket: "mission-t-77677.firebasestorage.app",
    messagingSenderId: "427265615189",
    appId: "1:427265615189:web:2ce6545d2bfe12b032fbdc",
    measurementId: "G-623TRLKMW1"
};



// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Auth reference
const auth = firebase.auth();

// Button
const loginBtn = document.getElementById("googleLogin");

// Click handler
loginBtn.addEventListener("click", () => {
  console.log("Login button clicked");

  const provider = new firebase.auth.GoogleAuthProvider();

  auth.signInWithPopup(provider)
    .then(result => {
      console.log("Logged in:", result.user.email);
      alert("Welcome " + result.user.email);
    })
    .catch(error => {
      console.error("Auth error:", error);
      alert(error.message);
    });
});
