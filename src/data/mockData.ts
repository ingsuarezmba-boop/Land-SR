import {
  CityLinks,
  CityVisitItem,
  CompanyInfo,
  DueDiligence,
  Project,
} from '../types';

export const uid = () => Math.random().toString(36).slice(2, 10);

const CITY_VISIT_ITEMS = [
  'Dallas Permit Office',
  'Zoning Desk',
  'Engineering Department',
  'Addressing Department',
  'Platting Department',
  'Floodplain / Drainage Review',
  'Utilities Confirmation',
  'Pavement / Street Requirement',
  'Tree Permit Confirmation',
  'Conservation District Confirmation',
];

export function blankCityVisits(): CityVisitItem[] {
  return CITY_VISIT_ITEMS.map((label) => ({
    id: uid(),
    label,
    status: 'Not Started' as const,
    feasibility: 'Unrated' as const,
    staffName: '',
    date: '',
    gps: '',
    outcome: '',
    attachments: 0,
  }));
}

export function blankDueDiligence(): DueDiligence {
  return {
    step1: {
      status: 'Not Started',
      address: '',
      parcelId: '',
      legalDescription: '',
      owner: '',
      lastDeedTransfer: '',
      frequentlyTraded: false,
      sellerIsBuilder: false,
      redFlagNotes: '',
    },
    step2: {
      status: 'Not Started',
      baseZoning: 'R-5',
      intendedUse: 'Single Family Residence',
      useAllowed: 'Unknown',
      zoningSourceLink: '',
      notes: '',
    },
    step3: {
      status: 'Not Started',
      insidePd: false,
      pdNumber: '',
      pdOverridesBase: 'Unknown',
      insideCd: false,
      cdNumber: '',
      specialRestrictions: '',
      cityVisitRequired: false,
    },
    step4: {
      status: 'Not Started',
      femaStatus: '',
      cityGisStatus: '',
      floodplain100: false,
      floodplain500: false,
      floodplain1000: false,
      structureTouchesFloodplain: false,
      topoSurveyRequired: false,
      fillPermitRequired: false,
      remediationCost: 0,
      estimatedDelayDays: 0,
    },
    step5: {
      status: 'Not Started',
      frontage: 0,
      depth: 0,
      lotArea: 0,
      frontSetback: 20,
      sideSetbackLeft: 5,
      sideSetbackRight: 5,
      rearSetback: 5,
      maxHeight: 30,
      coveragePct: 45,
      cornerLot: false,
      doubleFrontSetbackRisk: false,
    },
    step6: {
      status: 'Not Started',
      block: '',
      lot: '',
      tract: '',
      hasPartOfLot: false,
      hasBlockAndLot: false,
      hasBlockAndTract: false,
      platted: 'Unknown',
      replatRequired: false,
      replatCost: 0,
      estimatedTimelineMonths: 0,
      previousLegalStructure20yr: false,
    },
    step7: {
      status: 'Not Started',
      water: 'Unknown',
      sewer: 'Unknown',
      housesBothSides: false,
      hydrantNearby: false,
      previousStructureStreetView: false,
      trees: false,
      treePermitRequired: false,
      abnormalTopography: false,
      retainingWallNeeded: false,
      soilTestRecommended: false,
      soilNotes: '',
      rockRemovalNeeded: false,
    },
    step8: {
      status: 'Not Started',
      pci: 0,
      streetCondition: '',
      sidewalkCondition: '',
      curbCondition: '',
      cityMayRequireReplace: false,
      repairCost: 0,
    },
    step9: {
      status: 'Not Started',
      minPrice: 0,
      maxPrice: 0,
      avgPrice: 0,
      minSqft: 0,
      maxSqft: 0,
      avgDaysOnMarket: 0,
      newConstructionNearby: false,
      newBuildsSellingFast: false,
      recommendedArv: 0,
      recommendedSqft: 0,
      designNotes: '',
      comps: [],
    },
    step10: {
      status: 'Not Started',
      arv: 0,
      lotCost: 0,
      livingSqft: 0,
      costPerSqft: 140,
      marketCostPerSqft: 140,
      actualCostPerSqft: 0,
      softCostPct: 10,
      financingCostPct: 8,
      contingencyPct: 5,
      commissionPct: 4,
      closingCostPct: 1.5,
      holdingCost: 6000,
      insurance: 1500,
      taxes: 2500,
      utilities: 1200,
      permitFees: 4000,
      platReplatCost: 0,
      floodRemediationCost: 0,
      streetRepairCost: 0,
      treeRemovalCost: 0,
      financingPoints: 2,
      interestRate: 11,
      loanTermMonths: 9,
      loanAmount: 0,
      targetProfit: 60000,
    },
    step11: {
      status: 'Not Started',
      items: blankCityVisits(),
      generalNotes: '',
    },
    step13: {
      status: 'Not Started',
      suggestedOfferPrice: 0,
      maxLotPrice: 0,
      earnestMoneyNotes: '',
      dueDiligencePeriodDays: 30,
      analystNotes: '',
    },
  };
}

