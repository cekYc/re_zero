import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { CHARS, type Character } from '../data/chars';
import FallbackImage from '../components/FallbackImage';
import './SilhouetteMode.css';

function shuffle<T>(array: T[]): T[] {
  return [...array].sort(() => Math.random() - 0.5);
}

export default function SilhouetteMode() {
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [gameState, setGameState] = useState<any>(null);

  const generateGame = () => {
    const ch = CHARS[Math.floor(Math.random() * CHARS.length)];
    
    let others = shuffle(CHARS.filter(c => c.id !== ch.id)).slice(0, 3);
    const opts = shuffle([ch, ...others]);
    
    setGameState({
      char: ch,
      options: opts,
      answered: false,
      chosenIndex: -1
    });
  };

  useEffect(() => {
    generateGame();
  }, []);

  const handleAnswer = (index: number) => {
    if (gameState.answered) return;
    
    const isCorrect = gameState.options[index].id === gameState.char.id;
    
    setScore(prev => ({
      total: prev.total + 1,
      correct: prev.correct + (isCorrect ? 1 : 0)
    }));
    
    setGameState({
      ...gameState,
      answered: true,
      chosenIndex: index
    });
  };

  if (!gameState) return null;

  return (
    <div className="silhouette-mode animate-fade-in">
      <div className="silhouette-container">
        
        <div className="score-board glass">
          <div className="score-item">
            <span className="score-val success">{score.correct}</span>
            <span className="score-label">Doğru</span>
          </div>
          <div className="score-item">
            <span className="score-val accent">{score.total}</span>
            <span className="score-label">Toplam</span>
          </div>
          <button className="reset-btn" onClick={() => setScore({correct: 0, total: 0})} title="Skoru Sıfırla">
            <RotateCcw size={16} />
          </button>
        </div>

        <div className="silhouette-card glass-card">
          <div className="game-title">Bu Kim?</div>
          
          <div className="silhouette-img-wrap">
            <FallbackImage 
              charId={gameState.char.id} 
              alt="Gizli Karakter" 
              className={`silhouette-img ${gameState.answered ? 'revealed' : 'hidden-silhouette'}`} 
            />
          </div>
          
          <div className="silhouette-options">
            {gameState.options.map((opt: Character, idx: number) => {
              let btnClass = "sil-opt-btn glass";
              if (gameState.answered) {
                if (opt.id === gameState.char.id) btnClass += " correct";
                else if (idx === gameState.chosenIndex) btnClass += " wrong";
                else btnClass += " disabled";
              }
              
              return (
                <button 
                  key={idx}
                  className={btnClass}
                  onClick={() => handleAnswer(idx)}
                  disabled={gameState.answered}
                >
                  {opt.name}
                </button>
              );
            })}
          </div>

          <AnimatePresence>
            {gameState.answered && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="sil-result-area"
              >
                <button className="btn-primary" onClick={generateGame} style={{ width: '100%', justifyContent: 'center' }}>
                  Sonraki Karakter <ArrowRight size={18} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
