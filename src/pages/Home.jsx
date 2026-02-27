import React, { useState, useEffect } from 'react';
import { db } from '../firebaseConfig';
import { collection, onSnapshot, query, orderBy, doc } from 'firebase/firestore';
import { Link } from 'react-router-dom';
import PriceTable from '../components/PriceTable';
import Calculator from '../components/Calculator';
import InsuranceTypes from '../components/InsuranceTypes';
import WhatsAppButton from '../components/WhatsAppButton';
import styles from './Home.module.css';

const Home = () => {
  const [fiyatlar, setFiyatlar] = useState([]);
  const [sonGuncelleme, setSonGuncelleme] = useState('');
  const [siteMetinleri, setSiteMetinleri] = useState({
    anaBaslik: 'Sigorta Poliçe Fiyatları',
    altAciklama: 'Yaş grubunuza özel en uygun teklifleri inceleyin.',
    waButonMetni: 'WhatsApp ile Soru Sor'
  });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeFaq, setActiveFaq] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress((winScroll / height) * 100);
    };
    window.addEventListener('scroll', handleScroll);

    const qFiyat = query(collection(db, 'sigorta_fiyatlari'), orderBy('sira', 'asc'));
    const unsubFiyat = onSnapshot(qFiyat, snap => {
      setFiyatlar(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });

    const unsubGenel = onSnapshot(doc(db, 'ayarlar', 'genel'), snap => {
      if (snap.exists()) setSonGuncelleme(snap.data().sonGuncelleme || 'CANLI');
    });

    const unsubIcerik = onSnapshot(doc(db, 'ayarlar', 'icerik'), snap => {
      if (snap.exists()) setSiteMetinleri(prev => ({ ...prev, ...snap.data() }));
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      unsubFiyat(); unsubGenel(); unsubIcerik();
    };
  }, []);

  const faqs = [
    { q: "Yabancı Sağlık Sigortası zorunlu mu?", a: "Evet, Türkiye'de ikamet izni alacak tüm yabancılar için zorunludur." },
    { q: "Poliçe süresi ne kadar olmalı?", a: "Başvuru türüne göre 1 veya 2 yıllık olarak düzenlenir." }
  ];

  return (
    <div className={styles.momoHomeRoot}>
      {/* Medikal Arka Plan */}
      <div className={styles.medicalBg}></div>
      <div className={styles.scrollIndicator} style={{ width: `${scrollProgress}%` }}></div>
      
      {/* Status Bar */}
      <div className={styles.liveStatusBar}>
        <div className={styles.statusItem}><span className={styles.dot}></span> SİSTEM AKTİF</div>
        <div className={styles.statusItem}>VERİ SENKRONİZASYONU: {sonGuncelleme}</div>
      </div>

      {/* Nav */}
      <nav className={styles.studioNav}>
        <div className={styles.studioLogo}>MOMO <span className={styles.logoAccent}>GLOBAL</span></div>
      </nav>

      {/* Main Content */}
      <main className={styles.studioContainer}>
        <section className={styles.studioHero}>
          <div className={styles.heroBadge}>DİJİTAL SAĞLIK ANALİZİ</div>
          <h1 className={styles.studioTitle}>{siteMetinleri.anaBaslik}</h1>
          <p className={styles.studioDesc}>{siteMetinleri.altAciklama}</p>
          <div className={styles.heroCta}>
            <button className={styles.btnPrimary} onClick={() => window.scrollTo({top: 800, behavior: 'smooth'})}>FİYAT ANALİZİ</button>
            <a href="tel:905528321797" className={styles.btnSecondary}>HEMEN ARA</a>
          </div>
        </section>

        <InsuranceTypes />

        <section className={styles.studioSection}>
          <div className={styles.sectionLabel}>01 / POLİÇE TABLOSU</div>
          <div className={styles.studioPaper}><PriceTable prices={fiyatlar} /></div>
        </section>

        <section className={styles.studioSection}>
          <div className={styles.sectionLabel}>02 / HESAPLAMA MOTORU</div>
          <div className={styles.studioPaper}><Calculator prices={fiyatlar} /></div>
        </section>

        <section className={styles.studioSection}>
          <div className={styles.sectionLabel}>03 / SSS</div>
          <div className={styles.faqList}>
            {faqs.map((f, i) => (
              <div key={i} className={`${styles.faqItem} ${activeFaq === i ? styles.active : ''}`} onClick={() => setActiveFaq(activeFaq === i ? null : i)}>
                <div className={styles.faqQuestion}>{f.q} <span>{activeFaq === i ? '−' : '+'}</span></div>
                <div className={`${styles.faqAnswer} ${activeFaq === i ? styles.open : ''}`}>{f.a}</div>
              </div>
            ))}
          </div>
        </section>

        <footer className={styles.studioFooter}>
          <div className={styles.footerBottom}>
            <span>© 2026 MOMO GLOBAL. TÜM HAKLARI SAKLIDIR.</span>
            <Link to="/admin" className={styles.stealthGateway}></Link>
            <div>GELİŞTİRİCİ: <a href="https://github.com/muhammetjan625" className={styles.portfolioLink}>MUHAMMETJAN</a></div>
          </div>
        </footer>
      </main>

      <WhatsAppButton phone="905528321797" text={siteMetinleri.waButonMetni} />
    </div>
  );
};

export default Home;