export function newProject(partial: Partial<Project> = {}): Project {
  return {
    id: uid(),
    address: '',
    city: 'Dallas',
    county: 'Dallas County',
    state: 'TX',
    zip: '',
    parcelId: '',
    askingPrice: 0,
    buildType: 'Single Family',
    expectedArv: 0,
    expectedSqft: 0,
    expectedCostPerSqft: 118,
    notes: '',
    status: 'Draft',
    createdAt: new Date().toISOString(),
    touchesFloodplain: false,
    housesOnSides: true,
    insidePd: false,
    insideCd: false,
    lowPavement: false,
    previousStructure: true,
    dd: blankDueDiligence(),
    documents: [],
    ...partial,
  };
}

// ---------- Seeded mock projects ----------

function kimRock(): Project {
  const p = newProject({
    address: '6203 Kim Rock',
    city: 'Dallas',
    county: 'Dallas County',
    zip: '75241',
    parcelId: '00000412345000000',
    askingPrice: 58000,
    expectedArv: 360000,
    expectedSqft: 1800,
    expectedCostPerSqft: 118,
    status: 'In Review',
    housesOnSides: true,
    previousStructure: true,
  });
  p.dd.step1 = {
    ...p.dd.step1,
    status: 'Verified',
    address: '6203 Kim Rock, Dallas, TX 75241',
    parcelId: '00000412345000000',
    legalDescription: 'BLK 7/8521 LOT 14',
    owner: 'Private Seller LLC',
    lastDeedTransfer: '2023-10-30',
    frequentlyTraded: false,
    sellerIsBuilder: false,
  };
  p.dd.step2 = {
    ...p.dd.step2,
    status: 'Verified',
    baseZoning: 'R-5',
    useAllowed: 'Yes',
    zoningSourceLink: 'https://gis.dallascityhall.com',
    notes: 'R-5(A) confirmed on Dallas zoning map.',
  };
  p.dd.step4 = { ...p.dd.step4, status: 'Verified', femaStatus: 'Zone X', cityGisStatus: 'No flood risk' };
  p.dd.step5 = {
    ...p.dd.step5,
    status: 'Verified',
    frontage: 63,
    depth: 120,
    lotArea: 7113,
    frontSetback: 20,
    sideSetbackLeft: 5,
    sideSetbackRight: 5,
    rearSetback: 5,
    maxHeight: 30,
    coveragePct: 45,
  };
  p.dd.step6 = {
    ...p.dd.step6,
    status: 'In Progress',
    block: '7/8521',
    lot: '14',
    hasBlockAndLot: true,
    platted: 'Yes',
  };
  p.dd.step7 = {
    ...p.dd.step7,
    status: 'Verified',
    water: 'Yes',
    sewer: 'Yes',
    housesBothSides: true,
    hydrantNearby: true,
    previousStructureStreetView: true,
  };
  p.dd.step8 = { ...p.dd.step8, status: 'Verified', pci: 82, streetCondition: 'Good' };
  p.dd.step9 = {
    ...p.dd.step9,
    status: 'Verified',
    minPrice: 320000,
    maxPrice: 395000,
    avgPrice: 358000,
    minSqft: 1650,
    maxSqft: 2050,
    avgDaysOnMarket: 38,
    newConstructionNearby: true,
    newBuildsSellingFast: true,
    recommendedArv: 360000,
    recommendedSqft: 1800,
    comps: [
      { id: uid(), address: '6150 Kim Rock', salePrice: 352000, sqft: 1760, daysOnMarket: 30, yearBuilt: 2024, distance: 0.1, notes: 'New build' },
      { id: uid(), address: '4500 Marsalis', salePrice: 369000, sqft: 1880, daysOnMarket: 41, yearBuilt: 2023, distance: 0.4, notes: 'Comparable finish' },
      { id: uid(), address: '5820 Bonnie View', salePrice: 348000, sqft: 1700, daysOnMarket: 44, yearBuilt: 2024, distance: 0.6, notes: '' },
    ],
  };
  p.dd.step10 = {
    ...p.dd.step10,
    status: 'Verified',
    arv: 385000,
    lotCost: 52000,
    livingSqft: 1800,
    costPerSqft: 118,
    marketCostPerSqft: 125,
    actualCostPerSqft: 118,
    softCostPct: 8,
    financingCostPct: 8,
    contingencyPct: 5,
    commissionPct: 4,
    closingCostPct: 1.5,
    loanAmount: 230000,
    targetProfit: 60000,
  };
  return p;
}

