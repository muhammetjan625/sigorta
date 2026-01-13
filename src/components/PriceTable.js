import React from 'react';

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
          {prices.map((item) => (
            <tr key={item.id} className="studio-row">
              <td className="age-label">{item.yas}</td>
              <td className="price-val">{item.yil1} ₺</td>
              <td className="price-val accent-val">{item.yil2} ₺</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PriceTable;