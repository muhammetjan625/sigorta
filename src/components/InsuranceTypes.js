import React from 'react';
import './InsuranceTypes.css';

const InsuranceTypes = () => {
  const types = [
    { 
      icon: "🛡️", 
      label: "Yabancı Sağlık", 
      desc: "İkamet Tam Uyumlu",
      tag: "ZORUNLU" 
    },
    { 
      icon: "🚗", 
      label: "Kasko & Trafik", 
      desc: "En İyi Fiyat Garantisi",
      tag: "AVANTAJLI" 
    },
    { 
      icon: "🏠", 
      label: "DASK & Konut", 
      desc: "Eviniz Güvende",
      tag: "GÜVENLİ" 
    }
  ];

  return (
    /* Sınıf ismi değişti: vertical -> grid */
    <div className="studio-grid-stack fade-in">
      {types.map((t, i) => (
        <div key={i} className="studio-icon-card">
          {/* Sol Kısım: İkon ve Badge */}
          <div className="icon-section">
            <span className="icon-large">{t.icon}</span>
            <div className={`card-badge badge-${t.tag.toLowerCase()}`}>{t.tag}</div>
          </div>

          {/* Sağ Kısım: Metin İçeriği */}
          <div className="card-text">
            <span className="label-main">{t.label}</span>
            <span className="label-sub">{t.desc}</span>
          </div>

          {/* Alt Kısım: Neon Çizgi */}
          <div className="card-footer-line"></div>
        </div>
      ))}
    </div>
  );
};

export default InsuranceTypes;