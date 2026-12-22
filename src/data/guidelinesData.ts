export interface GuidelineUpdateCard {
  id: string;
  name: string;
  version: string;
  date: string;
  system: string;
  badge: string;
  highlights: string[];
  comparisonRows?: { item: string; oldVal: string; newVal: string }[];
}

export const LATEST_GUIDELINE_UPDATES: GuidelineUpdateCard[] = [
  {
    id: 'g-lung-rads-2026',
    name: 'ACR Lung-RADS® 肺癌筛查分级系统',
    version: 'v2026 最新正式版',
    date: '2026 年 11 月 30 日发布',
    system: '胸部 / LDCT',
    badge: '重磅更新',
    highlights: [
      '径线测量全面改为四舍五入至整数毫米（取消一位小数，匹配观察者间真实变异度）。',
      '生长定义上调为 12 个月内平均径或非典型囊肿囊壁厚度增大 ≥2 mm（旧版 >1.5 mm）。',
      '分类标签统一改为恶性可疑度描述：0 不确定、2 良性可能大/惰性、3 低度可疑、4A 中度可疑、4B 高度可疑、4X 极高度可疑。',
      '典型叶间裂/胸膜旁光滑实性结节 (<10 mm) 由 2 类降至 1 类（即使新发或略增大）；纯 GGN <6 mm 亦降至 1 类。',
      '无实性成分多房肺囊肿由 4A 降至 3 类（一旦出现任何实性成分即升为 4B）；4A 类取消常规 PET/CT 推荐。',
    ],
    comparisonRows: [
      { item: '结节测量精度', oldVal: '精确至 0.1 mm', newVal: '四舍五入至整数 mm' },
      { item: '结节生长阈值', oldVal: '增大 >1.5 mm', newVal: '12个月内 ≥2 mm' },
      { item: '典型胸膜旁结节 <10mm', oldVal: '2 类', newVal: '1 类（含新发/增大）' },
      { item: '纯 GGN <6mm (基线/新发)', oldVal: '2 类', newVal: '1 类' },
      { item: '多房肺囊肿（无实性成分）', oldVal: '4A 类', newVal: '3 类（有实性升至 4B）' },
    ],
  },
  {
    id: 'g-bi-rads-2025',
    name: 'ACR BI-RADS® 乳腺影像报告与数据系统',
    version: '第 6 版 (v2025)',
    date: '2025 年 12 月发布',
    system: '乳腺 / MG·US·MRI·CEM',
    badge: '12年大改版',
    highlights: [
      '正式将对比增强乳腺 X 线摄影（CEM）独立纳入 BI-RADS 标准化词汇与报告框架。',
      '乳腺 MRI 首次引入 4 类亚分类（4A / 4B / 4C）并与钼靶/超声对齐，新增 T2 信号强度描述词。',
      '超声正式纳入“非肿块性病变（Nonmass lesion）”与病灶周缘回声特征术语。',
      '全面更新数字乳腺断层合成摄影（DBT）钙化及致密型乳腺密度表述规范。',
    ],
  },
  {
    id: 'g-mcdonald-2024',
    name: 'McDonald 多发性硬化诊断标准',
    version: '2024 修订版',
    date: '2025 年 Lancet Neurol 发表',
    system: '中枢神经 / MRI',
    badge: '新生物标志物',
    highlights: [
      '视神经正式作为第 5 个空间多发（DIS）评估部位纳入框架（与脑室旁、皮层/近皮层、幕下、脊髓并列）。',
      '正式引入两大高特异性 SWI/QSM MRI 标志物：中心静脉征（CVS，Select 6 原则）及顺磁性边缘病灶（PRL，≥1 灶）。',
      '脑脊液 Kappa 游离轻链（κ-FLC）与寡克隆区带（OCB）具有同等阳性效力。',
      '满足 DIS + Select 6 CVS+ 组合时，不再强制要求时间多发（DIT）即可早期确诊 MS。',
    ],
  },
  {
    id: 'g-cad-rads-2',
    name: 'SCCT/ACR CAD-RADS™ 2.0',
    version: 'v2.0',
    date: '2022–2026 全球现行标准',
    system: '心血管 / 冠脉 CTA',
    badge: '斑块定量',
    highlights: [
      '在 0–5 级管腔狭窄评分基础上，新增 P1–P4 整体动脉粥样硬化斑块负荷分级（轻/中/重/广泛）。',
      '新增缺血修饰符 I（CT-FFR ≤0.80 记 I+，阴性记 I-），并保留 HRP（高危斑块 ≥2 项特征）、S（支架）、G（桥血管）、E（例外）。',
      '左主干 ≥50% 狭窄或三支主要冠脉 ≥70% 狭窄均直接归为高危 CAD-RADS 4B。',
    ],
  },
];

