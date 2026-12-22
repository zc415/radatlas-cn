import React, { useEffect, useState } from 'react';
import {
  BookMarked,
  FileSearch,
  Layers,
  Moon,
  Search,
  ShieldAlert,
  Sun,
  UserCircle2,
} from 'lucide-react';
import { AtlasView } from './components/AtlasView';
import { CasesView } from './components/CasesView';
import { CriticalValuesView } from './components/CriticalValuesView';
import { GlobalSearch } from './components/GlobalSearch';
import { ProfileView } from './components/ProfileView';
import { QuizModal } from './components/QuizModal';
import { SignsView } from './components/SignsView';
import type { ClinicalCase } from './types';

type TabKey = 'atlas' | 'cases' | 'critical' | 'signs' | 'profile';

const LS_KEY = 'radatlas_cn_state_v2';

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
  const [activeCriticalId, setActiveCriticalId] = useState<string | null>(null);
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
  }, [tab, activePlateId, activeCaseId, activeCriticalId]);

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
  };

  const openCase = (id: string) => {
    setTab('cases');
    setActiveCaseId(id);
  };

  const openCritical = (id: string) => {
    setTab('critical');
    setActiveCriticalId(id);
  };

  const jumpSign = (signId: string) => {
    setTab('signs');
    setHighlightedSignId(signId);
    setTimeout(() => {
      const el = document.getElementById(signId);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  };

  const navItems: { key: TabKey; label: string; fullLabel: string; icon: React.ReactNode; isCritical?: boolean }[] = [
    { key: 'atlas', label: '图谱', fullLabel: '解剖与分段图谱', icon: <Layers size={19} /> },
    { key: 'cases', label: '病例', fullLabel: '经典与急诊病例', icon: <FileSearch size={19} /> },
    { key: 'critical', label: '危急值', fullLabel: '危急值全库', icon: <ShieldAlert size={19} />, isCritical: true },
    { key: 'signs', label: '征象', fullLabel: '经典征象词典', icon: <BookMarked size={19} /> },
    { key: 'profile', label: '我的', fullLabel: '学习中心', icon: <UserCircle2 size={19} /> },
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
            <div className="brand-sub">v2.0 · 全模态精标</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <button
              key={item.key}
              className={`side-nav-item ${item.isCritical ? 'critical-tab' : ''} ${tab === item.key ? 'active' : ''}`}
              onClick={() => setTab(item.key)}
            >
              {item.icon}
              <span>{item.fullLabel}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          Bouthillier · SCCT 18段<br />
          Ishimaru Z0–Z11 · Couinaud<br />
          Lung-RADS v2026 · BI-RADS v2025
        </div>
      </aside>

      <div className="content-column">
        {/* Compact Single-Line Top Bar */}
        <header className="topbar">
          <div className="brand-group">
            <div className="brand-mark">
              <img src="./icon.svg" alt="影界" />
            </div>
            <div style={{ minWidth: 0 }}>
              <div className="brand-title">影界影像</div>
              <div className="brand-sub">RADATLAS v2.0</div>
            </div>
          </div>

          <div className="topbar-actions">
            <button className="search-trigger" onClick={() => setShowSearch(true)} aria-label="全局搜索">
              <Search size={15} />
              <span className="search-label-text">搜危急值 / 分段 / 病例</span>
            </button>
            <button className="icon-btn" onClick={toggleTheme} aria-label="切换深浅阅片模式">
              {saved.theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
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
              onJumpCritical={openCritical}
              onStartQuiz={(c) => setQuizCase(c)}
              bookmarks={saved.bookmarks}
              onToggleBookmark={toggleBookmark}
              notes={saved.notes}
              onSaveNote={saveNote}
              onToast={showToast}
              onMarkStudied={markStudied}
            />
          )}

          {tab === 'critical' && (
            <CriticalValuesView
              activeCriticalId={activeCriticalId}
              onSelectCritical={setActiveCriticalId}
              onOpenCase={openCase}
              onJumpSign={jumpSign}
              onToast={showToast}
            />
          )}

          {tab === 'signs' && (
            <SignsView highlightedSignId={highlightedSignId} onOpenCase={openCase} />
          )}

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

      {/* Android Bottom Navigation: 图谱 | 病例 | 危急值 | 征象 | 我的 */}
      <nav className="bottom-nav" aria-label="底部导航">
        {navItems.map((item) => (
          <button
            key={item.key}
            className={`nav-item ${item.isCritical ? 'critical-tab' : ''} ${tab === item.key ? 'active' : ''}`}
            onClick={() => setTab(item.key)}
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
          onSelectCritical={openCritical}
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
