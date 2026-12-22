import React, { useMemo, useState } from 'react';
import { Activity, AlertTriangle, Calculator, CheckCircle2, FileSpreadsheet, Sparkles } from 'lucide-react';
import {
  ASPECTS_REGIONS,
  CT_HU_REFERENCE,
  ESUR_2025_CONTRAST_EMERGENCY,
  LATEST_GUIDELINE_UPDATES,
  MRI_SIGNAL_MATRIX,
} from '../data/guidelinesData';

export const ToolsView: React.FC = () => {
  const [subTab, setSubTab] = useState<'lung' | 'cad' | 'aspects' | 'updates' | 'matrix'>('lung');

  // Lung-RADS v2026 state
  const [noduleType, setNoduleType] = useState<'solid' | 'part_solid' | 'ggn' | 'juxta' | 'cyst_no_solid' | 'cyst_solid'>('solid');
  const [meanMm, setMeanMm] = useState<number>(8);
  const [solidMm, setSolidMm] = useState<number>(4);
  const [isNewOrGrowing, setIsNewOrGrowing] = useState(false);

  // CAD-RADS 2.0 state
  const [stenosis, setStenosis] = useState<'0' | '1-24' | '25-49' | '50-69' | '70-99' | '100'>('50-69');
  const [leftMain50, setLeftMain50] = useState(false);
  const [threeVessel70, setThreeVessel70] = useState(false);
  const [plaqueBurden, setPlaqueBurden] = useState<'P0' | 'P1' | 'P2' | 'P3' | 'P4'>('P2');
  const [hasHRP, setHasHRP] = useState(false);
  const [hasIschemia, setHasIschemia] = useState<'none' | 'I+' | 'I-'>('none');
  const [hasStent, setHasStent] = useState(false);

  // ASPECTS state
  const [infarcted, setInfarcted] = useState<string[]>([]);

  const lungResult = useMemo(() => {
    const d = Math.round(meanMm); // v2026 whole mm rounding
    const s = Math.round(solidMm);
    let cat = '1';
    let label = '阴性';
    let mgmt = '继续年度低剂量 CT（LDCT）筛查。';
    let color = 'emerald';

    if (noduleType === 'juxta') {
      if (d < 10) {
        cat = '1';
        label = '阴性（v2026 新规下调）';
        mgmt = '典型光滑/三角形/扁平胸膜旁实性结节 <10 mm，即使新发或略增大均归为 1 类，年度 LDCT 随访。';
      } else {
        cat = '3';
        label = '低度可疑恶性';
        mgmt = '超过 10 mm 需 6 个月 LDCT 复查。';
        color = 'amber';
      }
    } else if (noduleType === 'cyst_no_solid') {
      cat = '3';
      label = '低度可疑（v2026 新规）';
      mgmt = '无实性成分多房肺囊肿由 v2022 的 4A 下调为 3 类，建议 6 个月 LDCT 复查（囊壁增厚 ≥2 mm 视为生长）。';
      color = 'amber';
    } else if (noduleType === 'cyst_solid') {
      cat = '4B';
      label = '高度可疑恶性（v2026 新规）';
      mgmt = '合并任何实性成分的非典型肺囊肿升至 4B 类，建议增强 CT、活检或 MDT 多学科会诊。';
      color = 'crimson';
    } else if (noduleType === 'ggn') {
      if (d < 6) {
        cat = '1';
        label = '阴性（v2026 新规）';
        mgmt = '纯磨玻璃结节 <6 mm（基线或新发）降至 1 类，年度 LDCT。';
      } else if (d < 30 && !isNewOrGrowing) {
        cat = '2';
        label = '良性可能大 / 惰性表现';
        mgmt = '纯 GGN 6–29 mm 且无明显增长，年度 LDCT。';
      } else if (d >= 30 && isNewOrGrowing) {
        cat = '4B';
        label = '高度可疑恶性';
        mgmt = '纯 GGN ≥30 mm 且增长（≥2 mm/12月），v2026 归为 4B，建议 MDT 评估。';
        color = 'crimson';
      } else {
        cat = '3';
        label = '低度可疑恶性';
        mgmt = '纯 GGN ≥30 mm（基线）或新发/增长，6 个月 LDCT 复查。';
        color = 'amber';
      }
    } else if (noduleType === 'part_solid') {
      if (s >= 8 || (s >= 6 && isNewOrGrowing)) {
        cat = '4B';
        label = '高度可疑恶性';
        mgmt = '部分实性结节实性成分 ≥8 mm 或生长，高度警惕浸润性腺癌，建议 MDT 会诊。';
        color = 'crimson';
      } else if (s >= 6 || (d >= 6 && isNewOrGrowing)) {
        cat = '4A';
        label = '中度可疑恶性';
        mgmt = '建议 3 个月 LDCT 复查（v2026 已取消 4A 类常规 PET/CT 推荐）。';
        color = 'amber';
      } else if (d >= 6) {
        cat = '3';
        label = '低度可疑恶性';
        mgmt = '总径 ≥6 mm 且实性成分 <6 mm，建议 6 个月 LDCT 复查。';
        color = 'amber';
      } else {
        cat = '2';
        label = '良性可能大 / 惰性表现';
        mgmt = '继续年度 LDCT 筛查。';
      }
    } else {
      // solid
      if (isNewOrGrowing && d >= 8) {
        cat = '4B';
        label = '高度可疑恶性';
        mgmt = '实性结节 ≥8 mm 且 12 月内增大 ≥2 mm，建议 MDT 评估活检或手术。';
        color = 'crimson';
      } else if (d >= 15) {
        cat = '4B';
        label = '高度可疑恶性';
        mgmt = '基线实性结节 ≥15 mm，建议胸部增强 CT/PET-CT/活检或 MDT。';
        color = 'crimson';
      } else if (d >= 8) {
        cat = '4A';
        label = '中度可疑恶性';
        mgmt = '实性结节 8–14 mm，建议 3 个月 LDCT 复查（v2026 取消常规 PET/CT）。';
        color = 'amber';
      } else if (d >= 6) {
        cat = '3';
        label = '低度可疑恶性';
        mgmt = '实性结节 6–7 mm，建议 6 个月 LDCT 复查。';
        color = 'amber';
      } else {
        cat = '2';
        label = '良性可能大 / 惰性表现';
        mgmt = '实性结节 <6 mm，继续年度 LDCT 筛查。';
      }
    }
    return { d, s, cat, label, mgmt, color };
  }, [noduleType, meanMm, solidMm, isNewOrGrowing]);

  const cadResult = useMemo(() => {
    let base = '0';
    let desc = '无冠脉斑块或狭窄';
    let rec = '排查非冠心病胸痛病因。';
    let color = 'emerald';

    if (leftMain50 || threeVessel70) {
      base = '4B';
      desc = leftMain50 ? '左主干狭窄 ≥50%' : '三支主要血管同时重度狭窄 (≥70%)';
      rec = '建议有创冠脉造影（ICA），评估血运重建（PCI/CABG）。';
      color = 'crimson';
    } else if (stenosis === '100') {
      base = '5';
      desc = '至少一支血管完全闭塞 (100%)';
      rec = '结合临床及活力评估，考虑 ICA 或最佳药物治疗。';
      color = 'crimson';
    } else if (stenosis === '70-99') {
      base = '4A';
      desc = '单支或双支重度狭窄 (70%–99%)';
      rec = '建议功能学缺血评估（CT-FFR/负荷试验）或 ICA。';
      color = 'crimson';
    } else if (stenosis === '50-69') {
      base = '3';
      desc = '中度狭窄 (50%–69%)';
      rec = '建议行 CT-FFR 或功能学检查排除显著缺血，强化药物预防。';
      color = 'amber';
    } else if (stenosis === '25-49') {
      base = '2';
      desc = '轻度非阻塞性狭窄 (25%–49%)';
      rec = '非阻塞性病变，加强危险因素控制与二级预防评估。';
    } else if (stenosis === '1-24') {
      base = '1';
      desc = '极轻度斑块或管壁不光整 (1%–24%)';
      rec = '无需进一步冠脉检查，建议预防性生活方式管理。';
    }

    const modifiers: string[] = [];
    if (stenosis !== '0' || plaqueBurden !== 'P0') modifiers.push(plaqueBurden);
    if (hasHRP) modifiers.push('HRP');
    if (hasIschemia !== 'none') modifiers.push(hasIschemia);
    if (hasStent) modifiers.push('S');
    const code = `CAD-RADS ${base}${modifiers.length ? ' / ' + modifiers.join(' / ') : ''}`;
    return { code, desc, rec, color };
  }, [stenosis, leftMain50, threeVessel70, plaqueBurden, hasHRP, hasIschemia, hasStent]);

  const aspectsScore = 10 - infarcted.length;

  const toggleAspects = (code: string) => {
    setInfarcted((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className="page-header" style={{ marginBottom: 4 }}>
        <h1 className="page-title">最新指南与临床工具箱</h1>
        <p className="page-desc">内置 Lung-RADS v2026、CAD-RADS 2.0、ASPECTS、BI-RADS v2025、CT HU/MRI 信号与 ESUR 2025 急救</p>
      </div>

      <div className="chip-strip">
        <button className={`chip ${subTab === 'lung' ? 'active' : ''}`} onClick={() => setSubTab('lung')}>
          <Calculator size={13} /> Lung-RADS v2026
        </button>
        <button className={`chip ${subTab === 'cad' ? 'active' : ''}`} onClick={() => setSubTab('cad')}>
          <Activity size={13} /> CAD-RADS 2.0
        </button>
        <button className={`chip ${subTab === 'aspects' ? 'active' : ''}`} onClick={() => setSubTab('aspects')}>
          <CheckCircle2 size={13} /> ASPECTS 卒中评分
        </button>
        <button className={`chip ${subTab === 'updates' ? 'active' : ''}`} onClick={() => setSubTab('updates')}>
          <Sparkles size={13} /> 2025-2026 指南更新
        </button>
        <button className={`chip ${subTab === 'matrix' ? 'active' : ''}`} onClick={() => setSubTab('matrix')}>
          <FileSpreadsheet size={13} /> HU值 / MRI信号 / 急救
        </button>
      </div>

      {/* Lung-RADS v2026 Calculator */}
      {subTab === 'lung' && (
        <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <div>
              <h3 style={{ margin: 0, fontSize: 16 }}>Lung-RADS® v2026 交互分级助手</h3>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                依据 ACR 2026-11-30 新版：整数毫米取整 · 年增 ≥2 mm 视为生长
              </div>
            </div>
            <span className="guideline-badge">v2026 最新</span>
          </div>

          <div className="form-field">
            <label>结节 / 病变类型</label>
            <select
              className="form-select"
              value={noduleType}
              onChange={(e) => setNoduleType(e.target.value as typeof noduleType)}
            >
              <option value="solid">实性结节 (Solid)</option>
              <option value="part_solid">部分实性结节 (Part-solid)</option>
              <option value="ggn">纯磨玻璃结节 (Pure GGN)</option>
              <option value="juxta">典型光滑/三角/扁平胸膜旁结节</option>
              <option value="cyst_no_solid">多房肺囊肿（无实性成分）</option>
              <option value="cyst_solid">非典型肺囊肿（伴任何实性成分）</option>
            </select>
          </div>

          {noduleType !== 'cyst_no_solid' && noduleType !== 'cyst_solid' && (
            <div style={{ display: 'grid', gridTemplateColumns: noduleType === 'part_solid' ? '1fr 1fr' : '1fr', gap: 10 }}>
              <div className="form-field">
                <label>平均径线（自动四舍五入至整数：{Math.round(meanMm)} mm）</label>
                <input
                  type="number"
                  className="form-input"
                  min={1}
                  max={60}
                  step={0.1}
                  value={meanMm}
                  onChange={(e) => setMeanMm(Number(e.target.value) || 1)}
                />
              </div>
              {noduleType === 'part_solid' && (
                <div className="form-field">
                  <label>实性成分均径（整数：{Math.round(solidMm)} mm）</label>
                  <input
                    type="number"
                    className="form-input"
                    min={0}
                    max={50}
                    step={0.1}
                    value={solidMm}
                    onChange={(e) => setSolidMm(Number(e.target.value) || 0)}
                  />
                </div>
              )}
            </div>
          )}

          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={isNewOrGrowing}
              onChange={(e) => setIsNewOrGrowing(e.target.checked)}
              style={{ width: 17, height: 17, accentColor: 'var(--accent-primary)' }}
            />
            新发结节 或 12 个月内平均径/囊壁厚度增大 <strong>≥ 2 mm</strong>（v2026 生长标准）
          </label>

          <div
            style={{
              padding: 14,
              borderRadius: 14,
              background:
                lungResult.color === 'crimson'
                  ? 'var(--accent-crimson-dim)'
                  : lungResult.color === 'amber'
                  ? 'var(--accent-amber-dim)'
                  : 'var(--accent-emerald-dim)',
              border: `1px solid ${
                lungResult.color === 'crimson'
                  ? 'rgba(239,68,68,0.45)'
                  : lungResult.color === 'amber'
                  ? 'rgba(245,158,11,0.45)'
                  : 'rgba(16,185,129,0.45)'
              }`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 10 }}>
              <div style={{ fontSize: 22, fontWeight: 800, fontFamily: 'var(--font-mono)' }}>
                Lung-RADS {lungResult.cat}
              </div>
              <span style={{ fontSize: 13, fontWeight: 700 }}>{lungResult.label}</span>
            </div>
            <div style={{ marginTop: 6, fontSize: 13, color: 'var(--text-primary)' }}>
              <strong>处置建议：</strong>{lungResult.mgmt}
            </div>
          </div>
          <div className="disclaimer-note">
            注：Lung-RADS 仅适用于肺癌筛查 LDCT；非筛查偶然检出结节请参照 Fleischner Society 2017 指南。本工具为速查教学辅助，复杂情况请核对 ACR 官方完整表格。
          </div>
        </div>
      )}

      {/* CAD-RADS 2.0 Calculator */}
      {subTab === 'cad' && (
        <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <h3 style={{ margin: 0, fontSize: 16 }}>CAD-RADS™ 2.0 冠脉 CTA 分级计算器</h3>
            <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>狭窄百分比 + P1-P4 斑块负荷 + HRP/I/S 修饰符</div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div className="form-field">
              <label>最大管腔狭窄程度</label>
              <select className="form-select" value={stenosis} onChange={(e) => setStenosis(e.target.value as typeof stenosis)}>
                <option value="0">0%（无狭窄）</option>
                <option value="1-24">1%–24%（极轻度）</option>
                <option value="25-49">25%–49%（轻度）</option>
                <option value="50-69">50%–69%（中度）</option>
                <option value="70-99">70%–99%（重度）</option>
                <option value="100">100%（完全闭塞）</option>
              </select>
            </div>
            <div className="form-field">
              <label>整体斑块负荷 (P)</label>
              <select className="form-select" value={plaqueBurden} onChange={(e) => setPlaqueBurden(e.target.value as typeof plaqueBurden)}>
                <option value="P0">P0（无斑块）</option>
                <option value="P1">P1（轻度，CAC 1–100）</option>
                <option value="P2">P2（中度，CAC 101–300）</option>
                <option value="P3">P3（重度，CAC 301–999）</option>
                <option value="P4">P4（广泛，CAC &gt;1000）</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 8, fontSize: 12.8 }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <input type="checkbox" checked={leftMain50} onChange={(e) => setLeftMain50(e.target.checked)} />
              左主干 (LM) 狭窄 ≥50% (直升 4B)
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <input type="checkbox" checked={threeVessel70} onChange={(e) => setThreeVessel70(e.target.checked)} />
              三支主要冠脉均 ≥70% (直升 4B)
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <input type="checkbox" checked={hasHRP} onChange={(e) => setHasHRP(e.target.checked)} />
              高危斑块 (HRP ≥2 项特征)
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <input type="checkbox" checked={hasStent} onChange={(e) => setHasStent(e.target.checked)} />
              存在冠脉支架 (S)
            </label>
          </div>

          <div className="form-field">
            <label>CT-FFR / 负荷灌注缺血修饰符 (I)</label>
            <select className="form-select" value={hasIschemia} onChange={(e) => setHasIschemia(e.target.value as typeof hasIschemia)}>
              <option value="none">未行功能学缺血评估</option>
              <option value="I+">I+（存在显著缺血，如 CT-FFR ≤0.80）</option>
              <option value="I-">I-（无显著缺血，如 CT-FFR &gt;0.80）</option>
            </select>
          </div>

          <div
            style={{
              padding: 14,
              borderRadius: 14,
              background:
                cadResult.color === 'crimson'
                  ? 'var(--accent-crimson-dim)'
                  : cadResult.color === 'amber'
                  ? 'var(--accent-amber-dim)'
                  : 'var(--accent-emerald-dim)',
              border: `1px solid ${
                cadResult.color === 'crimson'
                  ? 'rgba(239,68,68,0.45)'
                  : cadResult.color === 'amber'
                  ? 'rgba(245,158,11,0.45)'
                  : 'rgba(16,185,129,0.45)'
              }`,
            }}
          >
            <div style={{ fontSize: 19, fontWeight: 800, fontFamily: 'var(--font-mono)' }}>{cadResult.code}</div>
            <div style={{ fontSize: 13, fontWeight: 650, marginTop: 4 }}>{cadResult.desc}</div>
            <div style={{ fontSize: 12.6, marginTop: 4, color: 'var(--text-secondary)' }}>{cadResult.rec}</div>
          </div>
        </div>
      )}

      {/* ASPECTS Stroke Scorer */}
      {subTab === 'aspects' && (
        <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
            <div>
              <h3 style={{ margin: 0, fontSize: 16 }}>ASPECTS 急性前循环卒中 10 分评分器</h3>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>点选出现早期缺血低密度（或 DWI 受限）的脑区，每区扣 1 分</div>
            </div>
            <div
              style={{
                padding: '6px 14px',
                borderRadius: 12,
                background: aspectsScore >= 6 ? 'var(--accent-emerald-dim)' : 'var(--accent-crimson-dim)',
                color: aspectsScore >= 6 ? 'var(--accent-emerald)' : 'var(--accent-crimson)',
                fontFamily: 'var(--font-mono)',
                fontSize: 22,
                fontWeight: 800,
              }}
            >
              {aspectsScore}/10
            </div>
          </div>

          <div className="aspects-grid">
            {ASPECTS_REGIONS.map((r) => {
              const active = infarcted.includes(r.code);
              return (
                <button
                  key={r.code}
                  className={`aspects-cell ${active ? 'infarcted' : ''}`}
                  onClick={() => toggleAspects(r.code)}
                >
                  <div className="aspects-code">{r.code}</div>
                  <div className="aspects-name">{r.name}</div>
                  <div style={{ fontSize: 9.5, opacity: 0.7, marginTop: 2 }}>{active ? '已受累 (-1)' : r.group}</div>
                </button>
              );
            })}
          </div>

          <div className={aspectsScore >= 6 ? 'pearl-box' : 'warn-box'}>
            <strong>临床参考（≥6 分为良好机械取栓指征传统门槛）：</strong>
            {aspectsScore === 10
              ? '未见明确早期 MCA 缺血改变（10 分）。'
              : aspectsScore >= 6
              ? `当前 ${aspectsScore} 分（受累：${infarcted.join('、')}），梗死核心尚相对局限，结合时间窗与大血管闭塞积极评估再灌注治疗。`
              : `当前 ${aspectsScore} 分（大面积缺血风险高，受累：${infarcted.join('、')}），传统出血转化风险增加；需结合最新大核心取栓临床试验与 MDT 个体化决策。`}
          </div>
          {infarcted.length > 0 && (
            <button className="btn-secondary" style={{ alignSelf: 'flex-start' }} onClick={() => setInfarcted([])}>
              清空重置为 10 分
            </button>
          )}
        </div>
      )}

      {/* 2025-2026 Latest Updates */}
      {subTab === 'updates' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {LATEST_GUIDELINE_UPDATES.map((g) => (
            <div key={g.id} className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, flexWrap: 'wrap' }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: 15.5 }}>{g.name}</h3>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{g.version} · {g.date} · {g.system}</div>
                </div>
                <span className="guideline-badge">{g.badge}</span>
              </div>
              <ul className="bullet-list">
                {g.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
              {g.comparisonRows && (
                <div className="data-table-wrap" style={{ marginTop: 4 }}>
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>关键条目</th>
                        <th>旧版 (v2022)</th>
                        <th style={{ color: 'var(--accent-primary)' }}>新版 (v2026)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {g.comparisonRows.map((row) => (
                        <tr key={row.item}>
                          <td style={{ fontWeight: 600 }}>{row.item}</td>
                          <td style={{ color: 'var(--text-muted)' }}>{row.oldVal}</td>
                          <td style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>{row.newVal}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* HU / MRI Signal / ESUR 2025 Contrast Emergency */}
      {subTab === 'matrix' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="info-block">
            <h4 style={{ color: 'var(--accent-crimson)' }}>
              <AlertTriangle size={15} /> ESUR 2025 碘对比剂不良反应急救流程
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {ESUR_2025_CONTRAST_EMERGENCY.map((e) => (
                <div
                  key={e.grade}
                  style={{
                    padding: 11,
                    borderRadius: 10,
                    background:
                      e.color === 'crimson'
                        ? 'var(--accent-crimson-dim)'
                        : e.color === 'amber'
                        ? 'var(--accent-amber-dim)'
                        : 'var(--accent-emerald-dim)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <strong>{e.grade}</strong>
                    <span className={e.color === 'crimson' ? 'danger-badge' : 'guideline-badge'}>{e.badge}</span>
                  </div>
                  <div style={{ fontSize: 12.2, color: 'var(--text-secondary)', marginBottom: 3 }}>
                    <strong>常见症状：</strong>{e.symptoms}
                  </div>
                  <div style={{ fontSize: 12.4, color: 'var(--text-primary)' }}>
                    <strong>急救步骤：</strong>{e.action}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="info-block">
            <h4>常用组织 CT 值 (HU) 速查表</h4>
            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>组织 / 病变</th>
                    <th>CT 值 (HU)</th>
                    <th>视觉灰度</th>
                    <th>实用判读提示</th>
                  </tr>
                </thead>
                <tbody>
                  {CT_HU_REFERENCE.map((r) => (
                    <tr key={r.tissue}>
                      <td style={{ fontWeight: 600 }}>{r.tissue}</td>
                      <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-primary)' }}>{r.hu}</td>
                      <td>{r.visual}</td>
                      <td style={{ color: 'var(--text-secondary)' }}>{r.tip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="info-block">
            <h4>MRI 多序列典型信号对比矩阵</h4>
            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>组织 / 时期</th>
                    <th>T1WI</th>
                    <th>T2WI</th>
                    <th>T2-FLAIR</th>
                    <th>DWI</th>
                  </tr>
                </thead>
                <tbody>
                  {MRI_SIGNAL_MATRIX.map((r) => (
                    <tr key={r.tissue}>
                      <td style={{ fontWeight: 600 }}>{r.tissue}</td>
                      <td>{r.t1}</td>
                      <td>{r.t2}</td>
                      <td>{r.flair}</td>
                      <td style={{ color: 'var(--accent-blue)' }}>{r.dwi}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6 }}>
              *注：自由水（脑脊液）在 T2-FLAIR 被压制为低信号，而结合水（肿瘤/炎症/脱髓鞘水肿）呈明亮高信号！
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
