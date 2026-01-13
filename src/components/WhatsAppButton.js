import React from 'react';

const WhatsAppButton = ({ phone, text }) => {
  return (
    <div className="wa-studio-wrapper">
      <a 
        href={`https://wa.me/${phone}`} 
        className="wa-studio-btn" 
        target="_blank" 
        rel="noreferrer"
      >
        <div className="wa-status-dot"></div>
        <span className="wa-studio-icon">💬</span>
        <span className="wa-studio-text">{text || "Hızlı Destek"}</span>
      </a>
    </div>
  );
};

export default WhatsAppButton;