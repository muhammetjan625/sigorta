import React, { useState, useEffect } from 'react';
import { db } from '../firebaseConfig';
import { collection, onSnapshot, query, orderBy, doc } from 'firebase/firestore';
import PriceTable from '../components/PriceTable';
import Calculator from '../components/Calculator';
import Checklist from '../components/Checklist';
import InsuranceTypes from '../components/InsuranceTypes';
import WhatsAppButton from '../components/WhatsAppButton';
import './Home.css'; 

const Home = () => {
  const [prices, setPrices] = useState([]);
  const [lastUpdate, setLastUpdate] = useState("");
  const [siteTexts, setSiteTexts] = useState({});

  useEffect(() => {
    // Admin panelinden gelen fiyatları dinle
    const qPrices = query(collection(db, "sigorta_fiyatlari"), orderBy("sira", "asc"));
    onSnapshot(qPrices, (snap) => setPrices(snap.docs.map(d => ({ ...d.data(), id: d.id }))));

    // Genel ayarları ve dinamik metinleri dinle
    onSnapshot(doc(db, "ayarlar", "genel"), (d) => { if(d.exists()) setLastUpdate(d.data().sonGuncelleme); });
    onSnapshot(doc(db, "ayarlar", "icerik"), (d) => { if(d.exists()) setSiteTexts(d.data()); });
  }, []);

  return (
    <div className="studio-home">
      {/* ÜST BİLGİ ÇUBUĞU */}
      <nav className="studio-nav">
        <div className="studio-logo">🛡️ SAMSUN SİGORTA</div>
        <div className="last-sync">Son Güncelleme: {lastUpdate}</div>
      </nav>

      <main className="studio-container">
        {/* HERO SECTION - ADMİNDEN GELEN BAŞLIKLAR */}
        <section className="studio-hero fade-in">
          <h1 className="studio-title">{siteTexts.anaBaslik || "Sigorta Listesi"}</h1>
          <p className="studio-desc">{siteTexts.altAciklama}</p>
        </section>

        {/* SERVİS İKONLARI */}
        <InsuranceTypes />

        {/* FİYAT KATALOĞU */}
        <section className="studio-section">
          <div className="section-label">01 / FİYATLANDIRMA</div>
          <div className="studio-paper">
            <PriceTable prices={prices} />
          </div>
        </section>

        {/* HESAPLAMA ARAÇLARI */}
        <section className="studio-section">
          <div className="section-label">02 / HESAPLAMA</div>
          <Calculator prices={prices} />
        </section>

        {/* BELGELER - ADMİNDEN GELEN LİSTE */}
        <section className="studio-section">
          <div className="section-label"></div>
          <Checklist 
            items={siteTexts.belgeler} 
            title={siteTexts.listeBaslik || "Başvuru Belgeleri"} 
          />
        </section>

        {/* FOOTER - STUDIO FINISH */}
        <footer className="studio-footer fade-in">
          <div className="footer-top">
            <p>Sigorta İşlemleri ve Danışmanlık Hattı</p>
            <a href="tel:+905528321797" className="footer-contact-link">
              +90 552 832 17 97
            </a>
          </div>

          <div className="footer-bottom">
            <div className="copyright">
              © 2026 Tüm Hakları Saklıdır.
            </div>
            <div className="developer-credit">
              Developed by <a href="https://muhammetjan625.github.io/kisisel-web-sitem/#/" target="_blank" rel="noreferrer" className="portfolio-link">Muhammetjan</a>
            </div>
          </div>
        </footer>
      </main>

      {/* WHATSAPP - ADMİNDEN GELEN BUTON YAZISI */}
      <WhatsAppButton 
        phone="905528321797" 
        text={siteTexts.waButonMetni || "Bize Yazın"} 
      />
    </div>
  );
};

export default Home;