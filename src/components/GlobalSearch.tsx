import React, { useMemo, useState } from 'react';
import { ChevronRight, Search, ShieldAlert, X } from 'lucide-react';
import { ATLAS_PLATES } from '../data/anatomyData';
import { CLINICAL_CASES } from '../data/casesData';
import { CRITICAL_VALUES } from '../data/criticalValuesData';
import { IMAGING_SIGNS } from '../data/signsData';

interface Props {
  onClose: () => void;
  onSelectPlate: (id: string) => void;
  onSelectCase: (id: string) => void;
  onSelectCritical: (id: string) => void;
  onSelectSign: (id: string) => void;
}

export const GlobalSearch: React.FC<Props> = ({
  onClose,
  onSelectPlate,
  onSelectCase,
  onSelectCritical,
  onSelectSign,
}) => {
  const [kw, setKw] = useState('');

  const results = useMemo(() => {
    const q = kw.trim().toLowerCase();
    if (!q) {
      return {
        criticals: CRITICAL_VALUES.slice(0, 3),
        plates: ATLAS_PLATES.slice(0, 3),
        cases: CLINICAL_CASES.slice(0, 3),
        signs: IMAGING_SIGNS.slice(0, 3),
      };
    }
    return {
      criticals: CRITICAL_VALUES.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.threshold.toLowerCase().includes(q) ||
          c.code.toLowerCase().includes(q)
      ),
      plates: ATLAS_PLATES.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.modality.toLowerCase().includes(q) ||
          p.hotspots.some(
            (h) =>
              h.label.toLowerCase().includes(q) ||
              h.en.toLowerCase().includes(q) ||
              (h.segmentCode || '').toLowerCase().includes(q)
          )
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
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()} style={{ maxHeight: '84dvh' }}>
        <div className="modal-header" style={{ gap: 8 }}>
          <Search size={17} color="var(--accent-primary)" />
          <input
            autoFocus
            className="form-input"
            style={{ border: 'none', background: 'transparent', padding: '4px 0', fontSize: 14.5 }}
            placeholder="搜危急值 / 分段 (C6, M1, Z0, S7) / 病例 / 征象"
            value={kw}
            onChange={(e) => setKw(e.target.value)}
          />
          <button className="icon-btn" onClick={onClose} aria-label="关闭搜索">
            <X size={16} />
          </button>
        </div>

        <div className="modal-body">
          {results.criticals.length > 0 && (
            <div>
              <div className="section-label" style={{ color: 'var(--accent-crimson)' }}>
                危急值 ({results.criticals.length})
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                {results.criticals.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => { onSelectCritical(c.id); onClose(); }}
                    style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      padding: '9px 10px', borderRadius: 9,
                      background: 'var(--accent-crimson-dim)', border: '1px solid rgba(239,68,68,0.28)',
                      textAlign: 'left',
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 650, display: 'flex', alignItems: 'center', gap: 5 }}>
                        <ShieldAlert size={13} color="var(--accent-crimson)" /> {c.name}
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{c.level} · {c.reportLimit}</div>
                    </div>
                    <ChevronRight size={13} color="var(--accent-crimson)" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.plates.length > 0 && (
            <div>
              <div className="section-label">解剖图谱 ({results.plates.length})</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                {results.plates.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => { onSelectPlate(p.id); onClose(); }}
                    style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      padding: '9px 10px', borderRadius: 9,
                      background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)',
                      textAlign: 'left',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{p.title}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{p.modality} · {p.hotspots.length} 精标</div>
                    </div>
                    <ChevronRight size={13} color="var(--text-muted)" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.cases.length > 0 && (
            <div>
              <div className="section-label">经典病例 ({results.cases.length})</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                {results.cases.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => { onSelectCase(c.id); onClose(); }}
                    style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      padding: '9px 10px', borderRadius: 9,
                      background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)',
                      textAlign: 'left',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{c.title}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{c.modality} · {c.guidelineTag}</div>
                    </div>
                    <ChevronRight size={13} color="var(--text-muted)" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.signs.length > 0 && (
            <div>
              <div className="section-label">影像征象 ({results.signs.length})</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                {results.signs.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => { onSelectSign(s.id); onClose(); }}
                    style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      padding: '9px 10px', borderRadius: 9,
                      background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)',
                      textAlign: 'left',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{s.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{s.en}</div>
                    </div>
                    <ChevronRight size={13} color="var(--text-muted)" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.criticals.length === 0 && results.plates.length === 0 && results.cases.length === 0 && results.signs.length === 0 && (
            <div style={{ textAlign: 'center', padding: 20, color: 'var(--text-muted)' }}>
              未找到匹配内容，试试搜“脑疝”“M1”“C6”“S7”“夹层”“漩涡征”。
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
