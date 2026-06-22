import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import { db } from "../firebase/firebaseConfig";

export const addFavorite = async (userId, manga) => {
  return await addDoc(collection(db, "favorites"), {
    userId,
    mangaId: manga.id,
    title: manga.title,
    image: manga.image,
    score: manga.score,
    createdAt: new Date(),
  });
};

export const getFavorites = async (userId) => {
  const q = query(
    collection(db, "favorites"),
    where("userId", "==", userId)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};