export const CT_HU_REFERENCE = [
  { tissue: '空气 / 肺泡气', hu: '-1000', visual: '纯黑', tip: '肺窗清晰显示气胸与肺气肿' },
  { tissue: '正常肺实质', hu: '-900 至 -500', visual: '深黑灰', tip: 'GGO 通常高于周围肺实质' },
  { tissue: '脂肪组织', hu: '-120 至 -50', visual: '暗灰黑', tip: '错构瘤、畸胎瘤、肾 AML 核心线索' },
  { tissue: '水 / 脑脊液 / 单纯囊肿', hu: '0 至 +20', visual: '灰黑', tip: 'Bosniak I 类典型密度' },
  { tissue: '蛋白性 / 复杂囊液', hu: '+20 至 +50', visual: '浅灰', tip: '慎防误报实性肿瘤，必测强化差值！' },
  { tissue: '肌肉 / 正常软组织', hu: '+30 至 +55', visual: '中灰', tip: 'CT 增强前后差值 ≥20 HU 支持真强化' },
  { tissue: '正常肝脏实质 (平扫)', hu: '+50 至 +65', visual: '较亮灰', tip: '肝 CT 值比脾脏低 ≥10 HU 提示脂肪肝' },
  { tissue: '新鲜急性出血 / 血块', hu: '+50 至 +80', visual: '明显亮灰', tip: '脑出血/血性心包积液关键指标' },
  { tissue: '骨松质', hu: '+150 至 +400', visual: '灰白', tip: '骨质疏松评估可参考 L1 CT 值' },
  { tissue: '致密皮质骨 / 钙化', hu: '+400 至 +1500+', visual: '极亮白', tip: '骨窗显示最佳，纵隔窗一眼识别结节钙化' },
];

export const MRI_SIGNAL_MATRIX = [
  { tissue: '水 / CSF / 单纯囊肿 / 水肿', t1: '低 (黑)', t2: '高 (亮)', flair: '低* / 水肿高', dwi: '低 (ADC高)' },
  { tissue: '脂肪 / 脂肪瘤 / 亚急性出血晚期', t1: '高 (亮)', t2: '中高 (压脂变黑)', flair: '高', dwi: '低' },
  { tissue: '急性缺血性脑梗死', t1: '等/略低', t2: '渐升 (6h后)', flair: '早期阴性/渐高', dwi: '显著高 (ADC低)' },
  { tissue: '超急性出血 (<24h 氧合Hb)', t1: '等信号', t2: '高信号', flair: '高信号', dwi: '可变' },
  { tissue: '急性出血 (1-3d 去氧Hb)', t1: '等/略低', t2: '明显低 (暗)', flair: '低', dwi: '低 (SWI极低)' },
  { tissue: '亚急性早期 (3-7d 细胞内高铁)', t1: '高 (亮)', t2: '明显低 (暗)', flair: '低', dwi: '低' },
  { tissue: '亚急性晚期 (7-14d 细胞外高铁)', t1: '高 (亮)', t2: '高 (亮)', flair: '高', dwi: '中高' },
  { tissue: '含铁血黄素 / 钙化 / 空气 / 韧带', t1: '极低 (黑)', t2: '极低 (黑)', flair: '极低 (黑)', dwi: '极低 (黑)' },
  { tissue: '高细胞密度肿瘤 / 脓液', t1: '低/等', t2: '中/高', flair: '高', dwi: '显著高 (ADC低)' },
];

export const ESUR_2025_CONTRAST_EMERGENCY = [
  {
    grade: '轻度反应',
    badge: '观察处理',
    color: 'emerald',
    symptoms: '局限性荨麻疹/瘙痒、轻度恶心、一过性潮红、轻微打喷嚏',
    action: '暂停注射观察 30 分钟，保留静脉通路，监测生命体征；症状明显或加重时可给予抗组胺药（如氯苯那敏/西替利嗪）。',
  },
  {
    grade: '中度反应',
    badge: '立即处置',
    color: 'amber',
    symptoms: '全身广泛荨麻疹、轻中度支气管痉挛/喘鸣、声嘶、明显恶心呕吐、心动过缓或轻度低血压',
    action: '立即停止注射并呼叫急救团队！高流量吸氧（6–10 L/min），支气管痉挛予沙丁胺醇雾化；血管迷走性心动过缓伴低血压抬高下肢并快速补液，必要时阿托品。',
  },
  {
    grade: '重度 / 过敏性休克',
    badge: '秒级抢救!',
    color: 'crimson',
    symptoms: '喉头水肿、重度支气管痉挛、收缩压 <90 mmHg 或休克、意识丧失、呼吸心跳骤停',
    action: '立即呼叫抢救车/麻醉科并启动 CPR（如无脉搏）！首选【大腿外侧肌内注射肾上腺素 0.3–0.5 mg（1:1000，成人；每 5 分钟可重复）】！同步高流量吸氧及快速晶体液扩容。',
  },
];

export const ASPECTS_REGIONS = [
  { code: 'C', name: '尾状核头', group: '深部' },
  { code: 'IC', name: '内囊', group: '深部' },
  { code: 'L', name: '豆状核', group: '深部' },
  { code: 'I', name: '岛叶皮层', group: '深部' },
  { code: 'M1', name: 'MCA前皮层', group: '皮层' },
  { code: 'M2', name: 'MCA外侧(岛外)', group: '皮层' },
  { code: 'M3', name: 'MCA后皮层', group: '皮层' },
  { code: 'M4', name: 'M1上方前皮层', group: '高位' },
  { code: 'M5', name: 'M2上方外皮层', group: '高位' },
  { code: 'M6', name: 'M3上方后皮层', group: '高位' },
];
