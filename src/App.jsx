import React, { useState, useRef, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { VillageProvider, useVillage } from './context/VillageContext';
import Home from './pages/Home';
import ExamRevisionStudio from './pages/ExamRevisionStudio';
import PunctuationClinic from './pages/PunctuationClinic';
import WritingLab from './pages/WritingLab';
import MatcherGame from './pages/MatcherGame';
import Editor from './pages/Editor';
import MemoryMatch from './pages/MemoryMatch';
import BalloonPop from './pages/BalloonPop';
import MagneticPoetry from './pages/MagneticPoetry';
import SentenceTrain from './pages/SentenceTrain';
import EscapeRoom from './pages/EscapeRoom';
import RiddleMatch from './pages/RiddleMatch';
import VillageHub from './pages/VillageHub';
import StoryDetective from './pages/StoryDetective';
import PlayTranslate from './pages/PlayTranslate';
import NotebookBridgeModal from './components/NotebookBridgeModal';
import {
  LayoutDashboard,
  BookOpen,
  Blocks,
  Wrench,
  Settings,
  Pencil,
  Maximize2,
  Minimize2,
  ChevronDown,
  Sun,
  Moon,
  Menu,
  X,
  Sparkles,
  Train,
  Lightbulb,
  Gamepad2,
  Brain,
  Magnet,
  Key,
  Target,
  Languages
} from 'lucide-react';
import './index.css';

const LEARNING_STUDIOS = [
  { path: '/play-translate', label: 'Play Translate', icon: Languages, tag: 'Story Decoder' },
  { path: '/exam-revision', label: 'Exam Revision Studio', icon: BookOpen, tag: 'Paper 1 & 2' },
  { path: '/writing-lab', label: 'Story Block Architect', icon: Blocks, tag: '4 Paragraphs' },
  { path: '/punctuation-clinic', label: 'Punctuation Surgery', icon: Wrench, tag: '46 Surgery Drills' },
  { path: '/train', label: 'Sentence Train', icon: Train, tag: 'Word Order' },
  { path: '/riddle-match', label: 'Riddle Matcher', icon: Lightbulb, tag: 'Unit 3 & 4' },
  { path: '/play', label: 'Category Matcher', icon: Target, tag: 'Alliteration/Kenning' },
  { path: '/memory', label: 'Memory Match', icon: Brain, tag: 'Poetic Devices' },
  { path: '/balloon', label: 'Balloon Pop', icon: Gamepad2, tag: 'Speed Challenge' },
  { path: '/magnetic', label: 'Magnetic Poetry Board', icon: Magnet, tag: 'Free Drag' },
  { path: '/escape', label: 'Riddle Escape Room', icon: Key, tag: 'Team Puzzle' }
];

function UnifiedNavbar({ onOpenNotebook }) {
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();
  const { totalBerries } = useVillage();

  const [studiosOpen, setStudiosOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const dropdownRef = useRef(null);

  const isActive = (path) => location.pathname === path;
  const isStudioActive = LEARNING_STUDIOS.some((s) => s.path === location.pathname);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setStudiosOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setStudiosOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
        setIsFullscreen(false);
      }
    }
  };

  return (
    <header className="retro-navbar">
      {/* 1. Left: Brand Identity */}
      <Link
        to="/"
        style={{
          textDecoration: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '0.65rem',
          flexShrink: 0
        }}
      >
        <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
          <span style={{ width: '6px', height: '22px', backgroundColor: '#EF4444', borderRadius: '4px', border: '1.5px solid var(--border-ink)' }} />
          <span style={{ width: '6px', height: '26px', backgroundColor: '#2329D6', borderRadius: '4px', border: '1.5px solid var(--border-ink)' }} />
          <span style={{ width: '6px', height: '18px', backgroundColor: '#F59E0B', borderRadius: '4px', border: '1.5px solid var(--border-ink)' }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <span style={{ fontSize: '1.35rem', fontWeight: 900, color: 'var(--text-primary)', letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>
            Potato Pertato
          </span>
          <span
            style={{
              backgroundColor: 'var(--card-purple)',
              border: '1.5px solid var(--border-ink)',
              padding: '0.1rem 0.5rem',
              borderRadius: '999px',
              fontSize: '0.68rem',
              fontWeight: 800,
              color: 'var(--text-primary)',
              whiteSpace: 'nowrap'
            }}
          >
            GRADE 4
          </span>
        </div>
      </Link>

      {/* 2. Center: Clean Navigation Links (Desktop) */}
      <nav className="retro-nav-links" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
        <Link to="/" className={`retro-nav-link ${isActive('/') ? 'active' : ''}`}>
          <LayoutDashboard size={16} />
          <span>Dashboard</span>
        </Link>

        {/* The One Smurf Village Hub */}
        <Link
          to="/village"
          className={`retro-nav-link ${isActive('/village') ? 'active' : ''}`}
          style={{
            backgroundColor: isActive('/village') ? 'var(--card-purple)' : undefined
          }}
          title="Smurf Village Defense HQ, Squads & Quests"
        >
          <span>🫐 Smurf Village</span>
          <span className="nav-berry-pill">
            {totalBerries}/20
          </span>
        </Link>

        {/* Story Detective (Unit 4) */}
        <Link to="/story-detective" className={`retro-nav-link ${isActive('/story-detective') ? 'active' : ''}`}>
          <span>🕵️ Story Detective</span>
        </Link>

        {/* Play Translate (Story Decoder) */}
        <Link to="/play-translate" className={`retro-nav-link ${isActive('/play-translate') ? 'active' : ''}`}>
          <span>🗣️ Play Translate</span>
        </Link>

        {/* Consolidated Learning Studios Dropdown */}
        <div style={{ position: 'relative' }} ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setStudiosOpen(!studiosOpen)}
            className={`retro-nav-dropdown-btn ${isStudioActive ? 'active' : ''}`}
            aria-expanded={studiosOpen}
          >
            <BookOpen size={16} />
            <span>Learning Studios</span>
            <ChevronDown size={14} style={{ transform: studiosOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.15s ease' }} />
          </button>

          {studiosOpen && (
            <div className="retro-nav-dropdown-menu">
              {LEARNING_STUDIOS.map((item) => {
                const Icon = item.icon;
                const isItemActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setStudiosOpen(false)}
                    className={`retro-nav-dropdown-item ${isItemActive ? 'active' : ''}`}
                  >
                    <Icon size={16} color="var(--cobalt)" />
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '0.84rem' }}>{item.label}</div>
                      <div style={{ fontSize: '0.68rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                        {item.tag}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Content Editor */}
        <Link to="/editor" className={`retro-nav-link ${isActive('/editor') ? 'active' : ''}`}>
          <Settings size={16} />
          <span>Editor</span>
        </Link>
      </nav>

      {/* 3. Right: Classroom & Smartboard Controls */}
      <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center', flexShrink: 0 }}>
        {/* Notebook Timer */}
        <button
          type="button"
          onClick={onOpenNotebook}
          className="retro-btn-primary"
          style={{
            backgroundColor: '#2329D6',
            borderRadius: '999px',
            padding: '0.42rem 0.95rem',
            fontSize: '0.82rem',
            whiteSpace: 'nowrap'
          }}
          title="Open Smartboard-to-Notebook Practice Timer"
        >
          <Pencil size={14} />
          <span>Pencils Up</span>
        </button>

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          className="retro-theme-toggle"
          title={`Switch to ${isDark ? 'Light' : 'Dark'} Mode`}
        >
          {isDark ? <Sun size={15} color="#FBBF24" /> : <Moon size={15} color="#6366F1" />}
          <span style={{ fontSize: '0.8rem' }}>{isDark ? 'Light' : 'Dark'}</span>
        </button>

        {/* Smartboard Fullscreen */}
        <button
          type="button"
          onClick={toggleFullscreen}
          className="retro-btn-outline"
          title="Toggle Fullscreen for Smartboard"
          style={{
            padding: '0.42rem 0.65rem',
            borderRadius: '999px',
            fontSize: '0.82rem'
          }}
        >
          {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
        </button>

        {/* Mobile Menu Hamburger (Visible on small screens) */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="retro-btn-outline mobile-menu-btn"
          style={{
            padding: '0.42rem 0.65rem',
            borderRadius: '999px',
            display: 'none'
          }}
          title="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
        </button>
      </div>

      {/* Mobile Slide-Down Drawer */}
      {mobileMenuOpen && (
        <div
          style={{
            position: 'absolute',
            top: 'calc(100% + 8px)',
            left: 0,
            right: 0,
            backgroundColor: 'var(--surface)',
            border: '2.5px solid var(--border-ink)',
            borderRadius: '20px',
            boxShadow: '6px 6px 0px var(--shadow-ink)',
            padding: '1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
            zIndex: 300
          }}
        >
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className={`retro-nav-link ${isActive('/') ? 'active' : ''}`}>
            <LayoutDashboard size={16} /> Dashboard
          </Link>
          <Link to="/village" onClick={() => setMobileMenuOpen(false)} className={`retro-nav-link ${isActive('/village') ? 'active' : ''}`}>
            🫐 Smurf Village ({totalBerries}/20)
          </Link>
          <Link to="/story-detective" onClick={() => setMobileMenuOpen(false)} className={`retro-nav-link ${isActive('/story-detective') ? 'active' : ''}`}>
            🕵️ Story Detective Arcade
          </Link>
          <div style={{ borderTop: '1px dashed var(--border-ink)', margin: '0.3rem 0', paddingTop: '0.5rem' }}>
            <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--text-secondary)' }}>
              LEARNING STUDIOS
            </span>
          </div>
          {LEARNING_STUDIOS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`retro-nav-link ${isActive(item.path) ? 'active' : ''}`}
            >
              {item.label}
            </Link>
          ))}
          <Link to="/editor" onClick={() => setMobileMenuOpen(false)} className={`retro-nav-link ${isActive('/editor') ? 'active' : ''}`}>
            <Settings size={16} /> Content Editor
          </Link>
        </div>
      )}
    </header>
  );
}

function LayoutShell({ children, onOpenNotebook }) {
  const location = useLocation();

  // Pure full-viewport smartboard game canvases
  const isFullViewportGame = [
    '/exam-revision',
    '/punctuation-clinic',
    '/writing-lab',
    '/play',
    '/memory',
    '/balloon',
    '/magnetic',
    '/train',
    '/escape',
    '/riddle-match'
  ].includes(location.pathname);

  return (
    <div className={`app-container ${isFullViewportGame ? 'study-mode-container' : ''}`}>
      <UnifiedNavbar onOpenNotebook={onOpenNotebook} />
      <main className={isFullViewportGame ? 'study-viewport-content' : 'standard-page-content'}>
        {children}
      </main>
    </div>
  );
}

function AppContent() {
  const [globalNotebookOpen, setGlobalNotebookOpen] = useState(false);

  return (
    <Router>
      <LayoutShell onOpenNotebook={() => setGlobalNotebookOpen(true)}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/village" element={<VillageHub />} />
          <Route path="/story-detective" element={<StoryDetective />} />
          <Route path="/book-explorer" element={<StoryDetective />} />
          <Route path="/play-translate" element={<PlayTranslate />} />
          <Route path="/exam-revision" element={<ExamRevisionStudio />} />
          <Route path="/punctuation-clinic" element={<PunctuationClinic />} />
          <Route path="/writing-lab" element={<WritingLab />} />
          <Route path="/play" element={<MatcherGame />} />
          <Route path="/memory" element={<MemoryMatch />} />
          <Route path="/balloon" element={<BalloonPop />} />
          <Route path="/magnetic" element={<MagneticPoetry />} />
          <Route path="/train" element={<SentenceTrain />} />
          <Route path="/escape" element={<EscapeRoom />} />
          <Route path="/riddle-match" element={<RiddleMatch />} />
          <Route path="/editor" element={<Editor />} />
        </Routes>

        <NotebookBridgeModal
          isOpen={globalNotebookOpen}
          onClose={() => setGlobalNotebookOpen(false)}
          promptTitle="Smartboard-to-Notebook Practice Time"
          promptTask="Eyes on your exercise book! Write down what we just sparked on the Smartboard using your neatest handwriting and complete sentences."
          checklist={[
            'Capital letter at the start of every sentence',
            'Complete sentence (no 1-word fragments!)',
            'Checked spelling of key words on the board',
            'Full stop, question mark, or exclamation mark at the end'
          ]}
        />
      </LayoutShell>
    </Router>
  );
}

function App() {
  return (
    <ThemeProvider>
      <VillageProvider>
        <AppContent />
      </VillageProvider>
    </ThemeProvider>
  );
}

export default App;
