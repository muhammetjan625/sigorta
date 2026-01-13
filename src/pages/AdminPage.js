import React, { useState, useEffect } from 'react';
import { db, auth } from '../firebaseConfig';
import { collection, onSnapshot, query, orderBy, doc, updateDoc, addDoc, deleteDoc, setDoc } from 'firebase/firestore';
import { signInWithEmailAndPassword, onAuthStateChanged, signOut } from 'firebase/auth';
import { Link } from 'react-router-dom';
import AdminPanel from '../components/AdminPanel';

const AdminPage = () => {
  const [prices, setPrices] = useState([]);
  const [user, setUser] = useState(null);
  const [siteTexts, setSiteTexts] = useState({
    anaBaslik: "", altAciklama: "", waButonMetni: "", listeBaslik: "", belgeler: ""
  });
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newRow, setNewRow] = useState({ yas: '', yil1: '', yil2: '', sira: '' });

  useEffect(() => {
    onAuthStateChanged(auth, (u) => setUser(u));
    const q = query(collection(db, "sigorta_fiyatlari"), orderBy("sira", "asc"));
    onSnapshot(q, (snap) => setPrices(snap.docs.map(d => ({ ...d.data(), id: d.id }))));
    onSnapshot(doc(db, "ayarlar", "icerik"), (d) => { if(d.exists()) setSiteTexts(d.data()); });
  }, []);

  const updateTimestamp = async () => {
    const today = new Date().toLocaleDateString('tr-TR');
    await setDoc(doc(db, "ayarlar", "genel"), { sonGuncelleme: today });
  };

  const saveTexts = async () => {
    await setDoc(doc(db, "ayarlar", "icerik"), siteTexts);
    alert("Metinler güncellendi!");
    updateTimestamp();
  };

  const login = (e) => { e.preventDefault(); signInWithEmailAndPassword(auth, email, password); };
  const logout = () => signOut(auth);

  const updatePrice = async (id, field, val) => { 
    await updateDoc(doc(db, "sigorta_fiyatlari", id), { [field]: val });
    updateTimestamp();
  };

  const addPrice = async () => {
    await addDoc(collection(db, "sigorta_fiyatlari"), { 
      ...newRow, yil1: Number(newRow.yil1), yil2: Number(newRow.yil2), sira: Number(newRow.sira) 
    });
    setNewRow({ yas: '', yil1: '', yil2: '', sira: '' });
    updateTimestamp();
  };

  if (!user) return (
    <div className="admin-full-page">
      <div className="login-card">
        <h2>🔐 Yönetici Girişi</h2>
        <form onSubmit={login}>
          <input type="email" placeholder="E-posta" onChange={e => setEmail(e.target.value)} required />
          <input type="password" placeholder="Şifre" onChange={e => setPassword(e.target.value)} required />
          <button type="submit" className="btn-login">Giriş Yap</button>
        </form>
        <Link to="/" className="back-link">← Siteye Dön</Link>
      </div>
    </div>
  );

  return (
    <div className="admin-full-page">
      <AdminPanel 
        prices={prices} update={updatePrice} add={addPrice} remove={(id) => deleteDoc(doc(db, "sigorta_fiyatlari", id))}
        siteTexts={siteTexts} setSiteTexts={setSiteTexts} saveTexts={saveTexts}
        newRow={newRow} setNewRow={setNewRow} logout={logout} 
      />
    </div>
  );
};

export default AdminPage;