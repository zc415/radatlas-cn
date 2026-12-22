import React, { useEffect, useState } from 'react';
import {
  BookMarked,
  Calculator,
  FileSearch,
  Layers,
  Moon,
  Search,
  Sun,
  UserCircle2,
} from 'lucide-react';
import { AtlasView } from './components/AtlasView';
import { CasesView } from './components/CasesView';
import { GlobalSearch } from './components/GlobalSearch';
import { ProfileView } from './components/ProfileView';
import { QuizModal } from './components/QuizModal';
import { SignsView } from './components/SignsView';
import { ToolsView } from './components/ToolsView';
import type { ClinicalCase } from './types';

type TabKey = 'atlas' | 'cases' | 'signs' | 'tools' | 'profile';

const LS_KEY = 'radatlas_cn_state_v1';

interface SavedState {
  theme: 'dark' | 'light';
  bookmarks: string[];
  studiedIds: string[];
  notes: Record<string, string>;
  quizStats: { answered: number; correct: number; streak: number };
}

const DEFAULT_STATE: SavedState = {
  theme: 'dark',
  bookmarks: [],
  studiedIds: ['atlas-brain-mri-axial'],
  notes: {},
  quizStats: { answered: 0, correct: 0, streak: 0 },
};

function loadState(): SavedState {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return DEFAULT_STATE;
    return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_STATE;
  }
}

