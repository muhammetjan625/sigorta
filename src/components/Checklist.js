import React from 'react';

const Checklist = ({ items, title }) => {
  // Admin panelinden gelen "Belge 1, Belge 2" stringini diziye çeviriyoruz
  const itemList = items ? items.split(",") : [];

  return (
    <div className="studio-section fade-in">
      <div className="section-label">03 / {title || "GEREKLİ BELGELER"}</div>
      <div className="studio-paper checklist-container">
        <ul className="studio-checklist">
          {itemList.map((item, i) => (
            <li key={i} className="checklist-item">
              <div className="check-indicator">
                <span className="check-dot"></span>
              </div>
              <span className="check-text">{item.trim()}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Checklist;