import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { LayoutGrid, Library, BrainCircuit, ScanLine, UserSearch } from 'lucide-react';
import CardsMode from './pages/CardsMode';
import FlashcardMode from './pages/FlashcardMode';
import QuizMode from './pages/QuizMode';
import MatchMode from './pages/MatchMode';
import SilhouetteMode from './pages/SilhouetteMode';

function Navigation() {
  const location = useLocation();
  
  const links = [
    { path: '/', label: 'Profil Kartları', icon: <LayoutGrid size={18} /> },
    { path: '/flashcards', label: 'Flashcard', icon: <Library size={18} /> },
    { path: '/quiz', label: 'Quiz', icon: <BrainCircuit size={18} /> },
    { path: '/match', label: 'Eşleştirme', icon: <ScanLine size={18} /> },
    { path: '/silhouette', label: 'Gölge Tahmini', icon: <UserSearch size={18} /> },
  ];

  return (
    <nav className="nav-container">
      {links.map((link) => (
        <Link
          key={link.path}
          to={link.path}
          className={`nav-btn ${location.pathname === link.path ? 'active' : ''}`}
        >
          {link.icon}
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <header className="header">
          <h1>Re:Zero — Karakter Arşivi</h1>
          <p>53 karakter · 5 oyun modu · Sıfırdan başla</p>
        </header>
        
        <Navigation />

        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<CardsMode />} />
            <Route path="/flashcards" element={<FlashcardMode />} />
            <Route path="/quiz" element={<QuizMode />} />
            <Route path="/match" element={<MatchMode />} />
            <Route path="/silhouette" element={<SilhouetteMode />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