function marshallFlood(): Project {
  const p = newProject({
    address: '4338 Marshall (Floodplain Example)',
    city: 'Dallas',
    county: 'Dallas County',
    zip: '75210',
    parcelId: '00000598765000000',
    askingPrice: 45000,
    expectedArv: 310000,
    expectedSqft: 1700,
    status: 'Rejected',
    touchesFloodplain: true,
    housesOnSides: false,
    previousStructure: false,
  });
  p.dd.step1 = { ...p.dd.step1, status: 'Verified', address: '4338 Marshall', owner: 'BuildCo Investments', sellerIsBuilder: true };
  p.dd.step2 = { ...p.dd.step2, status: 'Verified', baseZoning: 'R-7.5', useAllowed: 'Yes' };
  p.dd.step4 = {
    ...p.dd.step4,
    status: 'Red Flag',
    femaStatus: 'Zone AE',
    cityGisStatus: '100-year floodplain',
    floodplain100: true,
    structureTouchesFloodplain: true,
    topoSurveyRequired: true,
    fillPermitRequired: true,
    remediationCost: 45000,
    estimatedDelayDays: 120,
  };
  p.dd.step5 = { ...p.dd.step5, status: 'In Progress', frontage: 50, depth: 130, lotArea: 6500 };
  p.dd.step6 = { ...p.dd.step6, status: 'Needs City Visit', platted: 'Unknown', hasPartOfLot: true };
  p.dd.step7 = { ...p.dd.step7, status: 'Red Flag', water: 'Unknown', sewer: 'Unknown', housesBothSides: false };
  p.dd.step9 = { ...p.dd.step9, status: 'In Progress', avgPrice: 305000, newConstructionNearby: false };
  p.dd.step10 = {
    ...p.dd.step10,
    status: 'Verified',
    arv: 310000,
    lotCost: 45000,
    livingSqft: 1700,
    costPerSqft: 122,
    floodRemediationCost: 45000,
    loanAmount: 210000,
    targetProfit: 55000,
  };
  return p;
}

function west12thPd(): Project {
  const p = newProject({
    address: '1500 West 12th Street (PD Example)',
    city: 'Dallas',
    county: 'Dallas County',
    zip: '75208',
    parcelId: '00000677889000000',
    askingPrice: 95000,
    expectedArv: 750000,
    expectedSqft: 2600,
    expectedCostPerSqft: 140,
    status: 'Needs City Visit',
    insidePd: true,
    housesOnSides: true,
    previousStructure: true,
  });
  p.dd.step1 = { ...p.dd.step1, status: 'Verified', address: '1500 West 12th Street', owner: 'Heritage Holdings' };
  p.dd.step2 = { ...p.dd.step2, status: 'In Progress', baseZoning: 'PD', useAllowed: 'Unknown' };
  p.dd.step3 = {
    ...p.dd.step3,
    status: 'Needs City Visit',
    insidePd: true,
    pdNumber: 'PD 595',
    pdOverridesBase: 'Yes',
    cityVisitRequired: true,
    specialRestrictions: 'PD 595 — front porch + masonry requirements. Verify height & coverage at planning desk.',
  };
  p.dd.step4 = { ...p.dd.step4, status: 'Verified', femaStatus: 'Zone X', cityGisStatus: 'No flood risk' };
  p.dd.step5 = { ...p.dd.step5, status: 'In Progress', frontage: 55, depth: 140, lotArea: 7700, coveragePct: 45 };
  p.dd.step6 = { ...p.dd.step6, status: 'In Progress', block: '4/1234', lot: '8', hasBlockAndLot: true, platted: 'Yes' };
  p.dd.step7 = { ...p.dd.step7, status: 'Verified', water: 'Yes', sewer: 'Yes', housesBothSides: true };
  p.dd.step8 = { ...p.dd.step8, status: 'Verified', pci: 74 };
  p.dd.step9 = {
    ...p.dd.step9,
    status: 'In Progress',
    avgPrice: 745000,
    minSqft: 2400,
    maxSqft: 2900,
    newConstructionNearby: true,
    recommendedArv: 750000,
    recommendedSqft: 2600,
  };
  p.dd.step10 = {
    ...p.dd.step10,
    status: 'In Progress',
    arv: 750000,
    lotCost: 95000,
    livingSqft: 2600,
    costPerSqft: 140,
    loanAmount: 480000,
    targetProfit: 90000,
  };
  return p;
}

