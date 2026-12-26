export type Language = "en" | "roman_ur" | "ur";

export type Theme = "light" | "dark";

export type LandUnit = "acres" | "kanals";

export type SprayStatus = "favorable" | "caution";

export type NavView = "overview" | "doctor" | "planner" | "history";

export type Severity = "Low" | "Medium" | "High" | "Critical";

export interface FieldAdvisoryData {
  province: ProvinceId;
  sprayStatus: SprayStatus;
  sprayWindow: Record<Language, string>;
  sprayNote: Record<Language, string>;
  irrigationTip: Record<Language, string>;
  humidityFrostWatch: Record<Language, string>;
  tempRange: string;
  humidityPct: string;
}

export type ProvinceId = "Punjab" | "KP" | "Sindh" | "Balochistan" | "GB_AJK";

export type CropId =
  | "Wheat"
  | "Rice"
  | "Cotton"
  | "Sugarcane"
  | "Maize"
  | "Tomato"
  | "Potato"
  | "Mango"
  | "Kinnow"
  | "Other";

export type GrowthStageId =
  | "Seedling"
  | "Vegetative"
  | "Flowering"
  | "Fruiting"
  | "Harvest";

export type SoilTypeId = "Loamy" | "Sandy" | "Clay" | "Unknown";

export interface ChemicalControlPlan {
  isNeeded: boolean;
  recommendationSummary: string;
  steps: string[];
  ppeAndSafetyNote: string;
}

export interface DiagnosisResult {
  diseaseName: string;
  scientificName: string;
  confidenceScore: number;
  severity: Severity;
  executiveSummary: string;
  likelyCause: string;
  organicSteps: string[];
  chemicalControl: ChemicalControlPlan;
  weatherAndPrevention: string[];
  estimatedRecoveryWindow: string;
}

export interface ScanRecord {
  id: string;
  createdAt: string;
  province: ProvinceId;
  district: string;
  crop: CropId;
  growthStage: GrowthStageId;
  symptoms: string;
  imagePreview?: string;
  diagnosis: DiagnosisResult;
  isDemo?: boolean;
}

export interface NutrientChecklistItem {
  id: string;
  nutrientName: string;
  dosagePerAcre: string;
  timingAndMethod: string;
  purpose: string;
}

export interface AdvisoryResult {
  planTitle: string;
  seasonContext: string;
  immediateNext7Days: {
    headline: string;
    actions: string[];
  };
  next30Days: {
    headline: string;
    actions: string[];
  };
  weatherWatchpoints: {
    headline: string;
    watchpoints: string[];
  };
  nutrientChecklist: NutrientChecklistItem[];
}

export interface DemoCase {
  id: string;
  label: Record<Language, string>;
  province: ProvinceId;
  district: string;
  crop: CropId;
  growthStage: GrowthStageId;
  symptoms: Record<Language, string>;
  imageUrl: string;
  imageFileName: string;
  imageFileSize: string;
}

export interface SeasonalRiskItem {
  cropId: CropId;
  threatName: Record<Language, string>;
  riskLevel: number; // 0-100
  severity: Severity;
  peakWindow: Record<Language, string>;
  provinces: ProvinceId[];
  summary: Record<Language, string>;
}

export interface RegionalOutbreakWatchItem {
  province: ProvinceId;
  topCrop: CropId;
  primaryThreat: Record<Language, string>;
  secondaryNote: Record<Language, string>;
  riskLevel: number;
  severity: Severity;
  hotspotDistricts: string;
}

export interface FollowUpChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  createdAt: string;
}

export interface ToastMessage {
  id: string;
  type: "success" | "error" | "info";
  title: string;
  description?: string;
}
