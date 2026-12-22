import type { ClinicalCase } from '../types';
import { EXTENDED_CASES_A } from './casesExtendedA';
import { EXTENDED_CASES_B } from './casesExtendedB';
import { EXTENDED_CASES_C } from './casesExtendedC';

const BASE_CASES: ClinicalCase[] = [
  {
    id: 'case-cns-stroke',
    code: 'CNS-01',
    title: '急性左侧大脑中动脉 (MCA) 供血区脑梗死',
    subtitle: 'DWI 高信号 · ASPECTS 评分与静脉溶栓时间窗评估',
    system: 'cns',
    modality: 'MRI',
    secondaryModalities: ['CT', 'CTA'],
    difficulty: '基础入门',
    isEmergency: true,
    guidelineTag: 'ASPECTS / DWI-FLAIR',
    guidelineVersion: 'AHA/ASA & 中国急性缺血性卒中指南',
    patientInfo: '男性，67 岁，高血压、房颤病史',
    history: '突发右侧肢体无力伴言语不清 3.5 小时（Last Known Well 3.5 h），NIHSS 评分 14 分。急诊平扫 CT 排除脑出血后立即行急诊 MRI + MRA 评估。',
    technique: '3.0T 急诊卒中快速序列：轴位 DWI (b=1000)、ADC 图、T2-FLAIR、TOF-MRA（总时长约 6 分钟）。',
    media: {
      type: 'image',
      src: './images/brain_stroke_dwi.jpg',
      badgeText: 'DWI 教学示意',
      aspect: 'square',
    },
    orientation: { top: 'A', bottom: 'P', left: 'R', right: 'L' },
    metaLines: {
      tl: 'AX DWI (b=1000)\nACUTE MCA INFARCT',
      tr: 'EMERGENCY STROKE\nASPECTS 7/10',
      bl: 'SL 4.0mm / 3.0T\nADC HYPOTENSE',
      br: 'L-MCA TERRITORY\nDWI BRIGHT',
    },
    lesionOverlay: { x: 71, y: 45, r: 17, label: '急性梗死核心区' },
    hotspots: [
      {
        id: 'cs-1', label: '左侧 MCA 急性梗死灶', en: 'Acute L-MCA infarct (DWI+)', x: 71, y: 45, category: 'lesion',
        description: '左侧岛叶及额颞叶皮层/皮层下见大片楔形显著高信号，相应 ADC 图明显低信号（弥散受限）。',
        beginnerTip: '记住标准影像方向：**屏幕右侧是患者左侧**！左侧脑梗死 → 引起右侧偏瘫（对侧支配）。',
        relations: '累及岛叶（I）及 MCA 皮层区（M2/M5），基底节区（C/L/IC）相对保留。',
        bestWindowOrSeq: 'DWI (b=1000) + ADC 必须成对判读，以防 T2 穿透效应假阳性！',
      },
      {
        id: 'cs-2', label: '正常右侧岛叶对照', en: 'Normal right insular cortex', x: 29, y: 45, category: 'parenchyma',
        description: '对侧岛叶皮层信号均匀正常，灰白质边界清晰，脑沟自然存在。',
        beginnerTip: '读脑片的第一动作永远是“左右对称对比”！',
        relations: '与患侧对比可快速确认脑沟变浅与皮层肿胀。',
        bestWindowOrSeq: 'T2-FLAIR / 平扫 CT 脑窗。',
      },
    ],
    keyFindings: [
      '左侧大脑中动脉供血区（岛叶、额下回、颞叶外侧皮层及皮层下白质）见大片境界较清的 DWI 显著高信号，伴相应 ADC 明显低信号（细胞毒性水肿）。',
      '局部脑沟略变浅，中线结构尚居中，无明显占位效应及出血转化征象。',
      '参考脑卒中快速评估：需同步观察 FLAIR 是否尚无明显高信号（DWI-FLAIR 错配提示发病常 <4.5 h，支持醒后卒中溶栓决策！）。',
    ],
    imagingMetrics: [
      { label: 'ASPECTS 评分', value: '7 / 10 分' },
      { label: 'DWI/FLAIR', value: '错配评估中' },
      { label: '出血转化', value: '无（SWI 阴性）' },
      { label: '责任血管', value: '左 MCA M1/M2' },
    ],
    diagnosis: '急性左侧大脑中动脉（MCA）供血区大面积脑梗死',
    diagnosticCriteria: '发病 1–6 小时细胞毒性水肿致水分子弥散受限：DWI 高信号 + ADC 低信号为急性脑梗死最敏感（>95%）的诊断标准。',
    beginnerWalkthrough: {
      firstLook: '一眼锁定画面右侧（患者左侧）沿大脑外侧裂表面呈“亮白脑回样”的高信号区域！',
      whySequence: '发病早期平扫 CT 常完全正常（仅排除出血）；DWI 在发病数分钟至 30 分钟即可“点亮”缺血核心！',
      mnemonic: '卒中“三件套”：CT 排出血 → DWI 抓核心 → CTA/MRA 找闭塞血管。',
    },
    seniorInsights: {
      traps: '必须对照 **ADC 图**！若 DWI 亮而 ADC 也亮（或等信号），那是“T2 穿透效应”（常见于亚急性/慢性梗死灶或蛛网膜囊肿），切勿误诊超急性梗死！',
      molecularOrPath: 'Na⁺/K⁺-ATP 酶泵衰竭导致细胞外水进入细胞内（细胞毒性水肿），细胞间隙变窄限制水分子布朗运动。',
      management: '发病 <4.5 h 无禁忌证立即启动静脉溶栓（阿替普酶/替奈普酶）；若合并大血管闭塞（ICA/M1），即便超出 6 h，只要灌注成像（CTP/PWI）提示核心小、半暗带大（DAWN/DEFUSE-3 标准），仍应评估 24 h 内急诊机械取栓！',
    },
    reportTemplate: `【检查名称】急诊头颅 MRI 平扫 + DWI + MRA
【影像所见】
左侧额颞叶、岛叶皮层及皮层下见片状 DWI 高信号影，相应 ADC 图呈低信号，范围累及左侧大脑中动脉（MCA）供血区，初步 ASPECTS 评分约 7 分。局部脑沟略变浅。FLAIR 序列病灶呈轻度/尚无明显高信号（提示 DWI-FLAIR 错配）。双侧侧脑室对称，中线结构居中。SWI 未见明显低信号出血转化灶。
【影像诊断】
1. 左侧大脑中动脉供血区急性脑梗死（ASPECTS 7 分），建议结合临床发病时间窗及 CTA/MRA 评估急诊再灌注治疗指征。
2. 颅内未见明显出血征象。`,
    differentials: [
      { disease: '脑炎 / 单纯疱疹病毒性脑炎', keyFeature: '颞叶内侧/海马/岛叶受累', differentiation: '常双侧不对称分布，不严格按动脉供血区走形，伴发热及癫痫' },
      { disease: '癫痫持续状态后改变', keyFeature: '局部皮层 DWI 高信号', differentiation: '无明确动脉供血区边界，ADC 常仅轻度下降，随访数日可完全逆转' },
      { disease: '线粒体脑肌病 (MELAS)', keyFeature: '青少年卒中样发作', differentiation: '病灶常跨血管供血区游走，MRS 可见显著乳酸峰（1.33 ppm）' },
    ],
    linkedSignIds: ['sign-hyperdense-mca'],
    quizQuestion: {
      stem: '该患者急诊 DWI 上左额颞叶皮层呈显著高信号，判定为“真性弥散受限（急性细胞毒性水肿）”的必备对照表现是？',
      options: ['T1WI 呈明显高信号', '相应区域 ADC 图呈明显低信号', 'FLAIR 上脑脊液呈高信号', '增强扫描呈环形均匀强化'],
      answerIndex: 1,
      explanation: 'DWI 高信号必须结合 ADC 低信号才能确认真性弥散受限，避免把“T2 穿透效应”误诊为超急性脑梗死。',
    },
  },
  {
    id: 'case-cns-ms',
    code: 'CNS-02',
    title: '多发性硬化 (MS) · 2024 McDonald 标准解读',
    subtitle: 'Dawson 手指 · 中心静脉征 (CVS) · 顺磁性边缘病灶 (PRL)',
    system: 'cns',
    modality: 'MRI',
    difficulty: '主治进阶',
    guidelineTag: '2024 McDonald',
    guidelineVersion: 'Lancet Neurol 2025 发布修订版',
    patientInfo: '女性，29 岁，急性右侧视神经炎伴既往左手指麻木',
    history: '视力下降 1 周伴眼球转动痛，无发热。脑脊液检查提示寡克隆区带（OCB）阳性及 κ-FLC 指数升高。',
    technique: '3.0T MS 专用方案：3D 矢状位/轴位 T2-FLAIR、T1WI+C 增强、高分辨磁敏感成像（SWI / QSM）。',
    media: {
      type: 'image',
      src: './images/brain_mri_axial.jpg',
      badgeText: 'MRI 参考图层',
      aspect: 'square',
    },
    orientation: { top: 'A', bottom: 'P', left: 'R', right: 'L' },
    metaLines: {
      tl: 'AX BRAIN FLAIR/SWI\n3.0T MS PROTOCOL',
      tr: '2024 MCDONALD\nCVS + PRL + K-FLC',
      bl: 'SELECT 6 RULE\n≥1 PRL SPECIFIC',
      br: 'CSF OCB / κ-FLC (+)\nNO DIT REQUIRED',
    },
    hotspots: [
      {
        id: 'ms-1', label: '侧脑室旁白质区（高发灶）', en: 'Periventricular Dawson fingers', x: 42, y: 37, category: 'lesion',
        description: 'MS 典型病灶紧贴侧脑室壁，长轴垂直于脑室壁（沿髓静脉走形），称“Dawson 手指征”。',
        beginnerTip: '记住 MS 空间播散（DIS）经典部位：脑室旁、皮层/近皮层、幕下、脊髓 + 2024 新增视神经！',
        relations: '若在 SWI 见病灶中央一根穿行低信号细线，即为高特异性“中心静脉征（CVS）”。',
        bestWindowOrSeq: '3D 矢状位 FLAIR + SWI（评估 Select 6 与 PRL）。',
      },
      {
        id: 'ms-2', label: '胼胝体-透明隔交界区', en: 'Callososeptal interface', x: 50, y: 29, category: 'nerve',
        description: '胼胝体下缘累及区域是 MS 高度特征性部位，区别于老年脑小血管病。',
        beginnerTip: '矢状位 FLAIR 是发现胼胝体下缘病灶的“神视角”。',
        relations: '需与 NMOSD 宽大融合成片“拱桥样”胼胝体压部病灶鉴别。',
        bestWindowOrSeq: '3D 矢状位 T2-FLAIR。',
      },
    ],
    keyFindings: [
      '2024 修订版 McDonald 标准（2025 年发表于 *Lancet Neurology*）正式将 **视神经** 纳入空间多发（DIS）评估部位（共 5 大解剖部位）。',
      '正式引入两大高特异性 MRI 生物标志物：**中心静脉征（CVS，Select 6 原则）** 与 **顺磁性边缘病灶（PRL，≥1 个即阳性）**。',
      '脑脊液 **Kappa 游离轻链（κ-FLC）** 与 OCB 具有同等诊断效力；在满足特定标志物组合时，**不再强制要求时间多发（DIT）**！',
    ],
    imagingMetrics: [
      { label: 'CVS 阈值', value: 'Select 6（≥6灶）' },
      { label: 'PRL 阈值', value: '≥1 灶（慢性活动）' },
      { label: '脑脊液标志物', value: 'OCB 或 κ-FLC (+)' },
      { label: 'DIS 新部位', value: '纳入视神经（5选2）' },
    ],
    diagnosis: '复发缓解型多发性硬化（RRMS）· 2024 McDonald 诊断框架示范',
    diagnosticCriteria: '典型临床发作 + 满足 DIS（≥2 个典型部位）+ Select 6 CVS+ 即可确诊 MS；或仅 1 个部位 + ≥1 PRL + CSF(+)/DIT 亦可确诊！',
    beginnerWalkthrough: {
      firstLook: '本病例使用基底节 MRI 正常解剖作为定位底图，重点记忆“**贴室壁、穿静脉、带铁环**”三大 MS 视觉锚点。',
      whySequence: '传统仅看 T2-FLAIR 极易与偏头痛或小血管缺血混淆；加扫 **SWI/QSM** 能一眼揪出血管周围脱髓鞘真相（CVS）。',
      mnemonic: '2024 MS 新三宝：CVS（静脉穿心）、PRL（铁环绕边）、κ-FLC（轻链比肩寡克隆）。',
    },
    seniorInsights: {
      traps: 'PRL 阳性代表“慢性活动性/冒烟病灶（Smoldering lesion）”，往往与更高残疾进展风险及脑萎缩相关，报告中应单独量化计数！',
      molecularOrPath: '脱髓鞘以中央微小静脉为中心向周围放射（CVS）；边缘含铁离子激活小胶质细胞在 SWI 相位图产生顺磁性低信号环（PRL）。',
      management: '排除 NMOSD（AQP4-IgG）、MOGAD 后尽早启动高效疾病修饰治疗（DMT）；不常规盲目使用大剂量皮质激素长期维持。',
    },
    reportTemplate: `【检查名称】头颅 MRI 3.0T（含 3D FLAIR、增强 T1WI 及 SWI/QSM）
【影像要点示范（2024 McDonald 标准）】
1. 解剖部位分布（DIS）：脑室旁 [+] / 近皮层或皮层 [+] / 幕下 [-] / 视神经 [+] / 脊髓 [-]。
2. 活动性病灶：T1WI 增强扫描提示结节状/开环状强化 [±] 个。
3. 2024 新生物标志物：SWI 评估中心静脉征（CVS）阳性病灶数 [≥6 个 / <10 灶中占比 >50%]（Select 6 阳性/阴性）；顺磁性边缘病灶（PRL）共 [≥1] 个。
【印象】
结合典型临床发作及脑脊液 OCB/κ-FLC 结果，影像表现符合 2024 修订版 McDonald 多发性硬化诊断标准。`,
    differentials: [
      { disease: '脑小血管病 / 腔隙性缺血', keyFeature: '深部白质散在点片灶', differentiation: '缺乏 Dawson 手指、CVS 阳性率极低（常 <35%），无 PRL' },
      { disease: 'NMOSD（视神经脊髓炎谱系）', keyFeature: '长节段横贯性脊髓炎（≥3椎体）', differentiation: '常累及最后区/脑干背侧，AQP4-IgG 阳性，几乎无 CVS' },
      { disease: 'MOGAD（MOG抗体相关病）', keyFeature: '双侧长段视神经前部受累', differentiation: '皮层脑炎样改变/绒毛状不清病灶，随访病灶消退明显' },
    ],
    linkedSignIds: ['sign-cvs', 'sign-prl'],
    quizQuestion: {
      stem: '根据 2024 修订版 McDonald 多发性硬化诊断标准，以下哪项属于正式新增的磁敏感（SWI/QSM）高特异性影像标志物？',
      options: ['脑白质钙化斑点', '中心静脉征（CVS）与顺磁性边缘病灶（PRL）', '空蝶鞍征', '双侧豆状核对称性高信号'],
      answerIndex: 1,
      explanation: '2024 McDonald 标准正式纳入中心静脉征（CVS，Select 6 原则）和顺磁性边缘病灶（PRL，≥1 灶），显著提高 MS 诊断特异性。',
    },
  },
  {
    id: 'case-chest-ggn',
    code: 'CHEST-01',
    title: '右肺上叶部分实性结节（早期肺腺癌）',
    subtitle: 'Lung-RADS v2026 新规 · 整数毫米测量与生长阈值',
    system: 'chest',
    modality: 'CT',
    difficulty: '基础入门',
    guidelineTag: 'Lung-RADS v2026',
    guidelineVersion: 'ACR 2026年11月30日最新正式版',
    patientInfo: '女性，54 岁，无吸烟史，体检 LDCT 发现',
    history: '低剂量螺旋 CT（LDCT）年度肺癌筛查检出右肺上叶外带亚实性结节，较 12 个月前旧片总径增大 2 mm，实性核心显现。',
    technique: '薄层胸部 HRCT（1.0 mm 肺算法重建），轴位/冠状位/矢状位多平面重组（MPR）同步测量。',
    media: {
      type: 'image',
      src: './images/chest_ct_lung.jpg',
      badgeText: 'HRCT 教学示意',
      aspect: 'square',
    },
    orientation: { top: 'A', bottom: 'P', left: 'R', right: 'L' },
    metaLines: {
      tl: 'AX CHEST HRCT\n1.0mm THIN SLICE',
      tr: 'LUNG-RADS v2026\nCAT 4B · HIGH SUSP',
      bl: 'WHOLE-MM RULE\nGROWTH ≥ 2mm / 12m',
      br: 'RUL PSN 16mm\nSOLID 7mm',
    },
    lesionOverlay: { x: 19, y: 47, r: 9, label: '部分实性结节' },
    hotspots: [
      {
        id: 'cg-1', label: '右肺上叶部分实性结节', en: 'Part-solid nodule (RUL)', x: 19, y: 47, category: 'lesion',
        description: '外带胸膜下可见总均径约 16 mm 磨玻璃结节，中央含 7 mm 实性成分，边缘呈轻度分叶及毛刺。',
        beginnerTip: '“荷包蛋征”：外圈淡白磨玻璃是“蛋清”，中间致密亮白核心是“蛋黄”——蛋黄越大越危险！',
        relations: '紧邻右外侧胸膜，请用上方 W/L 工具切换“纵隔窗”观察实性核心！',
        bestWindowOrSeq: '薄层肺窗测总径 + 纵隔窗/低窗位测实性径。',
      },
      {
        id: 'cg-2', label: '右肺门钙化淋巴结', en: 'Calcified hilar lymph node', x: 43, y: 43, category: 'bone',
        description: '肺门前缘高密度爆米花/斑块样钙化影，提示陈旧性肉芽肿炎症（良性）。',
        beginnerTip: '白得像骨头一样亮的淋巴结通常是陈旧结核/炎症留下的“老疤痕”。',
        relations: '勿与肿瘤淋巴结转移混淆。',
        bestWindowOrSeq: '纵隔窗。',
      },
    ],
    keyFindings: [
      '右肺上叶外带可见一混合密度（部分实性）结节（PSN），边缘略分叶、可见微细毛刺及相邻小血管穿行。',
      '依据 **Lung-RADS v2026** 测量新规：长短径四舍五入至**整数毫米**，均值约 16 mm，实性成分均径约 7 mm。',
      '较 12 个月前增大 **≥2 mm**（v2026 新生长定义，取代旧版 >1.5 mm），符合 **Lung-RADS 4B（高度可疑恶性）**，建议多学科会诊（MDT）评估手术或穿刺活检！',
    ],
    imagingMetrics: [
      { label: '结节类型', value: '部分实性 (PSN)' },
      { label: '总均径 (整数)', value: '16 mm' },
      { label: '实性径 (整数)', value: '7 mm' },
      { label: 'v2026 分类', value: '4B（高度可疑）' },
    ],
    diagnosis: '右肺上叶浸润前/早期肺腺癌可能大（Lung-RADS v2026 4B 类）',
    diagnosticCriteria: 'ACR Lung-RADS v2026（2026-11-30）：整数毫米报径线；生长定义 ≥2 mm/12月；类别标签全面改为恶性可疑程度描述。',
    beginnerWalkthrough: {
      firstLook: '顺着胸膜外带一圈扫描，很快就能在画面左侧（患者右肺）发现这团“云絮裹核心”的异常结节！',
      whySequence: '普通厚层（5 mm）极易漏掉或低估磨玻璃成分；必须用 **≤1.0–1.25 mm 薄层**才能准确看清实性占比与血管关系。',
      mnemonic: 'Lung-RADS v2026 必记“**2 与 整数**”：整数报径线，年涨 **≥2 mm** 才算真生长！',
    },
    seniorInsights: {
      traps: '① v2026 已将典型叶间裂旁/胸膜旁光滑实性结节 (<10 mm) 由 2 类降至 **1 类（即使新发或略增大）**；② 纯 GGN <6 mm 降至 **1 类**；③ **4A 类已取消常规 PET/CT 推荐**（因惰性腺癌常假阴性）！',
      molecularOrPath: '磨玻璃（GGO）对应肺泡壁贴壁样生长（Lepidic pattern）；实性成分增大高度相关浸润性成分（腺泡/乳头/微乳头/实体型）。',
      management: '若怀疑一过性感染，可在 1–3 个月复查；持续存在且实性成分 ≥6 mm 或呈 ≥2 mm 生长，建议胸外科/呼吸科 MDT 讨论行亚肺叶切除（肺段/楔形）及基因检测（EGFR/ALK 等）。',
    },
    reportTemplate: `【检查名称】胸部薄层低剂量 CT 筛查（1.0 mm 重建）
【影像所见】
右肺上叶外带胸膜下见一混合密度（部分实性）结节，总均径约 16 mm（实性成分均径约 7 mm，整数毫米报告），边缘轻度分叶并见短毛刺，临近小血管向病灶牵拉。较 12 个月前对比总径增大 2 mm（符合生长标准）。右肺门可见一枚陈旧性钙化淋巴结。气管及主要支气管通畅，未见胸腔积液。
【印象与建议】
右肺上叶外带部分实性结节，较前生长，高度警惕早期肺腺癌。
分类：ACR Lung-RADS v2026 — 4B 类（高度可疑恶性）。
建议：启动多学科会诊（MDT）进一步评估有创活检或胸腔镜切除方案。`,
    differentials: [
      { disease: '局限性炎症 / 机化性肺炎灶', keyFeature: '急性渗出模糊晕', differentiation: '短期（1–3个月）抗炎/随访常明显吸收缩小或密度变淡' },
      { disease: '不典型腺瘤样增生 (AAH)', keyFeature: '纯磨玻璃 ≤5–6 mm', differentiation: '无实性成分，密度低均匀，极少快速增长' },
      { disease: '肺内淋巴结 (PFN)', keyFeature: '三角形/扁平光滑', differentiation: '紧贴叶间裂或胸膜且无毛刺牵拉，v2026 归为 1 类' },
    ],
    linkedSignIds: ['sign-halo', 'sign-atypical-cyst'],
    quizQuestion: {
      stem: '根据 2026 年 11 月发布的 ACR Lung-RADS v2026 最新标准，以下关于肺结节测量与生长定义的说法哪项正确？',
      options: ['保留一位小数，增大 >1.5 mm 为生长', '四舍五入至整数毫米，12 个月内增大 ≥2 mm 为生长', '只测长径，增大 ≥5 mm 为生长', '4A 类常规首选 PET/CT 作为一线检查'],
      answerIndex: 1,
      explanation: 'Lung-RADS v2026 重大变革：径线四舍五入至整数毫米，生长阈值由 >1.5 mm 提高至 ≥2 mm/12月（含囊壁厚度），减少观察者间测量误差。',
    },
  },
  {
    id: 'case-chest-pe',
    code: 'CHEST-02',
    title: '急性骑跨型 / 双侧肺动脉主干栓塞',
    subtitle: 'CTPA 急诊危急值 · 轨道征与右心室负荷评估',
    system: 'chest',
    modality: 'CTA',
    difficulty: '基础入门',
    isEmergency: true,
    guidelineTag: 'PE-RADS 2026 / ESC',
    guidelineVersion: 'ESC 急性肺栓塞管理指南 & CTPA 规范',
    patientInfo: '男性，58 岁，骨科大手术卧床 10 天后',
    history: '突发剧烈胸闷、呼吸困难伴晕厥 1 小时，SpO₂ 86%，D-二聚体显著升高（12.8 mg/L），心动过速 122 次/分。',
    technique: '急诊 CT 肺动脉血管造影（CTPA）：ROI 置于肺动脉主干触发（阈值 100–120 HU），纵隔窗及专用 PE 宽窗（W700/L100）判读。',
    media: {
      type: 'image',
      src: './images/chest_ctpa_pe.jpg',
      badgeText: 'CTPA 教学示意',
      aspect: 'square',
    },
    orientation: { top: 'A', bottom: 'P', left: 'R', right: 'L' },
    metaLines: {
      tl: 'AX CTPA PULMONARY\nBOLUS TRACKING MPA',
      tr: 'CRITICAL VALUE!\nSADDLE / BILAT PE',
      bl: 'SL 0.75mm / 100kVp\nW 700 / L 100 PE WIN',
      br: 'CHECK RV/LV RATIO\n> 1.0 = STRAIN',
    },
    lesionOverlay: { x: 46, y: 45, r: 14, label: '骑跨充盈缺损' },
    hotspots: [
      {
        id: 'pe-1', label: '右肺动脉长条充盈缺损', en: 'Intraluminal filling defect', x: 45, y: 46, category: 'lesion',
        description: '高亮对比剂充填的右肺动脉主干中央可见大片灰暗低密度条带状血栓（轨道征），延及分叉处。',
        beginnerTip: '正常血管应该亮白均匀！中间塞了一条“灰黑色腊肠”就是急性血栓。',
        relations: '累及双侧肺动脉主干分叉部，血流严重受阻。',
        bestWindowOrSeq: '建议调宽窗位至“PE 专用窗（W700 / L100）”，防止过亮对比剂淹没小血栓！',
      },
      {
        id: 'pe-2', label: '上腔静脉 (SVC) 高密度造影剂', en: 'Superior vena cava', x: 42, y: 40, category: 'vessel',
        description: '对比剂注入侧（右上肢）上腔静脉内极高密度，易产生放射状线束硬化伪影。',
        beginnerTip: '那个亮得发白刺眼的小圆点是对比剂正流进心脏的通道。',
        relations: '注意不要把 SVC 线束伪影误报为右肺动脉血栓！',
        bestWindowOrSeq: '多平面 MPR 核实伪影与真血栓。',
      },
      {
        id: 'pe-3', label: '左肺动脉分支充盈缺损', en: 'Left PA thrombus', x: 64, y: 48, category: 'lesion',
        description: '左侧肺动脉分叉及叶级分支亦见明显低密度血栓截断。',
        beginnerTip: '别忘了看另一侧！急诊读片必须从主干一路追到亚段支。',
        relations: '常伴下肺外周楔形肺梗死（Hampton 驼峰）。',
        bestWindowOrSeq: 'CTPA 轴位 + 冠状位 MPR。',
      },
    ],
    keyFindings: [
      '左右肺动脉主干及分叉处见大片中央低密度充盈缺损，呈典型“双轨征/骑跨型肺栓塞”表现。',
      '急诊必评右心负荷指标：向下翻至四腔心层面测量 **RV/LV 直径比值**（正常 <0.9；≥1.0 提示右心室劳损）、室间隔是否左移变平或反弓、下腔静脉是否可见对比剂反流！',
      '报告需同时排除肺外周楔形实变（肺梗死）、胸腔积液及其他胸痛病因。',
    ],
    imagingMetrics: [
      { label: '栓塞部位', value: '双肺动脉主干/分叉' },
      { label: '典型征象', value: '轨道征 / 骑跨缺损' },
      { label: '必报指标', value: 'RV/LV 比值' },
      { label: '危急级别', value: '极高危 · 立即电话报!' },
    ],
    diagnosis: '急性骑跨型及双侧肺动脉主干栓塞（APE）',
    diagnosticCriteria: 'CTPA 血管腔内直接见到被对比剂包绕或呈锐角贴壁的低密度充盈缺损（特异性 >95%）。',
    beginnerWalkthrough: {
      firstLook: '盯住肺动脉主干分叉出的左右“两条大腿”，正常应该通体雪白，灰暗块影就是致命血栓！',
      whySequence: '普通 CT 平扫基本看不见血栓；必须精准把握 **肺动脉达峰时相**（比主动脉 CTA 更早约 5–8 秒）！',
      mnemonic: 'PE 报告三必答：到哪一级（主干/叶/段）、右心累不累（RV/LV）、肺里梗没梗（Hampton 驼峰）。',
    },
    seniorInsights: {
      traps: '三大常见“假血栓”陷阱：① 上腔静脉造影剂线束伪影；② 呼吸运动伪影；③ **层流混合不均（Flow artifact）**——尤其是造影剂过早/过晚注入时，需结合冠状/矢状位连续追踪鉴别！',
      molecularOrPath: '急性血栓多源于下肢深静脉（DVT），栓塞后急剧增加肺血管阻力引发急性肺动脉高压及右心衰竭。',
      management: '属最高等级放射科**危急值**，第一时间电话直通临床！立即启动抗凝/全身溶栓或导管定向溶栓（CDT）/取栓评估。',
    },
    reportTemplate: `【检查名称】急诊 CT 肺动脉血管造影（CTPA）
【危急值提示】已于 [时间] 电话通知主管医师。
【影像所见】
肺动脉主干分叉处及双侧肺动脉主干、叶动脉腔内见大片条片状低密度充盈缺损，呈中央性/骑跨分布（典型急性血栓表现）。
右心负荷评估：四腔心层面右心室/左心室（RV/LV）最大横径比约为 [数值]，室间隔 [居中/轻度左偏]，下腔静脉对比剂反流 [有/无]。
双肺实质 [未见/见] 外周楔形实变影。主动脉未见夹层征象。
【影像诊断】
急性骑跨型及双侧肺动脉栓塞（累及主干及叶间动脉），请立即结合血流动力学评估溶栓/抗凝治疗。`,
    differentials: [
      { disease: '慢性血栓栓塞性肺高压 (CTEPH)', keyFeature: '偏心贴壁/管壁钙化/蹼状', differentiation: '管腔变细闭塞、支气管动脉扩张、肺实质呈马赛克灌注' },
      { disease: '肺动脉肉瘤（罕见）', keyFeature: '膨胀性充满主干', differentiation: '延迟增强可见内部轻中度强化、PET/CT 高代谢，抗凝无效' },
      { disease: '造影剂层流伪影', keyFeature: '模糊边缘/双期消失', differentiation: '常见于主干或下肺静脉（非动脉！），跟踪血管来源即可排除' },
    ],
    linkedSignIds: ['sign-polo-mint'],
    quizQuestion: {
      stem: '阅读 CTPA 诊断急性肺栓塞时，下列哪一项指标最能客观提示存在右心室负荷过重（急性右心劳损）？',
      options: ['气管隆突夹角 >90°', '四腔心层面 RV/LV 直径比 ≥ 1.0', '右肺门见一枚钙化淋巴结', '左膈下见正常胃泡'],
      answerIndex: 1,
      explanation: '四腔心层面 RV/LV ≥ 0.9–1.0（尤其伴室间隔平直/左弓及 IVC 造影剂反流）提示急性右心负荷过重，直接关联中高危预后分层。',
    },
  },
  {
    id: 'case-chest-dissection',
    code: 'VASC-01',
    title: 'Stanford A 型急性主动脉夹层',
    subtitle: '主动脉全长 CTA · 撕裂内膜瓣与真假腔鉴别',
    system: 'vascular',
    modality: 'CTA',
    secondaryModalities: ['CT'],
    difficulty: '住院医师',
    isEmergency: true,
    guidelineTag: 'Stanford / ACC-AHA',
    guidelineVersion: 'ACC/AHA 主动脉疾病指南 & 急诊规范',
    patientInfo: '男性，52 岁，长期未控制高血压',
    history: '突发前胸及后背“撕裂样”剧痛 2 小时，双上肢血压差 38 mmHg，心电图无明显 ST 段抬高。',
    technique: '急诊先行平扫（排查壁内血肿 IMH），再行 ECG 门控全主动脉 CTA（涵盖颈部血管至双侧股动脉）。',
    media: {
      type: 'image',
      src: './images/aorta_cta_dissection.jpg',
      badgeText: 'CTA MPR 教学示意',
      aspect: 'portrait',
    },
    orientation: { top: 'SUP', bottom: 'INF', left: 'A', right: 'P' },
    metaLines: {
      tl: 'AORTA CTA SAG-OBL\nECG-GATED HIGH PITCH',
      tr: 'CRITICAL VALUE!\nSTANFORD TYPE A',
      bl: 'INVOLVES ASCENDING\nROOT TO DESCENDING',
      br: 'CHECK CORONARIES\n& VISCERAL BRANCHES',
    },
    lesionOverlay: { x: 38, y: 40, r: 12, label: '升主动脉内膜瓣' },
    hotspots: [
      {
        id: 'ad-1', label: '升主动脉撕裂内膜片', en: 'Ascending intimal flap', x: 38, y: 40, category: 'lesion',
        description: '内膜瓣起自升主动脉根部并贯穿弓部与降主动脉，将升主动脉一分为二——确诊 Stanford A 型。',
        beginnerTip: '只要看到“拐杖”前面那根升主动脉里多出了一条黑线，就是刻不容缓的外科急诊！',
        relations: '须高度警惕逆行撕裂累及右冠脉开口、主动脉瓣关闭不全及心包积血填塞。',
        bestWindowOrSeq: 'ECG 门控主动脉 CTA。',
      },
      {
        id: 'ad-2', label: '弓上分支受累评估', en: 'Arch branches', x: 46, y: 20, category: 'vessel',
        description: '逐支检查头臂干、左颈总及左锁骨下动脉起自真腔抑或假腔，解释双上肢压差与神经症状。',
        beginnerTip: '从上到下把 3 根“烟囱”逐一清点一遍。',
        relations: '累及颈动脉可致急性卒中，绝不能漏报！',
        bestWindowOrSeq: 'CTA 冠状位 + 矢状斜位。',
      },
    ],
    keyFindings: [
      '升主动脉、主动脉弓及胸降主动脉全程可见撕裂的内膜瓣，分隔真腔与假腔（**Stanford A 型 / DeBakey I 型**）。',
      '真假腔鉴别要点：假腔常呈“喙征/蜘蛛网征”、管径更大、造影剂充填略迟或伴附壁血栓。',
      '结构化必报清单：原发破口位置、主动脉根部最大径、心包/胸腔积血、冠状动脉开口及腹腔干/SMA/双肾动脉供血来源。',
    ],
    imagingMetrics: [
      { label: 'Stanford 分型', value: 'A 型（累及升主）' },
      { label: 'DeBakey 分型', value: 'I 型（升+弓+降）' },
      { label: '首选方案', value: '急诊外科人工血管置换' },
      { label: '危急级别', value: '极高危 · 秒级通知!' },
    ],
    diagnosis: '急性 Stanford A 型（DeBakey I 型）主动脉夹层',
    diagnosticCriteria: '凡撕裂累及升主动脉者均归为 Stanford A 型（无论破口在何处）；未累及升主动脉仅在左锁骨下动脉以远者为 B 型。',
    beginnerWalkthrough: {
      firstLook: '顺着整根主动脉从心脏出口一路摸到肚子，升主动脉里那根纤细黑线是绝对铁证！',
      whySequence: '普通 CT 平扫看不了真假腔破口；非门控扫描在主动脉根部极易出现双影搏动伪影——**ECG 门控**是防误诊神器！',
      mnemonic: '分型口诀：“**沾升就是 A**”（死亡率每小时增加 1%–2%！）。',
    },
    seniorInsights: {
      traps: '① 切记勿漏扫**平扫期**，否则会漏诊壁内血肿（IMH，高密度新月征）；② 心包积液在 A 型夹层中 CT 值常 >30 HU（血性心包填塞，极危急！）。',
      molecularOrPath: '主动脉中膜弹性纤维囊性变性在高血压剪切力下发生内膜撕裂，血流高压冲击剥离中膜形成假腔。',
      management: '立即电话报危急值！严密控压控心率（β受体阻滞剂目标 HR 60 bpm、SBP 100–120 mmHg），迅速联系心外科急诊手术（A 型禁忌单纯支架覆盖！）。',
    },
    reportTemplate: `【检查名称】急诊全主动脉平扫 + ECG 门控 CTA
【危急值提示】已于 [时间] 电话直报急诊/心外科医师。
【影像所见】
主动脉平扫未见/见壁内高密度血肿。增强 CTA 示自升主动脉根部、主动脉弓至胸腹主动脉全长可见线状低密度内膜瓣影，管腔呈真、假双腔改变。升主动脉最大径约 [数值] mm，真腔位于 [内弯侧/前内]，较窄、强化显著；假腔较宽、可见喙征/部分血栓。
分支受累：头臂干 [真腔/双腔]，左颈总 [真腔]，左锁骨下 [真腔]。冠脉开口 [累及/未累及]。
并发症：心包腔 [少量/未见] 高密度积血；双侧胸腔 [未见] 积液。
【影像诊断】
急性 Stanford A 型（DeBakey I 型）主动脉夹层，属极危急症，请立即心外科急诊处理。`,
    differentials: [
      { disease: '主动脉壁内血肿 (IMH)', keyFeature: '平扫高密度新月形壁增厚', differentiation: '无明确内膜破口及真假双腔流通，属于急性主动脉综合征亚型' },
      { disease: '穿透性粥样硬化溃疡 (PAU)', keyFeature: '局部“龛影”样外突', differentiation: '老年重度动脉硬化患者，多位于降主动脉' },
      { disease: '主动脉根部搏动伪影', keyFeature: '非门控模糊双边影', differentiation: '仅局限于窦管交界 1–2 层，不呈锐利跨层线状延伸' },
    ],
    linkedSignIds: ['sign-beak-cobweb'],
    quizQuestion: {
      stem: '以下哪项征象是主动脉夹层 CT 轴位像上高度特异性指向“假腔”的解剖标志？',
      options: ['管径更细小', '喙征（Beak Sign）与蜘蛛网征（Cobweb Sign）', '主动脉钙化斑位于最外侧外壁', '强化时间明显早于真腔'],
      answerIndex: 1,
      explanation: '假腔因中膜高压剥离，在内膜片与外壁交界形成锐角“喙征”，内部可见残余中膜条索即“蜘蛛网征”，极具特异性。',
    },
  },
  {
    id: 'case-abd-hcc',
    code: 'ABD-01',
    title: '肝右后叶肝细胞癌 (HCC · LI-RADS 5)',
    subtitle: '动脉期高强化 · 门脉/延迟期廓清与假包膜',
    system: 'abdomen',
    modality: 'CT',
    secondaryModalities: ['MRI'],
    difficulty: '住院医师',
    guidelineTag: 'LI-RADS 5',
    guidelineVersion: 'ACR LI-RADS v2018 / US 监测 v2024',
    patientInfo: '男性，61 岁，慢性乙型肝炎肝硬化病史 18 年',
    history: '常规超声监测（LI-RADS US-3）发现肝右后叶低回声结节，AFP 428 ng/mL，进一步行上腹部多期动态增强 CT 定性。',
    technique: '上腹部四期动态增强 CT（平扫 + 动脉晚期 35s + 门静脉期 70s + 延迟期 180s），薄层 1.5 mm 重建。',
    media: {
      type: 'image',
      src: './images/liver_hcc_ct.jpg',
      badgeText: '增强 CT 教学示意',
      aspect: 'square',
    },
    orientation: { top: 'A', bottom: 'P', left: 'R', right: 'L' },
    metaLines: {
      tl: 'AX ABDOMEN CE-CT\nLATE ARTERIAL 35s',
      tr: 'LI-RADS 5 (LR-5)\nDEFINITELY HCC',
      bl: 'SIZE: 42 mm\nAPHE + WASHOUT',
      br: 'CAPSULE PRESENT\nNO TIV',
    },
    lesionOverlay: { x: 29, y: 65, r: 14, label: '肝右后叶 HCC' },
    hotspots: [
      {
        id: 'hc-1', label: '肝右后叶 S7 肿块 (LR-5)', en: 'HCC mass (LI-RADS 5)', x: 29, y: 65, category: 'lesion',
        description: '肝右后叶可见直径约 42 mm 境界清晰肿块，动脉晚期呈现典型非环形明显高强化（APHE），周边隐见薄层包膜。',
        beginnerTip: '乙肝肝硬化患者 + 动脉期“亮灯泡” + 静脉期“变暗”（快进快出）= 临床无需活检直接确诊肝癌！',
        relations: '需进一步评估右肝静脉、门静脉右支及下腔静脉有无瘤栓（TIV）。',
        bestWindowOrSeq: '多期动态增强 CT 或普美显（Gd-EOB-DTPA）肝胆特异期 MRI。',
      },
      {
        id: 'hc-2', label: '腹主动脉（期相锚点）', en: 'Abdominal aorta', x: 52, y: 55, category: 'vessel',
        description: '高亮强化的腹主动脉与花斑状脾脏证实当前为标准的“肝动脉晚期”，最利检出 HCC 的 APHE。',
        beginnerTip: '动脉早了肿瘤还没亮，晚了背景全亮——看一眼脾脏“虎纹”最准！',
        relations: '注意同时观察门静脉主干及肝静脉是否通畅。',
        bestWindowOrSeq: '动脉晚期 (30–35s)。',
      },
    ],
    keyFindings: [
      '肝硬化高危背景下，肝右后叶（S7）见单发类圆形肿块，最大径约 42 mm（≥20 mm）。',
      '动脉晚期呈典型**非环形高强化（APHE）**；结合门脉/延迟期呈明显**非周边廓清（Washout）**及光滑**强化假包膜（Enhancing capsule）**。',
      '根据 ACR LI-RADS 标准，直接评定为 **LR-5（肯定为肝细胞癌）**，**临床可直接启动根治性治疗而无需强制穿刺活检**！',
    ],
    imagingMetrics: [
      { label: '病灶大小', value: '42 mm（≥20 mm）' },
      { label: '动脉期特征', value: '非环形高强化 APHE' },
      { label: '延迟期特征', value: '廓清 + 假包膜' },
      { label: 'LI-RADS 分级', value: 'LR-5（肯定 HCC）' },
    ],
    diagnosis: '肝右后叶肝细胞癌（HCC · ACR LI-RADS 5 类）',
    diagnosticCriteria: '适用前提：肝硬化/慢性乙肝/既往 HCC 高危人群。符合 ≥20 mm + APHE + ≥1 项主征（非周边廓清/强化包膜/阈值生长）→ LR-5。',
    beginnerWalkthrough: {
      firstLook: '盯住屏幕左下方（患者右后叶）那个亮晶晶的大圆球！再对比一下脾脏是不是花斑样（确定是动脉期）。',
      whySequence: '单靠平扫极易漏诊等密度小肝癌；**四期动态增强（尤其精准动脉晚期）**是抓住“快进快出”的关键！',
      mnemonic: '肝癌三件套：**APHE（快进） + Washout（快出） + Capsule（包膜）**；血管瘤永远跟着血池走！',
    },
    seniorInsights: {
      traps: '① **非高危人群**（正常无肝病年轻人）偶发富血供肝肿块**绝对不可套用 LI-RADS**（警惕 FNH、肝腺瘤）！② 若病灶呈**环形边缘强化（Rim APHE）**或延迟期向心强化，须警惕 **LR-M（非 HCC 恶性，如 ICC/转移瘤）**！',
      molecularOrPath: '肝癌新生非配对肝动脉供血代替正常门脉血供形成“快进”；缺少正常肝血窦及枯否细胞导致“快出”（普美显肝胆期呈明显低信号）。',
      management: '报告中必评估门脉/肝静脉癌栓（TIV）、子灶及肝硬化门脉高压表现（脾大/腹水/食管胃底静脉曲张），为 BCLC/CNLC 分期提供依据。',
    },
    reportTemplate: `【检查名称】上腹部多期动态增强 CT（平扫+三期增强）
【影像所见】
肝脏呈肝硬化改变，表面欠光整，脾脏轻度增大。肝右后叶（S7）见一类圆形占位，最大径约 42 mm，平扫呈稍低密度，动脉晚期呈明显不均匀非环形高强化（APHE），门静脉期及延迟期呈相对低密度廓清改变（Nonperipheral washout），周边见光滑环形强化假包膜。门静脉主干及各级分支、肝静脉及下腔静脉通畅，未见明显充盈缺损（无 TIV）。
【印象】
肝硬化背景，肝右后叶（S7）富血供占位，LI-RADS 分类：LR-5（肯定为肝细胞癌）。`,
    differentials: [
      { disease: '肝海绵状血管瘤', keyFeature: '周边不连续结节强化', differentiation: '呈渐进向心性充填，密度始终与腹主动脉血池同步，MRI T2 呈灯泡征' },
      { disease: '肝内胆管癌 (ICC / LR-M)', keyFeature: '环形边缘强化+靶样征', differentiation: '延迟期内部渐进强化（纤维间质多），常伴肝包膜皱缩及远端胆管扩张' },
      { disease: '局灶性结节增生 (FNH)', keyFeature: '中央星状瘢痕', differentiation: '多见于无肝硬化年轻女性，静脉期呈等/高密度不廓清，普美显肝胆期高信号' },
    ],
    linkedSignIds: ['sign-aphe-washout', 'sign-lightbulb'],
    quizQuestion: {
      stem: '根据 ACR LI-RADS 标准，以下哪类患者**不能**直接套用 LR-1 至 LR-5 分类诊断体系？',
      options: ['慢性乙型肝炎患者', '丙型肝炎肝硬化患者', '无任何基础肝病史的 25 岁健康女性', '既往有 HCC 病史患者'],
      answerIndex: 2,
      explanation: 'LI-RADS 仅适用于明确 HCC 高危人群（肝硬化、慢性乙肝或既往/现有 HCC）。正常健康肝脏偶发肿块应采用常规鉴别描述（警惕 FNH/腺瘤/血管瘤）。',
    },
  },
  {
    id: 'case-msk-lumbar',
    code: 'MSK-01',
    title: 'L4/L5 椎间盘后外侧突出伴神经根受压',
    subtitle: 'Pfirrmann 分级 · Modic 终板改变与定位铁律',
    system: 'msk',
    modality: 'MRI',
    difficulty: '基础入门',
    guidelineTag: 'Pfirrmann / Modic',
    guidelineVersion: 'ASSR / NASS 腰椎命名标准 2.0',
    patientInfo: '男性，38 岁，久坐编程从业者',
    history: '反复腰痛 2 年，加重伴左下肢外侧至足背放射性麻木痛 3 周，左侧直腿抬高试验阳性（40°）。',
    technique: '腰椎 MRI 矢状位 T1WI、T2WI、STIR（脂肪抑制）及 L3–S1 轴位 T2WI。',
    media: {
      type: 'schematic',
      schematicId: 'spine_lumbar_mri',
      badgeText: '腰椎 MRI 矢量图',
      aspect: 'portrait',
    },
    orientation: { top: 'SUP', bottom: 'INF', left: 'A', right: 'P' },
    metaLines: {
      tl: 'SAG LUMBAR T2-FSE\nL1 - S1 ALIGNMENT',
      tr: 'L4/L5 PROTRUSION\nPFIRRMANN IV GRADE',
      bl: 'SL 3.5mm / 3.0T\nMODIC TYPE I CHECK',
      br: 'EXITING vs TRAVERSING\nLEFT L5 ROOT IMPACT',
    },
    lesionOverlay: { x: 42, y: 63, r: 9, label: 'L4/5 突出压迫' },
    hotspots: [
      {
        id: 'lm-1', label: 'L4/L5 黑间盘突出灶', en: 'L4-L5 disc herniation', x: 40, y: 63, category: 'lesion',
        description: 'L4/L5 椎间盘 T2WI 信号显著减低变黑（脱水），高度轻度减低，向后突入椎管压迫硬膜囊前缘。',
        beginnerTip: '正常的椎间盘是亮白饱满的“果冻”；突出的往往是发黑变扁、往后挤的“黑间盘”。',
        relations: '旁中央型（后外侧）突出压迫硬膜囊前缘及左侧侧隐窝内下行 **L5 神经根**。',
        bestWindowOrSeq: '矢状位 T2WI + 轴位 T2WI（联合判读神经根受压级别）。',
      },
      {
        id: 'lm-2', label: 'STIR 终板水肿核查', en: 'Modic endplate region', x: 34, y: 60, category: 'bone',
        description: '注意核查 L4 下终板及 L5 上终板 T1/T2 信号以评估 Modic 分型（I 型炎性水肿 / II 型脂肪化 / III 型硬化）。',
        beginnerTip: '腰背痛明显时一定要扫一眼压脂序列（STIR）看终板有没有发亮水肿！',
        relations: 'Modic I 型与机械性下腰痛相关性最高。',
        bestWindowOrSeq: '矢状位 T1WI + STIR。',
      },
    ],
    keyFindings: [
      '腰椎生理曲度略变直，L4/L5 椎间盘明显脱水变黑（Pfirrmann IV 级），高度略减低。',
      'L4/L5 椎间盘左旁中央型突出，向后压迫硬膜囊前缘及左侧侧隐窝，**压迫左侧 L5 下行神经根**（与足背放射性痛皮节完美对应！）。',
      '脊髓圆锥终止于 T12–L1 水平，信号均匀正常，无马尾占位及椎管肿瘤。',
    ],
    imagingMetrics: [
      { label: '受累节段', value: 'L4/L5 左旁中央型' },
      { label: '受压神经根', value: '左侧 L5 下行根' },
      { label: 'Pfirrmann', value: 'IV 级（黑间盘塌陷）' },
      { label: '圆锥位置', value: 'T12–L1（正常）' },
    ],
    diagnosis: 'L4/L5 椎间盘退变伴左旁中央型突出（压迫左 L5 神经根）',
    diagnosticCriteria: '依据 ASSR/NASS 术语标准：≤25% 局部圆周突破称突出（基底部宽于顶为 Protrusion，颈窄顶宽或上下游离为 Extrusion）。',
    beginnerWalkthrough: {
      firstLook: '从最下面斜卧的大方块（S1）往上数 1、2——正是 L4/L5！那个黑乎乎向后顶住“白河流”（硬膜囊）的就是罪魁祸首。',
      whySequence: 'X 线只能看到骨刺和间隙变窄，根本看不见椎间盘和神经根；MRI 是唯一无创直视神经受压的金标准。',
      mnemonic: '腰椎压根铁律：“**旁中央压下面那根（L4/5 压 L5）；椎间孔/极外侧压上面那根（L4/5 压 L4）！**”',
    },
    seniorInsights: {
      traps: '① 务必注意**腰骶移行椎**（如 L5 骶化或 S1 腰化），若未结合全脊柱定位像数椎体，可能导致手术节段重大差错！② 若见游离髓核上下移位（Sequestration），必须标出具体游离距离！',
      molecularOrPath: '纤维环后外侧最薄弱且缺乏后纵韧带强力覆盖，是临床 >85% 突出发生在此处的原因。',
      management: '无马尾综合征红旗征（大小便失禁、鞍区麻木、肌力进行性下降）时首选保守治疗 6 周；出现马尾综合征须急诊减压！',
    },
    reportTemplate: `【检查名称】腰椎 MRI 平扫（矢状位 T1/T2/STIR + 轴位 T2WI）
【影像所见】
腰椎生理曲度稍变直，序列尚齐。脊髓圆锥位于 T12–L1 水平，信号正常。
L4/L5 椎间盘信号明显减低（Pfirrmann IV 级），高度略变窄，呈左旁中央型突出（约 6 mm），压迫硬膜囊前缘并致左侧侧隐窝狭窄，左侧 L5 下行神经根明显受压移位。L4/L5 终板可见轻度 Modic [I/II] 型改变。其余各间隙未见明显突出。
【印象】
L4/L5 椎间盘退变伴左旁中央型突出，左侧 L5 神经根受压，请结合临床体征。`,
    differentials: [
      { disease: '椎管内硬膜外神经鞘瘤', keyFeature: '哑铃征/沿椎间孔生长', differentiation: '增强扫描呈明显均匀或斑片强化，不与椎间盘连续' },
      { disease: '退变性黄韧带肥厚/骨化', keyFeature: '椎管后方压迫', differentiation: '源于椎板前方后壁（>4 mm），常伴小关节增生内聚' },
      { disease: '椎间隙感染 (化脓/结核)', keyFeature: '终板骨质破坏+高信号盘', differentiation: 'STIR 见间盘本身异常显著高信号伴椎旁脓肿，增强明显强化' },
    ],
    linkedSignIds: [],
    quizQuestion: {
      stem: '一名患者 L4/L5 椎间盘发生**左旁中央型**（后外侧）突出，通常最先受到挤压产生放射痛的神经根是？',
      options: ['左侧 L4 神经根', '左侧 L5 神经根', '左侧 S1 神经根', '右侧 L5 神经根'],
      answerIndex: 1,
      explanation: '腰椎旁中央突出压迫的是正在侧隐窝内下行的“下位编号神经根”（L4/L5 → 压 L5；L5/S1 → 压 S1）；只有椎间孔/极外侧型才压上位出行根。',
    },
  },
  {
    id: 'case-msk-acl',
    code: 'MSK-02',
    title: '膝关节前交叉韧带 (ACL) 完全撕裂',
    subtitle: 'PD-FS 韧带中断 · 轴移骨挫伤对吻征与半月板检查',
    system: 'msk',
    modality: 'MRI',
    difficulty: '住院医师',
    guidelineTag: 'PD-FS 黄金序列',
    guidelineVersion: 'ESSR / 中华放射骨肌学组规范',
    patientInfo: '男性，24 岁，足球运动急停变向扭伤',
    history: '踢球急转时听到膝内“啪”声清响，随即剧痛、明显关节肿胀，浮髌试验及 Lachman 试验阳性。',
    technique: '3.0T 膝关节 MRI：斜矢状位 PD-FS（沿 ACL 走形）、冠状位 PD-FS、轴位 PD-FS 及矢状位 T1WI。',
    media: {
      type: 'schematic',
      schematicId: 'knee_mri_acl',
      badgeText: '膝 MRI 矢量示意',
      aspect: 'square',
    },
    orientation: { top: 'SUP', bottom: 'INF', left: 'A', right: 'P' },
    metaLines: {
      tl: 'SAG KNEE PD-FS\n3.0T / ACL VIEW',
      tr: 'COMPLETE ACL TEAR\nPIVOT-SHIFT EDEMA',
      bl: 'BLUMENSAAT ANGLE\nJOINT EFFUSION (+)',
      br: 'CHECK LATERAL\nMENISCUS & MCL',
    },
    lesionOverlay: { x: 47, y: 51, r: 10, label: 'ACL 中段断裂' },
    hotspots: [
      {
        id: 'ac-1', label: 'ACL 完全断裂回缩', en: 'Full-thickness ACL tear', x: 47, y: 51, category: 'lesion',
        description: 'ACL 正常纤维连续性中断，断端迂曲增粗并呈大片高信号水肿，不再平行于 Blumensaat 线。',
        beginnerTip: '正常的 ACL 是笔直绷紧的黑色斜绳；断了以后就塌下来、发白变模糊！',
        relations: '同时检查胫骨前移是否 >5–7 mm（间接征象）。',
        bestWindowOrSeq: '斜矢状位 + 冠状位 PD-FS。',
      },
      {
        id: 'ac-2', label: 'PCL 弓形弯折（间接征）', en: 'Buckling of PCL', x: 60, y: 52, category: 'nerve',
        description: '胫骨相对股骨前移时，原本缓弯的后交叉韧带（PCL）会呈现更陡峭的“垂直打折”征象。',
        beginnerTip: 'ACL 断了，后面的 PCL 就容易“弯腰驼背”！',
        relations: '确认 PCL 本身纤维连续、无同时撕裂。',
        bestWindowOrSeq: '矢状位 PD-FS。',
      },
    ],
    keyFindings: [
      '前交叉韧带（ACL）实质中段纤维完全中断，断端呈水肿高信号、走形松弛平卧于髁间窝底。',
      '典型间接征象：外侧股骨髁前中凹陷 + 外侧胫骨平台后缘大片**“轴移骨挫伤对吻征”**，后交叉韧带呈弓形屈曲（PCL buckling），髌上囊明显积液。',
      '必查“O’Donoghue 不幸三联征”合并损伤：内侧副韧带（MCL）+ 内/外侧半月板后角撕裂（注意排查双 PCL 征/桶柄样撕裂！）。',
    ],
    imagingMetrics: [
      { label: '直接征象', value: 'ACL 纤维完全中断' },
      { label: '间接征象', value: '轴移骨挫伤对吻征' },
      { label: '伴发检查', value: 'MCL + 双侧半月板' },
      { label: '关节积液', value: '髌上囊明显积液/积血' },
    ],
    diagnosis: '急性左膝关节前交叉韧带（ACL）完全撕裂伴骨挫伤',
    diagnosticCriteria: 'MRI 直接征象（灵敏度 >95%）：纤维连续性中断、信号弥漫升高、与 Blumensaat 线平行关系丧失。',
    beginnerWalkthrough: {
      firstLook: '直接找膝关节正中央“斜滑梯”方向——本来黑亮绷直的线断成了“散落的乱麻”。',
      whySequence: 'PD-FS 是骨肌“万金油”序列：同时兼顾极高的软组织解剖分辨力与最敏感的积液/水肿检出能力！',
      mnemonic: 'ACL 撕裂记住“**轴移接吻撞骨头，顺手排查半月板**”。',
    },
    seniorInsights: {
      traps: '高年资医师必查外侧半月板后根部（Posterior root tear）及前外侧韧带（ALL）/Segond 骨折（外侧胫骨平台微小撕脱——高度特异性合并 ACL 撕裂！）。',
      molecularOrPath: '急性运动变向导致股骨外旋内翻应力，外侧股骨髁撞击外侧胫骨平台后缘产生特征性骨小梁微骨折与水肿。',
      management: '年轻活跃运动人群多推荐关节镜下自体肌腱重建术，合并桶柄样半月板撕裂交锁者应优先急诊/亚急诊复位缝合。',
    },
    reportTemplate: `【检查名称】膝关节 MRI 3.0T 平扫（含斜矢状位/冠状位/轴位 PD-FS）
【影像所见】
前交叉韧带（ACL）中段连续性完全中断，局部纤维迂曲松弛，呈明显片状 PD-FS 高信号水肿。后交叉韧带（PCL）连续，呈轻度弓形屈曲改变。
外侧股骨髁前中缘及外侧胫骨平台后缘见片状骨髓高信号水肿（典型轴移骨挫伤表现）。内/外侧半月板 [见/未见] 明确累及关节面 III 级撕裂线。内/外侧副韧带 [连续/水肿]。髌上囊及关节腔见中量积液。
【印象】
膝关节前交叉韧带（ACL）完全撕裂，伴典型外侧间室轴移骨挫伤及关节积液。`,
    differentials: [
      { disease: 'ACL 黏液样变性', keyFeature: '“芹菜梗征（Celery stalk）”', differentiation: '韧带明显增粗高信号，但纤维仍连续绷直，无急性外伤史及骨挫伤' },
      { disease: '部分性 ACL 撕裂', keyFeature: '部分纤维尚连续', differentiation: '须双平面确认至少保留一束完整连续张力纤维' },
    ],
    linkedSignIds: ['sign-double-pcl'],
    quizQuestion: {
      stem: '以下哪一组骨髓水肿（骨挫伤）分布组合，被称为急性前交叉韧带（ACL）撕裂极具特征性的“轴移对吻征”？',
      options: ['内侧股骨髁前部 + 髌骨内侧缘', '外侧股骨髁前中凹陷 + 外侧胫骨平台后缘', '胫骨结节 + 腓骨小头', '内侧胫骨平台前缘 + 股骨滑车'],
      answerIndex: 1,
      explanation: 'ACL 撕裂瞬间发生轴移脱位撞击，在**外侧股骨髁前中缘**与**外侧胫骨平台后缘**留下对称骨髓水肿，特异性 >90%。',
    },
  },
  {
    id: 'case-vasc-coronary',
    code: 'VASC-02',
    title: '左前降支 (LAD) 中段重度狭窄伴高危斑块',
    subtitle: 'CAD-RADS 2.0 实战 · 狭窄 + P 斑块负荷 + HRP 修饰符',
    system: 'vascular',
    modality: 'CTA',
    difficulty: '主治进阶',
    guidelineTag: 'CAD-RADS 2.0',
    guidelineVersion: 'SCCT/ACR 2022 最新标准版',
    patientInfo: '男性，59 岁，高血压、高脂血症、吸烟史 30 年',
    history: '劳累性胸骨后闷痛 2 月，休息后缓解。拟行无创冠状动脉 CTA 明确狭窄及斑块风险分层。',
    technique: '宽体探测器 ECG 前门控冠脉 CTA，含硝酸甘油舌下含服扩张冠脉，输出 3D VR + 曲面重建（CPR）+ CT-FFR。',
    media: {
      type: 'schematic',
      schematicId: 'coronary_cta_3d',
      badgeText: '冠脉 3D 矢量示意',
      aspect: 'square',
    },
    orientation: { top: 'SUP', bottom: 'INF', left: 'R', right: 'L' },
    metaLines: {
      tl: 'CCTA / CPR / 3D VR\nECG 75% R-R',
      tr: 'CAD-RADS 4A / P3 / HRP\nSCCT 2022 v2.0',
      bl: 'LAD MID: 75% STENOSIS\nLOW-ATTENUATION PLAQUE',
      br: 'CHECK CT-FFR\n(≤0.80 = I+)',
    },
    lesionOverlay: { x: 58, y: 50, r: 9, label: 'LAD 重度狭窄' },
    hotspots: [
      {
        id: 'cr-1', label: 'LAD 中段非钙化重度狭窄', en: 'LAD severe stenosis (70-99%)', x: 58, y: 50, category: 'lesion',
        description: 'LAD 近中段见偏心性低衰减混合斑块（<30 HU）伴管壁正性重构、点状钙化，局部管腔重度狭窄约 75%。',
        beginnerTip: '狭窄程度达 70%–99%（非左主干、非三支）→ **CAD-RADS 4A**！别忘了后面加上斑块负荷和 HRP 修饰符！',
        relations: '若合并 ≥2 项高危斑块征象，则标记修饰符 **HRP**，急性冠脉事件风险大幅上升。',
        bestWindowOrSeq: '拉直曲面重建（CPR）+ 横断面管腔追踪。',
      },
    ],
    keyFindings: [
      '左前降支（LAD）中段见混合斑块致管腔重度狭窄约 75%（**CAD-RADS 4A**）。',
      '同步定量整体斑块负荷（如 Agatston 钙化积分 480 / 多节段受累），定级为 **P3（重度斑块负荷）**。',
      '斑块具备低衰减核心（<30 HU）、正性重构及点状钙化 ≥2 项特征 → 标记 **HRP（高危/易损斑块）**！',
    ],
    imagingMetrics: [
      { label: '最大狭窄', value: 'LAD 75%（4A）' },
      { label: '斑块负荷', value: 'P3（重度负荷）' },
      { label: '高危斑块', value: 'HRP (+) 3/4 特征' },
      { label: '完整编码', value: 'CAD-RADS 4A/P3/HRP' },
    ],
    diagnosis: '冠心病：LAD 中段重度狭窄伴高危斑块（CAD-RADS 4A / P3 / HRP）',
    diagnosticCriteria: 'CAD-RADS 2.0：0(0%) / 1(1-24%) / 2(25-49%) / 3(50-69%) / 4A(单/双支 70-99%) / 4B(左主干≥50%或三支≥70%) / 5(闭塞100%)。',
    beginnerWalkthrough: {
      firstLook: '先沿左主干追进前降支（心表面正面直奔心尖的大血管），看管腔哪里突然“掐腰”变细！',
      whySequence: '冠脉 CTA 不仅看“堵没堵”（狭窄），最大的优势是能无创看穿“血管壁里的斑块性质”（软斑块 vs 硬钙化）！',
      mnemonic: 'CAD-RADS 2.0 四大高危斑块（HRP）：“**低（<30HU）、正（外膨）、点（点状钙化）、环（餐巾环）**”。',
    },
    seniorInsights: {
      traps: '重度钙化斑块易因“绽放伪影（Blooming artifact）”高估狭窄度，务必调宽血管窗（W1000/L300）并结合多角度核实；中度狭窄可加做 **CT-FFR** 评估功能缺血（I+ / I-）。',
      molecularOrPath: '薄纤维帽粥样硬化斑块（TCFA）破裂触发急性血栓形成是急性心梗主要原因，比单纯狭窄度更能预测事件。',
      management: 'CAD-RADS 4A 建议行功能学缺血评估或有创冠脉造影（ICA），同时强化他汀+抗血小板等二级预防药物治疗。',
    },
    reportTemplate: `【检查名称】冠状动脉 ECG 门控 CT 血管造影（CCTA）
【影像所见】
右优势型分布。左主干（LM）未见明显狭窄。左前降支（LAD）近中段可见偏心混合斑块伴低衰减成分（<30 HU）、管壁正性重构及点状钙化，局部管腔重度狭窄约 75%。回旋支（LCX）及右冠状动脉（RCA）见散在少量钙化斑块，管腔轻度狭窄（<50%）。整体斑块负荷评为重度（P3）。
【印象与分级】
CAD-RADS 2.0 分级：4A / P3 / HRP（左前降支重度狭窄，重度斑块负荷，伴高危斑块特征）。建议进一步功能学评估（CT-FFR/负荷试验）或心内科讨论冠脉造影指征。`,
    differentials: [
      { disease: '心肌桥 (Myocardial Bridging)', keyFeature: '嵌入心肌内无斑块', differentiation: '多见于 LAD 中段，收缩期受压变窄、舒张期恢复正常' },
      { disease: '冠脉起源异常', keyFeature: '异位起自对侧冠窦', differentiation: '特别警惕大动脉间走行（恶性走行）致运动性猝死风险' },
    ],
    linkedSignIds: [],
    quizQuestion: {
      stem: '按照 CAD-RADS 2.0 标准，当患者出现“**左主干（LM）狭窄 ≥50%**”或“**三支血管同时狭窄 ≥70%**”时，应直接评定为？',
      options: ['CAD-RADS 3', 'CAD-RADS 4A', 'CAD-RADS 4B', 'CAD-RADS P2'],
      answerIndex: 2,
      explanation: '左主干 ≥50% 或三支主要心外膜冠脉 ≥70% 属于高危解剖病变，直接归入 **CAD-RADS 4B**，建议行有创冠脉造影并考虑血运重建（PCI/CABG）。',
    },
  },
  {
    id: 'case-gu-prostate',
    code: 'GU-01',
    title: '前列腺左外周带癌 (PI-RADS v2.1 · 5 类)',
    subtitle: 'mpMRI 多参数判读 · PZ 看 DWI/ADC · TZ 看 T2WI',
    system: 'gu_breast',
    modality: 'MRI',
    difficulty: '住院医师',
    guidelineTag: 'PI-RADS v2.1',
    guidelineVersion: 'ACR/ESUR PI-RADS v2.1 现行金标准',
    patientInfo: '男性，69 岁，体检总 PSA 18.4 ng/mL，f/t PSA 0.08',
    history: '无明显排尿梗阻，直肠指检（DRE）左侧触及质硬结节，行 3.0T 多参数前列腺 MRI 定位引导靶向穿刺。',
    technique: '3.0T mpMRI：高分辨轴位/冠状位/矢状位 T2WI、高 b 值 DWI (b=1500) + ADC 图、动态增强（DCE）。',
    media: {
      type: 'schematic',
      schematicId: 'prostate_mri_pz',
      badgeText: 'mpMRI 矢量示意',
      aspect: 'square',
    },
    orientation: { top: 'A', bottom: 'P', left: 'R', right: 'L' },
    metaLines: {
      tl: 'AX PROSTATE T2WI/DWI\n3.0T mpMRI',
      tr: 'PI-RADS v2.1 · SCORE 5\nSIZE ≥ 15 mm',
      bl: 'PZ DOMINANT: DWI\nTZ DOMINANT: T2WI',
      br: 'CHECK EPE & NVB\nSEMINAL VESICLES',
    },
    lesionOverlay: { x: 64, y: 62, r: 9, label: '外周带癌灶' },
    hotspots: [
      {
        id: 'gp-1', label: '左后外周带低信号癌灶', en: 'PZ cancer focus (PI-RADS 5)', x: 64, y: 62, category: 'lesion',
        description: '左后外周带见边界清楚的 17 mm 低 T2 信号灶，高 b 值 DWI 显著高信号且 ADC 明显低信号，DCE 早期局部强化。',
        beginnerTip: '正常外周带在 T2WI 像明亮的“白月亮”，暗进去一大块并且 DWI 发亮就是高危信号！',
        relations: '紧贴左侧前列腺后外侧包膜（包膜接触长度 >10 mm），高度警惕早期包膜外侵犯（EPE）。',
        bestWindowOrSeq: 'DWI (b≥1400) + ADC + 高分辨 T2WI。',
      },
    ],
    keyFindings: [
      '左后外周带（Mid-gland PZpl）见局灶性明显低 T2 信号病灶，最大径 **17 mm（≥15 mm）**。',
      '高 b 值 DWI 显著高信号、相应 ADC 图显著低信号（弥散明显受限 → DWI 评 5 分）。',
      '因病灶 ≥15 mm 且紧贴包膜局部轻度隆起，**PI-RADS v2.1 总评分 5 分（极高度怀疑有临床意义前列腺癌 csPCa）**。',
    ],
    imagingMetrics: [
      { label: '解剖分区', value: '左后外周带 (PZpl)' },
      { label: '主导序列', value: 'DWI/ADC（5 分）' },
      { label: '最大径', value: '17 mm（≥15 mm）' },
      { label: '总评分', value: 'PI-RADS 5 分' },
    ],
    diagnosis: '前列腺左后外周带癌高可能（PI-RADS v2.1：5 分）',
    diagnosticCriteria: 'PZ 病灶若 DWI=4/5 直接决定总分；仅当 DWI=3 时由 DCE 阳性（局部早期强化）升级为 4 分。≥15 mm 或确定 EPE 即升为 5 分。',
    beginnerWalkthrough: {
      firstLook: '一眼锁定后半圈原本雪亮的外周带——右边（患者左侧）多出一块深黑斑块！',
      whySequence: 'T2WI 看清解剖边界和增生结节包膜；DWI/ADC 精准抓出高细胞密度的临床显著癌！',
      mnemonic: 'PI-RADS 铁口诀：“**外周带靠弥散（DWI），移行带靠形态（T2）**；小于 15 是 4，超过 15 或破膜就是 5！”',
    },
    seniorInsights: {
      traps: '① 局灶性前列腺炎可呈楔形/片状模糊低信号并轻度弥散受限，需注意边界与 ADC 值绝对水平；② 穿刺后短期出血（T1WI 高信号）会严重干扰 T2/DWI，建议穿刺后等待 ≥6 周再行 mpMRI！',
      molecularOrPath: '肿瘤高核浆比与致密腺体排列显著限制水分子扩散（Gleason ≥7 分者 ADC 值通常显著更低）。',
      management: 'PI-RADS 4–5 分明确推荐 **MRI-超声融合靶向穿刺 + 系统穿刺**；同时报告精囊腺及盆腔闭孔/髂内淋巴结分期情况。',
    },
    reportTemplate: `【检查名称】前列腺 3.0T 多参数 MRI（mpMRI）
【影像所见】
前列腺大小约 [尺寸] cm，中央移行带见多发有包膜 BPH 增生结节。
病灶 #1：位于左侧中腺体后外周带（PZpl），呈局灶性 T2WI 明显低信号，最大径约 17 mm；高 b 值 DWI 显著高信号，ADC 图显著低信号；DCE 早期局灶强化阳性。病灶与邻近包膜接触面宽（约 12 mm），局部包膜轻度不光整，提示可疑早期包膜外侵犯（EPE）。双侧精囊腺对称未见明确侵犯。
【印象】
前列腺左侧外周带病灶，PI-RADS v2.1 评分：5 分（极高度怀疑临床意义前列腺癌）。建议行 MRI 融合靶向穿刺活检。`,
    differentials: [
      { disease: '局灶性前列腺炎', keyFeature: '呈楔形/地图状模糊', differentiation: '边界常不清，ADC 下降较轻，PSA 多在抗炎后波动下降' },
      { disease: '良性增生结节 (BPH)', keyFeature: '多位于移行带带完整包膜', differentiation: '偶见异位结节突入外周带，T2WI 上具有清晰低信号纤维包膜' },
    ],
    linkedSignIds: ['sign-erased-charcoal'],
    quizQuestion: {
      stem: '根据 PI-RADS v2.1 评分法则，当一个**外周带（PZ）**病灶在 DWI/ADC 上评为 **3 分**，而动态增强（DCE）呈**早期局灶阳性强化**时，其最终总分应调整为？',
      options: ['维持 3 分', '升级为 4 分', '直接升级为 5 分', '降级为 2 分'],
      answerIndex: 1,
      explanation: 'DCE 仅作为外周带 DWI 3 分时的“升级开关”：DCE 阳性则升至 **4 分**，DCE 阴性则维持 3 分。',
    },
  },
  {
    id: 'case-msk-colles',
    code: 'MSK-03',
    title: '桡骨远端 Colles 骨折（伸直型经典畸形）',
    subtitle: '腕正侧位 DR · 银叉样畸形与尺偏角/掌倾角测量',
    system: 'msk',
    modality: 'X线',
    difficulty: '基础入门',
    guidelineTag: 'AO/OTA 2R3 分型',
    guidelineVersion: '急诊骨科影像标准规范',
    patientInfo: '女性，64 岁，骨质疏松病史',
    history: '雨天滑倒右手掌撑地后右腕剧痛畸形、活动受限 1 小时。',
    technique: '右腕关节标准正位（PA）+ 侧位（Lateral）DR 数字化摄影。',
    media: {
      type: 'schematic',
      schematicId: 'colles_wrist_xray',
      badgeText: 'DR 正侧位示意',
      aspect: 'square',
    },
    orientation: { top: 'DIST', bottom: 'PROX', left: 'PA', right: 'LAT' },
    metaLines: {
      tl: 'DR WRIST PA & LAT\n55 kVp / BONE FINE',
      tr: 'COLLES FRACTURE\nDORSAL ANGULATION',
      bl: 'VOLAR TILT LOST\nDINNER FORK SIGN',
      br: 'CHECK ULNAR STYLOID\n& SCAPHOID',
    },
    lesionOverlay: { x: 74, y: 54, r: 10, label: '银叉样背侧移位' },
    hotspots: [
      {
        id: 'mc-1', label: '远折端背侧移位成角', en: 'Dorsal displacement', x: 74, y: 54, category: 'lesion',
        description: '侧位像清晰示桡骨远端骨折远端向背侧移位成角，正常掌倾角丧失变为明显背倾，软组织呈“银叉样”。',
        beginnerTip: '“手掌撑地往后翘（背侧）= Colles；手背着地往前弯（掌侧）= Smith！”',
        relations: '须评估是否累及桡腕关节面及台阶是否 ≥2 mm。',
        bestWindowOrSeq: '标准腕关节正侧位 DR。',
      },
    ],
    keyFindings: [
      '距桡骨远端关节面约 2 cm 处见横行骨折线，背侧骨皮质嵌插压缩，远折端向**背侧、桡侧移位成角**（经典银叉样/枪刺样畸形）。',
      '正常掌倾角（10°–15°）消失并转为背倾；伴尺偏角减小。',
      '伴发尺骨茎突微小撕脱骨折提示三角纤维软骨复合体（TFCC）受损风险。',
    ],
    imagingMetrics: [
      { label: '移位方向', value: '远折端向背侧/桡侧' },
      { label: '经典外观', value: '侧位银叉样畸形' },
      { label: '正常掌倾角', value: '10°–15°（已转背倾）' },
      { label: '正常尺偏角', value: '20°–25°' },
    ],
    diagnosis: '右侧桡骨远端伸直型骨折（Colles 骨折）伴尺骨茎突撕脱',
    diagnosticCriteria: '桡骨远端关节面近端 2–3 cm 内干骺端骨折 + 远折端向背侧成角/移位（多见于绝经后骨质疏松女性）。',
    beginnerWalkthrough: {
      firstLook: '先看右侧“侧位像”的轮廓线是不是弯成一把餐叉（S形）——一秒识别 Colles！',
      whySequence: '腕关节 X 线正侧位是最快最便宜的急诊一线检查；复杂粉碎性累及关节面时加做薄层 CT 三维重建。',
      mnemonic: '记住：“**Colles 背翘像银叉，Smith 掌折像铁锹**”！',
    },
    seniorInsights: {
      traps: '① 务必检查**正中神经**症状及腕管受压；② 儿童跌倒手撑地需警惕**青枝骨折 / Salter-Harris 骨骺损伤**；③ 老年隐匿舟骨腰部骨折易漏诊，鼻烟窝压痛强烈者 10–14 天复片或行 MRI！',
      molecularOrPath: '桡骨远端松质骨丰富、骨皮质菲薄，绝经后骨质疏松是核心危险因素。',
      management: '简单稳定型采用闭合手法复位+石膏外固定；关节面台阶 ≥2 mm、背倾 >10°–15° 或短缩 >3 mm 者多需切开复位掌侧锁定钢板内固定（ORIF）。',
    },
    reportTemplate: `【检查名称】右腕关节正侧位 DR
【影像所见】
右桡骨远端距关节面约 2.0 cm 处见横行骨折线，背侧骨皮质嵌插压缩，远折端向背侧及桡侧移位成角，正常掌倾角消失并转为背倾约 [角度]°，侧位像软组织呈“银叉样”畸形。尺骨茎突见微小撕脱骨折片。腕骨排列尚连续，未见明确脱位征象。
【印象】
右侧桡骨远端 Colles 骨折（伴尺骨茎突撕脱），请结合临床复位后复查。`,
    differentials: [
      { disease: 'Smith 骨折（屈曲型）', keyFeature: '远折端向掌侧移位', differentiation: '多为手背着地，手法复位方向与 Colles 相反' },
      { disease: 'Barton 骨折（关节内）', keyFeature: '累及背侧/掌侧关节缘', differentiation: '骨折线进入桡腕关节并常伴腕骨半脱位，极不稳定' },
    ],
    linkedSignIds: ['sign-dinner-fork'],
    quizQuestion: {
      stem: '诊断桡骨远端 Colles 骨折并判断其稳定性时，侧位 X 线上测量丢失并转为背倾的正常角度称为？',
      options: ['Bohler 角', '掌倾角（Volar tilt，正常 10°–15°）', 'Gissane 角', '颈干角'],
      answerIndex: 1,
      explanation: '腕关节侧位测“掌倾角”（正常 10°–15°），正位测“尺偏角”（正常 20°–25°）。Bohler 角和 Gissane 角是跟骨侧位测量指标！',
    },
  },
  {
    id: 'case-hn-npc',
    code: 'HN-01',
    title: '鼻咽癌 (NPC) · 右侧咽隐窝起源伴咽旁侵犯',
    subtitle: 'AJCC 分期 MRI · 神经周围播散与斜坡骨髓核查',
    system: 'hn',
    modality: 'MRI',
    difficulty: '主治进阶',
    guidelineTag: 'AJCC / UICC 9th',
    guidelineVersion: '头颈部增强 MRI 精准分期规范',
    patientInfo: '男性，46 岁，广东籍，EBV DNA 阳性',
    history: '右耳闷堵感伴听力下降 3 个月（外院误诊为单纯分泌性中耳炎），近期出现回缩性涕中带血。',
    technique: '3.0T 头颈部薄层 MRI：轴位/冠状位/矢状位 T1WI（非压脂看骨髓）、T2-FS 及压脂动态/增强 T1-FS。',
    media: {
      type: 'schematic',
      schematicId: 'neck_nasopharynx_mri',
      badgeText: '头颈 MRI 矢量示意',
      aspect: 'square',
    },
    orientation: { top: 'A', bottom: 'P', left: 'R', right: 'L' },
    metaLines: {
      tl: 'AX NASOPHARYNX CE-T1\n3.0T / HIGH-RES',
      tr: 'FOSSA OF ROSENMULLER\nPARAPHARYNGEAL EXT',
      bl: 'SL 3.0mm / NO GAP\nEBV-DNA POSITIVE',
      br: 'CHECK CLIVUS & V3\nROUVIERE LN',
    },
    lesionOverlay: { x: 35, y: 46, r: 9, label: '右咽隐窝肿瘤' },
    hotspots: [
      {
        id: 'hn-c1', label: '右咽隐窝浸润肿块', en: 'Right NPC mass', x: 35, y: 46, category: 'lesion',
        description: '右侧咽隐窝变浅、消失，被等 T1 稍长 T2、明显中度强化软组织肿块充填，外侧压迫侵犯咽旁脂肪间隙。',
        beginnerTip: '“成年人单侧分泌性中耳炎 = 必须查鼻咽部 MRI！”（咽鼓管咽口紧挨咽隐窝！）。',
        relations: '突破咽颅底筋膜进入咽旁间隙即至少为 **T2 期**。',
        bestWindowOrSeq: '轴位 + 冠状位 CE-T1-FS（看海绵窦/卵圆孔）+ 非压脂 T1WI（看颅底斜坡骨髓！）。',
      },
    ],
    keyFindings: [
      '右侧鼻咽侧壁及咽隐窝不对称增厚并见浸润性强化肿块，咽鼓管开口受压阻塞（常致同侧乳突积液）。',
      '肿块向外侧侵入**右侧咽旁间隙**（正常明亮脂肪间隙消失 → **T2 期**）。',
      '务必逐项核查阴性征象：斜坡/蝶骨基底骨髓信号是否正常（T3）、颈动脉鞘包绕角度、卵圆孔/海绵窦及咽后（Rouvière）淋巴结。',
    ],
    imagingMetrics: [
      { label: '起源部位', value: '右侧咽隐窝' },
      { label: '咽旁间隙', value: '已受侵（T2）' },
      { label: '颅底骨髓', value: '非压脂 T1 必查' },
      { label: '首发转移', value: '咽后 (Rouvière) 淋巴结' },
    ],
    diagnosis: '右侧鼻咽癌（至少 T2 期，待完善颅底与淋巴结全分期）',
    diagnosticCriteria: 'MRI 软组织对比远超 CT，是鼻咽癌局部 T 分期及放射治疗靶区勾画（GTV）的绝对金标准。',
    beginnerWalkthrough: {
      firstLook: '头颈部永远先拉中线比左右！左边（患者右侧）咽隐窝的小口袋被肿瘤填平了！',
      whySequence: '非压脂 T1WI 上成人斜坡骨髓呈亮白脂肪信号，肿瘤浸润后立刻“黑掉”，对比鲜明一眼看穿颅底侵犯！',
      mnemonic: '鼻咽癌早发现铁律：**“单侧耳闷+回缩血涕+EBV 阳性 → 必扫鼻咽 MRI”**。',
    },
    seniorInsights: {
      traps: '① 务必注意识别鼻咽顶后壁**腺样体残余**（对称、条纹状强化、边界齐）以免过度诊断；② 咽后淋巴结（Rouvière 节点）最小短径 ≥5 mm 即提示高度可疑转移！',
      molecularOrPath: '我国高发区 >95% 为非角化性未分化型癌（EBV 强相关），对放射治疗及诱导化疗高度敏感。',
      management: '首诊确诊后以精确调强放疗（IMRT）及同步/诱导放化疗为基石，严禁盲目行颈部淋巴结单纯切除活检（破坏包膜影响分期与预后）。',
    },
    reportTemplate: `【检查名称】鼻咽及颈部 3.0T MRI 平扫 + 增强
【影像所见】
右侧咽隐窝变浅消失，见浸润性软组织肿块，T1WI 呈等信号，T2WI 呈稍高信号，增强呈中等较均匀强化；病灶压迫右侧咽鼓管咽口（伴右侧中耳乳突少量积液）。向外侧累及右侧咽旁间隙脂肪组织，紧邻翼内肌内缘。
斜坡、蝶骨基底及岩尖非压脂 T1WI 骨髓信号尚均匀，未见明确颅底骨质破坏。双侧卵圆孔及海绵窦未见明确增宽或异常强化。右侧咽后间隙见肿大淋巴结（短径约 [数值] mm），中心似见小坏死。
【印象】
右侧鼻咽部占位性病变伴咽旁间隙侵犯，考虑鼻咽癌可能大（初评 T2），右侧咽后淋巴结转移可疑，建议结合鼻咽镜活检及 EBV-DNA 定性。`,
    differentials: [
      { disease: '鼻咽部非霍奇金淋巴瘤', keyFeature: '常对称弥漫厚且均质', differentiation: '咽旁深部及颅底骨质侵犯较少，DWI 弥散受限更显著（ADC 极低）' },
      { disease: '腺样体增生', keyFeature: '顶后壁对称隆起', differentiation: '常见于青少年，T2/增强可见特征性“垂直条纹样”黏膜皱襞' },
    ],
    linkedSignIds: [],
    quizQuestion: {
      stem: '评估鼻咽癌是否侵犯颅底骨髓（如斜坡、蝶骨体）时，哪一个 MRI 序列**最为敏感且对比最清晰**？',
      options: ['轴位弥散加权成像（DWI）', '矢状位/轴位平扫非压脂 T1WI', '磁敏感加权成像（SWI）', 'MR 水成像（MRCP）'],
      answerIndex: 1,
      explanation: '成人正常颅底斜坡富含黄骨髓，在**非压脂平扫 T1WI** 上呈均匀高亮白色；肿瘤骨髓浸润立即呈明显低信号替代，是最敏感的“雷达”！',
    },
  },
];

export const CLINICAL_CASES: ClinicalCase[] = [
  ...BASE_CASES,
  ...EXTENDED_CASES_A,
  ...EXTENDED_CASES_B,
  ...EXTENDED_CASES_C,
];
