import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  ChevronRight,
  Layers,
  Lightbulb,
  Stethoscope,
} from 'lucide-react';
import { ATLAS_PLATES, SYSTEM_LIST } from '../data/anatomyData';
import { CLINICAL_CASES } from '../data/casesData';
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
  const [sysFilter, setSysFilter] = useState<'all' | SystemId>('all');
  const [modFilter, setModFilter] = useState<'all' | Modality>('all');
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

  if (activePlate) {
    const isBookmarked = bookmarks.includes(activePlate.id);
    const activeHs =
      selectedHotspot && activePlate.hotspots.some((h) => h.id === selectedHotspot.id)
        ? selectedHotspot
        : activePlate.hotspots[0];

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <button
            className="btn-secondary"
            onClick={() => {
              onSelectPlate(null);
              setSelectedHotspot(null);
            }}
          >
            <ArrowLeft size={15} /> 返回图谱目录
          </button>
          <button
            className="btn-secondary"
            onClick={() => onToggleBookmark(activePlate.id)}
            style={{
              color: isBookmarked ? 'var(--accent-amber)' : 'var(--text-primary)',
              borderColor: isBookmarked ? 'rgba(245,158,11,0.45)' : undefined,
            }}
          >
            <Bookmark size={15} fill={isBookmarked ? 'currentColor' : 'none'} />
            {isBookmarked ? '已收藏' : '收藏图谱'}
          </button>
        </div>

        <div className="page-header" style={{ marginBottom: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span className={`mod-badge ${getModClass(activePlate.modality)}`}>{activePlate.modality}</span>
            <span className="diff-badge">{activePlate.plane}</span>
            <span className="diff-badge">{activePlate.level}</span>
          </div>
          <h1 className="page-title">{activePlate.title}</h1>
          <p className="page-desc">{activePlate.sequenceOrWindow} · {activePlate.subtitle}</p>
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

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="segmented">
              <button
                className={`seg-btn ${teachTab === 'pins' ? 'active' : ''}`}
                onClick={() => setTeachTab('pins')}
              >
                <Layers size={14} /> 解剖标注 ({activePlate.hotspots.length})
              </button>
              <button
                className={`seg-btn ${teachTab === 'beginner' ? 'active' : ''}`}
                onClick={() => setTeachTab('beginner')}
              >
                <BookOpen size={14} /> 入门心法
              </button>
              <button
                className={`seg-btn ${teachTab === 'senior' ? 'active' : ''}`}
                onClick={() => setTeachTab('senior')}
              >
                <Stethoscope size={14} /> 进阶要点
              </button>
            </div>

            {teachTab === 'pins' && (
              <>
                {activeHs && (
                  <div className="surface-card" style={{ borderColor: 'rgba(45,212,191,0.35)' }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8, marginBottom: 6 }}>
                      <h3 style={{ margin: 0, fontSize: 15.5 }}>{activeHs.label}</h3>
                      <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                        {activeHs.en}
                      </span>
                    </div>
                    <p style={{ margin: '0 0 8px', fontSize: 13, color: 'var(--text-secondary)' }}>
                      {activeHs.description}
                    </p>
                    <div className="pearl-box" style={{ marginBottom: 8 }}>
                      <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <Lightbulb size={13} /> 初学者辨认口诀：
                      </strong>
                      {activeHs.beginnerTip}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 5, fontSize: 12.2, color: 'var(--text-secondary)' }}>
                      <div><strong style={{ color: 'var(--text-primary)' }}>毗邻关系：</strong>{activeHs.relations}</div>
                      <div><strong style={{ color: 'var(--text-primary)' }}>最佳窗位/序列：</strong>{activeHs.bestWindowOrSeq}</div>
                      {activeHs.pitfall && (
                        <div style={{ color: 'var(--accent-amber)' }}>
                          <strong>阅片提示：</strong>{activeHs.pitfall}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                <div className="info-block">
                  <h4>点击图中编号或下列词条快速定位</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {activePlate.hotspots.map((hs, idx) => {
                      const isSel = activeHs?.id === hs.id;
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
                            gap: 10,
                            padding: '9px 10px',
                            borderRadius: 10,
                            background: isSel ? 'var(--accent-primary-dim)' : 'var(--bg-elevated)',
                            border: `1px solid ${isSel ? 'var(--accent-primary)' : 'var(--border-subtle)'}`,
                            textAlign: 'left',
                          }}
                        >
                          <span
                            style={{
                              width: 22,
                              height: 22,
                              borderRadius: '50%',
                              display: 'grid',
                              placeItems: 'center',
                              fontSize: 11,
                              fontWeight: 700,
                              fontFamily: 'var(--font-mono)',
                              flexShrink: 0,
                              background:
                                hs.category === 'lesion'
                                  ? '#EF4444'
                                  : hs.category === 'vessel'
                                  ? '#F59E0B'
                                  : hs.category === 'nerve'
                                  ? '#60A5FA'
                                  : hs.category === 'bone'
                                  ? '#CBD5E1'
                                  : hs.category === 'airway'
                                  ? '#7DD3FC'
                                  : '#2DD4BF',
                              color: hs.category === 'lesion' ? '#FFF' : '#081018',
                            }}
                          >
                            {idx + 1}
                          </span>
                          <div style={{ minWidth: 0, flex: 1 }}>
                            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>
                              {hs.label}
                            </div>
                            <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                              {hs.en}
                            </div>
                          </div>
                          <ChevronRight size={14} color="var(--text-muted)" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {teachTab === 'beginner' && (
              <div className="info-block">
                <h4><BookOpen size={15} color="var(--accent-primary)" /> 初学者分步识图指南</h4>
                <p style={{ margin: '0 0 10px', fontSize: 12.8, color: 'var(--text-secondary)' }}>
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
                <h4><Stethoscope size={15} color="var(--accent-amber)" /> 影像科医师诊断进阶</h4>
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
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {activePlate.relatedCaseIds.map((cid) => {
                    const target = CLINICAL_CASES.find((c) => c.id === cid);
                    return (
                      <button key={cid} className="btn-secondary" onClick={() => onOpenCase(cid)}>
                        {target ? `${target.title} · ${target.modality}` : '查看对应典型病例'} <ChevronRight size={14} />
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className="hero-banner">
        <div>
          <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--accent-primary)', fontWeight: 600, letterSpacing: '0.06em', marginBottom: 4 }}>
            RADATLAS CN · 2026 EDITION
          </div>
          <h1 className="hero-title">全身医学影像解剖图谱与病例</h1>
          <p className="hero-sub">
            覆盖 X线/DR、CT、CTA 与 MRI 四大模态。融合 e-Anatomy 交互标注、PACS 窗宽窗位模拟与
            Lung-RADS v2026、BI-RADS v2025、2024 McDonald 最新国际指南。
          </p>
          <div className="stat-row">
            <div className="stat-box">
              <div className="stat-num">{ATLAS_PLATES.length}</div>
              <div className="stat-lbl">精标图层</div>
            </div>
            <div className="stat-box">
              <div className="stat-num">4</div>
              <div className="stat-lbl">全模态</div>
            </div>
            <div className="stat-box">
              <div className="stat-num">7</div>
              <div className="stat-lbl">解剖系统</div>
            </div>
            <div className="stat-box">
              <div className="stat-num">2026</div>
              <div className="stat-lbl">最新指南</div>
            </div>
          </div>
        </div>
        <BodyMapHero
          activeSystem={sysFilter}
          onSelect={(sys) => setSysFilter((prev) => (prev === sys ? 'all' : sys))}
        />
      </div>

      {/* Modality filter */}
      <div>
        <div className="section-label">检查模态筛选</div>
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
      </div>

      {/* System filter */}
      <div>
        <div className="section-label">解剖系统章节</div>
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
              {s.name}
            </button>
          ))}
        </div>
      </div>

      <div className="card-grid three-col">
        {filteredPlates.map((plate) => {
          const sysName = SYSTEM_LIST.find((s) => s.id === plate.system)?.name || '';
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
                      fontSize: 10.5,
                      padding: '2px 7px',
                      borderRadius: 6,
                      background: 'rgba(3,5,8,0.78)',
                      color: '#CBD5E1',
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    {plate.hotspots.length} 标注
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

      {filteredPlates.length === 0 && (
        <div className="surface-card" style={{ textAlign: 'center', padding: 28, color: 'var(--text-muted)' }}>
          当前筛选组合暂无图谱，点击“全部模态”或“全部系统”查看完整内容。
        </div>
      )}

      <div className="disclaimer-note">
        <strong>教学声明：</strong>本软件内置影像包含 AI 生成高保真 PACS 教学示意影像与矢量解剖断层图，配合国内外最新公开影像学指南编撰，仅供医学影像解剖学习、规培复习与学术参考，严禁直接用于临床患者诊断依据。
      </div>
    </div>
  );
};
