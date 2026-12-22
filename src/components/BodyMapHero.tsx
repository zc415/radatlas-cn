import React from 'react';
import type { SystemId } from '../types';

interface Props {
  activeSystem: SystemId | 'all';
  onSelect: (sys: SystemId) => void;
}

export const BodyMapHero: React.FC<Props> = ({ activeSystem, onSelect }) => {
  const isAct = (id: SystemId) => activeSystem === id;
  const fillFor = (id: SystemId, base: string) =>
    isAct(id) ? base : 'rgba(148, 163, 184, 0.22)';
  const strokeFor = (id: SystemId, base: string) =>
    isAct(id) ? base : 'rgba(148, 163, 184, 0.42)';

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
      <svg
        viewBox="0 0 180 260"
        style={{ width: 138, height: 198, flexShrink: 0 }}
        aria-label="全身解剖系统选择图"
      >
        {/* Subtle body outline */}
        <path
          d="M90 12 C104 12 112 22 112 36 C112 46 106 54 100 58 L100 66 L132 76 C142 80 148 92 150 112 L156 156 C157 162 150 165 144 160 L132 108 L128 156 L132 246 C132 252 116 254 114 246 L102 174 L90 174 L78 174 L66 246 C64 254 48 252 48 246 L52 156 L48 108 L36 160 C30 165 23 162 24 156 L30 112 C32 92 38 80 48 76 L80 66 L80 58 C74 54 68 46 68 36 C68 22 76 12 90 12 Z"
          fill="rgba(15, 23, 42, 0.55)"
          stroke="rgba(148, 163, 184, 0.28)"
          strokeWidth="1.5"
        />
        {/* CNS: Brain */}
        <g style={{ cursor: 'pointer' }} onClick={() => onSelect('cns')}>
          <ellipse cx="90" cy="30" rx="14" ry="12" fill={fillFor('cns', '#60A5FA')} stroke={strokeFor('cns', '#93C5FD')} strokeWidth="1.5" />
        </g>
        {/* H&N */}
        <g style={{ cursor: 'pointer' }} onClick={() => onSelect('hn')}>
          <rect x="81" y="47" width="18" height="17" rx="6" fill={fillFor('hn', '#38BDF8')} stroke={strokeFor('hn', '#7DD3FC')} strokeWidth="1.4" />
        </g>
        {/* Chest */}
        <g style={{ cursor: 'pointer' }} onClick={() => onSelect('chest')}>
          <rect x="64" y="72" width="52" height="36" rx="12" fill={fillFor('chest', '#2DD4BF')} stroke={strokeFor('chest', '#5EEAD4')} strokeWidth="1.5" />
        </g>
        {/* Vascular highlight line */}
        <g style={{ cursor: 'pointer' }} onClick={() => onSelect('vascular')}>
          <path d="M90 54 L90 140 M90 88 L76 106 M90 88 L104 106 M90 140 L74 205 M90 140 L106 205" stroke={isAct('vascular') ? '#F59E0B' : 'rgba(245,158,11,0.55)'} strokeWidth={isAct('vascular') ? '3.5' : '2'} strokeLinecap="round" fill="none" />
        </g>
        {/* Abdomen */}
        <g style={{ cursor: 'pointer' }} onClick={() => onSelect('abdomen')}>
          <rect x="66" y="112" width="48" height="28" rx="9" fill={fillFor('abdomen', '#34D399')} stroke={strokeFor('abdomen', '#6EE7B7')} strokeWidth="1.4" />
        </g>
        {/* GU & Breast */}
        <g style={{ cursor: 'pointer' }} onClick={() => onSelect('gu_breast')}>
          <rect x="68" y="144" width="44" height="26" rx="10" fill={fillFor('gu_breast', '#818CF8')} stroke={strokeFor('gu_breast', '#A5B4FC')} strokeWidth="1.4" />
        </g>
        {/* MSK (legs / spine) */}
        <g style={{ cursor: 'pointer' }} onClick={() => onSelect('msk')}>
          <rect x="64" y="176" width="16" height="58" rx="7" fill={fillFor('msk', '#CBD5E1')} stroke={strokeFor('msk', '#F1F5F9')} strokeWidth="1.3" />
          <rect x="100" y="176" width="16" height="58" rx="7" fill={fillFor('msk', '#CBD5E1')} stroke={strokeFor('msk', '#F1F5F9')} strokeWidth="1.3" />
        </g>
      </svg>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 5, fontSize: 11.5 }}>
        {[
          { id: 'cns' as SystemId, label: '颅脑神经', color: '#60A5FA' },
          { id: 'hn' as SystemId, label: '头颈五官', color: '#38BDF8' },
          { id: 'chest' as SystemId, label: '心胸肺野', color: '#2DD4BF' },
          { id: 'vascular' as SystemId, label: '全身 CTA', color: '#F59E0B' },
          { id: 'abdomen' as SystemId, label: '肝胆胰脾', color: '#34D399' },
          { id: 'gu_breast' as SystemId, label: '泌尿乳腺', color: '#818CF8' },
          { id: 'msk' as SystemId, label: '骨肌脊柱', color: '#CBD5E1' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => onSelect(item.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 7,
              padding: '3px 8px',
              borderRadius: 7,
              background: isAct(item.id) ? 'rgba(255,255,255,0.08)' : 'transparent',
              color: isAct(item.id) ? 'var(--text-primary)' : 'var(--text-secondary)',
              fontWeight: isAct(item.id) ? 650 : 500,
              textAlign: 'left',
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: item.color,
                flexShrink: 0,
              }}
            />
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
};
