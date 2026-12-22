export type Modality = 'X线' | 'CT' | 'CTA' | 'MRI';

export type SystemId =
  | 'cns'
  | 'hn'
  | 'chest'
  | 'abdomen'
  | 'gu_breast'
  | 'msk'
  | 'vascular';

export type HotspotCategory = 'parenchyma' | 'vessel' | 'bone' | 'nerve' | 'airway' | 'lesion';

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
  defaultWL: { window: number; level: number }; // normalized 0-100 simulation
  orientation: { top: string; bottom: string; left: string; right: string };
  metaLines: { tl: string; tr: string; bl: string; br: string };
  summary: string;
  beginnerGuide: string[];
  seniorPearls: string[];
  hotspots: AnatomyHotspot[];
  relatedCaseIds?: string[];
  recommendedPresets?: string[];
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
  quizQuestion: {
    stem: string;
    options: string[];
    answerIndex: number;
    explanation: string;
  };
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
