import React, { useMemo, useState } from 'react';
import { ChevronRight, Search, X } from 'lucide-react';
import { ATLAS_PLATES } from '../data/anatomyData';
import { CLINICAL_CASES } from '../data/casesData';
import { IMAGING_SIGNS } from '../data/signsData';

interface Props {
  onClose: () => void;
  onSelectPlate: (id: string) => void;
  onSelectCase: (id: string) => void;
  onSelectSign: (id: string) => void;
}

export const GlobalSearch: React.FC<Props> = ({
  onClose,
  onSelectPlate,
  onSelectCase,
  onSelectSign,
}) => {
  const [kw, setKw] = useState('');

  const results = useMemo(() => {
    const q = kw.trim().toLowerCase();
    if (!q) return { plates: ATLAS_PLATES.slice(0, 3), cases: CLINICAL_CASES.slice(0, 3), signs: IMAGING_SIGNS.slice(0, 3) };
    return {
      plates: ATLAS_PLATES.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.modality.toLowerCase().includes(q) ||
          p.hotspots.some((h) => h.label.toLowerCase().includes(q) || h.en.toLowerCase().includes(q))
      ),
      cases: CLINICAL_CASES.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.guidelineTag.toLowerCase().includes(q) ||
          c.diagnosis.toLowerCase().includes(q) ||
          c.modality.toLowerCase().includes(q)
      ),
      signs: IMAGING_SIGNS.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.en.toLowerCase().includes(q) ||
          s.primaryDiseases.join(' ').toLowerCase().includes(q)
      ),
    };
  }, [kw]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()} style={{ maxHeight: '82dvh' }}>
        <div className="modal-header" style={{ gap: 8 }}>
          <Search size={18} color="var(--accent-primary)" />
          <input
            autoFocus
            className="form-input"
            style={{ border: 'none', background: 'transparent', padding: '4px 0', fontSize: 15 }}
            placeholder="搜解剖 / 疾病 / 征象 / 指南（如：v2026、CVS、DWI、豆状核）"
            value={kw}
            onChange={(e) => setKw(e.target.value)}
          />
          <button className="icon-btn" onClick={onClose} aria-label="关闭搜索">
            <X size={17} />
          </button>
        </div>

        <div className="modal-body">
          {results.plates.length > 0 && (
            <div>
              <div className="section-label">解剖图谱 ({results.plates.length})</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {results.plates.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      onSelectPlate(p.id);
                      onClose();
                    }}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '10px 11px',
                      borderRadius: 10,
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--border-subtle)',
                      textAlign: 'left',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 13.5, fontWeight: 600 }}>{p.title}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{p.modality} · {p.plane}</div>
                    </div>
                    <ChevronRight size={14} color="var(--text-muted)" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.cases.length > 0 && (
            <div>
              <div className="section-label">经典病例 ({results.cases.length})</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {results.cases.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => {
                      onSelectCase(c.id);
                      onClose();
                    }}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '10px 11px',
                      borderRadius: 10,
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--border-subtle)',
                      textAlign: 'left',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 13.5, fontWeight: 600 }}>{c.title}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{c.modality} · {c.guidelineTag}</div>
                    </div>
                    <ChevronRight size={14} color="var(--text-muted)" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.signs.length > 0 && (
            <div>
              <div className="section-label">影像征象 ({results.signs.length})</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {results.signs.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      onSelectSign(s.id);
                      onClose();
                    }}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '10px 11px',
                      borderRadius: 10,
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--border-subtle)',
                      textAlign: 'left',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 13.5, fontWeight: 600 }}>{s.name}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{s.en}</div>
                    </div>
                    <ChevronRight size={14} color="var(--text-muted)" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.plates.length === 0 && results.cases.length === 0 && results.signs.length === 0 && (
            <div style={{ textAlign: 'center', padding: 24, color: 'var(--text-muted)' }}>
              未找到匹配词条，试试搜索“脑梗死”“肺结节”“夹层”“CVS”“双线征”。
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
