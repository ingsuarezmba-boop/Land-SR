// ============================================================
//  LAND DUE DILIGENCE PRO — Type definitions
// ============================================================

export type ProjectStatus =
  | 'Draft'
  | 'In Review'
  | 'Needs City Visit'
  | 'Approved'
  | 'Rejected';

export type StepStatus =
  | 'Not Started'
  | 'In Progress'
  | 'Verified'
  | 'Red Flag'
  | 'Needs City Visit';

export type BuildType = 'Single Family' | 'Duplex' | 'Townhome' | 'Multifamily';

export type ZoningCode = 'R-5' | 'R-7.5' | 'R-10' | 'R-3.8' | 'PD' | 'CD' | 'Other';

export type Recommendation = 'BUY' | 'NEGOTIATE' | 'HOLD' | 'PASS';

export type Light = 'green' | 'yellow' | 'orange' | 'red';

export type YesNo = 'Yes' | 'No' | 'Unknown';

export interface EvidenceFile {
  id: string;
  name: string;
  type: string;
  status: string;
  uploadDate: string;
  notes: string;
}

// ---- Wizard steps ----

export interface Step1Identity {
  status: StepStatus;
  address: string;
  parcelId: string;
  legalDescription: string;
  owner: string;
  lastDeedTransfer: string;
  frequentlyTraded: boolean;
  sellerIsBuilder: boolean;
  redFlagNotes: string;
}

export interface Step2Zoning {
  status: StepStatus;
  baseZoning: ZoningCode;
  intendedUse: string;
  useAllowed: YesNo;
  zoningSourceLink: string;
  notes: string;
}

export interface Step3PdCd {
  status: StepStatus;
  insidePd: boolean;
  pdNumber: string;
  pdOverridesBase: YesNo;
  insideCd: boolean;
  cdNumber: string;
  specialRestrictions: string;
  cityVisitRequired: boolean;
}

export interface Step4Floodplain {
  status: StepStatus;
  femaStatus: string;
  cityGisStatus: string;
  floodplain100: boolean;
  floodplain500: boolean;
  floodplain1000: boolean;
  structureTouchesFloodplain: boolean;
  topoSurveyRequired: boolean;
  fillPermitRequired: boolean;
  remediationCost: number;
  estimatedDelayDays: number;
}

export interface Step5Lot {
  status: StepStatus;
  frontage: number;
  depth: number;
  lotArea: number;
  frontSetback: number;
  sideSetbackLeft: number;
  sideSetbackRight: number;
  rearSetback: number;
  maxHeight: number;
  coveragePct: number;
  cornerLot: boolean;
  doubleFrontSetbackRisk: boolean;
}

export interface Step6Platting {
  status: StepStatus;
  block: string;
  lot: string;
  tract: string;
  hasPartOfLot: boolean;
  hasBlockAndLot: boolean;
  hasBlockAndTract: boolean;
  platted: YesNo;
  replatRequired: boolean;
  replatCost: number;
  estimatedTimelineMonths: number;
  previousLegalStructure20yr: boolean;
}

export interface Step7Utilities {
  status: StepStatus;
  water: YesNo;
  sewer: YesNo;
  housesBothSides: boolean;
  hydrantNearby: boolean;
  previousStructureStreetView: boolean;
  trees: boolean;
  treePermitRequired: boolean;
  abnormalTopography: boolean;
  retainingWallNeeded: boolean;
  soilTestRecommended: boolean;
  soilNotes: string;
  rockRemovalNeeded: boolean;
}

export interface Step8Pavement {
  status: StepStatus;
  pci: number;
  streetCondition: string;
  sidewalkCondition: string;
  curbCondition: string;
  cityMayRequireReplace: boolean;
  repairCost: number;
}

export interface CompRow {
  id: string;
  address: string;
  salePrice: number;
  sqft: number;
  daysOnMarket: number;
  yearBuilt: number;
  distance: number;
  notes: string;
}

export interface Step9Comps {
  status: StepStatus;
  minPrice: number;
  maxPrice: number;
  avgPrice: number;
  minSqft: number;
  maxSqft: number;
  avgDaysOnMarket: number;
  newConstructionNearby: boolean;
  newBuildsSellingFast: boolean;
  recommendedArv: number;
  recommendedSqft: number;
  designNotes: string;
  comps: CompRow[];
}

