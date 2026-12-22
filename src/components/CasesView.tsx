import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  BookOpen,
  Check,
  ChevronRight,
  ClipboardCopy,
  FileText,
  GraduationCap,
  HelpCircle,
  Stethoscope,
} from 'lucide-react';
import { SYSTEM_LIST } from '../data/anatomyData';
import { CLINICAL_CASES } from '../data/casesData';
import { IMAGING_SIGNS } from '../data/signsData';
import type { AnatomyHotspot, ClinicalCase, Modality, SystemId } from '../types';
import { MedicalSchematic } from './MedicalSchematic';
import { PACSViewer } from './PACSViewer';
import { RichText } from './RichText';

interface Props {
  activeCaseId: string | null;
  onSelectCase: (id: string | null) => void;
  onJumpSign: (signId: string) => void;
  onJumpCritical: (criticalId: string) => void;
  onStartQuiz: (caseItem: ClinicalCase) => void;
  bookmarks: string[];
  onToggleBookmark: (id: string) => void;
  notes: Record<string, string>;
  onSaveNote: (id: string, text: string) => void;
  onToast: (msg: string) => void;
  onMarkStudied: (id: string) => void;
}

const getModClass = (m: Modality) =>
  m === 'X线' ? 'mod-xray' : m === 'CT' ? 'mod-ct' : m === 'CTA' ? 'mod-cta' : 'mod-mri';

