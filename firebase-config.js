// ============================================================
// STEP 1 of setup: paste YOUR Firebase project's config below.
// You get this from the Firebase console after creating a free
// project — see README.md for exact steps.
// ============================================================

export const firebaseConfig = {
  apiKey: "AIzaSyCpbFkfaMHhDDSCAJ5HB1r0mDZ93_V-LrA",
  authDomain: "evpp-108-element-sign-up.firebaseapp.com",
  projectId: "evpp-108-element-sign-up",
  storageBucket: "evpp-108-element-sign-up.firebasestorage.app",
  messagingSenderId: "835304540993",
  appId: "1:835304540993:web:e4466226da2a68db692fc0"
};


// How many pairs may claim ANY slot belonging to the same element
// (spreads the class across more elements instead of everyone
// piling onto Carbon). Must match the "2" hardcoded in
// firestore.rules — if you change this number, change it there too.
export const CAP_PER_ELEMENT = 2;
