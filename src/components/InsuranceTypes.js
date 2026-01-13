import React from 'react';

const InsuranceTypes = () => {
  const types = [
    { icon: "🛡️", label: "Yabancı Sağlık", desc: "İkamet Tam Uyumlu" },
    { icon: "🚗", label: "Kasko & Trafik", desc: "En İyi Fiyat Garantisi" },
    { icon: "🏠", label: "DASK & Konut", desc: "Eviniz Güvende" }
  ];

  return (
    <div className="studio-grid">
      {types.map((t, i) => (
        <div key={i} className="studio-icon-card fade-in">
          <div className="icon-wrapper">
            <span className="icon-large">{t.icon}</span>
          </div>
          <div className="card-text">
            <span className="label-main">{t.label}</span>
            <span className="label-sub">{t.desc}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default InsuranceTypes;