// Firebase for the "Send it to Tea" button. This module is loaded only when a
// visitor sends a photo, so the Firebase SDK stays out of the main bundle.
// A Firebase web config is not a secret: access is controlled by storage.rules.
import { getApps, initializeApp } from "firebase/app";
import { getStorage, ref, uploadBytes } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyC0D5jPTgBhxKe1ayfdP0am5_NsoeXBxNA",
  authDomain: "thy-website.firebaseapp.com",
  projectId: "thy-website",
  storageBucket: "thy-website.firebasestorage.app",
  appId: "1:637001647488:web:f0feac809e5b169e69ad65",
};

const MAX_NAME = 40; // storage.rules enforces the same limits
const MAX_NOTE = 200;

// Uploads to submissions/<time>-<random>.jpg. Visitors can only add files there;
// nobody can list or read them except you, in the Firebase console.
export const sendPhoto = async (photo: Blob, info: { name: string; note: string }) => {
  const app = getApps()[0] ?? initializeApp(firebaseConfig);
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const id = `${stamp}-${Math.random().toString(36).slice(2, 8)}`;
  await uploadBytes(ref(getStorage(app), `submissions/${id}.jpg`), photo, {
    contentType: "image/jpeg",
    customMetadata: {
      name: info.name.trim().slice(0, MAX_NAME),
      note: info.note.trim().slice(0, MAX_NOTE),
    },
  });
};
