import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  ChevronRight,
  GitBranch,
  Layers,
  Lightbulb,
  Stethoscope,
} from 'lucide-react';
import { ATLAS_PLATES, SYSTEM_LIST } from '../data/anatomyData';
import { CLINICAL_CASES } from '../data/casesData';
import { CRITICAL_VALUES } from '../data/criticalValuesData';
import { SEGMENT_SYSTEMS } from '../data/segmentsData';
import type { AnatomyHotspot, AtlasPlate, Modality, SystemId } from '../types';
import { BodyMapHero } from './BodyMapHero';
import { MedicalSchematic } from './MedicalSchematic';
import { PACSViewer } from './PACSViewer';
import { RichText } from './RichText';

interface Props {
  activePlateId: string | null;
  onSelectPlate: (id: string | null) => void;
  onOpenCase: (caseId: string) => void;
  bookmarks: string[];
  onToggleBookmark: (id: string) => void;
  onMarkStudied: (id: string) => void;
}

const MODALITIES: ('all' | Modality)[] = ['all', 'X线', 'CT', 'CTA', 'MRI'];

const getModClass = (m: Modality) =>
  m === 'X线' ? 'mod-xray' : m === 'CT' ? 'mod-ct' : m === 'CTA' ? 'mod-cta' : 'mod-mri';

const getModChipClass = (m: Modality, active: boolean) => {
  if (!active) return '';
  return m === 'X线'
    ? 'mod-active-xray'
    : m === 'CT'
    ? 'mod-active-ct'
    : m === 'CTA'
    ? 'mod-active-cta'
    : 'mod-active-mri';
};

