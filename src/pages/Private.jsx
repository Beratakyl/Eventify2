import React, { useEffect, useState } from 'react';
import { db, auth } from '../firebase';
import { collection, query, where, getDocs, addDoc } from 'firebase/firestore';
import Navbar from '../components/Navbar';

export const addToFavorites = async (event) => {
  const user = auth.currentUser;
  if (user) {
    try {
      await addDoc(collection(db, "favorites"), {
        userId: user.uid,
        eventId: event.id,
        name: event.name,
        image: event.images?.[0]?.url || "",
        date: event.dates?.start?.localDate || "",
        addedAt: new Date()
      });
      alert("Favorilere eklendi!");
    } catch (e) {
      console.error("Hata: ", e);
    }
  } else {
    alert("Önce giriş yapmalısın!");
  }
};

const Private = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFavorites = async () => {
      const user = auth.currentUser;
      if (user) {
        try {
          const q = query(collection(db, "favorites"), where("userId", "==", user.uid));
          const querySnapshot = await getDocs(q);
          const favList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
          setFavorites(favList);
        } catch (error) {
          console.error("Favoriler çekilemedi:", error);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchFavorites();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Mavi Banner Alanı */}
      <div className="relative bg-blue-900 mt-28 text-white py-12 px-6 md:px-20 shadow-lg border-b-4 border-blue-600">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-extrabold mb-2 tracking-tight">❤️ Favorilerim</h1>
          <p className="text-lg opacity-80">Kaydettiğin ve kaçırmak istemediğin tüm etkinlikler burada.</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        {loading ? (
          <p className="text-center">Yükleniyor...</p>
        ) : favorites.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {favorites.map((fav) => (
              <div key={fav.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <img src={fav.image} alt={fav.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="font-bold text-xl text-gray-800 mb-2">{fav.name}</h3>
                  <p className="text-blue-600 font-medium">📅 {fav.date}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed">
            <p className="text-gray-500">Henüz favori etkinliğin yok. Keşfetmeye başla!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Private;