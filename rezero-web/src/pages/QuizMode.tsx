import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { CHARS, type Character } from '../data/chars';
import FallbackImage from '../components/FallbackImage';
import './QuizMode.css';

type QuestionType = {
  label: string;
  key: keyof Character;
  pool: () => any[];
};

const Q_TYPES: QuestionType[] = [
  { label: 'hangi kampa ait?', key: 'camp', pool: () => Array.from(new Set(CHARS.map(c => c.camp))) },
  { label: 'ırkı nedir?', key: 'race', pool: () => Array.from(new Set(CHARS.map(c => c.race))) },
  { label: 'elementi nedir?', key: 'element', pool: () => Array.from(new Set(CHARS.map(c => c.element))) },
  { label: 'hangi arcta çıktı?', key: 'firstArc', pool: () => [1, 2, 3, 4, 5] },
  { label: 'ilahi koruması var mı?', key: 'hasDivineProtection', pool: () => [true, false] },
  { label: 'otoritesi var mı?', key: 'hasAuthority', pool: () => [true, false] },
];

function formatOption(key: keyof Character, val: any) {
  if (key === 'hasDivineProtection' || key === 'hasAuthority') {
    return val ? 'Var' : 'Yok';
  }
  if (key === 'firstArc') return `Arc ${val}`;
  return String(val);
}

function shuffle<T>(array: T[]): T[] {
  return [...array].sort(() => Math.random() - 0.5);
}

export default function QuizMode() {
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [quiz, setQuiz] = useState<any>(null);

  const generateQuiz = () => {
    const qt = Q_TYPES[Math.floor(Math.random() * Q_TYPES.length)];
    const ch = CHARS[Math.floor(Math.random() * CHARS.length)];
    const correct = ch[qt.key];
    
    let others = shuffle(qt.pool().filter(v => String(v) !== String(correct))).slice(0, 3);
    const opts = shuffle([correct, ...others]);
    
    setQuiz({
      char: ch,
      type: qt,
      correct,
      options: opts,
      answered: false,
      chosenIndex: -1
    });
  };

  useEffect(() => {
    generateQuiz();
  }, []);

  const handleAnswer = (index: number) => {
    if (quiz.answered) return;
    
    const isCorrect = String(quiz.options[index]) === String(quiz.correct);
    
    setScore(prev => ({
      total: prev.total + 1,
      correct: prev.correct + (isCorrect ? 1 : 0)
    }));
    
    setQuiz({
      ...quiz,
      answered: true,
      chosenIndex: index
    });
  };

  const accuracy = score.total > 0 ? Math.round((score.correct / score.total) * 100) : 0;

  if (!quiz) return null;

  return (
    <div className="quiz-mode animate-fade-in">
      <div className="quiz-container">
        <div className="score-board glass">
          <div className="score-item">
            <span className="score-val success">{score.correct}</span>
            <span className="score-label">Doğru</span>
          </div>
          <div className="score-item">
            <span className="score-val warning">{score.total - score.correct}</span>
            <span className="score-label">Yanlış</span>
          </div>
          <div className="score-item">
            <span className="score-val accent">{accuracy}%</span>
            <span className="score-label">Başarı</span>
          </div>
          <button className="reset-btn" onClick={() => setScore({correct: 0, total: 0})} title="Skoru Sıfırla">
            <RotateCcw size={16} />
          </button>
        </div>

        <div className="quiz-card glass-card">
          <div className="quiz-photo-wrap">
            <FallbackImage charId={quiz.char.id} alt={quiz.char.name} />
          </div>
          
          <h2 className="quiz-char-name">{quiz.char.name}</h2>
          <p className="quiz-question">{quiz.type.label}</p>
          
          <div className="quiz-options">
            {quiz.options.map((opt: any, idx: number) => {
              let btnClass = "quiz-opt-btn";
              if (quiz.answered) {
                if (String(opt) === String(quiz.correct)) btnClass += " correct";
                else if (idx === quiz.chosenIndex) btnClass += " wrong";
                else btnClass += " disabled";
              }
              
              return (
                <button 
                  key={idx}
                  className={btnClass}
                  onClick={() => handleAnswer(idx)}
                  disabled={quiz.answered}
                >
                  {formatOption(quiz.type.key, opt)}
                </button>
              );
            })}
          </div>
          
          <AnimatePresence>
            {quiz.answered && (
              <motion.div 
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: 'auto', marginTop: '1.5rem' }}
                className="quiz-result-area"
              >
                <div className={`quiz-feedback ${String(quiz.options[quiz.chosenIndex]) === String(quiz.correct) ? 'win' : 'lose'}`}>
                  {String(quiz.options[quiz.chosenIndex]) === String(quiz.correct) 
                    ? '✨ Harika! Doğru cevap.' 
                    : `❌ Yanlış. Doğru cevap: ${formatOption(quiz.type.key, quiz.correct)}`}
                </div>
                <button className="btn-primary" onClick={generateQuiz} style={{ width: '100%', justifyContent: 'center' }}>
                  Sonraki Soru <ArrowRight size={18} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