export const CasesView: React.FC<Props> = ({
  activeCaseId,
  onSelectCase,
  onJumpSign,
  onJumpCritical,
  onStartQuiz,
  bookmarks,
  onToggleBookmark,
  notes,
  onSaveNote,
  onToast,
  onMarkStudied,
}) => {
  const [sysFilter, setSysFilter] = useState<'all' | SystemId>('all');
  const [onlyEmergency, setOnlyEmergency] = useState(false);
  const [levelMode, setLevelMode] = useState<'beginner' | 'senior'>('beginner');
  const [selectedHs, setSelectedHs] = useState<AnatomyHotspot | null>(null);
  const [copied, setCopied] = useState(false);

  const activeCase = useMemo(
    () => CLINICAL_CASES.find((c) => c.id === activeCaseId),
    [activeCaseId]
  );

  const filteredCases = useMemo(
    () =>
      CLINICAL_CASES.filter((c) => {
        if (onlyEmergency && !c.isEmergency) return false;
        if (sysFilter !== 'all' && c.system !== sysFilter) return false;
        return true;
      }),
    [sysFilter, onlyEmergency]
  );

  const handleCopyReport = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    onToast('结构化影像报告模板已复制');
    setTimeout(() => setCopied(false), 1800);
  };

  if (activeCase) {
    const isBm = bookmarks.includes(activeCase.id);
    const linkedSigns = IMAGING_SIGNS.filter((s) => activeCase.linkedSignIds.includes(s.id));

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
          <button
            className="btn-secondary"
            onClick={() => {
              onSelectCase(null);
              setSelectedHs(null);
            }}
          >
            <ArrowLeft size={15} /> 返回病例库
          </button>
          <div style={{ display: 'flex', gap: 7 }}>
            <button className="btn-secondary" onClick={() => onStartQuiz(activeCase)}>
              <HelpCircle size={15} /> 读片自测
            </button>
            <button
              className="btn-secondary"
              onClick={() => onToggleBookmark(activeCase.id)}
              style={{ color: isBm ? 'var(--accent-amber)' : undefined }}
            >
              <Bookmark size={15} fill={isBm ? 'currentColor' : 'none'} />
              {isBm ? '已收藏' : '收藏'}
            </button>
          </div>
        </div>

        <div className="page-header" style={{ marginBottom: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
            <span className="diff-badge" style={{ fontFamily: 'var(--font-mono)' }}>{activeCase.code}</span>
            <span className={`mod-badge ${getModClass(activeCase.modality)}`}>{activeCase.modality}</span>
            <span className="guideline-badge">{activeCase.guidelineTag}</span>
            {activeCase.isEmergency && (
              <span className="danger-badge">
                <AlertTriangle size={11} /> 急诊危急值
              </span>
            )}
            <span className="diff-badge">{activeCase.difficulty}</span>
          </div>
          <h1 className="page-title">{activeCase.title}</h1>
          <p className="page-desc">{activeCase.subtitle} · 依据：{activeCase.guidelineVersion}</p>
          {activeCase.linkedCriticalId && (
            <button
              className="btn-danger"
              style={{ alignSelf: 'flex-start', marginTop: 6, height: 30, fontSize: 11.5 }}
              onClick={() => onJumpCritical(activeCase.linkedCriticalId!)}
            >
              查看危急值上报阈值与电话直报话术 <ChevronRight size={13} />
            </button>
          )}
        </div>

        <div className="viewer-workspace">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <PACSViewer
              media={activeCase.media}
              modality={activeCase.modality}
              orientation={activeCase.orientation}
              metaLines={activeCase.metaLines}
              hotspots={activeCase.hotspots}
              selectedHotspotId={selectedHs?.id}
              onSelectHotspot={(hs) => {
                setSelectedHs(hs);
                onMarkStudied(activeCase.id);
              }}
              lesionOverlay={activeCase.lesionOverlay}
            />

            {selectedHs && (
              <div className="surface-card" style={{ borderColor: 'rgba(239,68,68,0.45)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 6, marginBottom: 4 }}>
                  <strong style={{ fontSize: 14 }}>{selectedHs.label}</strong>
                  <span style={{ fontSize: 10.5, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{selectedHs.en}</span>
                </div>
                <p style={{ margin: '0 0 6px', fontSize: 12.6, color: 'var(--text-secondary)' }}><RichText text={selectedHs.description} /></p>
                <div style={{ fontSize: 12, color: 'var(--accent-primary)' }}>
                  💡 <RichText text={selectedHs.beginnerTip} />
                </div>
              </div>
            )}

            {/* Key Imaging Metrics */}
            <div className="stat-row" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
              {activeCase.imagingMetrics.map((m) => (
                <div key={m.label} className="stat-box" style={{ textAlign: 'left', padding: '9px 11px' }}>
                  <div className="stat-lbl">{m.label}</div>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-primary)', marginTop: 2 }}>{m.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {/* Clinical History */}
            <div className="info-block">
              <h4>病史与检查技术</h4>
              <div style={{ fontSize: 12.8, color: 'var(--text-primary)', fontWeight: 600, marginBottom: 4 }}>
                {activeCase.patientInfo}
              </div>
              <p style={{ margin: '0 0 8px', fontSize: 12.8, color: 'var(--text-secondary)' }}>{activeCase.history}</p>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', borderTop: '1px solid var(--border-subtle)', paddingTop: 7 }}>
                <strong style={{ color: 'var(--text-secondary)' }}>扫描方案：</strong>{activeCase.technique}
              </div>
            </div>

            {/* Key Imaging Findings */}
            <div className="info-block">
              <h4>核心影像征象拆解</h4>
              <ul className="bullet-list">
                {activeCase.keyFindings.map((f, i) => (
                  <li key={i}><RichText text={f} /></li>
                ))}
              </ul>
              {linkedSigns.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
                  {linkedSigns.map((sg) => (
                    <button
                      key={sg.id}
                      className="chip"
                      style={{ height: 28, fontSize: 11.5 }}
                      onClick={() => onJumpSign(sg.id)}
                    >
                      联动征象：{sg.name} <ChevronRight size={12} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Final Diagnosis Box */}
            <div className="pearl-box">
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent-primary)', letterSpacing: '0.04em', marginBottom: 3 }}>
                确诊印象 & 最新诊断标准
              </div>
              <div style={{ fontSize: 14.5, fontWeight: 700, marginBottom: 4 }}>{activeCase.diagnosis}</div>
              <div style={{ fontSize: 12.4, color: 'var(--text-secondary)' }}><RichText text={activeCase.diagnosticCriteria} /></div>
            </div>

            {/* Dual-track Teaching Mode */}
            <div className="segmented">
              <button
                className={`seg-btn ${levelMode === 'beginner' ? 'active' : ''}`}
                onClick={() => setLevelMode('beginner')}
              >
                <BookOpen size={14} /> 初学者必读模式
              </button>
              <button
                className={`seg-btn ${levelMode === 'senior' ? 'active' : ''}`}
                onClick={() => setLevelMode('senior')}
              >
                <GraduationCap size={14} /> 医师进阶模式
              </button>
            </div>

            {levelMode === 'beginner' ? (
              <div className="info-block" style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 12.8 }}>
                <div>
                  <strong style={{ color: 'var(--accent-primary)' }}>第一眼先找哪里：</strong>
                  <span style={{ color: 'var(--text-secondary)' }}><RichText text={activeCase.beginnerWalkthrough.firstLook} /></span>
                </div>
                <div>
                  <strong style={{ color: 'var(--accent-sky)' }}>为什么选这个序列/检查：</strong>
                  <span style={{ color: 'var(--text-secondary)' }}><RichText text={activeCase.beginnerWalkthrough.whySequence} /></span>
                </div>
                <div className="warn-box">
                  <strong>记忆口诀：</strong><RichText text={activeCase.beginnerWalkthrough.mnemonic} />
                </div>
              </div>
            ) : (
              <div className="info-block" style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 12.8 }}>
                <div>
                  <strong style={{ color: 'var(--accent-amber)' }}>鉴别陷阱与易漏点：</strong>
                  <span style={{ color: 'var(--text-secondary)' }}><RichText text={activeCase.seniorInsights.traps} /></span>
                </div>
                <div>
                  <strong style={{ color: 'var(--accent-blue)' }}>病理/分子关联：</strong>
                  <span style={{ color: 'var(--text-secondary)' }}><RichText text={activeCase.seniorInsights.molecularOrPath} /></span>
                </div>
                <div>
                  <strong style={{ color: 'var(--accent-emerald)' }}>指南管理建议：</strong>
                  <span style={{ color: 'var(--text-secondary)' }}><RichText text={activeCase.seniorInsights.management} /></span>
                </div>
              </div>
            )}

            {/* Differential Diagnosis Table */}
            <div className="info-block">
              <h4><Stethoscope size={14} color="var(--accent-primary)" /> 鉴别诊断对照表</h4>
              <div className="data-table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>拟鉴别疾病</th>
                      <th>核心特征</th>
                      <th>关键区分点</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeCase.differentials.map((d) => (
                      <tr key={d.disease}>
                        <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{d.disease}</td>
                        <td>{d.keyFeature}</td>
                        <td style={{ color: 'var(--text-secondary)' }}>{d.differentiation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Structured Report Template */}
            <div className="info-block">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <h4 style={{ margin: 0 }}><FileText size={14} color="var(--accent-primary)" /> 结构化报告范例</h4>
                <button className="btn-secondary" style={{ height: 30, fontSize: 11.5 }} onClick={() => handleCopyReport(activeCase.reportTemplate)}>
                  {copied ? <Check size={13} color="var(--accent-emerald)" /> : <ClipboardCopy size={13} />}
                  {copied ? '已复制' : '一键复制'}
                </button>
              </div>
              <pre className="report-pre">{activeCase.reportTemplate}</pre>
            </div>

            {/* Personal Note */}
            <div className="info-block">
              <h4>个人读片笔记（本地离线保存）</h4>
              <textarea
                className="form-textarea"
                rows={3}
                placeholder="记录你的易错点、科内老师补充的鉴别经验..."
                value={notes[activeCase.id] || ''}
                onChange={(e) => onSaveNote(activeCase.id, e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className="page-header" style={{ marginBottom: 4 }}>
        <h1 className="page-title">经典与危急值病例库 ({CLINICAL_CASES.length} 例)</h1>
        <p className="page-desc">特征明确 · 最新 2024–2026 指南对齐 · 双轨教学 + 一键复制结构化报告模板</p>
      </div>

      <div className="chip-strip">
        <button
          className={`chip ${onlyEmergency ? 'danger-active' : ''}`}
          onClick={() => setOnlyEmergency((v) => !v)}
        >
          <AlertTriangle size={12} /> 仅看危急值 ({CLINICAL_CASES.filter((c) => c.isEmergency).length})
        </button>
        <button className={`chip ${sysFilter === 'all' ? 'active' : ''}`} onClick={() => setSysFilter('all')}>
          全部系统
        </button>
        {SYSTEM_LIST.map((s) => (
          <button
            key={s.id}
            className={`chip ${sysFilter === s.id ? 'active' : ''}`}
            onClick={() => setSysFilter(s.id)}
          >
            {s.shortName}
          </button>
        ))}
      </div>

      <div className="card-grid three-col">
        {filteredCases.map((c) => {
          const isBm = bookmarks.includes(c.id);
          return (
            <button
              key={c.id}
              className="media-card"
              onClick={() => {
                onSelectCase(c.id);
                onMarkStudied(c.id);
              }}
            >
              <div className="media-card-thumb">
                {c.media.type === 'image' && c.media.src ? (
                  <img src={c.media.src} alt={c.title} loading="lazy" />
                ) : (
                  c.media.schematicId && (
                    <div style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center' }}>
                      <MedicalSchematic id={c.media.schematicId} className="" />
                    </div>
                  )
                )}
                <div className="media-card-overlay">
                  <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                    <span className={`mod-badge ${getModClass(c.modality)}`}>{c.modality}</span>
                    {c.isEmergency && <span className="danger-badge">急诊危急</span>}
                  </div>
                  {isBm && (
                    <span style={{ color: '#F59E0B', background: 'rgba(0,0,0,0.65)', borderRadius: 6, padding: '2px 4px', display: 'grid', placeItems: 'center' }}>
                      <Bookmark size={13} fill="currentColor" />
                    </span>
                  )}
                </div>
              </div>
              <div className="media-card-body">
                <div className="media-card-meta">
                  <span className="guideline-badge">{c.guidelineTag}</span>
                  <span className="diff-badge">{c.difficulty}</span>
                </div>
                <h3 className="media-card-title">{c.title}</h3>
                <p className="media-card-summary">{c.subtitle}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
