import React, { useState } from 'react';

const Calculator = ({ prices }) => {
  const [dob, setDob] = useState('');
  const [res, setRes] = useState(null);

  const calculate = () => {
    if (!dob) return;
    const birth = new Date(dob);
    const today = new Date("2026-01-13"); // Bugünün tarihi
    let age = today.getFullYear() - birth.getFullYear();
    if (today.getMonth() < birth.getMonth() || (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())) age--;

    if (age <= 16 || age >= 65) {
      setRes("not_required");
      return;
    }

    const found = prices.find(p => {
      const r = p.yas.split('-').map(n => parseInt(n));
      return age >= r[0] && age <= r[1];
    });
    setRes(found ? { ...found, age } : "not_found");
  };

  return (
    <div className="studio-paper calc-box">
      <h3 className="section-label">HIZLI HESAPLAMA</h3>
      <div className="studio-input-group">
        <input type="date" value={dob} onChange={e => setDob(e.target.value)} />
        <button onClick={calculate}>HESAPLA</button>
      </div>

      {res === "not_required" && (
        <div className="studio-info-alert fade-in">
          <p>ℹ️ <strong>0-16 ve 65+ yaş</strong> için sigorta zorunluluğu yoktur.</p>
          <a href="https://wa.me/905528321797" className="studio-link-btn">Bilgi Al</a>
        </div>
      )}

      {res && res !== "not_found" && res !== "not_required" && (
        <div className="studio-result-box fade-in">
          <div className="res-item"><span>YAŞ:</span> <strong>{res.age}</strong></div>
          <div className="res-item"><span>1 YIL:</span> <strong>{res.yil1} ₺</strong></div>
          <div className="res-item accent"><span>2 YIL:</span> <strong>{res.yil2} ₺</strong></div>
        </div>
      )}
    </div>
  );
};

export default Calculator;