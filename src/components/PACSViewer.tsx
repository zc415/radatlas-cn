import React, { useRef, useState } from 'react';
import {
  Contrast,
  Eye,
  EyeOff,
  Grid,
  Move,
  RotateCcw,
  Tag,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { AnatomyHotspot, MediaSource, Modality } from '../types';
import { MedicalSchematic } from './MedicalSchematic';

interface Props {
  media: MediaSource;
  modality: Modality;
  orientation: { top: string; bottom: string; left: string; right: string };
  metaLines: { tl: string; tr: string; bl: string; br: string };
  hotspots: AnatomyHotspot[];
  selectedHotspotId?: string | null;
  onSelectHotspot?: (hs: AnatomyHotspot) => void;
  lesionOverlay?: { x: number; y: number; r: number; label: string };
  hideLesionByDefault?: boolean;
}

const WL_PRESETS: { id: string; label: string; brightness: number; contrast: number }[] = [
  { id: 'default', label: '默认窗', brightness: 100, contrast: 100 },
  { id: 'lung', label: '肺窗', brightness: 108, contrast: 128 },
  { id: 'mediastinum', label: '纵隔窗', brightness: 82, contrast: 155 },
  { id: 'brain', label: '脑窗', brightness: 98, contrast: 138 },
  { id: 'bone', label: '骨窗', brightness: 122, contrast: 175 },
  { id: 'liver', label: '肝窗', brightness: 96, contrast: 145 },
];

export const PACSViewer: React.FC<Props> = ({
  media,
  modality,
  orientation,
  metaLines,
  hotspots,
  selectedHotspotId,
  onSelectHotspot,
  lesionOverlay,
  hideLesionByDefault = false,
}) => {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [activePreset, setActivePreset] = useState('default');
  const [invert, setInvert] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [showPins, setShowPins] = useState(true);
  const [showLabels, setShowLabels] = useState(false);
  const [showLesion, setShowLesion] = useState(!hideLesionByDefault && !!lesionOverlay);
  const [showSliders, setShowSliders] = useState(false);

  const dragRef = useRef<{ active: boolean; sx: number; sy: number; ox: number; oy: number }>({
    active: false,
    sx: 0,
    sy: 0,
    ox: 0,
    oy: 0,
  });

  const handlePointerDown = (e: React.PointerEvent) => {
    // Only capture pointer for panning when zoomed in > 1x.
    // At 1x zoom, let the browser natively scroll the page vertically over the image!
    if (zoom <= 1) return;
    if ((e.target as HTMLElement).closest('.hotspot-pin')) return;
    dragRef.current = { active: true, sx: e.clientX, sy: e.clientY, ox: pan.x, oy: pan.y };
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      // ignore synthetic events
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current.active || zoom <= 1) return;
    const maxOffset = (zoom - 1) * 160;
    const nx = Math.max(-maxOffset, Math.min(maxOffset, dragRef.current.ox + (e.clientX - dragRef.current.sx)));
    const ny = Math.max(-maxOffset, Math.min(maxOffset, dragRef.current.oy + (e.clientY - dragRef.current.sy)));
    setPan({ x: nx, y: ny });
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  const applyPreset = (p: (typeof WL_PRESETS)[number]) => {
    setActivePreset(p.id);
    setBrightness(p.brightness);
    setContrast(p.contrast);
  };

  const resetAll = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setBrightness(100);
    setContrast(100);
    setActivePreset('default');
    setInvert(false);
    setShowGrid(false);
  };

  const filterStyle = `brightness(${brightness}%) contrast(${contrast}%) ${invert ? 'invert(1)' : ''}`;
  const modColor =
    modality === 'X线' ? '#7DD3FC' : modality === 'CT' ? '#2DD4BF' : modality === 'CTA' ? '#F59E0B' : '#60A5FA';

  const isPortrait = media.aspect === 'portrait';

  return (
    <div className="pacs-frame">
      <div className="pacs-hud-top">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: modColor, flexShrink: 0 }} />
          <strong style={{ color: '#F1F5F9' }}>{modality} PACS</strong>
          <span style={{ opacity: 0.72 }}>{media.badgeText || '教学示意'}</span>
        </span>
        <span style={{ flexShrink: 0 }}>
          {Math.round(zoom * 100)}% · {hotspots.length}标
        </span>
      </div>

      {/* CRITICAL ANDROID FIX: touch-action: pan-y at 1x allows smooth vertical page scrolling! */}
      <div
        className="pacs-viewport"
        style={{
          touchAction: zoom > 1 ? 'none' : 'pan-y',
          cursor: zoom > 1 ? 'grab' : 'default',
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {zoom > 1 && (
          <div className="pacs-scroll-hint">拖动平移 · 点重置恢复页面滑动</div>
        )}

        <div
          className="pacs-canvas-wrap"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          }}
        >
          <div className={`pacs-img-container ${isPortrait ? 'portrait' : ''}`}>
            <div style={{ width: '100%', height: '100%', filter: filterStyle }}>
              {media.type === 'image' && media.src ? (
                <img src={media.src} alt="医学影像视图" className="pacs-media" draggable={false} />
              ) : (
                media.schematicId && <MedicalSchematic id={media.schematicId} />
              )}
            </div>

            {showLesion && lesionOverlay && (
              <div
                className="lesion-ring"
                style={{
                  left: `${lesionOverlay.x}%`,
                  top: `${lesionOverlay.y}%`,
                  width: `${lesionOverlay.r * 2}%`,
                  height: `${lesionOverlay.r * 2}%`,
                }}
              />
            )}

            {showPins &&
              hotspots.map((hs, idx) => {
                const isSel = selectedHotspotId === hs.id;
                return (
                  <button
                    key={hs.id}
                    type="button"
                    className={`hotspot-pin cat-${hs.category} ${isSel ? 'selected' : ''}`}
                    style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectHotspot?.(hs);
                    }}
                    title={`${hs.label} (${hs.en})`}
                  >
                    <span>{idx + 1}</span>
                    {showLabels && <span className="hotspot-label-tag">{hs.label}</span>}
                  </button>
                );
              })}
          </div>
        </div>

        {showGrid && <div className="pacs-grid-overlay" />}

        <div className="pacs-ruler-right" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="pacs-ruler-tick" style={{ width: i % 2 === 0 ? 7 : 3 }} />
          ))}
        </div>

        <div className="pacs-corner-meta pacs-corner-tl" style={{ whiteSpace: 'pre-line' }}>
          {metaLines.tl}
        </div>
        <div className="pacs-corner-meta pacs-corner-tr" style={{ whiteSpace: 'pre-line' }}>
          {metaLines.tr}
        </div>
        <div className="pacs-corner-meta pacs-corner-bl" style={{ whiteSpace: 'pre-line' }}>
          {metaLines.bl}
        </div>
        <div className="pacs-corner-meta pacs-corner-br" style={{ whiteSpace: 'pre-line' }}>
          {metaLines.br}
        </div>

        <div className="pacs-orientation-marker" style={{ top: 5, left: '50%', transform: 'translateX(-50%)' }}>
          {orientation.top}
        </div>
        <div className="pacs-orientation-marker" style={{ bottom: 5, left: '50%', transform: 'translateX(-50%)' }}>
          {orientation.bottom}
        </div>
        <div className="pacs-orientation-marker" style={{ left: 7, top: '50%', transform: 'translateY(-50%)' }}>
          {orientation.left}
        </div>
        <div className="pacs-orientation-marker" style={{ right: 14, top: '50%', transform: 'translateY(-50%)' }}>
          {orientation.right}
        </div>
      </div>

      <div className="pacs-controls">
        <div className="pacs-toolbar-row">
          <button
            className={`pacs-tool-btn ${showPins ? 'active' : ''}`}
            onClick={() => setShowPins((v) => !v)}
          >
            {showPins ? <Eye size={12} /> : <EyeOff size={12} />} 标注
          </button>
          <button
            className={`pacs-tool-btn ${showLabels ? 'active' : ''}`}
            onClick={() => setShowLabels((v) => !v)}
          >
            <Tag size={12} /> 文字
          </button>
          {lesionOverlay && (
            <button
              className={`pacs-tool-btn ${showLesion ? 'active' : ''}`}
              onClick={() => setShowLesion((v) => !v)}
            >
              <Move size={12} /> 病灶框
            </button>
          )}
          <button
            className={`pacs-tool-btn ${showSliders ? 'active' : ''}`}
            onClick={() => setShowSliders((v) => !v)}
          >
            <Contrast size={12} /> 窗宽/位
          </button>
          <button
            className={`pacs-tool-btn ${invert ? 'active' : ''}`}
            onClick={() => setInvert((v) => !v)}
          >
            反相
          </button>
          <button
            className={`pacs-tool-btn ${showGrid ? 'active' : ''}`}
            onClick={() => setShowGrid((v) => !v)}
          >
            <Grid size={12} /> 网格
          </button>
          <button
            className="pacs-tool-btn"
            onClick={() => setZoom((z) => Math.min(3.5, +(z + 0.4).toFixed(2)))}
            aria-label="放大"
          >
            <ZoomIn size={12} /> 放大
          </button>
          <button
            className="pacs-tool-btn"
            onClick={() => {
              const nz = Math.max(1, +(zoom - 0.4).toFixed(2));
              setZoom(nz);
              if (nz === 1) setPan({ x: 0, y: 0 });
            }}
            aria-label="缩小"
          >
            <ZoomOut size={12} />
          </button>
          <button className="pacs-tool-btn" onClick={resetAll} aria-label="重置">
            <RotateCcw size={12} /> 重置
          </button>
        </div>

        {showSliders && (
          <>
            <div className="pacs-toolbar-row">
              {WL_PRESETS.map((p) => (
                <button
                  key={p.id}
                  className={`pacs-tool-btn ${activePreset === p.id ? 'active' : ''}`}
                  onClick={() => applyPreset(p)}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <div className="pacs-sliders">
              <div className="slider-group">
                <div className="slider-label">
                  <span>窗位 (L)</span>
                  <span>{brightness}%</span>
                </div>
                <input
                  type="range"
                  min={45}
                  max={165}
                  value={brightness}
                  onChange={(e) => {
                    setActivePreset('custom');
                    setBrightness(Number(e.target.value));
                  }}
                />
              </div>
              <div className="slider-group">
                <div className="slider-label">
                  <span>窗宽 (W)</span>
                  <span>{contrast}%</span>
                </div>
                <input
                  type="range"
                  min={60}
                  max={220}
                  value={contrast}
                  onChange={(e) => {
                    setActivePreset('custom');
                    setContrast(Number(e.target.value));
                  }}
                />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