export const AtlasView: React.FC<Props> = ({
  activePlateId,
  onSelectPlate,
  onOpenCase,
  bookmarks,
  onToggleBookmark,
  onMarkStudied,
}) => {
  const [atlasMode, setAtlasMode] = useState<'plates' | 'segments'>('plates');
  const [sysFilter, setSysFilter] = useState<'all' | SystemId>('all');
  const [modFilter, setModFilter] = useState<'all' | Modality>('all');
  const [activeSegId, setActiveSegId] = useState<string>(SEGMENT_SYSTEMS[0].id);
  const [selectedHotspot, setSelectedHotspot] = useState<AnatomyHotspot | null>(null);
  const [teachTab, setTeachTab] = useState<'pins' | 'beginner' | 'senior'>('pins');

  const activePlate: AtlasPlate | undefined = useMemo(
    () => ATLAS_PLATES.find((p) => p.id === activePlateId),
    [activePlateId]
  );

  const filteredPlates = useMemo(() => {
    return ATLAS_PLATES.filter((p) => {
      if (sysFilter !== 'all' && p.system !== sysFilter) return false;
      if (modFilter !== 'all' && p.modality !== modFilter) return false;
      return true;
    });
  }, [sysFilter, modFilter]);

  const activeSegSystem = useMemo(
    () => SEGMENT_SYSTEMS.find((s) => s.id === activeSegId) || SEGMENT_SYSTEMS[0],
    [activeSegId]
  );

  const totalPins = useMemo(
    () => ATLAS_PLATES.reduce((sum, p) => sum + p.hotspots.length, 0),
    []
  );

  if (activePlate) {
    const isBookmarked = bookmarks.includes(activePlate.id);
    const activeHs =
      selectedHotspot && activePlate.hotspots.some((h) => h.id === selectedHotspot.id)
        ? selectedHotspot
        : activePlate.hotspots[0];

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <button
            className="btn-secondary"
            onClick={() => {
              onSelectPlate(null);
              setSelectedHotspot(null);
            }}
          >
            <ArrowLeft size={14} /> 返回图谱
          </button>
          <button
            className="btn-secondary"
            onClick={() => onToggleBookmark(activePlate.id)}
            style={{
              color: isBookmarked ? 'var(--accent-amber)' : 'var(--text-primary)',
              borderColor: isBookmarked ? 'rgba(245,158,11,0.45)' : undefined,
            }}
          >
            <Bookmark size={14} fill={isBookmarked ? 'currentColor' : 'none'} />
            {isBookmarked ? '已收藏' : '收藏'}
          </button>
        </div>

        <div className="page-header" style={{ marginBottom: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexWrap: 'wrap' }}>
            <span className={`mod-badge ${getModClass(activePlate.modality)}`}>{activePlate.modality}</span>
            <span className="diff-badge">{activePlate.plane}</span>
            <span className="diff-badge">{activePlate.hotspots.length} 处精细标注</span>
          </div>
          <h1 className="page-title">{activePlate.title}</h1>
          <p className="page-desc">{activePlate.sequenceOrWindow} · {activePlate.level}</p>
        </div>

        <div className="viewer-workspace">
          <PACSViewer
            media={activePlate.media}
            modality={activePlate.modality}
            orientation={activePlate.orientation}
            metaLines={activePlate.metaLines}
            hotspots={activePlate.hotspots}
            selectedHotspotId={activeHs?.id}
            onSelectHotspot={(hs) => {
              setSelectedHotspot(hs);
              setTeachTab('pins');
              onMarkStudied(activePlate.id);
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="segmented">
              <button
                className={`seg-btn ${teachTab === 'pins' ? 'active' : ''}`}
                onClick={() => setTeachTab('pins')}
              >
                <Layers size={13} /> 标注 ({activePlate.hotspots.length})
              </button>
              <button
                className={`seg-btn ${teachTab === 'beginner' ? 'active' : ''}`}
                onClick={() => setTeachTab('beginner')}
              >
                <BookOpen size={13} /> 入门心法
              </button>
              <button
                className={`seg-btn ${teachTab === 'senior' ? 'active' : ''}`}
                onClick={() => setTeachTab('senior')}
              >
                <Stethoscope size={13} /> 进阶要点
              </button>
            </div>

            {teachTab === 'pins' && (
              <>
                {activeHs && (
                  <div className="surface-card" style={{ borderColor: 'rgba(45,212,191,0.38)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, marginBottom: 5, flexWrap: 'wrap' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        {activeHs.segmentCode && (
                          <span className="seg-code-badge" style={{ height: 22, minWidth: 30, fontSize: 10.5 }}>
                            {activeHs.segmentCode}
                          </span>
                        )}
                        <h3 style={{ margin: 0, fontSize: 15 }}>{activeHs.label}</h3>
                      </div>
                      <span style={{ fontSize: 10.5, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                        {activeHs.en}
                      </span>
                    </div>
                    <p style={{ margin: '0 0 7px', fontSize: 12.6, color: 'var(--text-secondary)' }}>
                      <RichText text={activeHs.description} />
                    </p>
                    <div className="pearl-box" style={{ marginBottom: 7, fontSize: 12.2 }}>
                      <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                        <Lightbulb size={12} /> 辨认口诀：
                      </strong>
                      <RichText text={activeHs.beginnerTip} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12, color: 'var(--text-secondary)' }}>
                      <div><strong style={{ color: 'var(--text-primary)' }}>毗邻关系：</strong><RichText text={activeHs.relations} /></div>
                      <div><strong style={{ color: 'var(--text-primary)' }}>最佳窗位/序列：</strong><RichText text={activeHs.bestWindowOrSeq} /></div>
                      {activeHs.pitfall && (
                        <div style={{ color: 'var(--accent-amber)' }}>
                          <strong>阅片提示：</strong><RichText text={activeHs.pitfall} />
                        </div>
                      )}
                    </div>
                  </div>
                )}

                <div className="info-block">
                  <h4>点击图中编号或下方结构/分段双向高亮</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                    {activePlate.hotspots.map((hs, idx) => {
                      const isSel = activeHs?.id === hs.id;
                      const dotColor =
                        hs.category === 'lesion'
                          ? '#EF4444'
                          : hs.category === 'segment'
                          ? '#A78BFA'
                          : hs.category === 'vessel'
                          ? '#F59E0B'
                          : hs.category === 'nerve'
                          ? '#60A5FA'
                          : hs.category === 'bone'
                          ? '#CBD5E1'
                          : hs.category === 'airway'
                          ? '#7DD3FC'
                          : '#2DD4BF';
                      return (
                        <button
                          key={hs.id}
                          onClick={() => {
                            setSelectedHotspot(hs);
                            onMarkStudied(activePlate.id);
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            padding: '8px 9px',
                            borderRadius: 9,
                            background: isSel ? 'var(--accent-primary-dim)' : 'var(--bg-elevated)',
                            border: `1px solid ${isSel ? 'var(--accent-primary)' : 'var(--border-subtle)'}`,
                            textAlign: 'left',
                          }}
                        >
                          <span
                            style={{
                              width: 21,
                              height: 21,
                              borderRadius: '50%',
                              display: 'grid',
                              placeItems: 'center',
                              fontSize: 10.5,
                              fontWeight: 800,
                              fontFamily: 'var(--font-mono)',
                              flexShrink: 0,
                              background: dotColor,
                              color: hs.category === 'lesion' ? '#FFF' : '#081018',
                            }}
                          >
                            {idx + 1}
                          </span>
                          <div style={{ minWidth: 0, flex: 1 }}>
                            <div style={{ fontSize: 12.6, fontWeight: 650, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: 5, flexWrap: 'wrap' }}>
                              <span>{hs.label}</span>
                              {hs.segmentCode && (
                                <span style={{ fontSize: 10, fontFamily: 'var(--font-mono)', padding: '0 5px', borderRadius: 4, background: 'rgba(167,139,250,0.18)', color: '#C4B5FD' }}>
                                  {hs.segmentCode}
                                </span>
                              )}
                            </div>
                            <div style={{ fontSize: 10.5, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                              {hs.en}
                            </div>
                          </div>
                          <ChevronRight size={13} color="var(--text-muted)" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {teachTab === 'beginner' && (
              <div className="info-block">
                <h4><BookOpen size={14} color="var(--accent-primary)" /> 初学者分步识图指南</h4>
                <p style={{ margin: '0 0 8px', fontSize: 12.5, color: 'var(--text-secondary)' }}>
                  <RichText text={activePlate.summary} />
                </p>
                <ol className="bullet-list">
                  {activePlate.beginnerGuide.map((line, i) => (
                    <li key={i}><RichText text={line} /></li>
                  ))}
                </ol>
              </div>
            )}

            {teachTab === 'senior' && (
              <div className="info-block">
                <h4><Stethoscope size={14} color="var(--accent-amber)" /> 影像科医师诊断进阶</h4>
                <ul className="bullet-list">
                  {activePlate.seniorPearls.map((line, i) => (
                    <li key={i}><RichText text={line} /></li>
                  ))}
                </ul>
              </div>
            )}

            {activePlate.relatedCaseIds && activePlate.relatedCaseIds.length > 0 && (
              <div className="info-block">
                <h4>联动典型病例实战</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {activePlate.relatedCaseIds.map((cid) => {
                    const target = CLINICAL_CASES.find((c) => c.id === cid);
                    return (
                      <button
                        key={cid}
                        className="btn-secondary"
                        style={{ justifyContent: 'space-between', width: '100%' }}
                        onClick={() => onOpenCase(cid)}
                      >
                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {target ? `${target.title} · ${target.modality}` : '查看对应典型病例'}
                        </span>
                        <ChevronRight size={13} />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div className="hero-banner">
        <div>
          <div style={{ fontSize: 10.5, fontFamily: 'var(--font-mono)', color: 'var(--accent-primary)', fontWeight: 700, letterSpacing: '0.06em', marginBottom: 3 }}>
            RADATLAS CN v2.0 · 2026
          </div>
          <h1 className="hero-title">精细医学影像解剖与血管分段</h1>
          <p className="hero-sub">
            <RichText text="覆盖 X线/DR、CT、CTA、MRI 全模态，细化至 **ICA C1–C7、MCA M1–M4、冠脉 18 段、主动脉 Z0–Z11、肝 Couinaud S1–S8、IASLC 1–14 站**！" />
          </p>
          <div className="stat-row">
            <div className="stat-box">
              <div className="stat-num">{totalPins}+</div>
              <div className="stat-lbl">精标结构</div>
            </div>
            <div className="stat-box">
              <div className="stat-num">{SEGMENT_SYSTEMS.length}</div>
              <div className="stat-lbl">分段体系</div>
            </div>
            <div className="stat-box">
              <div className="stat-num">{CLINICAL_CASES.length}</div>
              <div className="stat-lbl">精讲病例</div>
            </div>
            <div className="stat-box">
              <div className="stat-num" style={{ color: 'var(--accent-crimson)' }}>{CRITICAL_VALUES.length}</div>
              <div className="stat-lbl">危急值项</div>
            </div>
          </div>
        </div>
        <BodyMapHero
          activeSystem={sysFilter}
          onSelect={(sys) => {
            setAtlasMode('plates');
            setSysFilter((prev) => (prev === sys ? 'all' : sys));
          }}
        />
      </div>

      {/* Mode Switcher: Atlas Plates vs Authoritative Vascular/Organ Segmentations */}
      <div className="segmented">
        <button
          className={`seg-btn ${atlasMode === 'plates' ? 'active' : ''}`}
          onClick={() => setAtlasMode('plates')}
        >
          <Layers size={14} /> 精标断层图谱 ({ATLAS_PLATES.length})
        </button>
        <button
          className={`seg-btn ${atlasMode === 'segments' ? 'active' : ''}`}
          onClick={() => setAtlasMode('segments')}
        >
          <GitBranch size={14} /> 权威血管/器官分段 ({SEGMENT_SYSTEMS.length})
        </button>
      </div>

      {atlasMode === 'plates' ? (
        <>
          <div className="chip-strip">
            {MODALITIES.map((m) => {
              const act = modFilter === m;
              return (
                <button
                  key={m}
                  className={`chip ${act ? (m === 'all' ? 'active' : getModChipClass(m, true)) : ''}`}
                  onClick={() => setModFilter(m)}
                >
                  {m === 'all' ? '全部模态' : m}
                </button>
              );
            })}
          </div>

          <div className="chip-strip">
            <button
              className={`chip ${sysFilter === 'all' ? 'active' : ''}`}
              onClick={() => setSysFilter('all')}
            >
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
            {filteredPlates.map((plate) => {
              const sysName = SYSTEM_LIST.find((s) => s.id === plate.system)?.shortName || '';
              return (
                <button
                  key={plate.id}
                  className="media-card"
                  onClick={() => {
                    onSelectPlate(plate.id);
                    onMarkStudied(plate.id);
                  }}
                >
                  <div className="media-card-thumb">
                    {plate.media.type === 'image' && plate.media.src ? (
                      <img src={plate.media.src} alt={plate.title} loading="lazy" />
                    ) : (
                      plate.media.schematicId && (
                        <div style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center' }}>
                          <MedicalSchematic id={plate.media.schematicId} className="" />
                        </div>
                      )
                    )}
                    <div className="media-card-overlay">
                      <span className={`mod-badge ${getModClass(plate.modality)}`}>{plate.modality}</span>
                      <span
                        style={{
                          fontSize: 10,
                          padding: '2px 6px',
                          borderRadius: 5,
                          background: 'rgba(3,5,8,0.85)',
                          color: '#CBD5E1',
                          fontFamily: 'var(--font-mono)',
                          border: '1px solid rgba(148,163,184,0.22)',
                        }}
                      >
                        {plate.hotspots.length} 精标
                      </span>
                    </div>
                  </div>
                  <div className="media-card-body">
                    <div className="media-card-meta">
                      <span>{sysName}</span>
                      <span>·</span>
                      <span>{plate.plane}</span>
                    </div>
                    <h3 className="media-card-title">{plate.title}</h3>
                    <p className="media-card-summary">{plate.subtitle}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="chip-strip">
            {SEGMENT_SYSTEMS.map((ss) => (
              <button
                key={ss.id}
                className={`chip ${activeSegId === ss.id ? 'active' : ''}`}
                onClick={() => setActiveSegId(ss.id)}
              >
                {ss.title.split(' ')[0]}
              </button>
            ))}
          </div>

          <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, flexWrap: 'wrap' }}>
              <div>
                <h2 style={{ margin: 0, fontSize: 16 }}>{activeSegSystem.title}</h2>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
                  标准来源：{activeSegSystem.standard}
                </div>
              </div>
              <span className={`mod-badge ${getModClass(activeSegSystem.modality)}`}>{activeSegSystem.modality}</span>
            </div>
            <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)' }}>
              <RichText text={activeSegSystem.summary} />
            </p>
            {activeSegSystem.mnemonic && (
              <div className="pearl-box" style={{ fontSize: 12.2 }}>
                <strong>记忆口诀：</strong><RichText text={activeSegSystem.mnemonic} />
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            {activeSegSystem.segments.map((seg) => (
              <div key={seg.code} className="info-block" style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span className="seg-code-badge">{seg.code}</span>
                  <strong style={{ fontSize: 14, color: 'var(--text-primary)' }}>{seg.name}</strong>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{seg.en}</span>
                </div>
                <div style={{ fontSize: 12.2, color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--text-primary)' }}>起止界标：</strong><RichText text={seg.boundaries} />
                </div>
                <div style={{ fontSize: 12.2, color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--text-primary)' }}>分支 / 供血 / 对应：</strong><RichText text={seg.branchesOrTerritory} />
                </div>
                <div style={{ fontSize: 12.2, color: 'var(--accent-primary)' }}>
                  <strong>临床意义：</strong><RichText text={seg.clinicalSignificance} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="disclaimer-note">
        <strong>教学声明：</strong>本软件内置影像含 AI 生成 PACS 教学示意影像与矢量断层图，配合 Bouthillier、SCCT 18 段、Ishimaru、Couinaud、IASLC 9th、Robbins 等权威标准与 2024–2026 指南编撰，仅供医学学习参考，不作为临床诊断依据。
      </div>
    </div>
  );
};
