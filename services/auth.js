import { auth, db } from "../firebase/config";
import { storage } from "../firebase/config";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { ref as storageRef, uploadBytes, getDownloadURL } from "firebase/storage";
import { getAuth, updateProfile as firebaseUpdateProfile } from "firebase/auth";

const mapUser = (firebaseUser, profile) => ({
  id: firebaseUser.uid,
  name:
    profile?.name ||
    firebaseUser.displayName ||
    firebaseUser.email?.split("@")[0] ||
    "",
  email: firebaseUser.email,
  role: profile?.role || "student",
});

export const loginUser = async (email, password) => {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  const token = await credential.user.getIdToken();

  const userDoc = await getDoc(doc(db, "users", credential.user.uid));
  const profile = userDoc.exists() ? userDoc.data() : {};

  return {
    user: mapUser(credential.user, profile),
    token,
  };
};

export const registerUser = async ({ name, email, password, role = "student" }) => {
  const credential = await createUserWithEmailAndPassword(auth, email, password);

  if (name) {
    await updateProfile(credential.user, { displayName: name });
  }

  await setDoc(doc(db, "users", credential.user.uid), {
    name: name || "",
    email,
    role,
  });

  const token = await credential.user.getIdToken();

  return {
    user: mapUser(credential.user, { name, role }),
    token,
  };
};

export const fetchUserProfile = async (uid) => {
  const userDoc = await getDoc(doc(db, "users", uid));
  return userDoc.exists() ? userDoc.data() : null;
};

export const updateUserProfile = async (uid, data = {}) => {
  // filter out undefined values before writing to Firestore
  const cleanData = Object.fromEntries(
    Object.entries(data).filter(([, value]) => value !== undefined && value !== null && value !== "")
  );

  if (Object.keys(cleanData).length > 0) {
    // merge new data into users/{uid}
    await setDoc(doc(db, "users", uid), cleanData, { merge: true });
  }

  // if displayName provided, update Firebase Auth profile too
  if (cleanData.name) {
    try {
      const authInst = getAuth();
      if (authInst.currentUser && authInst.currentUser.uid === uid) {
        await firebaseUpdateProfile(authInst.currentUser, { displayName: cleanData.name });
      }
    } catch (err) {
      // ignore auth profile update errors here
      console.warn("Failed to update auth displayName", err);
    }
  }
};

export const uploadUserAvatar = async (uid, uri) => {
  if (!uid || !uri) throw new Error("uid and uri required");

  // fetch the file as blob (works in React Native)
  const response = await fetch(uri);
  const blob = await response.blob();

  const ref = storageRef(storage, `avatars/${uid}`);
  await uploadBytes(ref, blob);

  const url = await getDownloadURL(ref);

  // save avatar url in user profile doc
  await setDoc(doc(db, "users", uid), { avatar: url }, { merge: true });

  return url;
};
