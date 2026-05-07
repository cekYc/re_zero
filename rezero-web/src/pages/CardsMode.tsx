import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter } from 'lucide-react';
import { CHARS, getCampColor } from '../data/chars';
import FallbackImage from '../components/FallbackImage';
import './CardsMode.css';

export default function CardsMode() {
  const [search, setSearch] = useState('');
  const [filterCamp, setFilterCamp] = useState('Tümü');
  const [filterArc, setFilterArc] = useState('0');
  const [filterRace, setFilterRace] = useState('Tümü');
  const [filterGender, setFilterGender] = useState('Tümü');
  
  const camps = ['Tümü', ...Array.from(new Set(CHARS.map(c => c.camp))).sort()];
  const races = ['Tümü', ...Array.from(new Set(CHARS.map(c => c.race))).sort()];
  const genders = ['Tümü', ...Array.from(new Set(CHARS.map(c => c.gender))).sort()];
  
  const filteredChars = useMemo(() => {
    return CHARS.filter(c => {
      const matchSearch = c.name.toLowerCase().includes(search.toLowerCase());
      const matchCamp = filterCamp === 'Tümü' || c.camp === filterCamp;
      const matchArc = filterArc === '0' || c.firstArc.toString() === filterArc;
      const matchRace = filterRace === 'Tümü' || c.race === filterRace;
      const matchGender = filterGender === 'Tümü' || c.gender === filterGender;
      
      return matchSearch && matchCamp && matchArc && matchRace && matchGender;
    });
  }, [search, filterCamp, filterArc, filterRace, filterGender]);

  return (
    <div className="cards-mode animate-fade-in">
      <div className="filters-container glass">
        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Karakter ara..." 
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        
        <div className="filter-selects">
          <div className="select-wrap">
            <select value={filterCamp} onChange={e => setFilterCamp(e.target.value)}>
              {camps.map(c => <option key={c} value={c}>{c === 'Tümü' ? 'Tüm Taraflar' : c}</option>)}
            </select>
          </div>
          <div className="select-wrap">
            <select value={filterArc} onChange={e => setFilterArc(e.target.value)}>
              <option value="0">Tüm Arclar</option>
              {[1,2,3,4,5].map(a => <option key={a} value={a}>Arc {a}</option>)}
            </select>
          </div>
          <div className="select-wrap">
            <select value={filterRace} onChange={e => setFilterRace(e.target.value)}>
              {races.map(r => <option key={r} value={r}>{r === 'Tümü' ? 'Tüm Irklar' : r}</option>)}
            </select>
          </div>
          <div className="select-wrap">
            <select value={filterGender} onChange={e => setFilterGender(e.target.value)}>
              {genders.map(g => <option key={g} value={g}>{g === 'Tümü' ? 'Tüm Cinsiyetler' : g}</option>)}
            </select>
          </div>
        </div>
        
        <div className="results-count">
          {filteredChars.length} karakter bulundu
        </div>
      </div>

      <motion.div layout className="cards-grid">
        <AnimatePresence>
          {filteredChars.map(char => {
            const campColor = getCampColor(char.camp);
            return (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                key={char.id} 
                className="char-card glass-card"
                style={{ '--card-color': campColor } as any}
              >
                <div className="card-accent-line" style={{ background: campColor }} />
                
                <div className="char-photo-wrap img-container">
                  <FallbackImage charId={char.id} alt={char.name} mode="wrap" />
                </div>
                
                <div className="char-content">
                  <h3 className="char-name">{char.name}</h3>
                  
                  <div className="pills-container">
                    <span className="pill" style={{ color: campColor, borderColor: campColor }}>{char.camp}</span>
                    <span className="pill" style={{ color: 'var(--text-secondary)', borderColor: 'var(--border-medium)' }}>{char.race}</span>
                  </div>
                  
                  <div className="char-info-grid">
                    <div className="info-item">
                      <span className="info-label">Cinsiyet</span>
                      <span className="info-val">{char.gender}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Yaş</span>
                      <span className="info-val">{char.age}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Boy</span>
                      <span className="info-val">{char.height} cm</span>
                    </div>
                  </div>
                  
                  <div className="char-element">
                    <span className="info-label">Element:</span> {char.element}
                  </div>
                  
                  <div className="pills-container" style={{ marginTop: 'auto', paddingTop: '1rem' }}>
                    {char.hasDivineProtection && <span className="pill pill-gold">İlahi Koruma</span>}
                    {char.hasAuthority && <span className="pill pill-warn">Otorite</span>}
                    <span className="pill pill-dim">Arc {char.firstArc}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
      
      {filteredChars.length === 0 && (
        <div className="empty-state">
          <Filter size={48} color="var(--border-medium)" />
          <p>Bu filtrelere uygun karakter bulunamadı.</p>
          <button className="btn-secondary" onClick={() => {
            setSearch(''); setFilterCamp('Tümü'); setFilterArc('0'); setFilterRace('Tümü'); setFilterGender('Tümü');
          }}>Filtreleri Temizle</button>
        </div>
      )}
    </div>
  );
}