export interface Step10Finance {
  status: StepStatus;
  arv: number;
  lotCost: number;
  livingSqft: number;
  costPerSqft: number;
  marketCostPerSqft: number;
  actualCostPerSqft: number;
  softCostPct: number;
  financingCostPct: number;
  contingencyPct: number;
  commissionPct: number;
  closingCostPct: number;
  holdingCost: number;
  insurance: number;
  taxes: number;
  utilities: number;
  permitFees: number;
  platReplatCost: number;
  floodRemediationCost: number;
  streetRepairCost: number;
  treeRemovalCost: number;
  financingPoints: number;
  interestRate: number;
  loanTermMonths: number;
  loanAmount: number;
  targetProfit: number;
}

export type VisitStatus = 'Not Started' | 'Scheduled' | 'Completed' | 'Follow-Up Required';
export type FeasibilityRating = 'Excellent' | 'Good' | 'Acceptable' | 'Risky' | 'Not Feasible' | 'Unrated';

export interface CityVisitItem {
  id: string;
  label: string;
  status: VisitStatus;
  feasibility: FeasibilityRating;
  staffName: string;
  date: string;
  gps: string;
  outcome: string;
  attachments: number; // mock count of uploaded files
}

export interface Step11CityVisit {
  status: StepStatus;
  items: CityVisitItem[];
  generalNotes: string;
}

export interface Step13Decision {
  status: StepStatus;
  suggestedOfferPrice: number;
  maxLotPrice: number;
  earnestMoneyNotes: string;
  dueDiligencePeriodDays: number;
  overrideRecommendation?: Recommendation;
  analystNotes: string;
}

export interface DueDiligence {
  step1: Step1Identity;
  step2: Step2Zoning;
  step3: Step3PdCd;
  step4: Step4Floodplain;
  step5: Step5Lot;
  step6: Step6Platting;
  step7: Step7Utilities;
  step8: Step8Pavement;
  step9: Step9Comps;
  step10: Step10Finance;
  step11: Step11CityVisit;
  step13: Step13Decision;
}

export interface Project {
  id: string;
  address: string;
  city: string;
  county: string;
  state: string;
  zip: string;
  parcelId: string;
  askingPrice: number;
  buildType: BuildType;
  expectedArv: number;
  expectedSqft: number;
  expectedCostPerSqft: number;
  notes: string;
  status: ProjectStatus;
  createdAt: string;
  // map flags
  touchesFloodplain: boolean;
  housesOnSides: boolean;
  insidePd: boolean;
  insideCd: boolean;
  lowPavement: boolean;
  previousStructure: boolean;
  // nested DD
  dd: DueDiligence;
  documents: EvidenceFile[];
}

export interface CompanyInfo {
  name: string;
  website: string;
  address: string;
  phone: string;
  logo: string;       // data URL
  logo2: string;      // data URL
}

export interface CityLinks {
  id: string;
  city: string;
  county: string;
  zoningUrl: string;
  gisUrl: string;
  appraisalUrl: string;
  permitUrl: string;
  floodplainUrl: string;
  pavementUrl: string;
  notes: string;
}

// ---- Derived / scoring ----

export interface SubScores {
  risk: number;
  financial: number;
  buildability: number;
  market: number;
  legalPlanning: number;
}

export interface Underwriting {
  hardCost: number;
  contingencyAmount: number;
  commission: number;
  closingCost: number;
  softCosts: number;
  financingCost: number;
  totalProjectCost: number;
  grossProfit: number;
  netProfit: number;
  margin: number;
  roi: number;
  cashAtClosing: number;
  breakEven: number;
}

export interface ScoreResult {
  score: number;
  light: Light;
  recommendation: Recommendation;
  deductions: { label: string; points: number }[];
  positives: string[];
  redFlags: string[];
  nextSteps: string[];
  subScores: SubScores;
  underwriting: Underwriting;
  minRequiredProfit: number;
  dealGrade: string; // A+ A B C D
}
