import React, { useState } from 'react';

/**
 * MOMO STUDIO - SMART CALCULATOR ENGINE
 * Yaş hesaplama ve dinamik poliçe eşleştirme motoru.
 */
const Calculator = ({ prices }) => {
  const [dob, setDob] = useState('');
  const [res, setRes] = useState(null);

  const calculate = () => {
    if (!dob) return;
    const birth = new Date(dob);
    // Bugünün tarihini 2026 gerçekliğine göre dinamik alıyoruz
    const today = new Date(); 
    let age = today.getFullYear() - birth.getFullYear();
    if (today.getMonth() < birth.getMonth() || (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())) age--;

    // 0-16 ve 65+ yaş muafiyet kontrolü
    if (age <= 16 || age >= 65) {
      setRes("not_required");
      return;
    }

    // Yaş aralığına göre fiyat bulma mantığı
    const found = prices.find(p => {
      const r = p.yas.split('-').map(n => parseInt(n));
      return age >= r[0] && age <= r[1];
    });
    setRes(found ? { ...found, age } : "not_found");
  };

  return (
    <div className="calc-box">
      {/* İç başlığı Home.js'deki ana başlıkla çakışmaması için daha "stealth" yaptık */}
      <div className="input-header">SİSTEME DOĞUM TARİHİ GİRİNİZ</div>
      
      <div className="studio-input-group">
        <input 
          type="date" 
          value={dob} 
          onChange={e => setDob(e.target.value)} 
          className="studio-date-input"
        />
        <button onClick={calculate} className="calc-trigger-btn">
          HESAPLA
        </button>
      </div>

      {/* MUAFİYET DURUMU - Minimal Alert */}
      {res === "not_required" && (
        <div className="studio-info-alert fade-in">
          <p>ℹ️ <strong>0-16 ve 65+ yaş</strong> için sigorta zorunluluğu yoktur. Göç idaresi muafiyet kapsamındadır.</p>
          <a href="https://wa.me/905528321797" className="studio-link-btn">DETAYLI BİLGİ</a>
        </div>
      )}

      {/* HESAPLAMA SONUCU - DATA OUTPUT TERMINAL */}
      {res && res !== "not_found" && res !== "not_required" && (
        <div className="studio-result-box fade-in">
          <div className="res-item">
            <span>HESAPLANAN YAŞ:</span> 
            <strong>{res.age}</strong>
          </div>
          <div className="res-item">
            <span>1 YILLIK POLİÇE:</span> 
            <strong className="mono-val">{res.yil1} ₺</strong>
          </div>
          <div className="res-item accent">
            <span>2 YILLIK POLİÇE:</span> 
            <strong className="mono-val">{res.yil2} ₺</strong>
          </div>
          {/* WhatsApp Yönlendirme Notu */}
          <div className="res-footer-note">
            * Bu fiyatlar Göç İdaresi tam uyumlu poliçeler için geçerlidir.
          </div>
        </div>
      )}

      {/* VERİ BULUNAMADI DURUMU */}
      {res === "not_found" && (
        <div className="studio-info-alert warning fade-in">
          <p>⚠️ Girdiğiniz yaş kriterlerine uygun fiyat verisi bulunamadı.</p>
          <button onClick={() => setRes(null)} className="studio-link-btn">TEKRAR DENE</button>
        </div>
      )}
    </div>
  );
};

export default Calculator;