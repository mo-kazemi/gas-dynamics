// ---------------------------------------------------------------------------
// Course site configuration. See SETUP.md.
//
// Leave FIREBASE empty to run in DEMO MODE: everything is stored in this
// browser only, so you can try the site before setting up Firebase.
// ---------------------------------------------------------------------------

// Paste the "firebaseConfig" object from Firebase console → Project settings → Your apps.
export const FIREBASE = {
  apiKey: "AIzaSyDjxdFa2WOFVzZyBtrEHDVQc--FBUrnHms",
  authDomain: "gas-dynamics-drmo.firebaseapp.com",
  projectId: "gas-dynamics-drmo",
  storageBucket: "gas-dynamics-drmo.firebasestorage.app",
  messagingSenderId: "1012523878677",
  appId: "1:1012523878677:web:a546dcfa726f15b143c11c",
};

// The UID of YOUR instructor account (Firebase console → Authentication → Users).
// It must match the UID in firestore.rules.
export const INSTRUCTOR_UID = "yxdCkZ4PNEhilGH2CIqPof2bxbp2";

// Students sign in with a nickname. Firebase needs an email-shaped login, so the
// site turns "rocketfan" into "rocketfan@students.gasdynamics.example".
// Nobody receives mail at this address; leave it as is.
export const NICK_DOMAIN = "students.gasdynamics.example";

// Kahoot-style scoring for poll questions (final vote counts).
export const SCORING = {
  correctBase: 500,      // points for a correct final answer
  speedBonus: 500,       // extra points, shrinking to 0 over speedWindow seconds
  speedWindow: 30,       // seconds after the vote opens
  exitTicket: 200,       // points for submitting the exit ticket
  leaderboardSize: 5,    // how many nicknames the leaderboard shows
};
