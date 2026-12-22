export type Modality = 'X线' | 'CT' | 'CTA' | 'MRI';

export type SystemId =
  | 'cns'
  | 'hn'
  | 'chest'
  | 'abdomen'
  | 'gu_breast'
  | 'msk'
  | 'vascular';

export type HotspotCategory =
  | 'parenchyma'
  | 'vessel'
  | 'bone'
  | 'nerve'
  | 'airway'
  | 'lesion'
  | 'segment';

export type SchematicId =
  | 'spine_lumbar_mri'
  | 'knee_mri_acl'
  | 'coronary_cta_3d'
  | 'prostate_mri_pz'
  | 'breast_mri_dce'
  | 'kidney_bosniak_ct'
  | 'colles_wrist_xray'
  | 'neck_nasopharynx_mri';

export interface MediaSource {
  type: 'image' | 'schematic';
  src?: string;
  schematicId?: SchematicId;
  badgeText?: string;
  aspect?: 'square' | 'portrait';
}

export interface AnatomyHotspot {
  id: string;
  label: string;
  en: string;
  segmentCode?: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  category: HotspotCategory;
  description: string;
  beginnerTip: string;
  relations: string;
  bestWindowOrSeq: string;
  pitfall?: string;
}

export interface AtlasPlate {
  id: string;
  title: string;
  subtitle: string;
  system: SystemId;
  modality: Modality;
  plane: string;
  sequenceOrWindow: string;
  level: string;
  media: MediaSource;
  defaultWL: { window: number; level: number };
  orientation: { top: string; bottom: string; left: string; right: string };
  metaLines: { tl: string; tr: string; bl: string; br: string };
  summary: string;
  beginnerGuide: string[];
  seniorPearls: string[];
  hotspots: AnatomyHotspot[];
  relatedCaseIds?: string[];
  recommendedPresets?: string[];
}

export interface SegmentEntry {
  code: string;
  name: string;
  en: string;
  boundaries: string;
  branchesOrTerritory: string;
  clinicalSignificance: string;
}

export interface SegmentSystem {
  id: string;
  title: string;
  standard: string;
  category: 'vascular' | 'organ' | 'lymph';
  modality: Modality;
  summary: string;
  mnemonic?: string;
  segments: SegmentEntry[];
}

export interface DifferentialItem {
  disease: string;
  keyFeature: string;
  differentiation: string;
}

export interface ClinicalCase {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  system: SystemId;
  modality: Modality;
  secondaryModalities?: Modality[];
  difficulty: '基础入门' | '住院医师' | '主治进阶';
  isEmergency?: boolean;
  criticalLevel?: '一级' | '二级';
  guidelineTag: string;
  guidelineVersion: string;
  patientInfo: string;
  history: string;
  technique: string;
  media: MediaSource;
  orientation: { top: string; bottom: string; left: string; right: string };
  metaLines: { tl: string; tr: string; bl: string; br: string };
  lesionOverlay?: { x: number; y: number; r: number; label: string };
  hotspots: AnatomyHotspot[];
  keyFindings: string[];
  imagingMetrics: { label: string; value: string }[];
  diagnosis: string;
  diagnosticCriteria: string;
  beginnerWalkthrough: {
    firstLook: string;
    whySequence: string;
    mnemonic: string;
  };
  seniorInsights: {
    traps: string;
    molecularOrPath: string;
    management: string;
  };
  reportTemplate: string;
  differentials: DifferentialItem[];
  linkedSignIds: string[];
  linkedCriticalId?: string;
  quizQuestion: {
    stem: string;
    options: string[];
    answerIndex: number;
    explanation: string;
  };
}

export interface CriticalValueItem {
  id: string;
  code: string;
  name: string;
  system: SystemId;
  level: '一级·极危' | '二级·紧急';
  reportLimit: string;
  modalities: Modality[];
  threshold: string;
  keyFindings: string[];
  mustReportChecklist: string[];
  phoneScript: string;
  pitfalls: string;
  immediateAction: string;
  guidelineRef: string;
  linkedCaseId?: string;
  linkedSignId?: string;
}

export interface ImagingSign {
  id: string;
  name: string;
  en: string;
  system: SystemId;
  modalities: Modality[];
  appearance: string;
  mechanism: string;
  primaryDiseases: string[];
  differentials: string;
  pearl: string;
  latestNote?: string;
  linkedCaseId?: string;
}

export interface SystemMeta {
  id: SystemId;
  name: string;
  shortName: string;
  desc: string;
}
