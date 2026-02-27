import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { motion } from 'framer-motion';
import { db, auth } from '../../firebaseConfig'; 
import {
  collection, addDoc, doc, updateDoc, deleteDoc,
  onSnapshot, query, orderBy, limit, serverTimestamp
} from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import './AdminDashboard.css';  // ← Normal CSS import (module değilse)

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('nexus');
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [booting, setBooting] = useState(true);

  const [prices, setPrices] = useState([]);
  const [logs, setLogs] = useState([]);
  const [metrics, setMetrics] = useState({ 
    totalPrices: 0, 
    totalLogs: 0, 
    lastSync: "---",
    uptime: "99.9%"
  });

  const [newRow, setNewRow] = useState({ yas: "", yil1: "", yil2: "", sira: 0 });
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ yas: "", yil1: "", yil2: "" });

  const logScrollRef = useRef(null);

  useEffect(() => {
    if (logScrollRef.current && activeTab === 'gunluk') {
      logScrollRef.current.scrollTop = logScrollRef.current.scrollHeight;
    }
  }, [logs, activeTab]);

  useEffect(() => {
    const qPrices = query(collection(db, "sigorta_fiyatlari"), orderBy("sira", "asc"));
    const unsubPrices = onSnapshot(qPrices, snap => {
      const pData = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setPrices(pData);
      setMetrics(prev => ({ ...prev, totalPrices: pData.length }));
    });

    const qLogs = query(collection(db, "logs"), orderBy("timestamp", "desc"), limit(300));
    const unsubLogs = onSnapshot(qLogs, snap => {
      const lData = snap.docs.map(d => {
        const raw = d.data();
        const ts = raw.timestamp;
        const formattedTime = (ts && typeof ts.toDate === 'function') 
          ? ts.toDate().toLocaleString("tr-TR") 
          : "YÜKLENİYOR...";
        return { id: d.id, ...raw, time: formattedTime };
      });
      setLogs(lData);
      if (lData.length > 0) {
        setMetrics(prev => ({ 
          ...prev, 
          totalLogs: lData.length, 
          lastSync: lData[0].time 
        }));
      }
    });

    const bootTimer = setTimeout(() => setBooting(false), 1800);
    return () => { unsubPrices(); unsubLogs(); clearTimeout(bootTimer); };
  }, []);

  const logToDatabase = useCallback(async (msg, type = "info") => {
    try {
      const res = await fetch('https://ipapi.co/json/');
      const geo = await res.json();
      await addDoc(collection(db, "logs"), {
        message: msg,
        type,
        timestamp: serverTimestamp(),
        admin: auth.currentUser?.email || "SuperUser",
        metadata: { ip: geo.ip, city: geo.city, os: navigator.platform }
      });
    } catch (e) {
      console.error("Logging failed:", e);
    }
  }, []);

  const handlePriceEntry = useCallback(async () => {
    if (!newRow.yas.trim() || !newRow.yil1) return;
    setIsProcessing(true);
    try {
      await addDoc(collection(db, "sigorta_fiyatlari"), {
        ...newRow,
        yil1: Number(newRow.yil1),
        yil2: Number(newRow.yil2 || 0),
        sira: prices.length
      });
      await logToDatabase(`${newRow.yas} sigorta verisi eklendi`, "success");
      setNewRow({ yas: "", yil1: "", yil2: "", sira: 0 });
    } catch (e) {
      await logToDatabase(`Giriş Hatası: ${e.message}`, "error");
      alert("Kayıt sırasında hata oluştu!");
    } finally {
      setIsProcessing(false);
    }
  }, [newRow, prices.length, logToDatabase]);

  const handlePriceUpdate = useCallback(async (id) => {
    if (!editForm.yas.trim()) return;
    setIsProcessing(true);
    try {
      await updateDoc(doc(db, "sigorta_fiyatlari", id), {
        yas: editForm.yas,
        yil1: Number(editForm.yil1),
        yil2: Number(editForm.yil2)
      });
      await logToDatabase(`${editForm.yas} verisi güncellendi`, "success");
      setEditingId(null);
      setEditForm({ yas: "", yil1: "", yil2: "" });
    } catch (e) {
      await logToDatabase(`Güncelleme Hatası: ${e.message}`, "error");
      alert("Güncelleme sırasında hata oluştu!");
    } finally {
      setIsProcessing(false);
    }
  }, [editForm, logToDatabase]);

  const handlePriceDelete = useCallback(async (id, label) => {
    if (!window.confirm(`${label} verisini gerçekten silmek istiyor musun?`)) return;
    try {
      await deleteDoc(doc(db, "sigorta_fiyatlari", id));
      await logToDatabase(`${label} verisi silindi`, "warning");
    } catch (e) {
      await logToDatabase(`Silme Hatası: ${e.message}`, "error");
      alert("Silme işlemi başarısız oldu!");
    }
  }, [logToDatabase]);

  const startEditing = (p) => {
    setEditingId(p.id);
    setEditForm({
      yas: p.yas || "",
      yil1: p.yil1 || "",
      yil2: p.yil2 || ""
    });
  };

  const filteredLogs = useMemo(() => 
    logs.filter(l => l.message?.toLowerCase().includes(searchTerm.toLowerCase())),
  [logs, searchTerm]);

  if (booting) return <div className="boot-loader">SIGORTA_OS_v10.0_INITIALIZING...</div>;

  return (
    <div className={`station-layout ${menuOpen ? 'sidebar-on' : ''}`}>
      {/* TOPBAR */}
      <header className="station-topbar">
        <div className="top-left">
          {/* FRAMER MOTION HAMBURGER (3 ÇİZGİ → X) */}
          <motion.button
            className="hamb-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menü"
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.85 }}
            animate={menuOpen ? "open" : "closed"}
          >
            <motion.span
              className="bar"
              variants={{
                closed: { rotate: 0, y: 0 },
                open: { rotate: 45, y: 6 }
              }}
            />
            <motion.span
              className="bar"
              variants={{
                closed: { opacity: 1, y: 0 },
                open: { opacity: 0 }
              }}
            />
            <motion.span
              className="bar"
              variants={{
                closed: { rotate: 0, y: 0 },
                open: { rotate: -45, y: -6 }
              }}
            />
          </motion.button>

          {/* GLITCH LOGO */}
          <div className="logo-text glitch" data-text="INSURANCE_OS">
            INSURANCE_OS <span className="v-tag">v10</span>
          </div>
        </div>

        <div className="top-right">
          <div className="sys-ping"><span className="pulse"></span> ONLINE</div>
          <button className="logout-btn" onClick={() => signOut(auth)}>ÇIKIŞ</button>
        </div>
      </header>

      {/* SIDEBAR */}
      <aside className="station-sidebar">
        <div className="profile-container">
          <div className="p-avatar">A</div>
          <div className="p-info">
            <span className="p-name">Administrator</span>
            <span className="p-role">SİSTEM OPERATÖRÜ</span>
          </div>
        </div>
        <nav className="nav-stack">
          <button className={activeTab === 'nexus' ? 'active' : ''} onClick={() => {setActiveTab('nexus'); setMenuOpen(false);}}>DASHBOARD</button>
          <button className={activeTab === 'fiyatlar' ? 'active' : ''} onClick={() => {setActiveTab('fiyatlar'); setMenuOpen(false);}}>FİYAT YÖNETİMİ</button>
          <button className={activeTab === 'gunluk' ? 'active' : ''} onClick={() => {setActiveTab('gunluk'); setMenuOpen(false);}}>SİSTEM LOGLARI</button>
        </nav>
      </aside>

      {/* MAIN */}
      <main className="main-content">
        <div className="grid-overlay"></div>
        <div className="scan-line"></div>

        <div className="view-scrollable">
          {activeTab === 'nexus' && (
            <div className="nexus-grid">
              <div className="stat-card">
                <span className="card-label">HAVUZDAKİ VERİ</span>
                <div className="card-value">{metrics.totalPrices}</div>
                <div className="card-status">GÜNCEL SENKRON</div>
              </div>
              <div className="stat-card">
                <span className="card-label">TOPLAM İŞLEM</span>
                <div className="card-value">{metrics.totalLogs}</div>
                <div className="card-status">CANLI AKIŞ AKTİF</div>
              </div>
              <div className="stat-card full-mobile">
                <span className="card-label">SON SYNC ZAMANI</span>
                <div className="card-value-text">{metrics.lastSync}</div>
                <div className="card-status">SİSTEM KARARLI</div>
              </div>
            </div>
          )}

          {activeTab === 'fiyatlar' && (
            <div className="view-pane">
              <div className="form-container">
                <h3>[+] VERİ ENJEKSİYONU</h3>
                <div className="form-stack">
                  <input placeholder="YAŞ GRUBU" value={newRow.yas} onChange={e => setNewRow({ ...newRow, yas: e.target.value })} />
                  <input type="number" placeholder="1 YILLIK (TL)" value={newRow.yil1} onChange={e => setNewRow({ ...newRow, yil1: e.target.value })} />
                  <input type="number" placeholder="2 YILLIK (TL)" value={newRow.yil2} onChange={e => setNewRow({ ...newRow, yil2: e.target.value })} />
                  <button className="action-btn" onClick={handlePriceEntry} disabled={isProcessing}>
                    {isProcessing ? "İŞLENİYOR..." : "SİSTEME İŞLE"}
                  </button>
                </div>
              </div>

              <div className="vertical-data-stack">
                {prices.map(p => (
                  <div key={p.id} className="data-row">
                    {editingId === p.id ? (
                      <div className="inline-editor">
                        <input value={editForm.yas} onChange={e => setEditForm({ ...editForm, yas: e.target.value })} />
                        <input type="number" value={editForm.yil1} onChange={e => setEditForm({ ...editForm, yil1: e.target.value })} />
                        <input type="number" value={editForm.yil2} onChange={e => setEditForm({ ...editForm, yil2: e.target.value })} />
                        <div className="edit-ops">
                          <button className="s" onClick={() => handlePriceUpdate(p.id)}>KAYDET</button>
                          <button className="c" onClick={() => setEditingId(null)}>İPTAL</button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="d-main">
                          <span className="d-age">{p.yas}</span>
                          <span className="d-price">{p.yil1}₺ / {p.yil2}₺</span>
                        </div>
                        <div className="d-ops">
                          <button onClick={() => startEditing(p)}>DÜZENLE</button>
                          <button className="del" onClick={() => handlePriceDelete(p.id, p.yas)}>SİL</button>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'gunluk' && (
            <div className="view-pane">
              <input 
                className="log-search" 
                placeholder="İşlem ara..." 
                value={searchTerm} 
                onChange={e => setSearchTerm(e.target.value)} 
              />
              <div className="terminal-log-flow" ref={logScrollRef}>
                {filteredLogs.map(l => (
                  <div key={l.id} className={`log-entry ${l.type || ''}`}>
                    <div className="l-top">
                      <span className="l-time">[{l.time}]</span> <strong>{l.message}</strong>
                    </div>
                    {l.metadata && (
                      <div className="l-meta">
                        IP: {l.metadata.ip} | ŞEHİR: {l.metadata.city}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="system-footer">
        <div className="f-item">SYNC: ONLINE</div>
        <div className="f-item">ENCRYPTION: AES_256</div>
        <div className="f-item">NODE_ID: MOMO_01</div>
      </footer>
    </div>
  );
};

export default AdminDashboard;