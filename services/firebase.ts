import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, query, orderBy, limit, getDocs } from "firebase/firestore";
import { LeaderboardEntry } from "../types";

let dbPromise: Promise<any> | null = null;

async function loadFirebase() {
  if (dbPromise) return dbPromise;

  dbPromise = (async () => {
    const res = await fetch("/firebase.json");
    const conf = await res.json();
    const app = initializeApp(conf);
    return getFirestore(app);
  })();

  return dbPromise;
}

export async function saveScore(entry: LeaderboardEntry) {
  const db = await loadFirebase();
  await addDoc(collection(db, "leaderboard"), entry);
}

export async function getTopScores(limitCount: number = 20) {
  const db = await loadFirebase();
  const q = query(collection(db, "leaderboard"), orderBy("score", "desc"), limit(limitCount));
  const snap = await getDocs(q);
  return snap.docs.map(d => d.data());
}

// compatibility exports
export const saveScoreToFirestore = saveScore;
export const getLeaderboardFromFirestore = getTopScores;
export const checkOnlineStatus = () => navigator.onLine;
