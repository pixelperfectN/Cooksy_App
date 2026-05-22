import {
  doc,
  getDoc,
  setDoc,
  arrayUnion,
  arrayRemove,
} from "firebase/firestore";
import { auth, db } from "../config/firebase";

export const toggleFollow = async (targetUserId: string) => {
  const currentUser = auth.currentUser;
  if (!currentUser) return;

  const currentRef = doc(db, "users", currentUser.uid);
  const targetRef = doc(db, "users", targetUserId);

  try {
    const snap = await getDoc(currentRef);
    const data = snap.data() || {};

    const isFollowing =
      Array.isArray(data.following) &&
      data.following.includes(targetUserId);

    if (isFollowing) {
      // ❌ UNFOLLOW
      await setDoc(
        currentRef,
        { following: arrayRemove(targetUserId) },
        { merge: true }
      );

      await setDoc(
        targetRef,
        { followers: arrayRemove(currentUser.uid) },
        { merge: true }
      );
    } else {
      // ✅ FOLLOW
      await setDoc(
        currentRef,
        { following: arrayUnion(targetUserId) },
        { merge: true }
      );

      await setDoc(
        targetRef,
        { followers: arrayUnion(currentUser.uid) },
        { merge: true }
      );
    }

    console.log("Follow toggled");
  } catch (error) {
    console.log("Follow error:", error);
  }
};