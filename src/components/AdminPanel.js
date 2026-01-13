import React, { useState } from 'react';
import './AdminPanel.css';

const AdminPanel = ({ 
  prices, updatePrice, removePrice, newRow, setNewRow, addPrice, 
  siteTexts, setSiteTexts, saveTexts, logout 
}) => {
  const [activeTab, setActiveTab] = useState('genel');

  return (
    <div className="admin-portal">
      {/* SOL MENÜ */}
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          <div className="admin-logo">🛡️ CMS</div>
        </div>
        <nav className="sidebar-nav">
          <button className={activeTab === 'genel' ? 'active' : ''} onClick={() => setActiveTab('genel')}>📝 Genel Metinler</button>
          <button className={activeTab === 'fiyat' ? 'active' : ''} onClick={() => setActiveTab('fiyat')}>💰 Fiyat Listesi</button>
          <button className={activeTab === 'belge' ? 'active' : ''} onClick={() => setActiveTab('belge')}>📋 Belgeler</button>
        </nav>
        <button className="sidebar-logout" onClick={logout}>Güvenli Çıkış</button>
      </aside>

      {/* SAĞ İÇERİK ALANI */}
      <main className="admin-main">
        <header className="main-header">
          <h2>{activeTab === 'genel' ? 'Genel Ayarlar' : activeTab === 'fiyat' ? 'Fiyat Yönetimi' : 'Belge Yönetimi'}</h2>
          <button className="save-trigger" onClick={saveTexts}>Değişiklikleri Yayınla</button>
        </header>

        <section className="content-canvas">
          {activeTab === 'genel' && (
            <div className="studio-form fade-in">
              <div className="input-field">
                <label>Ana Başlık</label>
                <input value={siteTexts.anaBaslik || ""} onChange={e => setSiteTexts({...siteTexts, anaBaslik: e.target.value})} />
              </div>
              <div className="input-field">
                <label>Alt Açıklama</label>
                <textarea value={siteTexts.altAciklama || ""} onChange={e => setSiteTexts({...siteTexts, altAciklama: e.target.value})} />
              </div>
              <div className="input-field">
                <label>WhatsApp Buton Yazısı</label>
                <input value={siteTexts.waButonMetni || ""} onChange={e => setSiteTexts({...siteTexts, waButonMetni: e.target.value})} />
              </div>
            </div>
          )}

          {activeTab === 'fiyat' && (
            <div className="studio-list fade-in">
              <div className="list-header">
                <span>Yaş Aralığı</span>
                <span>1 Yıl</span>
                <span>2 Yıl</span>
                <span></span>
              </div>
              {prices.map(p => (
                <div key={p.id} className="list-item">
                  <input value={p.yas} onChange={(e) => updatePrice(p.id, 'yas', e.target.value)} />
                  <input type="number" defaultValue={p.yil1} onBlur={(e) => updatePrice(p.id, 'yil1', Number(e.target.value))} />
                  <input type="number" defaultValue={p.yil2} onBlur={(e) => updatePrice(p.id, 'yil2', Number(e.target.value))} />
                  <button className="del-icon" onClick={() => removePrice(p.id)}>✕</button>
                </div>
              ))}
              <div className="list-add-new">
                <h4>Yeni Kayıt</h4>
                <div className="list-item new-entry">
                  <input placeholder="Yaş" value={newRow.yas} onChange={e => setNewRow({...newRow, yas: e.target.value})} />
                  <input type="number" placeholder="1 Yıl" value={newRow.yil1} onChange={e => setNewRow({...newRow, yil1: e.target.value})} />
                  <input type="number" placeholder="2 Yıl" value={newRow.yil2} onChange={e => setNewRow({...newRow, yil2: e.target.value})} />
                  <button className="add-btn" onClick={addPrice}>+</button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'belge' && (
            <div className="studio-form fade-in">
              <div className="input-field">
                <label>Liste Başlığı</label>
                <input value={siteTexts.listeBaslik || ""} onChange={e => setSiteTexts({...siteTexts, listeBaslik: e.target.value})} />
              </div>
              <div className="input-field">
                <label>Gerekli Belgeler (Virgülle Ayırın)</label>
                <textarea rows="8" value={siteTexts.belgeler || ""} onChange={e => setSiteTexts({...siteTexts, belgeler: e.target.value})} />
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default AdminPanel;