import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { CHARS, type Character } from '../data/chars';
import FallbackImage from '../components/FallbackImage';
import './MatchMode.css';

type MatchAttr = {
  label: string;
  get: (c: Character) => string;
};

const MATCH_ATTRS: MatchAttr[] = [
  { label: 'Taraf',       get: c => c.camp },
  { label: 'Irk',         get: c => c.race },
  { label: 'Element',     get: c => c.element },
  { label: 'İlk Arc',     get: c => 'Arc ' + c.firstArc },
  { label: 'Boy',         get: c => c.height + ' cm' },
  { label: 'Cinsiyet',    get: c => c.gender },
];

function shuffle<T>(array: T[]): T[] {
  return [...array].sort(() => Math.random() - 0.5);
}

export default function MatchMode() {
  const [matchState, setMatchState] = useState<any>(null);

  const initGame = () => {
    const attr = MATCH_ATTRS[Math.floor(Math.random() * MATCH_ATTRS.length)];
    const sample = shuffle(CHARS).slice(0, 8);
    
    // We map pairs to their actual values
    const leftItems = shuffle(sample.map((c, i) => ({ id: i, label: c.name, charId: c.id, charValue: attr.get(c) })));
    const rightItems = shuffle(sample.map((c, i) => ({ id: i, label: attr.get(c) })));

    setMatchState({
      attr,
      leftItems,
      rightItems,
      matchedLeftIds: [] as number[],
      matchedRightIds: [] as number[],
      selectedLeftIndex: null as number | null,
      selectedRightIndex: null as number | null,
      tries: 0,
      errorLeftIndex: null as number | null,
      errorRightIndex: null as number | null,
    });
  };

  useEffect(() => {
    initGame();
  }, []);

  const handleLeftClick = (index: number) => {
    if (matchState.matchedLeftIds.includes(matchState.leftItems[index].id)) return;
    setMatchState((prev: any) => ({
      ...prev,
      selectedLeftIndex: prev.selectedLeftIndex === index ? null : index
    }));
  };

  const handleRightClick = (index: number) => {
    if (matchState.matchedRightIds.includes(matchState.rightItems[index].id)) return;
    setMatchState((prev: any) => ({
      ...prev,
      selectedRightIndex: prev.selectedRightIndex === index ? null : index
    }));
  };

  useEffect(() => {
    if (!matchState) return;
    if (matchState.selectedLeftIndex !== null && matchState.selectedRightIndex !== null) {
      const leftItem = matchState.leftItems[matchState.selectedLeftIndex];
      const rightItem = matchState.rightItems[matchState.selectedRightIndex];
      
      const newTries = matchState.tries + 1;

      // Match condition: the charValue of the left item equals the label of the right item
      if (leftItem.charValue === rightItem.label) {
        setMatchState((prev: any) => ({
          ...prev,
          matchedLeftIds: [...prev.matchedLeftIds, leftItem.id],
          matchedRightIds: [...prev.matchedRightIds, rightItem.id],
          selectedLeftIndex: null,
          selectedRightIndex: null,
          tries: newTries
        }));
      } else {
        // Error state
        const errL = matchState.selectedLeftIndex;
        const errR = matchState.selectedRightIndex;
        
        setMatchState((prev: any) => ({
          ...prev,
          selectedLeftIndex: null,
          selectedRightIndex: null,
          errorLeftIndex: errL,
          errorRightIndex: errR,
          tries: newTries
        }));

        setTimeout(() => {
          setMatchState((prev: any) => ({
            ...prev,
            errorLeftIndex: prev.errorLeftIndex === errL ? null : prev.errorLeftIndex,
            errorRightIndex: prev.errorRightIndex === errR ? null : prev.errorRightIndex
          }));
        }, 500);
      }
    }
  }, [matchState?.selectedLeftIndex, matchState?.selectedRightIndex]);

  if (!matchState) return null;

  const isDone = matchState.matchedLeftIds.length === matchState.leftItems.length;

  return (
    <div className="match-mode animate-fade-in">
      <div className="match-container">
        <div className="match-header glass">
          <div className="match-stat">
            <span className="stat-label">Eşleştirilen</span>
            <span className="stat-val">{matchState.matchedLeftIds.length} / {matchState.leftItems.length}</span>
          </div>
          <div className="match-stat main-stat">
            <span className="stat-label">Özellik</span>
            <span className="stat-val accent">{matchState.attr.label}</span>
          </div>
          <div className="match-stat">
            <span className="stat-label">Deneme</span>
            <span className="stat-val">{matchState.tries}</span>
          </div>
        </div>

        <div className="match-grid">
          {/* Left Column (Characters) */}
          <div className="match-col">
            <h3 className="col-title">Karakter Adı</h3>
            <div className="match-items">
              {matchState.leftItems.map((item: any, idx: number) => {
                const isMatched = matchState.matchedLeftIds.includes(item.id);
                const isSelected = matchState.selectedLeftIndex === idx;
                const isError = matchState.errorLeftIndex === idx;
                
                let className = "match-btn glass";
                if (isMatched) className += " matched";
                else if (isSelected) className += " selected";
                else if (isError) className += " error";

                return (
                  <button 
                    key={item.id + "-L"} 
                    className={className}
                    onClick={() => handleLeftClick(idx)}
                  >
                    <div className="match-avatar">
                      <FallbackImage charId={item.charId} alt={item.label} />
                    </div>
                    <span>{item.label}</span>
                    {isMatched && <Check size={16} className="match-icon" />}
                    {isError && <X size={16} className="match-icon" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column (Values) */}
          <div className="match-col">
            <h3 className="col-title">{matchState.attr.label}</h3>
            <div className="match-items">
              {matchState.rightItems.map((item: any, idx: number) => {
                const isMatched = matchState.matchedRightIds.includes(item.id);
                const isSelected = matchState.selectedRightIndex === idx;
                const isError = matchState.errorRightIndex === idx;
                
                let className = "match-btn val-btn glass";
                if (isMatched) className += " matched";
                else if (isSelected) className += " selected";
                else if (isError) className += " error";

                return (
                  <button 
                    key={item.id + "-R"} 
                    className={className}
                    onClick={() => handleRightClick(idx)}
                  >
                    <span>{item.label}</span>
                    {isMatched && <Check size={16} className="match-icon" />}
                    {isError && <X size={16} className="match-icon" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {isDone && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="match-complete-banner glass-card"
          >
            <h3>🎉 Tebrikler! Tamamlandı!</h3>
            <p>{matchState.tries} denemede tüm eşleştirmeleri bitirdin.</p>
            <button className="btn-primary" onClick={initGame} style={{ marginTop: '1rem' }}>
              Yeni Oyun Başlat
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