export function App() {
  const [saved, setSaved] = useState<SavedState>(() => loadState());
  const [tab, setTab] = useState<TabKey>('atlas');
  const [activePlateId, setActivePlateId] = useState<string | null>(null);
  const [activeCaseId, setActiveCaseId] = useState<string | null>(null);
  const [highlightedSignId, setHighlightedSignId] = useState<string | null>(null);
  const [showSearch, setShowSearch] = useState(false);
  const [quizCase, setQuizCase] = useState<ClinicalCase | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', saved.theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', saved.theme === 'dark' ? '#080B10' : '#F3F6FA');
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(saved));
    } catch {
      // ignore storage quota errors
    }
  }, [saved]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [tab, activePlateId, activeCaseId]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 2000);
  };

  const toggleTheme = () => {
    setSaved((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }));
  };

  const toggleBookmark = (id: string) => {
    setSaved((prev) => {
      const exists = prev.bookmarks.includes(id);
      const next = exists ? prev.bookmarks.filter((x) => x !== id) : [...prev.bookmarks, id];
      showToast(exists ? '已取消收藏' : '已加入收藏夹');
      return { ...prev, bookmarks: next };
    });
  };

  const markStudied = (id: string) => {
    setSaved((prev) =>
      prev.studiedIds.includes(id)
        ? prev
        : { ...prev, studiedIds: [...prev.studiedIds, id] }
    );
  };

  const saveNote = (id: string, text: string) => {
    setSaved((prev) => ({ ...prev, notes: { ...prev.notes, [id]: text } }));
  };

  const handleQuizAnswer = (correct: boolean) => {
    setSaved((prev) => ({
      ...prev,
      quizStats: {
        answered: prev.quizStats.answered + 1,
        correct: prev.quizStats.correct + (correct ? 1 : 0),
        streak: correct ? prev.quizStats.streak + 1 : 0,
      },
    }));
  };

  const clearProgress = () => {
    setSaved({ ...DEFAULT_STATE, theme: saved.theme, studiedIds: [] });
    showToast('本地学习记录已重置');
  };

  const openPlate = (id: string) => {
    setTab('atlas');
    setActivePlateId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCase = (id: string) => {
    setTab('cases');
    setActiveCaseId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const jumpSign = (signId: string) => {
    setTab('signs');
    setHighlightedSignId(signId);
    setTimeout(() => {
      const el = document.getElementById(signId);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  };

  const navItems: { key: TabKey; label: string; icon: React.ReactNode }[] = [
    { key: 'atlas', label: '图谱', icon: <Layers size={19} /> },
    { key: 'cases', label: '病例', icon: <FileSearch size={19} /> },
    { key: 'signs', label: '征象', icon: <BookMarked size={19} /> },
    { key: 'tools', label: '工具', icon: <Calculator size={19} /> },
    { key: 'profile', label: '我的', icon: <UserCircle2 size={19} /> },
  ];

  return (
    <div className="app-shell">
      {/* Desktop Sidebar */}
      <aside className="sidebar" aria-label="主导航">
        <div className="sidebar-brand">
          <div className="brand-mark">
            <img src="./icon.svg" alt="影界 Logo" />
          </div>
          <div>
            <div className="brand-title">影界 · RadAtlas</div>
            <div className="brand-sub">X线 · CT · CTA · MRI</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <button
              key={item.key}
              className={`side-nav-item ${tab === item.key ? 'active' : ''}`}
              onClick={() => {
                setTab(item.key);
                window.scrollTo({ top: 0 });
              }}
            >
              {item.icon}
              <span>{item.label === '我的' ? '学习中心' : item.label === '工具' ? '指南工具' : item.label === '征象' ? '征象词典' : item.label === '病例' ? '经典病例' : '解剖图谱'}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          已对接 2025–2026 指南：<br />
          Lung-RADS v2026 · BI-RADS v2025<br />
          2024 McDonald · CAD-RADS 2.0
        </div>
      </aside>

      <div className="content-column">
        {/* Top Bar */}
        <header className="topbar">
          <div className="brand-group">
            <div className="brand-mark">
              <img src="./icon.svg" alt="影界" />
            </div>
            <div>
              <div className="brand-title">影界影像</div>
              <div className="brand-sub">RADATLAS CN · 2026</div>
            </div>
          </div>

          <div className="topbar-actions">
            <button className="search-trigger" onClick={() => setShowSearch(true)}>
              <Search size={15} />
              <span>搜解剖/病例/征象</span>
            </button>
            <button className="icon-btn" onClick={toggleTheme} aria-label="切换深浅阅片模式" title="切换深浅模式">
              {saved.theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="main-content">
          {tab === 'atlas' && (
            <AtlasView
              activePlateId={activePlateId}
              onSelectPlate={setActivePlateId}
              onOpenCase={openCase}
              bookmarks={saved.bookmarks}
              onToggleBookmark={toggleBookmark}
              onMarkStudied={markStudied}
            />
          )}

          {tab === 'cases' && (
            <CasesView
              activeCaseId={activeCaseId}
              onSelectCase={setActiveCaseId}
              onJumpSign={jumpSign}
              onStartQuiz={(c) => setQuizCase(c)}
              bookmarks={saved.bookmarks}
              onToggleBookmark={toggleBookmark}
              notes={saved.notes}
              onSaveNote={saveNote}
              onToast={showToast}
              onMarkStudied={markStudied}
            />
          )}

          {tab === 'signs' && (
            <SignsView highlightedSignId={highlightedSignId} onOpenCase={openCase} />
          )}

          {tab === 'tools' && <ToolsView />}

          {tab === 'profile' && (
            <ProfileView
              theme={saved.theme}
              onToggleTheme={toggleTheme}
              bookmarks={saved.bookmarks}
              studiedIds={saved.studiedIds}
              quizStats={saved.quizStats}
              onOpenPlate={openPlate}
              onOpenCase={openCase}
              onStartRandomQuiz={(c) => setQuizCase(c)}
              onClearProgress={clearProgress}
            />
          )}
        </main>
      </div>

      {/* Android Bottom Navigation */}
      <nav className="bottom-nav" aria-label="底部导航">
        {navItems.map((item) => (
          <button
            key={item.key}
            className={`nav-item ${tab === item.key ? 'active' : ''}`}
            onClick={() => {
              setTab(item.key);
              window.scrollTo({ top: 0 });
            }}
          >
            <div className="nav-pill">{item.icon}</div>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Modals */}
      {showSearch && (
        <GlobalSearch
          onClose={() => setShowSearch(false)}
          onSelectPlate={openPlate}
          onSelectCase={openCase}
          onSelectSign={jumpSign}
        />
      )}

      {quizCase && (
        <QuizModal
          caseItem={quizCase}
          onClose={() => setQuizCase(null)}
          onAnswer={handleQuizAnswer}
          onOpenFullCase={openCase}
        />
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

export default App;
