import React from 'react';
import './WhatsAppButton.css';

/**
 * MOMO STUDIO - STEALTH WHATSAPP BUTTON
 * Ekranı kaplamayan, kompakt ve profesyonel tasarım.
 */
const WhatsAppButton = ({ phone, text }) => {
  return (
    <div className="wa-studio-wrapper">
      <a 
        href={`https://wa.me/${phone}`} 
        className="wa-studio-btn" 
        target="_blank" 
        rel="noreferrer"
      >
        {/* Çevrimiçi Işığı - Sadece varlığını hissettirir */}
        <div className="wa-status-dot"></div>
        
        <div className="wa-content">
          <span className="wa-studio-icon">💬</span>
          {/* Admin panelinden gelen metni büyük harfle ve teknik fontla basıyoruz */}
          <span className="wa-studio-text">{text || "WHATSAPP DESTEK"}</span>
        </div>
      </a>
    </div>
  );
};

export default WhatsAppButton;