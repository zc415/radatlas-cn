import React, { useMemo, useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckSquare,
  ChevronRight,
  ClipboardCopy,
  PhoneCall,
  ShieldAlert,
} from 'lucide-react';
import { SYSTEM_LIST } from '../data/anatomyData';
import { CRITICAL_VALUES } from '../data/criticalValuesData';
import type { CriticalValueItem, Modality, SystemId } from '../types';
import { RichText } from './RichText';

interface Props {
  activeCriticalId: string | null;
  onSelectCritical: (id: string | null) => void;
  onOpenCase: (caseId: string) => void;
  onJumpSign: (signId: string) => void;
  onToast: (msg: string) => void;
}

const getModClass = (m: Modality) =>
  m === 'X线' ? 'mod-xray' : m === 'CT' ? 'mod-ct' : m === 'CTA' ? 'mod-cta' : 'mod-mri';

export const CriticalValuesView: React.FC<Props> = ({
  activeCriticalId,
  onSelectCritical,
  onOpenCase,
  onJumpSign,
  onToast,
}) => {
  const [sysFilter, setSysFilter] = useState<'all' | SystemId>('all');
  const [levelFilter, setLevelFilter] = useState<'all' | '一级·极危' | '二级·紧急'>('all');
  const [kw, setKw] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeItem: CriticalValueItem | undefined = useMemo(
    () => CRITICAL_VALUES.find((c) => c.id === activeCriticalId),
    [activeCriticalId]
  );

  const filtered = useMemo(() => {
    const q = kw.trim().toLowerCase();
    return CRITICAL_VALUES.filter((c) => {
      if (sysFilter !== 'all' && c.system !== sysFilter) return false;
      if (levelFilter !== 'all' && c.level !== levelFilter) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.threshold.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.keyFindings.join(' ').toLowerCase().includes(q)
      );
    });
  }, [sysFilter, levelFilter, kw]);

  const copyScript = async (item: CriticalValueItem) => {
    try {
      await navigator.clipboard.writeText(item.phoneScript);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = item.phoneScript;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedId(item.id);
    onToast('危急值电话直报话术已复制');
    setTimeout(() => setCopiedId(null), 1800);
  };

  if (activeItem) {
    const isLevel1 = activeItem.level === '一级·极危';
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <button className="btn-secondary" onClick={() => onSelectCritical(null)}>
            <ArrowLeft size={14} /> 返回危急值全库
          </button>
          <button className="btn-danger" onClick={() => copyScript(activeItem)}>
            {copiedId === activeItem.id ? <Check size={14} /> : <ClipboardCopy size={14} />}
            {copiedId === activeItem.id ? '已复制话术' : '复制直报话术'}
          </button>
        </div>

        <div className="page-header" style={{ marginBottom: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexWrap: 'wrap' }}>
            <span className="diff-badge" style={{ fontFamily: 'var(--font-mono)' }}>{activeItem.code}</span>
            <span className={isLevel1 ? 'danger-badge' : 'warn-badge'}>
              {isLevel1 ? <AlertOctagon size={11} /> : <AlertTriangle size={11} />}
              {activeItem.level}
            </span>
            <span className="diff-badge">{activeItem.reportLimit}</span>
            {activeItem.modalities.map((m) => (
              <span key={m} className={`mod-badge ${getModClass(m)}`}>{m}</span>
            ))}
          </div>
          <h1 className="page-title">{activeItem.name}</h1>
          <p className="page-desc">依据：{activeItem.guidelineRef}</p>
        </div>

        <div className={isLevel1 ? 'danger-box' : 'warn-box'}>
          <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 3, letterSpacing: '0.04em' }}>
            量化危急值触发阈值
          </div>
          <div style={{ fontSize: 13.2, fontWeight: 650, color: 'var(--text-primary)' }}>
            <RichText text={activeItem.threshold} />
          </div>
        </div>

        <div className="info-block">
          <h4><PhoneCall size={14} color="var(--accent-crimson)" /> 标准电话直报闭环话术</h4>
          <pre className="report-pre">{activeItem.phoneScript}</pre>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6 }}>
            闭环要求：双人核对患者身份与左右侧别 → 电话直报主管医师 → 请对方复述确认 → 在 RIS/HIS 记录接听时间与工号！
          </div>
        </div>

        <div className="info-block">
          <h4>核心影像特征</h4>
          <ul className="bullet-list">
            {activeItem.keyFindings.map((f, i) => (
              <li key={i}><RichText text={f} /></li>
            ))}
          </ul>
        </div>

        <div className="info-block">
          <h4><CheckSquare size={14} color="var(--accent-primary)" /> 报告必报清单（质控防漏项）</h4>
          <ul className="bullet-list">
            {activeItem.mustReportChecklist.map((m, i) => (
              <li key={i}><RichText text={m} /></li>
            ))}
          </ul>
        </div>

        <div className="warn-box">
          <strong>防误诊陷阱：</strong><RichText text={activeItem.pitfalls} />
        </div>

        <div className="pearl-box">
          <strong>临床即刻处置要点：</strong><RichText text={activeItem.immediateAction} />
        </div>

        {(activeItem.linkedCaseId || activeItem.linkedSignId) && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {activeItem.linkedCaseId && (
              <button className="btn-primary" onClick={() => onOpenCase(activeItem.linkedCaseId!)}>
                打开对应详精病例 <ChevronRight size={14} />
              </button>
            )}
            {activeItem.linkedSignId && (
              <button className="btn-secondary" onClick={() => onJumpSign(activeItem.linkedSignId!)}>
                查看关联影像征象 <ChevronRight size={14} />
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  const level1Count = CRITICAL_VALUES.filter((c) => c.level === '一级·极危').length;
  const level2Count = CRITICAL_VALUES.filter((c) => c.level === '二级·紧急').length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div className="page-header" style={{ marginBottom: 2 }}>
        <h1 className="page-title" style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <ShieldAlert size={20} color="var(--accent-crimson)" />
          放射科危急值全库
        </h1>
        <p className="page-desc">
          依据国家卫健委质控指标(2024)与出血性疾病共识(2023)，覆盖 7 大系统共 {CRITICAL_VALUES.length} 项危急值标准、阈值与直报话术
        </p>
      </div>

      {/* Quick Process Banner */}
      <div className="danger-box" style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
          <strong style={{ color: 'var(--accent-crimson)', fontSize: 12.5 }}>闭环上报流程（双核对 · 复述制）</strong>
          <div style={{ display: 'flex', gap: 6 }}>
            <span className="danger-badge">一级 {level1Count} 项</span>
            <span className="warn-badge">二级 {level2Count} 项</span>
          </div>
        </div>
        <div style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>
          发现危急 → 核对患者与左右侧别 → <strong>一级 ≤5–10 min / 二级 ≤15–30 min 电话直报</strong> → 对方复述 → HIS 记录双方工号与时间
        </div>
      </div>

      <input
        className="form-input"
        placeholder="搜危急值（如：脑疝、夹层、气胸、穿孔、门静脉积气、宫外孕...）"
        value={kw}
        onChange={(e) => setKw(e.target.value)}
      />

      {/* Level filter */}
      <div className="chip-strip">
        <button
          className={`chip ${levelFilter === 'all' ? 'active' : ''}`}
          onClick={() => setLevelFilter('all')}
        >
          全部级别 ({CRITICAL_VALUES.length})
        </button>
        <button
          className={`chip ${levelFilter === '一级·极危' ? 'danger-active' : ''}`}
          onClick={() => setLevelFilter('一级·极危')}
        >
          一级 · 极危 ({level1Count})
        </button>
        <button
          className={`chip ${levelFilter === '二级·紧急' ? 'active' : ''}`}
          onClick={() => setLevelFilter('二级·紧急')}
        >
          二级 · 紧急 ({level2Count})
        </button>
      </div>

      {/* System filter */}
      <div className="chip-strip">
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

      <div className="card-grid">
        {filtered.map((item) => {
          const isL1 = item.level === '一级·极危';
          return (
            <button
              key={item.id}
              className="surface-card"
              onClick={() => onSelectCritical(item.id)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
                textAlign: 'left',
                borderColor: isL1 ? 'rgba(239, 68, 68, 0.25)' : 'rgba(245, 158, 11, 0.22)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center' }}>
                  <span className={isL1 ? 'danger-badge' : 'warn-badge'}>{item.level}</span>
                  <span className="diff-badge">{item.reportLimit}</span>
                </div>
                <div style={{ display: 'flex', gap: 3 }}>
                  {item.modalities.map((m) => (
                    <span key={m} className={`mod-badge ${getModClass(m)}`}>{m}</span>
                  ))}
                </div>
              </div>

              <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.35 }}>
                {item.name}
              </div>

              <div style={{ fontSize: 12, color: 'var(--text-secondary)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                <strong style={{ color: isL1 ? 'var(--accent-crimson)' : 'var(--accent-amber)' }}>阈值：</strong>
                <RichText text={item.threshold} />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 2, fontSize: 11.2, color: 'var(--text-muted)' }}>
                <span style={{ fontFamily: 'var(--font-mono)' }}>{item.code}</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, color: 'var(--accent-primary)', fontWeight: 600 }}>
                  详情与话术 <ChevronRight size={13} />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="surface-card" style={{ textAlign: 'center', padding: 24, color: 'var(--text-muted)' }}>
          未找到匹配的危急值条目，请清空关键词或切换筛选条件。
        </div>
      )}
    </div>
  );
};
