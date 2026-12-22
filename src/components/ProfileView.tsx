import React from 'react';
import { Award, Bookmark, ChevronRight, HelpCircle, Moon, Smartphone, Sun, Trash2 } from 'lucide-react';
import { ATLAS_PLATES } from '../data/anatomyData';
import { CLINICAL_CASES } from '../data/casesData';
import type { ClinicalCase } from '../types';

interface Props {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  bookmarks: string[];
  studiedIds: string[];
  quizStats: { answered: number; correct: number; streak: number };
  onOpenPlate: (id: string) => void;
  onOpenCase: (id: string) => void;
  onStartRandomQuiz: (caseItem: ClinicalCase) => void;
  onClearProgress: () => void;
}

export const ProfileView: React.FC<Props> = ({
  theme,
  onToggleTheme,
  bookmarks,
  studiedIds,
  quizStats,
  onOpenPlate,
  onOpenCase,
  onStartRandomQuiz,
  onClearProgress,
}) => {
  const totalItems = ATLAS_PLATES.length + CLINICAL_CASES.length;
  const pct = Math.min(100, Math.round((studiedIds.length / Math.max(1, totalItems)) * 100));
  const accuracy = quizStats.answered > 0 ? Math.round((quizStats.correct / quizStats.answered) * 100) : 0;

  const bookmarkedPlates = ATLAS_PLATES.filter((p) => bookmarks.includes(p.id));
  const bookmarkedCases = CLINICAL_CASES.filter((c) => bookmarks.includes(c.id));

  const pickRandomCase = () => {
    const idx = Math.floor(Math.random() * CLINICAL_CASES.length);
    onStartRandomQuiz(CLINICAL_CASES[idx]);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className="page-header" style={{ marginBottom: 4 }}>
        <h1 className="page-title">学习中心与安卓设置</h1>
        <p className="page-desc">离线本地进度记录 · 读片自测刷题 · 深浅阅片主题 · Android APK / PWA 安装指引</p>
      </div>

      {/* Progress & Quiz Stats */}
      <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <svg viewBox="0 0 64 64" style={{ width: 60, height: 60, flexShrink: 0 }}>
              <circle cx="32" cy="32" r="26" fill="none" stroke="var(--bg-hover)" strokeWidth="6" />
              <circle
                cx="32"
                cy="32"
                r="26"
                fill="none"
                stroke="var(--accent-primary)"
                strokeWidth="6"
                strokeDasharray={`${(pct / 100) * 163.4} 163.4`}
                strokeLinecap="round"
                transform="rotate(-90 32 32)"
              />
              <text x="32" y="36" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700" fontFamily="monospace">
                {pct}%
              </text>
            </svg>
            <div>
              <h3 style={{ margin: 0, fontSize: 16 }}>全局学习进度</h3>
              <div style={{ fontSize: 12.2, color: 'var(--text-secondary)' }}>
                已研读 {studiedIds.length} / {totalItems} 项图谱与病例
              </div>
            </div>
          </div>
          <button className="btn-primary" onClick={pickRandomCase}>
            <HelpCircle size={16} /> 随机读片测试
          </button>
        </div>

        <div className="stat-row" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          <div className="stat-box">
            <div className="stat-num">{quizStats.answered}</div>
            <div className="stat-lbl">已答自测题</div>
          </div>
          <div className="stat-box">
            <div className="stat-num" style={{ color: 'var(--accent-emerald)' }}>{accuracy}%</div>
            <div className="stat-lbl">正确率</div>
          </div>
          <div className="stat-box">
            <div className="stat-num" style={{ color: 'var(--accent-amber)' }}>
              <Award size={13} style={{ verticalAlign: 'middle', marginRight: 2 }} />
              {quizStats.streak}
            </div>
            <div className="stat-lbl">连续答对</div>
          </div>
        </div>
      </div>

      {/* Bookmarks */}
      <div className="info-block">
        <h4><Bookmark size={14} color="var(--accent-amber)" /> 我的收藏夹 ({bookmarks.length})</h4>
        {bookmarks.length === 0 ? (
          <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
            尚未收藏内容。在任意图谱或病例详情页点击“收藏”，方便考前或值班时一键速查。
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {bookmarkedPlates.map((p) => (
              <button
                key={p.id}
                onClick={() => onOpenPlate(p.id)}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '9px 10px',
                  borderRadius: 9,
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                  textAlign: 'left',
                }}
              >
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{p.title}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>解剖图谱 · {p.modality}</div>
                </div>
                <ChevronRight size={14} color="var(--text-muted)" />
              </button>
            ))}
            {bookmarkedCases.map((c) => (
              <button
                key={c.id}
                onClick={() => onOpenCase(c.id)}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '9px 10px',
                  borderRadius: 9,
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                  textAlign: 'left',
                }}
              >
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{c.title}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>临床病例 · {c.guidelineTag}</div>
                </div>
                <ChevronRight size={14} color="var(--text-muted)" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Preferences & Android Packaging Info */}
      <div className="info-block" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <h4>显示与安卓适配</h4>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 13.5, fontWeight: 600 }}>阅片室主题模式</div>
            <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>暗房模式最护眼，亮色模式适合白天病房阅读</div>
          </div>
          <button className="btn-secondary" onClick={onToggleTheme}>
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            {theme === 'dark' ? '切至亮色' : '切至暗房'}
          </button>
        </div>

        <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13.5, fontWeight: 600 }}>
            <Smartphone size={15} color="var(--accent-primary)" /> Android 原生适配说明
          </div>
          <ul className="bullet-list" style={{ fontSize: 12.2 }}>
            <li><strong>方式一（APK 直装）：</strong>本项目已附带完整 Android Gradle 原生 WebView 离线工程与构建脚本，所有影像与数据本地内置，飞行模式也可完整阅片。</li>
            <li><strong>方式二（PWA 安装）：</strong>在安卓 Chrome/Edge 打开后点击菜单“<strong>添加到主屏幕 / 安装应用</strong>”，即可获得无地址栏、全屏独立运行体验。</li>
            <li>支持安全区（刘海屏/挖孔屏/手势导航条）自适应与触控缩放平移。</li>
          </ul>
        </div>

        <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 10, display: 'flex', justifyContent: 'flex-end' }}>
          <button className="btn-secondary" style={{ color: 'var(--accent-crimson)' }} onClick={onClearProgress}>
            <Trash2 size={14} /> 重置本地学习记录
          </button>
        </div>
      </div>

      <div className="disclaimer-note">
        <strong>关于影界（RadAtlas CN）：</strong>本应用参考 Radiopaedia、IMAIOS e-Anatomy、ACR 官方最新标准（Lung-RADS v2026、BI-RADS v2025、LI-RADS、PI-RADS v2.1、CAD-RADS 2.0、Bosniak v2019）、2024 McDonald MS 标准及 ESUR 2025 指南编撰。所有内置影像均为教学示意资源，不作为临床医疗器械或患者诊疗依据。
      </div>
    </div>
  );
};
