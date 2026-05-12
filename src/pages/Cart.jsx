import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { db, auth } from '../firebase'; // Firebase config import
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState('credit'); // default kredi kartı

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(storedCart);
  }, []);

  const removeFromCart = (id) => {
    const updatedCart = cartItems.filter(item => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handlePayment = async () => {
    if (paymentMethod !== 'credit' && paymentMethod !== 'cash') {
      alert('Lütfen bir ödeme yöntemi seçin.');
      return;
    }

    try {
      // Kullanıcı bilgisi (varsa)
      const user = auth.currentUser;

      // Firestore'a sipariş ekleme
      await addDoc(collection(db, 'orders'), {
        userId: user ? user.uid : null,
        items: cartItems,
        total: totalPrice,
        paymentMethod,
        createdAt: serverTimestamp(),
      });

      alert(
        paymentMethod === 'credit' 
          ? 'Kredi kartı ile ödeme sistemi seçildi. Siparişiniz alındı!' 
          : 'Kapıda ödeme seçildi. Siparişiniz alındı.'
      );

      // Sepeti temizle
      setCartItems([]);
      localStorage.removeItem('cart');
    } catch (error) {
      console.error('Sipariş kaydedilirken hata oluştu:', error);
      alert('Sipariş sırasında bir hata oluştu, lütfen tekrar deneyin.');
    }
  };

  return (
    <div className="min-h-screen py-20 bg-gray-100">
      <Navbar />
      <div className="max-w-4xl mx-auto py-20 px-4">
        <h1 className="text-3xl font-bold mb-8">Sepetim</h1>

        {cartItems.length === 0 ? (
          <p className="text-center text-gray-600">Sepetiniz boş.</p>
        ) : (
          <>
            <ul className="space-y-6">
              {cartItems.map(({ id, name, price, quantity }) => (
                <li
                  key={id}
                  className="bg-white p-4 rounded shadow flex justify-between items-center"
                >
                  <div>
                    <h2 className="text-lg font-semibold">{name}</h2>
                    <p className="text-gray-600">
                      {quantity} x {price}₺ = {(quantity * price).toFixed(2)}₺
                    </p>
                  </div>
                  <button
                    onClick={() => removeFromCart(id)}
                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
                  >
                    Kaldır
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex justify-end items-center space-x-6">
              <span className="text-xl font-bold">Toplam:</span>
              <span className="text-2xl font-extrabold">{totalPrice.toFixed(2)}₺</span>
            </div>

            {/* Ödeme yöntemi seçimi */}
            <div className="mt-8">
              <label className="block mb-2 text-sm font-medium text-gray-700">
                Ödeme Yöntemi
              </label>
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
              className="mt-6 w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 transition"
              onClick={handlePayment}
            >
              Siparişi Ver
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
