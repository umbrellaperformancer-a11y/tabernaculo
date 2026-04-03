import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/config";

export async function savePrayerRequest(data) {
  const cleanedPhone = String(data.phone || "").replace(/\D/g, "");

  return addDoc(collection(db, "prayerRequests"), {
    name: data.name,
    phone: cleanedPhone,
    prayerRequest: data.prayerRequest,
    createdAt: serverTimestamp(),
    source: "landing-page-igreja",
    status: "novo",
  });
}