import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase'; // firebase config dosyanın yolu
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc } from "firebase/firestore";

const Register = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [favorites, setFavorites] = useState([]);

  const navigate = useNavigate();

const handleRegister = async (e) => {
  e.preventDefault();
  console.log('Register fonksiyonu çağrıldı');

  if (password !== confirmPassword) {
    setError('Şifreler uyuşmuyor.');
    return;
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    console.log('userCredential:', userCredential);

    await updateProfile(userCredential.user, {
      displayName: `${firstName} ${lastName}`,
    });

    await setDoc(doc(db, "users", userCredential.user.uid), {
      uid: userCredential.user.uid,
      firstName,
      lastName,
      email,
      favorites,
      isVerificated: false,
      isAdmin: false,
      createdAt: new Date()
    });

    setError('');
    navigate('/');
  } catch (err) {
    console.log('Kayıt hatası:', err);
    setError(err.message);
  }
};


  const handleLogin = () => {
    navigate("/login"); // giriş sayfası yolunu doğru ayarla
  };

  return (
    <div className="min-h-screen flex items-center justify-center mt-20 bg-gray-700">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Kayıt Ol</h2>
        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">İsim</label>
            <input
              type="text"
              required
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Adınız"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Soyisim</label>
            <input
              type="text"
              required
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Soyadınız"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="ornek@mail.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Şifre</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="••••••••"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Şifre Tekrar</label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="••••••••"
            />
          </div>
<div>
  <label className="block text-sm font-medium text-gray-700 mb-1">İlgi Alanları (Etkinlik Türleri)</label>
  <div className="flex flex-wrap gap-2">
    {["Konser", "Tiyatro", "Spor", "Festival", "Atölye"].map((category) => (
      <label key={category} className="flex items-center space-x-2">
        <input
          type="checkbox"
          value={category}
          checked={favorites.includes(category)}
          onChange={(e) => {
            if (e.target.checked) {
              setFavorites([...favorites, category]);
            } else {
              setFavorites(favorites.filter((fav) => fav !== category));
            }
          }}
        />
        <span>{category}</span>
      </label>
    ))}
  </div>
</div>

          {error && <p className="text-red-600 text-sm">{error}</p>}

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded-xl hover:bg-green-700 transition duration-300"
          >
            Kayıt Ol
          </button>

          <button
            onClick={handleLogin}
            type="button"  // type submit olmasın, yanlışlık olmasın diye
            className="w-full bg-blue-400 text-white py-2 rounded-xl hover:bg-blue-700 transition duration-300"
          >
            Giriş Yap
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
