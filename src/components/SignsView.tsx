import React, { useMemo, useState } from 'react';
import { ChevronRight, Sparkles } from 'lucide-react';
import { IMAGING_SIGNS } from '../data/signsData';
import type { Modality } from '../types';
import { RichText } from './RichText';

interface Props {
  highlightedSignId?: string | null;
  onOpenCase: (caseId: string) => void;
}

const getModClass = (m: Modality) =>
  m === 'X线' ? 'mod-xray' : m === 'CT' ? 'mod-ct' : m === 'CTA' ? 'mod-cta' : 'mod-mri';

export const SignsView: React.FC<Props> = ({ highlightedSignId, onOpenCase }) => {
  const [modFilter, setModFilter] = useState<'all' | Modality>('all');
  const [kw, setKw] = useState('');

  const filtered = useMemo(() => {
    const q = kw.trim().toLowerCase();
    return IMAGING_SIGNS.filter((s) => {
      if (modFilter !== 'all' && !s.modalities.includes(modFilter)) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.en.toLowerCase().includes(q) ||
        s.appearance.toLowerCase().includes(q) ||
        s.primaryDiseases.join(' ').toLowerCase().includes(q)
      );
    });
  }, [modFilter, kw]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className="page-header" style={{ marginBottom: 4 }}>
        <h1 className="page-title">经典影像征象词典 ({IMAGING_SIGNS.length})</h1>
        <p className="page-desc">收录高频必考、危急值核心征象及 2024–2026 新增标志物（CVS、PRL、非典型肺囊肿、漩涡征、门静脉积气等）</p>
      </div>

      <input
        className="form-input"
        placeholder="搜索征象名称、英文、疾病（如：中心静脉、反晕征、双线征、HCC）..."
        value={kw}
        onChange={(e) => setKw(e.target.value)}
      />

      <div className="chip-strip">
        {(['all', 'X线', 'CT', 'CTA', 'MRI'] as const).map((m) => (
          <button
            key={m}
            className={`chip ${modFilter === m ? 'active' : ''}`}
            onClick={() => setModFilter(m)}
          >
            {m === 'all' ? `全部征象 (${IMAGING_SIGNS.length})` : m}
          </button>
        ))}
      </div>

      <div className="card-grid">
        {filtered.map((s) => {
          const isHi = highlightedSignId === s.id;
          return (
            <div
              key={s.id}
              id={s.id}
              className="surface-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                borderColor: isHi ? 'var(--accent-primary)' : undefined,
                boxShadow: isHi ? '0 0 0 2px rgba(45,212,191,0.3)' : undefined,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: 15.5, fontWeight: 700 }}>{s.name}</h3>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{s.en}</div>
                </div>
                <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                  {s.modalities.map((m) => (
                    <span key={m} className={`mod-badge ${getModClass(m)}`}>{m}</span>
                  ))}
                </div>
              </div>

              {s.latestNote && (
                <div className="guideline-badge" style={{ alignSelf: 'flex-start' }}>
                  <Sparkles size={11} /> {s.latestNote}
                </div>
              )}

              <div style={{ fontSize: 12.8, color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text-primary)' }}>影像表现：</strong><RichText text={s.appearance} />
              </div>
              <div style={{ fontSize: 12.4, color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text-primary)' }}>形成机制：</strong><RichText text={s.mechanism} />
              </div>
              <div style={{ fontSize: 12.4, color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text-primary)' }}>常见于：</strong>
                {s.primaryDiseases.join('、')}
              </div>
              <div className="pearl-box" style={{ fontSize: 12.2, padding: '9px 11px' }}>
                <strong>精要口诀：</strong><RichText text={s.pearl} />
              </div>
              {s.linkedCaseId && (
                <button
                  className="btn-secondary"
                  style={{ alignSelf: 'flex-start', height: 32, fontSize: 12 }}
                  onClick={() => onOpenCase(s.linkedCaseId!)}
                >
                  打开联动病例 <ChevronRight size={13} />
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
