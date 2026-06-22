import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { initializeAuth, getAuth, getReactNativePersistence } from "firebase/auth";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = { /* ... sama seperti di atas ... */ };

// Inisialisasi app sekali saja
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const db = getFirestore(app);

// Inisialisasi auth sekali saja dengan try/catch
let auth;
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage),
  });
} catch (e) {
  // Sudah diinisialisasi sebelumnya, ambil instance yang ada
  auth = getAuth(app);
}

export { auth };
export default app;