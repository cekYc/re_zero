import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, ArrowLeft, ArrowRight } from 'lucide-react';
import { CHARS, getCampColor } from '../data/chars';
import FallbackImage from '../components/FallbackImage';
import './FlashcardMode.css';

export default function FlashcardMode() {
  const [order, setOrder] = useState<number[]>(() => {
    const arr = CHARS.map((_, i) => i);
    return arr.sort(() => Math.random() - 0.5);
  });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const char = useMemo(() => CHARS[order[currentIndex]], [order, currentIndex]);
  const campColor = getCampColor(char.camp);
  const progress = ((currentIndex + 1) / CHARS.length) * 100;

  const nextCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % CHARS.length);
    }, 150);
  };

  const prevCard = () => {
    if (currentIndex > 0) {
      setIsFlipped(false);
      setTimeout(() => {
        setCurrentIndex((prev) => prev - 1);
      }, 150);
    }
  };

  const shuffleCards = () => {
    setIsFlipped(false);
    setTimeout(() => {
      const arr = CHARS.map((_, i) => i);
      setOrder(arr.sort(() => Math.random() - 0.5));
      setCurrentIndex(0);
    }, 150);
  };

  return (
    <div className="flashcard-mode animate-fade-in">
      <div className="flashcard-container">
        <div className="flash-meta">
          <span>{currentIndex + 1} / {CHARS.length}</span>
          <span>Kartı çevirmek için tıkla</span>
        </div>
        
        <div className="progress-bar-wrap">
          <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
        </div>

        <div className="flip-card-container" onClick={() => setIsFlipped(!isFlipped)}>
          <motion.div
            className="flip-card-inner"
            initial={false}
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
          >
            {/* Front */}
            <div className="flip-card-front glass-card">
              <div className="flip-label">Karakter</div>
              <div className="flash-photo-wrap">
                <FallbackImage charId={char.id} alt={char.name} />
              </div>
              <h2 className="flip-name">{char.name}</h2>
              <span className="pill" style={{ borderColor: campColor, color: campColor }}>
                {char.camp}
              </span>
              <div className="flip-hint">↕ çevir</div>
            </div>

            {/* Back */}
            <div className="flip-card-back glass-card">
              <h3 className="back-title">{char.name}</h3>
              <div className="stat-table">
                <div className="stat-row">
                  <div className="stat-label">Cinsiyet</div>
                  <div className="stat-val">{char.gender}</div>
                </div>
                <div className="stat-row">
                  <div className="stat-label">Irk</div>
                  <div className="stat-val">{char.race}</div>
                </div>
                <div className="stat-row">
                  <div className="stat-label">Yaş</div>
                  <div className="stat-val">{char.age}</div>
                </div>
                <div className="stat-row">
                  <div className="stat-label">Boy</div>
                  <div className="stat-val">{char.height} cm</div>
                </div>
                <div className="stat-row">
                  <div className="stat-label">Taraf</div>
                  <div className="stat-val">{char.camp}</div>
                </div>
                <div className="stat-row">
                  <div className="stat-label">Element</div>
                  <div className="stat-val">{char.element}</div>
                </div>
                <div className="stat-row">
                  <div className="stat-label">İlahi Koruma</div>
                  <div className="stat-val">{char.hasDivineProtection ? 'Var' : 'Yok'}</div>
                </div>
                <div className="stat-row">
                  <div className="stat-label">Otorite</div>
                  <div className="stat-val">{char.hasAuthority ? 'Var' : 'Yok'}</div>
                </div>
                <div className="stat-row">
                  <div className="stat-label">İlk Arc</div>
                  <div className="stat-val">Arc {char.firstArc}</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="flash-controls">
          <button className="btn-secondary" onClick={prevCard} disabled={currentIndex === 0}>
            <ArrowLeft size={18} /> Önceki
          </button>
          <button className="btn-primary" onClick={shuffleCards}>
            <RefreshCw size={18} /> Karıştır
          </button>
          <button className="btn-secondary" onClick={nextCard}>
            Sonraki <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
