import React from 'react';
import './PriceTable.css';

/**
 * MOMO STUDIO - PRICE TABLE COMPONENT
 * Veri odaklı, endüstriyel tablo tasarımı.
 */
const PriceTable = ({ prices }) => {
  return (
    <div className="studio-table-container fade-in">
      <table className="studio-price-table">
        <thead>
          <tr>
            <th>YAŞ GRUBU</th>
            <th>1 YILLIK POLİÇE</th>
            <th>2 YILLIK POLİÇE</th>
          </tr>
        </thead>
        <tbody>
          {/* Fiyatlar varsa listele, yoksa yükleniyor göster */}
          {prices && prices.length > 0 ? (
            prices.map((item) => (
              <tr key={item.id} className="studio-row">
                <td className="age-label">
                  <span className="row-indicator"></span> {item.yas}
                </td>
                <td className="price-val">
                  {item.yil1} <span className="currency">₺</span>
                </td>
                <td className="price-val accent-val">
                  {item.yil2} <span className="currency">₺</span>
                </td>
              </tr>
            ))
          ) : (
            // Veri gelmezse tablonun çökmesini engeller
            <tr>
              <td colSpan="3" className="table-loading">
                VERİ SENKRONİZASYONU BEKLENİYOR...
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default PriceTable;