export const seedProjects = (): Project[] => [kimRock(), marshallFlood(), west12thPd()];

// ---------- City links ----------

export const seedCityLinks = (): CityLinks[] => [
  {
    id: uid(),
    city: 'Dallas',
    county: 'Dallas County',
    zoningUrl: 'https://dallascityhall.com/departments/sustainabledevelopment/planning/Pages/zoning-districts.aspx',
    gisUrl: 'https://gis.dallascityhall.com',
    appraisalUrl: 'https://www.dallascad.org',
    permitUrl: 'https://dallascityhall.com/departments/sustainabledevelopment/buildinginspection',
    floodplainUrl: 'https://msc.fema.gov/portal/home',
    pavementUrl: 'https://dallasgis.maps.arcgis.com',
    notes: 'Dallas has rich public GIS data. Engineering + Planning desks confirm permit-level details.',
  },
];

export const OFFICIAL_LINKS = [
  { label: 'Dallas Central Appraisal District (DCAD)', url: 'https://www.dallascad.org' },
  { label: 'Dallas Zoning Map / GIS', url: 'https://gis.dallascityhall.com' },
  { label: 'Dallas Zoning Districts', url: 'https://dallascityhall.com/departments/sustainabledevelopment/planning/Pages/zoning-districts.aspx' },
  { label: 'Dallas City Hall Planning', url: 'https://dallascityhall.com/departments/sustainabledevelopment' },
  { label: 'FEMA Flood Map', url: 'https://msc.fema.gov/portal/home' },
  { label: 'Google Maps', url: 'https://maps.google.com' },
  { label: 'Google Earth', url: 'https://earth.google.com' },
  { label: 'Dallas County Clerk Records', url: 'https://www.dallascounty.org/government/county-clerk/' },
  { label: 'Dallas Permit Office', url: 'https://dallascityhall.com/departments/sustainabledevelopment/buildinginspection' },
  { label: 'Public Works / Pavement Condition', url: 'https://dallasgis.maps.arcgis.com' },
  { label: 'Engineering Department', url: 'https://dallascityhall.com/departments/publicworks' },
  { label: 'Addressing Department', url: 'https://dallascityhall.com/departments/sustainabledevelopment' },
  { label: 'Platting Department', url: 'https://dallascityhall.com/departments/sustainabledevelopment/planning' },
];

export const ZONING_TOOLTIPS: Record<string, string> = {
  'R-5': 'Residential — minimum 5,000 sqft lot',
  'R-7.5': 'Residential — minimum 7,500 sqft lot',
  'R-10': 'Residential — minimum 10,000 sqft lot',
  'R-3.8': 'Residential — minimum 3,800 sqft lot',
  PD: 'Planned Development — special district rules override base zoning',
  CD: 'Conservation District — design / preservation overlay',
  Other: 'Other / verify with city planning',
};


// ---------- Company branding ----------
export const seedCompany = (): CompanyInfo => ({
  name: 'LAND SR Capital Partners',
  website: 'www.landsr.com',
  address: '1200 Main St, Dallas, TX 75201',
  phone: '(214) 555-0142',
  logo: '',
  logo2: '',
});
