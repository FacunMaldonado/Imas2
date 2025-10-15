import { useEffect, useState } from "react";
import FALLBACK from "@/data/products"; // fallback si no hay firebase

export default function useProducts() {
  const [products, setProducts] = useState(FALLBACK);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // activalo cuando tengas firebase configurado:
    // (descomentar y completar)
    /*
    setLoading(true);
    import("firebase/app").then(({ initializeApp }) => {
      import("firebase/firestore").then(({ getFirestore, collection, getDocs }) => {
        const app = initializeApp(YOUR_FIREBASE_CONFIG);
        const db = getFirestore(app);
        getDocs(collection(db, "products")).then((snap) => {
          const list = snap.docs.map(d => ({ id: d.id, ...d.data() }));
          setProducts(list);
        }).finally(() => setLoading(false));
      });
    });
    */
  }, []);

  return { products, loading };
}
