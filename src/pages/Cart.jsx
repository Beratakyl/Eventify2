import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Cart = () => {
  const location = useLocation();
  
  // 1. Verileri güvenli bir şekilde karşılayalım
  const secilenBiletler = location.state?.biletler || [];
  const koltukToplami = location.state?.toplamTutar || 0; // HATA BURADAYDI, TANIMLADIK

  // Bu state'ler senin eski kodunda vardı, hata vermemesi için ekliyoruz
  const [cartItems, setCartItems] = useState([]); 
  const [paymentMethod, setPaymentMethod] = useState('credit');
  const totalPrice = 0; // Eski sepet tutarı (eğer varsa)

  // Toplam tutarı birleştiriyoruz
  const genelToplam = totalPrice + koltukToplami;

  const removeFromCart = (id) => {
    // Eski sepetten silme fonksiyonun
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const handlePayment = () => {
    alert(`${genelToplam}₺ tutarındaki siparişiniz alındı!`);
  };

  return (
    <div className="min-h-screen py-20 bg-gray-100">
      <Navbar />
      <div className="max-w-4xl mx-auto py-20 px-4">
        <h1 className="text-3xl font-bold mb-8">Sepetim</h1>

        {cartItems.length === 0 && secilenBiletler.length === 0 ? (
          <p className="text-center text-gray-600">Sepetiniz boş.</p>
        ) : (
          <>
            <ul className="space-y-6">
              {/* Varsa normal sepet ürünleri */}
              {cartItems.map(({ id, name, price, quantity }) => (
                <li key={id} className="bg-white p-4 rounded shadow flex justify-between items-center">
                  <div>
                    <h2 className="text-lg font-semibold">{name}</h2>
                    <p className="text-gray-600">{quantity} x {price}₺</p>
                  </div>
                  <button onClick={() => removeFromCart(id)} className="px-3 py-1 bg-red-500 text-white rounded">Kaldır</button>
                </li>
              ))}

              {/* KOLTUK SEÇİMİNDEN GELEN BİLETLER */}
              {secilenBiletler.map((koltukNo) => (
                <li key={koltukNo} className="bg-blue-50 p-4 rounded border border-blue-200 shadow flex justify-between items-center">
                  <div>
                    <h2 className="text-lg font-semibold text-blue-800">Bilet: {koltukNo} Numaralı Koltuk</h2>
                    <p className="text-blue-600">Etkinlik Giriş Bileti</p>
                  </div>
                  <span className="font-bold text-lg text-blue-800">500.00₺</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex justify-end items-center space-x-6 bg-white p-6 rounded-lg shadow-md">
              <span className="text-xl font-bold">Genel Toplam:</span>
              <span className="text-3xl font-extrabold text-blue-600">{genelToplam.toFixed(2)}₺</span>
            </div>

            <div className="mt-8 bg-white p-6 rounded-lg shadow-sm">
              <label className="block mb-2 text-sm font-medium">Ödeme Yöntemi</label>
              <select 
                value={paymentMethod} 
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option value="credit">Kredi Kartı</option>
                <option value="cash">Kapıda Ödeme</option>
              </select>
            </div>

            <button
              className="mt-6 w-full bg-blue-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition-all"
              onClick={handlePayment}
            >
              Siparişi Ver ({genelToplam.toFixed(2)}₺)
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;