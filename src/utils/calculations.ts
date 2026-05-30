import {
  Light,
  Project,
  Recommendation,
  ScoreResult,
  Step5Lot,
  Step10Finance,
  SubScores,
  Underwriting,
} from '../types';

export const money = (n: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(isFinite(n) ? n : 0);

export const pct = (n: number) => `${(isFinite(n) ? n : 0).toFixed(1)}%`;

// ---------- Buildable envelope ----------

export interface Envelope {
  buildableWidth: number;
  buildableDepth: number;
  envelopeArea: number;
  maxFootprint: number;
  maxLivingSqft: number;
}

export function buildableEnvelope(lot: Step5Lot): Envelope {
  const buildableWidth = Math.max(
    0,
    lot.frontage - lot.sideSetbackLeft - lot.sideSetbackRight
  );
  const buildableDepth = Math.max(0, lot.depth - lot.frontSetback - lot.rearSetback);
  const envelopeArea = buildableWidth * buildableDepth;
  const maxFootprint = lot.lotArea * (lot.coveragePct / 100);
  // assume up to 2 livable stories within envelope, capped by coverage footprint
  const footprint = Math.min(envelopeArea, maxFootprint);
  const maxLivingSqft = Math.round(footprint * 1.6);
  return {
    buildableWidth,
    buildableDepth,
    envelopeArea: Math.round(envelopeArea),
    maxFootprint: Math.round(maxFootprint),
    maxLivingSqft,
  };
}

// ---------- Underwriting ----------

export function effectiveCostPerSqft(f: Step10Finance): number {
  return f.actualCostPerSqft && f.actualCostPerSqft > 0 ? f.actualCostPerSqft : f.costPerSqft;
}

export function costVariance(f: Step10Finance): number {
  // Actual contractor bid minus market benchmark (per sqft)
  if (!f.actualCostPerSqft) return 0;
  return f.actualCostPerSqft - (f.marketCostPerSqft || f.costPerSqft);
}

export function underwrite(f: Step10Finance): Underwriting {
  const cps = effectiveCostPerSqft(f);
  const hardCost = f.livingSqft * cps;
  const contingencyAmount = hardCost * (f.contingencyPct / 100);
  const commission = f.arv * (f.commissionPct / 100);
  const closingCost = f.arv * (f.closingCostPct / 100);
  const itemizedSoft =
    f.holdingCost +
    f.insurance +
    f.taxes +
    f.utilities +
    f.permitFees +
    f.platReplatCost +
    f.floodRemediationCost +
    f.streetRepairCost +
    f.treeRemovalCost;
  // Soft-cost assumption (% of hard cost) layered on top of itemized line items
  const softCosts = itemizedSoft + hardCost * ((f.softCostPct || 0) / 100);

  const monthlyRate = f.interestRate / 100 / 12;
  const interestCost = f.loanAmount * monthlyRate * f.loanTermMonths;
  const pointsCost = f.loanAmount * (f.financingPoints / 100);
  const assumedFinancing = (f.lotCost + hardCost) * ((f.financingCostPct || 0) / 100) * 0; // placeholder, keep itemized
  const financingCost = interestCost + pointsCost + assumedFinancing;

  const totalProjectCost =
    f.lotCost +
    hardCost +
    contingencyAmount +
    commission +
    closingCost +
    softCosts +
    financingCost;

  const grossProfit = f.arv - (f.lotCost + hardCost + contingencyAmount);
  const netProfit = f.arv - totalProjectCost;
  const margin = f.arv > 0 ? (netProfit / f.arv) * 100 : 0;
  const cashInvested = Math.max(totalProjectCost - f.loanAmount, 1);
  const roi = (netProfit / cashInvested) * 100;
  const cashAtClosing = Math.max(0, totalProjectCost - f.loanAmount);
  const breakEven = totalProjectCost;

  return {
    hardCost,
    contingencyAmount,
    commission,
    closingCost,
    softCosts,
    financingCost,
    totalProjectCost,
    grossProfit,
    netProfit,
    margin,
    roi,
    cashAtClosing,
    breakEven,
  };
}

// Scenario underwriting (best / base / worst)
export function scenario(f: Step10Finance, kind: 'best' | 'base' | 'worst'): Underwriting {
  if (kind === 'base') return underwrite(f);
  const mult = kind === 'best' ? 1 : -1;
  const adj: Step10Finance = {
    ...f,
    arv: f.arv * (1 + mult * 0.05),
    costPerSqft: f.costPerSqft * (1 - mult * 0.08),
    loanTermMonths: Math.max(1, f.loanTermMonths + (kind === 'worst' ? 3 : -1)),
  };
  return underwrite(adj);
}

// ---------- Feasibility scoring ----------

export function calculateFeasibilityScore(p: Project): ScoreResult {
  let score = 100;
  const deductions: { label: string; points: number }[] = [];
  const dd = p.dd;

  const ded = (label: string, points: number) => {
    score -= points;
    deductions.push({ label, points });
  };

  // Floodplain
  if (dd.step4.floodplain100) ded('Located in 100-year floodplain', 40);
  if (dd.step4.floodplain500 && !dd.step4.floodplain100)
    ded('Located in 500-year floodplain', 20);

  // PD / CD not reviewed
  if (dd.step3.insidePd && dd.step3.status !== 'Verified')
    ded('Inside PD without review', 15);
  if (dd.step3.insideCd && dd.step3.status !== 'Verified')
    ded('Inside Conservation District without review', 15);

  // Platting
  if (dd.step6.platted === 'No' || dd.step6.platted === 'Unknown')
    ded('Lot is not platted', 25);
  if (dd.step6.hasPartOfLot) ded('Legal description says "Part of Lot"', 15);

  // Utilities / context
  if (dd.step7.water === 'Unknown' || dd.step7.sewer === 'Unknown')
    ded('Utilities unknown', 20);
  if (!dd.step7.housesBothSides) ded('No houses on both sides', 10);

  // Pavement
  if (dd.step8.pci > 0 && dd.step8.pci < 70) ded('Pavement Condition Index < 70', 10);

  // Market
  if (!dd.step9.newConstructionNearby) ded('No new construction nearby', 10);

  // Financials
  const uw = underwrite(dd.step10);
  if (uw.netProfit >= 0 && uw.margin < 10) ded('Profit margin < 10%', 15);
  if (uw.netProfit < 0) ded('Net profit is negative', 25);

  // Identity
  if (dd.step1.frequentlyTraded) ded('Lot transferred multiple times same year', 10);

  // Site work
  if (dd.step7.retainingWallNeeded) ded('Retaining wall required', 10);
  if (dd.step4.topoSurveyRequired) ded('Topographic survey required', 10);
  if (dd.step7.treePermitRequired) ded('Significant tree permit required', 10);

  score = Math.max(0, Math.min(100, score));

  // ---- traffic light ----
  let light: Light;
  if (score >= 80) light = 'green';
  else if (score >= 65) light = 'yellow';
  else if (score >= 50) light = 'orange';
  else light = 'red';

  // ---- sub scores ----
  const subScores = computeSubScores(p, uw);

  // ---- decision rules ----
  const minRequiredProfit = dd.step10.targetProfit || 0;
  let recommendation: Recommendation = 'HOLD';

  const criticalInfoMissing =
    dd.step2.useAllowed === 'Unknown' ||
    dd.step6.platted === 'Unknown' ||
    dd.step7.water === 'Unknown' ||
    dd.step7.sewer === 'Unknown';

  if (dd.step4.floodplain100 && dd.step4.structureTouchesFloodplain) {
    recommendation = 'PASS';
  } else if (dd.step2.useAllowed === 'No') {
    recommendation = 'PASS';
  } else if (uw.netProfit < 0) {
    recommendation = 'PASS';
  } else if (dd.step6.platted === 'No') {
    recommendation = 'NEGOTIATE';
  } else if (uw.margin < 10) {
    recommendation = 'NEGOTIATE';
  } else if (criticalInfoMissing) {
    recommendation = 'HOLD';
  } else if (score >= 80 && uw.netProfit >= minRequiredProfit) {
    recommendation = 'BUY';
  } else if (score >= 65) {
    recommendation = 'NEGOTIATE';
  } else {
    recommendation = 'PASS';
  }

  if (dd.step13.overrideRecommendation) {
    recommendation = dd.step13.overrideRecommendation;
  }

  // ---- positives / red flags / next steps ----
  const positives: string[] = [];
  const redFlags: string[] = [];
  const nextSteps: string[] = [];

  if (!dd.step4.floodplain100 && !dd.step4.floodplain500)
    positives.push('No FEMA floodplain exposure');
  if (dd.step6.hasBlockAndLot && dd.step6.platted === 'Yes')
    positives.push('Clean Block & Lot — properly platted');
  if (dd.step7.housesBothSides) positives.push('Houses on both sides (utilities likely present)');
  if (dd.step9.newConstructionNearby) positives.push('Active new construction in the area');
  if (uw.margin >= 12) positives.push(`Healthy margin of ${pct(uw.margin)}`);
  if (dd.step2.useAllowed === 'Yes') positives.push('Intended use allowed under zoning');
  if (dd.step8.pci >= 70 && dd.step8.pci > 0) positives.push('Adequate pavement condition');

  deductions.slice(0, 5).forEach((d) => redFlags.push(d.label));

  if (dd.step6.platted !== 'Yes') nextSteps.push('Confirm platting / order replat estimate');
  if (dd.step3.insidePd && dd.step3.status !== 'Verified')
    nextSteps.push('Review PD ordinance at city planning desk');
  if (dd.step4.topoSurveyRequired) nextSteps.push('Order topographic survey');
  if (criticalInfoMissing) nextSteps.push('Resolve unknown zoning/utilities before closing');
  if (recommendation === 'NEGOTIATE')
    nextSteps.push('Re-negotiate lot price to restore target margin');
  if (nextSteps.length === 0) nextSteps.push('Order title commitment & finalize budget bids');

  return {
    score,
    light,
    recommendation,
    deductions: deductions.slice(0, 5),
    positives: positives.slice(0, 5),
    redFlags: redFlags.slice(0, 5),
    nextSteps: nextSteps.slice(0, 5),
    subScores,
    underwriting: uw,
    minRequiredProfit,
    dealGrade: dealGrade(uw.margin, score),
  };
}

function computeSubScores(p: Project, uw: Underwriting): SubScores {
  const dd = p.dd;

  // Risk: floodplain, retaining, topo, soil
  let risk = 100;
  if (dd.step4.floodplain100) risk -= 50;
  if (dd.step4.floodplain500) risk -= 20;
  if (dd.step7.retainingWallNeeded) risk -= 12;
  if (dd.step7.abnormalTopography) risk -= 12;
  if (dd.step7.soilTestRecommended) risk -= 8;

  // Financial
  let financial = 50;
  if (uw.margin >= 15) financial = 95;
  else if (uw.margin >= 12) financial = 85;
  else if (uw.margin >= 10) financial = 72;
  else if (uw.netProfit >= 0) financial = 55;
  else financial = 20;

  // Buildability
  const env = buildableEnvelope(dd.step5);
  let buildability = 100;
  if (env.buildableWidth < 15) buildability -= 45;
  else if (env.buildableWidth < 25) buildability -= 15;
  if (dd.step5.cornerLot) buildability -= 8;
  if (dd.step5.doubleFrontSetbackRisk) buildability -= 12;
  if (dd.step7.retainingWallNeeded) buildability -= 8;

  // Market
  let market = 60;
  if (dd.step9.newConstructionNearby) market += 20;
  if (dd.step9.newBuildsSellingFast) market += 15;
  if (dd.step9.avgDaysOnMarket > 0 && dd.step9.avgDaysOnMarket <= 45) market += 5;
  if (dd.step9.avgDaysOnMarket > 120) market -= 20;
  if (dd.step10.livingSqft > dd.step9.maxSqft && dd.step9.maxSqft > 0) market -= 15;

  // Legal / planning
  let legalPlanning = 100;
  if (dd.step6.platted !== 'Yes') legalPlanning -= 30;
  if (dd.step6.hasPartOfLot) legalPlanning -= 20;
  if (dd.step3.insidePd && dd.step3.status !== 'Verified') legalPlanning -= 15;
  if (dd.step3.insideCd && dd.step3.status !== 'Verified') legalPlanning -= 15;
  if (dd.step2.useAllowed !== 'Yes') legalPlanning -= 20;

  const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n)));
  return {
    risk: clamp(risk),
    financial: clamp(financial),
    buildability: clamp(buildability),
    market: clamp(market),
    legalPlanning: clamp(legalPlanning),
  };
}

export function dealGrade(margin: number, score: number): string {
  // Blend profitability (margin) and overall feasibility (score)
  const m = margin >= 20 ? 100 : margin >= 15 ? 88 : margin >= 12 ? 78 : margin >= 10 ? 65 : margin >= 5 ? 45 : margin >= 0 ? 30 : 0;
  const blended = m * 0.6 + score * 0.4;
  if (blended >= 88) return 'A+';
  if (blended >= 78) return 'A';
  if (blended >= 65) return 'B';
  if (blended >= 50) return 'C';
  return 'D';
}

export const lightColor: Record<Light, string> = {
  green: '#22c55e',
  yellow: '#f59e0b',
  orange: '#f97316',
  red: '#ef4444',
};

export const lightLabel: Record<Light, string> = {
  green: 'Strong Buy',
  yellow: 'Negotiate / Verify',
  orange: 'High Risk',
  red: 'Pass',
};

export const recColor: Record<Recommendation, string> = {
  BUY: '#22c55e',
  NEGOTIATE: '#f59e0b',
  HOLD: '#3b82f6',
  PASS: '#ef4444',
};
