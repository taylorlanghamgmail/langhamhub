// LanghamHub settings. Fill these in by following README.md (steps 3 and 5).
// Nothing in this file is secret: your data is protected by your passcodes
// and the database rules, not by hiding these values.
window.FAMILY_CONFIG = {
  // Paste the values from Firebase > Project settings > Your apps > SDK setup and configuration
  firebase: {
    apiKey: "AIzaSyBR2l9VqxlN0UYbyHqGWfV1kXHx-2HxpXw",
    authDomain: "langhamhub.firebaseapp.com",
    projectId: "langhamhub",
    storageBucket: "langhamhub.firebasestorage.app",
    messagingSenderId: "606159116414",
    appId: "1:606159116414:web:296c3f9197f0ccd6aa202f"
  },

  // One entry per person who can unlock LanghamHub. Use the same email addresses
  // you add in Firebase > Authentication > Users (step 2), in lower case.
  users: [
    { name: "Taylor", email: "taylorlangham@icloud.com" },
    { name: "Emma",   email: "emmaburrell@outlook.com" }
  ]
};
