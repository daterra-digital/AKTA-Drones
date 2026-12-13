import { InfoTopic } from '../components/ui/BrandPrimitives';
import { ChecklistCategory, FaqCategory, LangCode, ProjectEntityRole, VideoTopicTag } from './types';

export interface UiDictionary {
  // Common & BrandPrimitives
  inPracticeLabel: string;
  gotItLabel: string;
  closePopupAria: string;
  moreInfoAriaPrefix: string;
  expandAriaPrefix: string;
  collapseAriaPrefix: string;
  pendingConfirmationBadge: string;
  verifiedSourceBadge: string;
  sourceRefLabel: string;

  // Header, BottomNav & Footer
  brandHomeAria: string;
  brandMarkAlt: string;
  tpTopicKicker: string;
  selectLanguageAria: string;
  partnerLanguagesLabel: string;
  headerTitle: string;
  headerSubtitle: string;
  navAria: string;
  navEuLaw: string;
  navPrerequisite: string;
  navScience: string;
  navVideos: string;
  euFlagAria: string;
  footerFunding: string;
  footerDisclaimer: string;

  // Screen 0: Welcome
  welcomeBadge: string;
  welcomeTitle: string;
  welcomeLead: string;
  welcomeQuickLangLabel: string;
  welcomePillarsAria: string;
  welcomePillarLawTitle: string;
  welcomePillarLawNote: string;
  welcomePillarScienceTitle: string;
  welcomePillarScienceNote: string;
  welcomePillarVideosTitle: string;
  welcomePillarVideosNote: string;
  welcomeConsortiumTitle: string;
  welcomeConsortiumNote: string;
  welcomeExploreCta: string;

  // Tab 1: Rules & Country Observatory
  lawTitleSuffix: string;
  lawHeaderSubtitle: string;
  lawOverviewLabel: string;
  lawOverviewTopic: InfoTopic;
  countryBarLabel: string;
  euBaselineName: string;
  changeCountryLabel: string;
  sheetSelectCountryTitle: string;
  closeSheetAria: string;
  sectionEuLabel: string;
  sectionConsortiumLabel: string;
  sectionBenchmarkLabel: string;
  otherEuGuidance: {
    title: string;
    body: string;
    ctaLabel: string;
  };
  countrySearchPlaceholder: string;
  countrySearchAria: string;
  countrySelectorAria: string;
  noCountriesMatch: string;
  backToEuOverview: string;
  trackBadgePhyto: string;
  trackBadgeAviation: string;
  lineLegalBasis: string;
  lineEligibleScenarios: string;
  lineAuthorisedPpps: string;
  lineAviationReq: string;
  lineApplicatorReq: string;
  portalBtnPhyto: string;
  portalBtnAviation: string;
  portalBtnGeoZones: string;
  portalBtnLegislation: string;
  portalsPendingNote: string;
  runPrerequisitePrefix: string;
  euTracksLinksPending: string;

  // Tab 2: Legal Prerequisite Check (Result-First)
  prereqTitleSuffix: string;
  prereqSubtitle: string;
  prereqInfoAria: string;
  prereqInfoTopic: InfoTopic;
  scenarioBarLabel: string;
  editScenarioLabel: string;
  sheetScenarioTitle: string;
  closeScenarioSheetAria: string;
  viewResultCta: string;
  scenarioShort: {
    steepNoGround: string;
    flatAccessible: string;
    experimentalRd: string;
  };
  pppShort: {
    yes: string;
    no: string;
    unsure: string;
  };
  credentialsShort: {
    yes: string;
    no: string;
  };
  q1Country: string;
  q2Scenario: string;
  q3PppLabel: string;
  q4Credentials: string;
  scenarioOptions: {
    steepNoGround: string;
    flatAccessible: string;
    experimentalRd: string;
  };
  pppOptions: {
    yes: string;
    no: string;
    unsure: string;
  };
  credentialsOptions: {
    yes: string;
    no: string;
  };
  verdictLegalBlock: string;
  verdictDerogationRequired: string;
  verdictVerifyNational: string;
  verdictSummaryLabel: string;
  missingPrerequisitesTitle: string;
  noMissingPrerequisitesNote: string;
  officialAuthoritiesBoxTitle: string;
  officialEuAuthoritiesBoxTitle: string;
  prereqDisclaimerTitle: string;
  prereqDisclaimerBody: string;
  prereqReasons: {
    euBaselineArt9Note: string;
    euSelectMemberStatePrompt: string;
    noCommercialRAndDOnly: string;
    flatGroundAlternative: string;
    pppLabelMissing: string;
    pppLabelUnsure: string;
    credentialsMissing: string;
    derogationPathNote: string;
    confirmPortalsNote: string;
  };

  // Tab 3: Science Hub & Consensus Infographic
  scienceTitleSuffix: string;
  scienceSubtitle: string;
  scienceTabsAria: string;
  tabProjects: string;
  tabConsensusInfographic: string;
  projectSearchPlaceholder: string;
  projectSearchAria: string;
  filterButtonLabel: string;
  sheetFilterProjectsTitle: string;
  closeFilterSheetAria: string;
  noProjectsMatch: string;
  projectDetailsExpand: string;
  projectDetailsCollapse: string;
  infographicTitle: string;
  infographicLead: string;
  infographicTapHint: string;
  infographicSvgAria: string;
  infographicDisclaimerTitle: string;
  infographicDisclaimerBody: string;
  infographicHotspots: {
    downwash: { label: string; topic: InfoTopic };
    ulv: { label: string; topic: InfoTopic };
    exposure: { label: string; topic: InfoTopic };
    gaps: { label: string; topic: InfoTopic };
  };
  filterAll: string;
  filterProjects: string;
  filterIsoStandards: string;
  filterEfsaOecd: string;
  projectFocusLabel: string;
  projectCropsLabel: string;
  projectEntityLabels: Record<ProjectEntityRole, string>;
  projectFindingsLabel: string;
  projectFindingsPendingNote: string;
  projectOpenSourceCta: string;

  // Tab 4: Guide (Videos, Checklist, FAQ & Glossary)
  videosTitleSuffix: string;
  videosHeaderSubtitle: string;
  verifiedProgressTemplate: string;
  checklistGuideAria: string;
  videosTabsAria: string;
  tabBriefings: string;
  mediaEventsHeading: string;
  mediaVideosHeading: string;
  eventWebsiteCta: string;
  eventVideoCta: string;
  eventReportPdfCta: string;
  eventReportSummaryTitle: string;
  tabChecklist: string;
  tabFaq: string;
  tabGlossary: string;
  readyForDispatch: string;
  dispatchReadiness: string;
  resetBtn: string;
  groupReady: string;
  groupPending: string;
  verifiedUnit: string;
  checklistGroups: Record<ChecklistCategory, { label: string; tip: string }>;
  checklistInfo: InfoTopic;
  videoProductionBadge: string;
  videoPublishedBadge: string;
  videoSubtitlesLabel: string;
  videoChaptersTitle: string;
  videoRuntimeLabel: string;
  closeVideoSheetAria: string;
  watchVideoCta: string;
  videoTagLabels: Record<VideoTopicTag, string>;
  faqLead: string;
  faqCategoryLabels: Record<FaqCategory, string>;
  glossaryLead: string;
  glossaryTermMeta: Record<string, { code?: string; subtitle: string }>;
}

const EN_GB_DICTIONARY: UiDictionary = {
  inPracticeLabel: 'Scientific & Regulatory Context',
  gotItLabel: 'Got it',
  closePopupAria: 'Close information popup',
  moreInfoAriaPrefix: 'More info about',
  expandAriaPrefix: 'Expand',
  collapseAriaPrefix: 'Collapse',
  pendingConfirmationBadge: 'Pending official confirmation',
  verifiedSourceBadge: 'Verified official source',
  sourceRefLabel: 'Source',

  brandHomeAria: 'RENOVATE AKTA Drones Guide Home',
  brandMarkAlt: 'RENOVATE official mark',
  tpTopicKicker: 'TP4 · Topic 4.5',
  selectLanguageAria: 'Select partner language',
  partnerLanguagesLabel: 'Partner languages',
  headerTitle: 'RENOVATE · AKTA Drones Guide',
  headerSubtitle: 'Evidence-Based Field & Legal Observatory',
  navAria: 'RENOVATE Hub Navigation',
  navEuLaw: 'Rules',
  navPrerequisite: 'Legal Check',
  navScience: 'Science Hub',
  navVideos: 'Guide',
  euFlagAria: 'European Union Flag',
  footerFunding:
    'Funded by the European Union · Horizon Europe Grant Agreement No. 101134024 · RENOVATE Consortium',
  footerDisclaimer:
    'Views and opinions expressed are those of the author(s) only and do not necessarily reflect those of the European Union or REA.',

  welcomeBadge: 'Horizon Europe · GA 101134024',
  welcomeTitle: 'Drone Spraying in Specialty Crops',
  welcomeLead:
    'An open educational resource developed under the Horizon Europe RENOVATE project to support farmers, advisors, and trainers in understanding EU and national regulations, scientific field evidence, and operational safety requirements for Unmanned Aerial Spraying Systems (UASS).',
  welcomeQuickLangLabel: 'Select Interface Language',
  welcomePillarsAria: 'Guide pillars',
  welcomePillarLawTitle: 'EU & National Rules',
  welcomePillarLawNote:
    'Phytosanitary and aviation frameworks across Member States.',
  welcomePillarScienceTitle: 'Scientific Evidence',
  welcomePillarScienceNote:
    'Published European trials, drift mitigation, and ISO standards.',
  welcomePillarVideosTitle: 'Operational Guide',
  welcomePillarVideosNote:
    'Pre-flight checks, educational videos, FAQs, and glossary.',
  welcomeConsortiumTitle: 'RENOVATE Consortium Scope',
  welcomeConsortiumNote:
    'Developed under WP5 AKTA Drones (TP4 Topic 4.5) covering EU-level rules, consortium countries (PT, ES, FR, IT, BE, PL, CY, CZ), other Member States, and international benchmarks.',
  welcomeExploreCta: 'Explore Guide',

  lawTitleSuffix: 'Rules',
  lawHeaderSubtitle: 'EU and national phytosanitary and aviation frameworks',
  lawOverviewLabel: 'Rules Overview',
  lawOverviewTopic: {
    subtitle: 'Directive 2009/128/EC · Reg. (EU) 2019/947',
    title: 'Dual European Framework',
    explanation:
      'Agricultural UAS spraying sits under two parallel frameworks in Europe: (1) Phytosanitary (Directive 2009/128/EC Art. 9 & Reg. 1107/2009, plus proposed Omnibus X Art. 9a), and (2) Civil Aviation (EASA Reg. 2019/947 & SORA 2.5 Specific Category).',
    practicalTip:
      'Tap the Country bar to switch between the European Union overview and individual national regimes.',
  },
  countryBarLabel: 'Country',
  euBaselineName: 'European Union',
  changeCountryLabel: 'Change',
  sheetSelectCountryTitle: 'Select Country',
  closeSheetAria: 'Close country selector',
  sectionEuLabel: 'European Union',
  sectionConsortiumLabel: 'RENOVATE Consortium',
  sectionBenchmarkLabel: 'European Reference Benchmarks',
  otherEuGuidance: {
    title: 'Other EU Member States',
    body: 'For EU Member States not listed individually, the default aerial spraying ban under Directive 2009/128/EC (Art. 9) and EASA Specific Category rules (Reg. (EU) 2019/947) apply. Always verify national derogations with your phytosanitary authority and check official airspace zones.',
    ctaLabel: 'EASA EU Geo-Zones',
  },
  countrySearchPlaceholder: 'Search country...',
  countrySearchAria: 'Search countries',
  countrySelectorAria: 'Select country or European Union',
  noCountriesMatch: 'No countries match this filter.',
  backToEuOverview: 'Back to EU overview',
  trackBadgePhyto: 'Phytosanitary',
  trackBadgeAviation: 'Aviation',
  lineLegalBasis: '1. Legal Basis',
  lineEligibleScenarios: '2. Eligible Scenarios',
  lineAuthorisedPpps: '3. Authorised PPPs',
  lineAviationReq: '4. Aviation Requirements',
  lineApplicatorReq: '5. Applicator Credentials',
  portalBtnPhyto: 'Phytosanitary Portal',
  portalBtnAviation: 'Aviation Portal',
  portalBtnGeoZones: 'Geo-Zones Map',
  portalBtnLegislation: 'National Law',
  portalsPendingNote: 'Official authority portal links are being verified with national partners.',
  runPrerequisitePrefix: 'Run 4-Step Check for',
  euTracksLinksPending: 'Official EUR-Lex and EASA reference links are being verified.',

  prereqTitleSuffix: 'Legal Check',
  prereqSubtitle: 'Preliminary regulatory verification by jurisdiction and scenario',
  prereqInfoAria: 'About Prerequisite Check',
  prereqInfoTopic: {
    subtitle: '4-Step Decision Tree',
    title: 'How the Prerequisite Check Works',
    explanation:
      'This tool checks four essential legal prerequisites against the selected country dataset: jurisdiction status, terrain/ground-access scenario, explicit aerial PPP authorisation, and dual aviation + applicator credentials.',
    practicalTip:
      'It never assigns flight authorisations or SAIL classes; always confirm current requirements directly on the official authority portals.',
  },
  scenarioBarLabel: 'Active Scenario',
  editScenarioLabel: 'Edit',
  sheetScenarioTitle: 'Scenario Parameters',
  closeScenarioSheetAria: 'Close scenario editor',
  viewResultCta: 'View Result',
  scenarioShort: {
    steepNoGround: 'Steep slope',
    flatAccessible: 'Flat arable',
    experimentalRd: 'R&D trial',
  },
  pppShort: {
    yes: 'Aerial label',
    no: 'No aerial label',
    unsure: 'Label unsure',
  },
  credentialsShort: {
    yes: 'Valid credentials',
    no: 'Missing credentials',
  },
  q1Country: '1. Member State / Jurisdiction',
  q2Scenario: '2. Field Scenario / Ground Access',
  q3PppLabel: '3. Authorised PPP Aerial Label',
  q4Credentials: '4. Aviation (SORA) & Applicator Credentials',
  scenarioOptions: {
    steepNoGround: 'Steep slope / inaccessible to ground sprayers',
    flatAccessible: 'Flat arable / accessible to ground sprayers',
    experimentalRd: 'Authorised R&D / experimental trial plot',
  },
  pppOptions: {
    yes: 'Yes — Product holds explicit aerial/UAS approval',
    no: 'No — Conventional label without aerial approval',
    unsure: 'Unsure — Label status not yet verified',
  },
  credentialsOptions: {
    yes: 'Yes — Valid Specific Category OA & applicator card',
    no: 'No — Missing aviation or phytosanitary credentials',
  },
  verdictLegalBlock: 'LEGAL BLOCK',
  verdictDerogationRequired: 'DEROGATION / TRIAL REQUIRED',
  verdictVerifyNational: 'VERIFY NATIONAL RULES',
  verdictSummaryLabel: 'Preliminary Status',
  missingPrerequisitesTitle: 'Prerequisites & Legal Notes',
  noMissingPrerequisitesNote:
    'Core prerequisites appear aligned with a derogation pathway; confirm active parcel permits with the national authorities below.',
  officialAuthoritiesBoxTitle: 'Official National Authorities',
  officialEuAuthoritiesBoxTitle: 'Competent European Authorities',
  prereqDisclaimerTitle: 'Informational Guidance Only',
  prereqDisclaimerBody:
    'This decision tool provides preliminary regulatory orientation and does not replace formal assessment or permits from national phytosanitary and aviation authorities.',
  prereqReasons: {
    euBaselineArt9Note:
      'Under Directive 2009/128/EC (Art. 9), aerial spraying is prohibited by default unless a Member State derogation, explicit PPP aerial authorisation (Reg. (EC) 1107/2009), and EASA Specific Category / SORA 2.5 authorisation (Reg. (EU) 2019/947) apply.',
    euSelectMemberStatePrompt:
      'Select your specific EU Member State in the scenario editor above to check national derogation pathways and competent authority rules.',
    noCommercialRAndDOnly:
      'This jurisdiction currently permits R&D or experimental sandbox operations only; non-experimental spraying is legally blocked.',
    flatGroundAlternative:
      'Under Directive 2009/128/EC Art. 9, aerial spraying is generally blocked where viable ground equipment can operate safely.',
    pppLabelMissing:
      'Spraying a PPP without explicit aerial/UAS label authorisation or an active Art. 53 emergency permit is prohibited.',
    pppLabelUnsure:
      'Verify whether the target PPP appears on the national aerial derogation register before planning any application.',
    credentialsMissing:
      'Both an EASA Specific Category Operational Authorisation (OA/PDRA/LUC) and a national applicator card are mandatory.',
    derogationPathNote:
      'An explicit national Art. 9 derogation, annual aerial plan, or experimental trial permit is required prior to operation.',
    confirmPortalsNote:
      'Confirm active municipal notice windows, crop eligibility, and airspace geo-zones via the official portals.',
  },

  scienceTitleSuffix: 'Science Hub',
  scienceSubtitle: 'European research projects, consensus findings, and ISO standards',
  scienceTabsAria: 'Science Hub sections',
  tabProjects: 'Projects',
  tabConsensusInfographic: 'Key Consensus',
  projectSearchPlaceholder: 'Search projects & ISO...',
  projectSearchAria: 'Search scientific projects and standards',
  filterButtonLabel: 'Filter',
  sheetFilterProjectsTitle: 'Filter Sources',
  closeFilterSheetAria: 'Close source filter',
  noProjectsMatch: 'No projects match this search or filter.',
  projectDetailsExpand: 'Details',
  projectDetailsCollapse: 'Hide',
  infographicTitle: 'Scientific Consensus & Regulatory Data Gaps',
  infographicLead:
    'Synthesis of established physical principles and open EFSA/OECD modelling gaps. Tap any zone to inspect the evidence.',
  infographicTapHint: 'Tap hotspots (1–4) to inspect evidence & gaps',
  infographicSvgAria:
    'Annotated static vector infographic of UAS rotor downwash, canopy interception, ULV droplet evaporation, and operator safety zones',
  infographicDisclaimerTitle: 'Peer-Reviewed Scientific Synthesis',
  infographicDisclaimerBody:
    'Illustrates established qualitative spray physics and EFSA/OECD assessment needs; quantitative thresholds belong strictly to the cited studies.',
  infographicHotspots: {
    downwash: {
      label: '1. Downwash & Canopy',
      topic: {
        subtitle: 'Aerodynamics · 3D Canopy Interception',
        title: 'Rotor Downwash & 3D Canopy Interception',
        explanation:
          'Multi-rotor downwash creates a downward airflow column that drives droplets into the upper crop canopy. However, wake turbulence varies sharply with flight height, forward speed, rotor loading, and terraced canopy geometry.',
        practicalTip:
          'Maintaining steady terrain-following clearance reduces turbulent rebound drift above dense or stepped vine rows.',
        sourceRef: 'Pulvédrone (IFV / INRAE, 2025) · ISO 23117-2',
      },
    },
    ulv: {
      label: '2. ULV & Drift Risk',
      topic: {
        subtitle: 'Droplet Physics · ISO 23117',
        title: 'ULV Droplet Evaporation & Off-Target Drift',
        explanation:
          'Because UAS operate with ultra-low carrier volumes (ULV), fine droplets evaporate rapidly in warm or dry air, shrinking in diameter and increasing downwind drift potential.',
        practicalTip:
          'Peer-reviewed trials consistently show air-induction anti-drift nozzles reduce fine driftable fractions compared with conventional hollow-cone tips.',
        sourceRef: 'ISO 23117-1:2023 · ICAERUS (GA 101060643)',
      },
    },
    exposure: {
      label: '3. Operator Safety',
      topic: {
        subtitle: 'Occupational Health · Non-Financial Metric',
        title: 'Operator & Bystander Exposure',
        explanation:
          'Remote piloting removes the operator from direct canopy contact on steep slopes compared with handheld or backpack sprayers, provided safe mixing, closed transfer, and downwind separation distances are maintained.',
        practicalTip:
          'Dedicated bystander exclusion zones and Personal Protective Equipment (PPE) during tank loading remain mandatory.',
        sourceRef: '3E-UAVspray (UNITO, 2025) · Pulvédrone (FR)',
      },
    },
    gaps: {
      label: '4. EFSA / OECD Gaps',
      topic: {
        subtitle: 'EFSA · OECD · ISO 23117-1/-2',
        title: 'Harmonised Data Gaps & Standardisation',
        explanation:
          'EFSA and OECD working groups note that existing EU pesticide risk assessment models were built for ground boom/airblast sprayers and manned aircraft, lacking validated UAS wake-dispersion curves across crop types.',
        practicalTip:
          'Standardised field testing under ISO 23117-1/-2 provides the reproducible evidence required to bridge regulatory data gaps.',
        sourceRef: 'EFSA Journal (2022) · OECD Series on Pesticides No. 105',
      },
    },
  },
  filterAll: 'All Sources',
  filterProjects: 'Projects',
  filterIsoStandards: 'ISO Standards',
  filterEfsaOecd: 'EFSA / OECD',
  projectFocusLabel: 'Focus',
  projectCropsLabel: 'Crops',
  projectEntityLabels: {
    coordinator: 'Coordinator',
    standard_body: 'Technical Committee / Body',
    scientific_body: 'Issuing Body',
  },
  projectFindingsLabel: 'Published Findings',
  projectFindingsPendingNote: 'Project starting in 2026; peer-reviewed findings pending.',
  projectOpenSourceCta: 'Official Source',

  videosTitleSuffix: 'Guide',
  videosHeaderSubtitle: 'Events, educational videos, checklist, FAQs, and glossary',
  verifiedProgressTemplate: 'Verified',
  checklistGuideAria: 'About Guide Hub',
  videosTabsAria: 'Guide sections',
  tabBriefings: 'Media',
  mediaEventsHeading: 'Technical Forums & Knowledge Exchange',
  mediaVideosHeading: 'Educational Micro-Videos',
  eventWebsiteCta: 'Event Website',
  eventVideoCta: 'RTP2 TV Report',
  eventReportPdfCta: 'Full Report (PDF)',
  eventReportSummaryTitle: 'Key Findings & Report Summary',
  tabChecklist: 'Checklist',
  tabFaq: 'FAQ',
  tabGlossary: 'Glossary',
  readyForDispatch: 'All Checks Confirmed',
  dispatchReadiness: 'Pre-Operation Checks',
  resetBtn: 'Reset',
  groupReady: 'Done',
  groupPending: 'Open',
  verifiedUnit: 'checked',
  checklistGroups: {
    legal_label: {
      label: 'Legal & PPP Label',
      tip: 'Active national derogation and explicit aerial product authorisation.',
    },
    aviation_geozones: {
      label: 'Aviation & Geo-Zones',
      tip: 'Specific Category OA, ED-318 airspace sync, and dual pilot/applicator credentials.',
    },
    safety_weather: {
      label: 'Safety, Nozzles & Weather',
      tip: 'Approved nozzle calibration, statutory buffers, and permit weather logging.',
    },
  },
  checklistInfo: {
    subtitle: 'Videos · Checklist · FAQ · Glossary',
    title: 'How to Use the Field Guide',
    explanation:
      'Access concise 1–2 min briefings, a local pre-operation legal and safety checklist (saved only on your device), evidence-based FAQs, and technical definitions.',
    practicalTip:
      'Always verify quantitative operational limits directly inside your national derogation permit and product label.',
  },
  videoProductionBadge: 'Production in progress · Script & Chapters Preview',
  videoPublishedBadge: 'Official Video Ready',
  videoSubtitlesLabel: 'Planned Subtitle Locales',
  videoChaptersTitle: 'Video Chapters',
  videoRuntimeLabel: 'Duration',
  closeVideoSheetAria: 'Close video player',
  watchVideoCta: 'Open',
  videoTagLabels: {
    regulatory: 'EU Law',
    field_comparison: 'Field Scope',
    physics_consensus: '3D Physics',
    operator_safety: 'Safety & ULV',
  },
  faqLead: 'Concise answers to common legal, operational, and scientific questions.',
  faqCategoryLabels: {
    legal: 'Legal',
    technical: 'Technical',
    operations: 'Operations',
  },
  glossaryLead: 'Tap any term for a concise, evidence-based definition.',
  glossaryTermMeta: {
    'gl-droplet-spectrum': {
      code: 'µm · ASABE',
      subtitle: 'Volume & Number Distribution (µm)',
    },
    'gl-air-induction': {
      code: 'Venturi',
      subtitle: 'Drift-Reducing Droplet Generator',
    },
    'gl-sdrt': {
      code: 'SDRT',
      subtitle: 'Drift Mitigation Hardware & Setups',
    },
    'gl-buffer-zone': {
      code: 'Buffer Zone',
      subtitle: 'Downwind Environmental Protection Distance',
    },
    'gl-thermal-inversion': {
      code: 'Inversion',
      subtitle: 'High-Risk Atmospheric Condition',
    },
    'gl-spot-application': {
      code: 'Spot Spraying',
      subtitle: 'Site-Specific Targeted Treatment',
    },
    'gl-vra': {
      code: 'VRA',
      subtitle: 'Canopy- & Zone-Adjusted Dosing',
    },
    'gl-rtk': {
      code: 'RTK',
      subtitle: 'Centimetre-Level GNSS Positioning',
    },
    'gl-canopy-lai': {
      code: 'Canopy · LAI',
      subtitle: '3D Crop Structure & Foliage Density',
    },
    'gl-ppe': {
      code: 'PPE',
      subtitle: 'Mandatory Operator & Handler Protection',
    },
  },
};

const PT_PT_DICTIONARY: UiDictionary = {
  inPracticeLabel: 'Contexto Científico e Legal',
  gotItLabel: 'Compreendido',
  closePopupAria: 'Fechar janela informativa',
  moreInfoAriaPrefix: 'Mais informações sobre',
  expandAriaPrefix: 'Expandir',
  collapseAriaPrefix: 'Recolher',
  pendingConfirmationBadge: 'Em validação oficial',
  verifiedSourceBadge: 'Fonte oficial verificada',
  sourceRefLabel: 'Fonte',

  brandHomeAria: 'Início do Guia RENOVATE AKTA Drones',
  brandMarkAlt: 'Logótipo oficial RENOVATE',
  tpTopicKicker: 'TP4 · Tópico 4.5',
  selectLanguageAria: 'Selecionar idioma do parceiro',
  partnerLanguagesLabel: 'Idiomas do consórcio',
  headerTitle: 'RENOVATE · Guia AKTA Drones',
  headerSubtitle: 'Observatório Legal e Científico de Campo',
  navAria: 'Navegação Principal RENOVATE',
  navEuLaw: 'Regras',
  navPrerequisite: 'Pré-Requisitos',
  navScience: 'Ciência UE',
  navVideos: 'Guia',
  euFlagAria: 'Bandeira da União Europeia',
  footerFunding:
    'Financiado pela União Europeia · Acordo de Subvenção Horizon Europe n.º 101134024 · Consórcio RENOVATE',
  footerDisclaimer:
    'Os pontos de vista e opiniões expressos são exclusivamente dos autores e não refletem necessariamente os da União Europeia ou da REA.',

  welcomeBadge: 'Horizonte Europa · GA 101134024',
  welcomeTitle: 'Pulverização com Drones em Culturas Especiais',
  welcomeLead:
    'Recurso educativo aberto desenvolvido no âmbito do projeto Horizonte Europa RENOVATE para apoiar agricultores, técnicos e formadores na compreensão da regulamentação europeia e nacional, da evidência científica e dos requisitos de segurança operacional na pulverização agrícola com drones (UASS).',
  welcomeQuickLangLabel: 'Escolher Idioma da Aplicação',
  welcomePillarsAria: 'Pilares do guia',
  welcomePillarLawTitle: 'Regras UE e Nacionais',
  welcomePillarLawNote:
    'Enquadramento fitossanitário e aeronáutico nos Estados-Membros.',
  welcomePillarScienceTitle: 'Evidência Científica',
  welcomePillarScienceNote:
    'Ensaios europeus publicados, mitigação de deriva e normas ISO.',
  welcomePillarVideosTitle: 'Guia Operacional',
  welcomePillarVideosNote:
    'Verificações pré-voo, vídeos educativos, perguntas frequentes e glossário.',
  welcomeConsortiumTitle: 'Âmbito do Consórcio RENOVATE',
  welcomeConsortiumNote:
    'Desenvolvido no âmbito do WP5 AKTA Drones (TP4 Tópico 4.5), abrangendo regras da UE, países do consórcio (PT, ES, FR, IT, BE, PL, CY, CZ), restantes Estados-Membros e referências internacionais.',
  welcomeExploreCta: 'Explorar Guia',

  lawTitleSuffix: 'Regras',
  lawHeaderSubtitle: 'Enquadramento fitossanitário e aeronáutico na UE e nos Estados-Membros',
  lawOverviewLabel: 'Resumo das Regras',
  lawOverviewTopic: {
    subtitle: 'Diretiva 2009/128/CE · Reg. (UE) 2019/947',
    title: 'Duplo Enquadramento Europeu',
    explanation:
      'A pulverização agrícola por UAS obedece a dois quadros paralelos na Europa: (1) Fitossanidade (Diretiva 2009/128/CE Art. 9.º, Reg. 1107/2009 e proposta Omnibus X Art. 9.º-A), e (2) Aviação Civil (Reg. EASA 2019/947 e Categoria Específica SORA 2.5).',
    practicalTip:
      'Toque na barra País para alternar entre a União Europeia e os regimes nacionais.',
  },
  countryBarLabel: 'País',
  euBaselineName: 'União Europeia',
  changeCountryLabel: 'Alterar',
  sheetSelectCountryTitle: 'Selecionar País',
  closeSheetAria: 'Fechar seletor de país',
  sectionEuLabel: 'União Europeia',
  sectionConsortiumLabel: 'Consórcio RENOVATE',
  sectionBenchmarkLabel: 'Referências Europeias',
  otherEuGuidance: {
    title: 'Outros Estados-Membros da UE',
    body: 'Nos Estados-Membros da UE não listados individualmente, aplica-se por defeito a proibição geral da Diretiva 2009/128/CE (Art. 9.º) e o regime da Categoria Específica EASA (Reg. (UE) 2019/947). Confirme sempre as derrogações nacionais junto da autoridade fitossanitária e consulte as zonas geográficas oficiais.',
    ctaLabel: 'Geozonas UE (EASA)',
  },
  countrySearchPlaceholder: 'Pesquisar país...',
  countrySearchAria: 'Pesquisar países',
  countrySelectorAria: 'Selecionar país ou União Europeia',
  noCountriesMatch: 'Nenhum país corresponde a este filtro.',
  backToEuOverview: 'Voltar à UE',
  trackBadgePhyto: 'Fitossanidade',
  trackBadgeAviation: 'Aviação',
  lineLegalBasis: '1. Base Legal',
  lineEligibleScenarios: '2. Cenários Elegíveis',
  lineAuthorisedPpps: '3. PPP Autorizados',
  lineAviationReq: '4. Requisitos de Aviação',
  lineApplicatorReq: '5. Credenciais de Aplicador',
  portalBtnPhyto: 'Portal Fitossanitário',
  portalBtnAviation: 'Portal Aviação',
  portalBtnGeoZones: 'Mapa Geozonas',
  portalBtnLegislation: 'Diploma Nacional',
  portalsPendingNote: 'Ligações aos portais das autoridades nacionais em validação.',
  runPrerequisitePrefix: 'Verificar Pré-Requisitos em',
  euTracksLinksPending: 'Ligações oficiais EUR-Lex e EASA em validação.',

  prereqTitleSuffix: 'Verificação Legal',
  prereqSubtitle: 'Verificação regulamentar preliminar por jurisdição e cenário',
  prereqInfoAria: 'Sobre a Verificação de Pré-Requisitos',
  prereqInfoTopic: {
    subtitle: 'Árvore de Decisão em 4 Passos',
    title: 'Como Funciona Esta Triagem Legal',
    explanation:
      'Esta ferramenta verifica quatro pré-requisitos essenciais com base nos dados do país selecionado: enquadramento nacional, cenário de terreno/acesso terrestre, rótulo aéreo explícito do PPP e credenciais de aviação + aplicador.',
    practicalTip:
      'Não atribui licenças nem classes SAIL; confirme sempre os requisitos vigentes diretamente nos portais oficiais.',
  },
  scenarioBarLabel: 'Cenário Ativo',
  editScenarioLabel: 'Alterar',
  sheetScenarioTitle: 'Parâmetros do Cenário',
  closeScenarioSheetAria: 'Fechar editor de cenário',
  viewResultCta: 'Ver Resultado',
  scenarioShort: {
    steepNoGround: 'Encosta declivosa',
    flatAccessible: 'Terreno plano',
    experimentalRd: 'Ensaio I&D',
  },
  pppShort: {
    yes: 'Rótulo aéreo',
    no: 'Sem rótulo aéreo',
    unsure: 'Rótulo incerto',
  },
  credentialsShort: {
    yes: 'Credenciais válidas',
    no: 'Sem credenciais',
  },
  q1Country: '1. Estado-Membro / Jurisdição',
  q2Scenario: '2. Cenário / Acesso Terrestre',
  q3PppLabel: '3. Rótulo PPP Autorizado para Uso Aéreo',
  q4Credentials: '4. Credenciais de Aviação (SORA) e Aplicador',
  scenarioOptions: {
    steepNoGround: 'Encosta declivosa / sem acesso para trator',
    flatAccessible: 'Terreno plano / acessível a pulverizador terrestre',
    experimentalRd: 'Parcela autorizada de ensaio I&D / experimental',
  },
  pppOptions: {
    yes: 'Sim — Produto com aprovação aérea/UAS explícita',
    no: 'Não — Rótulo convencional sem aprovação aérea',
    unsure: 'Incerto — Estado do rótulo ainda não confirmado',
  },
  credentialsOptions: {
    yes: 'Sim — Autorização Categoria Específica + cartão aplicador',
    no: 'Não — Faltam credenciais de aviação ou fitossanitárias',
  },
  verdictLegalBlock: 'BLOQUEIO LEGAL',
  verdictDerogationRequired: 'DERROGAÇÃO / ENSAIO OBRIGATÓRIO',
  verdictVerifyNational: 'VERIFICAR REGRAS NACIONAIS',
  verdictSummaryLabel: 'Estado Preliminar',
  missingPrerequisitesTitle: 'Pré-Requisitos e Notas Legais',
  noMissingPrerequisitesNote:
    'Os pré-requisitos base alinham-se com uma via de derrogação; confirme licenças ativas junto das autoridades abaixo.',
  officialAuthoritiesBoxTitle: 'Autoridades Nacionais Competentes',
  officialEuAuthoritiesBoxTitle: 'Autoridades Europeias Competentes',
  prereqDisclaimerTitle: 'Orientação Informativa Preliminar',
  prereqDisclaimerBody:
    'Esta ferramenta oferece orientação regulamentar preliminar e não substitui pareceres nem autorizações formais das autoridades nacionais competentes.',
  prereqReasons: {
    euBaselineArt9Note:
      'Ao abrigo da Diretiva 2009/128/CE (Art. 9.º), a pulverização aérea é proibida por defeito, salvo derrogação nacional, autorização aérea explícita do PPP (Reg. (CE) 1107/2009) e autorização EASA em Categoria Específica / SORA 2.5 (Reg. (UE) 2019/947).',
    euSelectMemberStatePrompt:
      'Selecione o seu Estado-Membro no editor de cenário acima para verificar as vias nacionais de derrogação e as autoridades competentes.',
    noCommercialRAndDOnly:
      'Esta jurisdição autoriza atualmente apenas ensaios de I&D ou sandbox; aplicações fora de investigação estão bloqueadas.',
    flatGroundAlternative:
      'Pelo Art. 9.º da Diretiva 2009/128/CE, a pulverização aérea é em regra bloqueada quando existe alternativa terrestre viável.',
    pppLabelMissing:
      'É proibido aplicar um PPP sem autorização aérea/UAS explícita ou permissão de emergência ao abrigo do Art. 53.º.',
    pppLabelUnsure:
      'Confirme se o produto consta do registo nacional de derrogações aéreas antes de planear qualquer operação.',
    credentialsMissing:
      'São obrigatórias tanto a Autorização Operacional EASA (Categoria Específica) como a habilitação nacional de aplicador.',
    derogationPathNote:
      'É obrigatória derrogação nacional (Art. 9.º), plano aéreo anual ou licença experimental antes do voo.',
    confirmPortalsNote:
      'Confirme prazos de aviso prévio, culturas elegíveis e geozonas nos portais oficiais.',
  },

  scienceTitleSuffix: 'Ciência',
  scienceSubtitle: 'Projetos de investigação europeus, consenso científico e normas ISO',
  scienceTabsAria: 'Secções do Centro Científico',
  tabProjects: 'Projetos',
  tabConsensusInfographic: 'Consenso',
  projectSearchPlaceholder: 'Pesquisar projetos & ISO...',
  projectSearchAria: 'Pesquisar projetos científicos e normas',
  filterButtonLabel: 'Filtrar',
  sheetFilterProjectsTitle: 'Filtrar Fontes',
  closeFilterSheetAria: 'Fechar filtro de fontes',
  noProjectsMatch: 'Nenhum projeto corresponde a esta pesquisa ou filtro.',
  projectDetailsExpand: 'Detalhes',
  projectDetailsCollapse: 'Ocultar',
  infographicTitle: 'Consenso Científico e Lacunas de Dados Regulamentares',
  infographicLead:
    'Síntese dos princípios físicos estabelecidos e lacunas identificadas pela EFSA/OCDE. Toque em cada zona para consultar a evidência.',
  infographicTapHint: 'Toque nos pontos (1–4) para consultar evidência e lacunas',
  infographicSvgAria:
    'Infografia vetorial estática sobre downwash dos rotores, interceção na copa, evaporação ULV e segurança do operador',
  infographicDisclaimerTitle: 'Síntese Científica Revista por Pares',
  infographicDisclaimerBody:
    'Ilustra princípios físicos qualitativos estabelecidos e necessidades de avaliação EFSA/OCDE; valores quantitativos pertencem estritamente aos estudos citados.',
  infographicHotspots: {
    downwash: {
      label: '1. Downwash & Copa',
      topic: {
        subtitle: 'Aerodinâmica · Interceção 3D na Copa',
        title: 'Downwash dos Rotores e Interceção 3D',
        explanation:
          'O fluxo descendente dos rotores projeta as gotas para o topo da copa. Contudo, a turbulência varia significativamente com a altura de voo, velocidade, carga dos rotores e geometria dos socalcos.',
        practicalTip:
          'Manter uma distância estável ao terreno reduz o ressalto turbulento acima das linhas de vinha.',
        sourceRef: 'Pulvédrone (IFV / INRAE, 2025) · ISO 23117-2',
      },
    },
    ulv: {
      label: '2. ULV & Deriva',
      topic: {
        subtitle: 'Física da Gota · ISO 23117',
        title: 'Evaporação ULV e Deriva Fora do Alvo',
        explanation:
          'Como os UAS operam em ultrabaixo volume (ULV), gotas demasiado finas evaporam rapidamente com ar quente e seco, reduzindo o diâmetro e agravando a deriva a sotavento.',
        practicalTip:
          'Ensaios revistos por pares mostram consistentemente que bicos antideriva de indução de ar reduzem a fração fina arrastável pelo vento.',
        sourceRef: 'ISO 23117-1:2023 · ICAERUS (GA 101060643)',
      },
    },
    exposure: {
      label: '3. Segurança Operador',
      topic: {
        subtitle: 'Saúde Ocupacional · Métrica Não Financeira',
        title: 'Exposição do Operador e Transeuntes',
        explanation:
          'A pilotagem remota afasta o operador do contacto direto com a copa em encostas íngremes face à pulverização dorsal, desde que garantidas boas práticas de mistura e distâncias de segurança.',
        practicalTip:
          'Zonas de exclusão para transeuntes e Equipamento de Proteção Individual (EPI) na preparação da calda mantêm-se obrigatórios.',
        sourceRef: '3E-UAVspray (UNITO, 2025) · Pulvédrone (FR)',
      },
    },
    gaps: {
      label: '4. Lacunas EFSA / OCDE',
      topic: {
        subtitle: 'EFSA · OCDE · ISO 23117-1/-2',
        title: 'Lacunas de Dados Harmonizados & Normalização',
        explanation:
          'Os grupos de trabalho EFSA e OCDE assinalam que os modelos europeus atuais foram calibrados para pulverizadores terrestres e aeronaves tripuladas, faltando curvas validadas de dispersão de esteira de UAS.',
        practicalTip:
          'Os ensaios padronizados segundo as normas ISO 23117-1/-2 fornecem a base reprodutível para colmatar estas lacunas.',
        sourceRef: 'EFSA Journal (2022) · OECD Series on Pesticides No. 105',
      },
    },
  },
  filterAll: 'Todas as Fontes',
  filterProjects: 'Projetos',
  filterIsoStandards: 'Normas ISO',
  filterEfsaOecd: 'EFSA / OCDE',
  projectFocusLabel: 'Foco',
  projectCropsLabel: 'Culturas',
  projectEntityLabels: {
    coordinator: 'Coordenador',
    standard_body: 'Comité Técnico / Organismo',
    scientific_body: 'Entidade Emissora',
  },
  projectFindingsLabel: 'Resultados Publicados',
  projectFindingsPendingNote: 'Projeto iniciado em 2026; resultados revistos por pares em curso.',
  projectOpenSourceCta: 'Fonte Oficial',

  videosTitleSuffix: 'Guia',
  videosHeaderSubtitle: 'Eventos, vídeos educativos, checklist, FAQs e glossário',
  verifiedProgressTemplate: 'Confirmados',
  checklistGuideAria: 'Sobre o Guia',
  videosTabsAria: 'Secções do Guia',
  tabBriefings: 'Multimédia',
  mediaEventsHeading: 'Fóruns Técnicos & Transferência de Conhecimento',
  mediaVideosHeading: 'Micro-Vídeos Educativos',
  eventWebsiteCta: 'Website do Evento',
  eventVideoCta: 'Reportagem RTP2',
  eventReportPdfCta: 'Relatório (PDF)',
  eventReportSummaryTitle: 'Síntese & Conclusões do Relatório',
  tabChecklist: 'Checklist',
  tabFaq: 'FAQ',
  tabGlossary: 'Glossário',
  readyForDispatch: 'Tudo Confirmado',
  dispatchReadiness: 'Verificação Pré-Operação',
  resetBtn: 'Repor',
  groupReady: 'OK',
  groupPending: 'Falta',
  verifiedUnit: 'verificados',
  checklistGroups: {
    legal_label: {
      label: 'Legal & Rótulo PPP',
      tip: 'Derrogação nacional ativa e autorização aérea explícita no produto.',
    },
    aviation_geozones: {
      label: 'Aviação & Geozonas',
      tip: 'Categoria Específica, geozonas ED-318 e dupla certificação piloto/aplicador.',
    },
    safety_weather: {
      label: 'Segurança, Bicos & Tempo',
      tip: 'Bicos calibrados, zonas tampão legais e registo meteorológico da licença.',
    },
  },
  checklistInfo: {
    subtitle: 'Vídeos · Checklist · FAQ · Glossário',
    title: 'Como Utilizar o Guia de Campo',
    explanation:
      'Aceda a micro-vídeos de 1–2 min, checklist pré-operação guardada localmente no dispositivo, respostas frequentes baseadas na evidência e definições técnicas.',
    practicalTip:
      'Confirme sempre os parâmetros operacionais exatos diretamente na derrogação nacional e no rótulo do PPP.',
  },
  videoProductionBadge: 'Em produção · Pré-visualização de Guião e Capítulos',
  videoPublishedBadge: 'Vídeo Oficial Disponível',
  videoSubtitlesLabel: 'Idiomas de Legendas Previstos',
  videoChaptersTitle: 'Capítulos do Vídeo',
  videoRuntimeLabel: 'Duração',
  closeVideoSheetAria: 'Fechar leitor de vídeo',
  watchVideoCta: 'Abrir',
  videoTagLabels: {
    regulatory: 'Lei UE',
    field_comparison: 'Campo vs. Trator',
    physics_consensus: 'Física 3D',
    operator_safety: 'Segurança & ULV',
  },
  faqLead: 'Respostas concisas às questões legais, operacionais e científicas mais frequentes.',
  faqCategoryLabels: {
    legal: 'Legal',
    technical: 'Técnico',
    operations: 'Operacional',
  },
  glossaryLead: 'Toque em qualquer termo para consultar uma definição concisa e rigorosa.',
  glossaryTermMeta: {
    'gl-droplet-spectrum': {
      code: 'µm · ASABE',
      subtitle: 'Distribuição Volumétrica e Numérica (µm)',
    },
    'gl-air-induction': {
      code: 'Venturi',
      subtitle: 'Bico de Pulverização Antideriva',
    },
    'gl-sdrt': {
      code: 'TRD',
      subtitle: 'Equipamentos e Configurações Antideriva',
    },
    'gl-buffer-zone': {
      code: 'Zona Tampão',
      subtitle: 'Distância de Proteção a Sotavento',
    },
    'gl-thermal-inversion': {
      code: 'Inversão',
      subtitle: 'Condição Atmosférica de Alto Risco',
    },
    'gl-spot-application': {
      code: 'Aplicação Localizada',
      subtitle: 'Tratamento Dirigido a Focos Específicos',
    },
    'gl-vra': {
      code: 'VRA',
      subtitle: 'Dose Ajustada à Copa e por Zonas',
    },
    'gl-rtk': {
      code: 'RTK',
      subtitle: 'Posicionamento GNSS Centimétrico',
    },
    'gl-canopy-lai': {
      code: 'Copa · LAI',
      subtitle: 'Estrutura 3D da Cultura & Densidade Foliar',
    },
    'gl-ppe': {
      code: 'EPI',
      subtitle: 'Proteção Obrigatória do Operador e Manipulador',
    },
  },
};

const ES_ES_DICTIONARY: UiDictionary = {
  inPracticeLabel: 'Contexto Científico y Legal',
  gotItLabel: 'Entendido',
  closePopupAria: 'Cerrar ventana informativa',
  moreInfoAriaPrefix: 'Más información sobre',
  expandAriaPrefix: 'Ampliar',
  collapseAriaPrefix: 'Contraer',
  pendingConfirmationBadge: 'En validación oficial',
  verifiedSourceBadge: 'Fuente oficial verificada',
  sourceRefLabel: 'Fuente',

  brandHomeAria: 'Inicio de la Guía RENOVATE AKTA Drones',
  brandMarkAlt: 'Logotipo oficial de RENOVATE',
  tpTopicKicker: 'TP4 · Tópico 4.5',
  selectLanguageAria: 'Seleccionar idioma del socio',
  partnerLanguagesLabel: 'Idiomas del consorcio',
  headerTitle: 'RENOVATE · Guía AKTA Drones',
  headerSubtitle: 'Observatorio Legal y Científico de Campo',
  navAria: 'Navegación principal de RENOVATE',
  navEuLaw: 'Normas',
  navPrerequisite: 'Requisitos',
  navScience: 'Ciencia UE',
  navVideos: 'Guía',
  euFlagAria: 'Bandera de la Unión Europea',
  footerFunding:
    'Financiado por la Unión Europea · Acuerdo de Subvención Horizon Europe n.º 101134024 · Consorcio RENOVATE',
  footerDisclaimer:
    'Las opiniones expresadas pertenecen exclusivamente a los autores y no reflejan necesariamente las de la Unión Europea o la REA.',

  welcomeBadge: 'Horizonte Europa · GA 101134024',
  welcomeTitle: 'Pulverización con Drones en Cultivos Especiales',
  welcomeLead:
    'Recurso educativo abierto desarrollado en el proyecto Horizonte Europa RENOVATE para ayudar a agricultores, asesores y formadores a comprender la normativa europea y nacional, la evidencia científica y los requisitos de seguridad operacional para Sistemas de Pulverización Aérea No Tripulados (UASS).',
  welcomeQuickLangLabel: 'Seleccionar Idioma de la Interfaz',
  welcomePillarsAria: 'Pilares de la guía',
  welcomePillarLawTitle: 'Normas UE y Nacionales',
  welcomePillarLawNote:
    'Marcos fitosanitario y aeronáutico en los Estados miembros.',
  welcomePillarScienceTitle: 'Evidencia Científica',
  welcomePillarScienceNote:
    'Ensayos europeos publicados, mitigación de la deriva y normas ISO.',
  welcomePillarVideosTitle: 'Guía Operacional',
  welcomePillarVideosNote:
    'Listas de comprobación previas al vuelo, vídeos educativos, FAQ y glosario.',
  welcomeConsortiumTitle: 'Alcance del Consorcio RENOVATE',
  welcomeConsortiumNote:
    'Desarrollado en el WP5 AKTA Drones (TP4 Tópico 4.5) abarcando normas de la UE, países del consorcio (PT, ES, FR, IT, BE, PL, CY, CZ), otros Estados miembros y referencias internacionales.',
  welcomeExploreCta: 'Explorar Guía',

  lawTitleSuffix: 'Normas',
  lawHeaderSubtitle: 'Marcos fitosanitario y aeronáutico europeo y nacionales',
  lawOverviewLabel: 'Resumen Normativo',
  lawOverviewTopic: {
    subtitle: 'Directiva 2009/128/CE · Reg. (UE) 2019/947',
    title: 'Doble Marco Europeo',
    explanation:
      'La pulverización agrícola con UAS se rige por dos marcos paralelos en Europa: (1) Fitosanitario (Directiva 2009/128/CE Art. 9 y Reg. 1107/2009, más la propuesta Omnibus X Art. 9 bis), y (2) Aviación Civil (Reg. EASA 2019/947 y Categoría Específica SORA 2.5).',
    practicalTip:
      'Toque la barra País para alternar entre la visión general de la Unión Europea y cada régimen nacional.',
  },
  countryBarLabel: 'País',
  euBaselineName: 'Unión Europea',
  changeCountryLabel: 'Cambiar',
  sheetSelectCountryTitle: 'Seleccionar País',
  closeSheetAria: 'Cerrar selector de país',
  sectionEuLabel: 'Unión Europea',
  sectionConsortiumLabel: 'Consorcio RENOVATE',
  sectionBenchmarkLabel: 'Referencias Europeas',
  otherEuGuidance: {
    title: 'Otros Estados miembros de la UE',
    body: 'En los Estados miembros de la UE no listados individualmente, se aplica por defecto la prohibición general de pulverización aérea de la Directiva 2009/128/CE (Art. 9) y las normas de Categoría Específica de EASA (Reg. (UE) 2019/947). Verifique siempre las derogaciones nacionales ante su autoridad fitosanitaria y consulte las zonas geográficas oficiales.',
    ctaLabel: 'Geozonas UE (EASA)',
  },
  countrySearchPlaceholder: 'Buscar país...',
  countrySearchAria: 'Buscar países',
  countrySelectorAria: 'Seleccionar país o Unión Europea',
  noCountriesMatch: 'Ningún país coincide con este filtro.',
  backToEuOverview: 'Volver a la UE',
  trackBadgePhyto: 'Fitosanidad',
  trackBadgeAviation: 'Aviación',
  lineLegalBasis: '1. Base Jurídica',
  lineEligibleScenarios: '2. Escenarios Elegibles',
  lineAuthorisedPpps: '3. Productos Fitosanitarios Autorizados',
  lineAviationReq: '4. Requisitos de Aviación',
  lineApplicatorReq: '5. Acreditaciones del Aplicador',
  portalBtnPhyto: 'Portal Fitosanitario',
  portalBtnAviation: 'Portal de Aviación',
  portalBtnGeoZones: 'Mapa de Zonas Geográficas',
  portalBtnLegislation: 'Legislación Nacional',
  portalsPendingNote: 'Enlaces oficiales a las autoridades nacionales en validación con los socios.',
  runPrerequisitePrefix: 'Comprobar Requisitos en',
  euTracksLinksPending: 'Enlaces oficiales de EUR-Lex y EASA en validación.',

  prereqTitleSuffix: 'Verificación Legal',
  prereqSubtitle: 'Comprobación normativa preliminar por jurisdicción y escenario',
  prereqInfoAria: 'Acerca de la verificación de requisitos',
  prereqInfoTopic: {
    subtitle: 'Árbol de Decisión en 4 Pasos',
    title: 'Cómo Funciona Esta Comprobación',
    explanation:
      'Esta herramienta evalúa cuatro requisitos legales esenciales según el país seleccionado: estado jurídico, escenario del terreno/acceso terrestre, autorización aérea explícita del producto fitosanitario y credenciales de aviación + aplicador.',
    practicalTip:
      'No concede autorizaciones de vuelo ni clases SAIL; confirme siempre los requisitos vigentes en los portales oficiales.',
  },
  scenarioBarLabel: 'Escenario Activo',
  editScenarioLabel: 'Editar',
  sheetScenarioTitle: 'Parámetros del Escenario',
  closeScenarioSheetAria: 'Cerrar editor de escenario',
  viewResultCta: 'Ver Resultado',
  scenarioShort: {
    steepNoGround: 'Pendiente pronunciada',
    flatAccessible: 'Terreno llano',
    experimentalRd: 'Ensayo I+D',
  },
  pppShort: {
    yes: 'Etiqueta aérea',
    no: 'Sin etiqueta aérea',
    unsure: 'Etiqueta incierta',
  },
  credentialsShort: {
    yes: 'Credenciales válidas',
    no: 'Faltan credenciales',
  },
  q1Country: '1. Estado miembro / Jurisdicción',
  q2Scenario: '2. Escenario de Campo / Acceso Terrestre',
  q3PppLabel: '3. Etiqueta de Producto Fitosanitario para Uso Aéreo',
  q4Credentials: '4. Credenciales de Aviación (SORA) y Aplicador',
  scenarioOptions: {
    steepNoGround: 'Pendiente pronunciada / inaccesible para maquinaria terrestre',
    flatAccessible: 'Parcela llana / accesible para pulverizador terrestre',
    experimentalRd: 'Parcela autorizada de ensayo experimental / I+D',
  },
  pppOptions: {
    yes: 'Sí — El producto cuenta con autorización aérea/UAS explícita',
    no: 'No — Etiqueta convencional sin aprobación aérea',
    unsure: 'No seguro — Estado de la etiqueta aún no verificado',
  },
  credentialsOptions: {
    yes: 'Sí — Autorización Categoría Específica y carné de aplicador válidos',
    no: 'No — Faltan credenciales aeronáuticas o fitosanitarias',
  },
  verdictLegalBlock: 'BLOQUEO LEGAL',
  verdictDerogationRequired: 'EXCEPCIÓN / ENSAYO OBLIGATORIO',
  verdictVerifyNational: 'VERIFICAR NORMAS NACIONALES',
  verdictSummaryLabel: 'Estado Preliminar',
  missingPrerequisitesTitle: 'Requisitos Previos y Notas Legales',
  noMissingPrerequisitesNote:
    'Los requisitos básicos coinciden con una vía de excepción; confirme los permisos vigentes de la parcela con las autoridades indicadas.',
  officialAuthoritiesBoxTitle: 'Autoridades Nacionales Competentes',
  officialEuAuthoritiesBoxTitle: 'Autoridades Europeas Competentes',
  prereqDisclaimerTitle: 'Orientación Meramente Informativa',
  prereqDisclaimerBody:
    'Esta herramienta ofrece orientación normativa preliminar y no sustituye las evaluaciones ni autorizaciones formales de las autoridades fitosanitarias y aeronáuticas.',
  prereqReasons: {
    euBaselineArt9Note:
      'Según la Directiva 2009/128/CE (Art. 9), la pulverización aérea está prohibida por defecto salvo que exista excepción nacional, autorización aérea explícita del producto fitosanitario (Reg. (CE) 1107/2009) y autorización EASA en Categoría Específica / SORA 2.5 (Reg. (UE) 2019/947).',
    euSelectMemberStatePrompt:
      'Seleccione su Estado miembro en el editor superior para consultar las vías nacionales de excepción y las autoridades competentes.',
    noCommercialRAndDOnly:
      'Esta jurisdicción solo permite actualmente operaciones experimentales o de I+D; cualquier otra pulverización está legalmente bloqueada.',
    flatGroundAlternative:
      'Según el Art. 9 de la Directiva 2009/128/CE, la pulverización aérea suele estar bloqueada cuando existen equipos terrestres viables y seguros.',
    pppLabelMissing:
      'Está prohibido aplicar productos fitosanitarios sin autorización aérea/UAS explícita o permiso de emergencia vigente (Art. 53).',
    pppLabelUnsure:
      'Compruebe si el producto figura en el registro nacional de excepciones aéreas antes de planificar la aplicación.',
    credentialsMissing:
      'Son obligatorias tanto la Autorización Operacional EASA en Categoría Específica (OA/PDRA/LUC) como el carné nacional de aplicador.',
    derogationPathNote:
      'Se requiere una excepción nacional explícita (Art. 9), un plan anual de aplicación aérea o un permiso experimental previo al vuelo.',
    confirmPortalsNote:
      'Confirme plazos de aviso previo, cultivos elegibles y zonas geográficas UAS en los portales oficiales.',
  },

  scienceTitleSuffix: 'Ciencia',
  scienceSubtitle: 'Proyectos europeos de investigación, consenso científico y normas ISO',
  scienceTabsAria: 'Secciones de Ciencia UE',
  tabProjects: 'Proyectos',
  tabConsensusInfographic: 'Consenso Clave',
  projectSearchPlaceholder: 'Buscar proyectos e ISO...',
  projectSearchAria: 'Buscar proyectos científicos y normas',
  filterButtonLabel: 'Filtrar',
  sheetFilterProjectsTitle: 'Filtrar Fuentes',
  closeFilterSheetAria: 'Cerrar filtro de fuentes',
  noProjectsMatch: 'Ningún proyecto coincide con esta búsqueda o filtro.',
  projectDetailsExpand: 'Detalles',
  projectDetailsCollapse: 'Ocultar',
  infographicTitle: 'Consenso Científico y Lagunas de Datos Normativos',
  infographicLead:
    'Síntesis de los principios físicos establecidos y las lagunas de modelización EFSA/OCDE. Toque cada zona para ver la evidencia.',
  infographicTapHint: 'Toque los puntos (1–4) para consultar evidencia y lagunas',
  infographicSvgAria:
    'Infografía vectorial estática sobre el flujo descendente de rotores, interceptación en copa, evaporación ULV y zonas de seguridad del operador',
  infographicDisclaimerTitle: 'Síntesis Científica Revisada por Pares',
  infographicDisclaimerBody:
    'Ilustra principios físicos cualitativos consolidados y necesidades de evaluación EFSA/OCDE; los umbrales cuantitativos pertenecen estrictamente a los estudios citados.',
  infographicHotspots: {
    downwash: {
      label: '1. Downwash y Copa',
      topic: {
        subtitle: 'Aerodinámica · Interceptación 3D en Copa',
        title: 'Flujo Descendente de Rotores e Interceptación 3D',
        explanation:
          'El flujo descendente multirrotor genera una columna de aire que impulsa las gotas hacia la parte superior de la copa. Sin embargo, la turbulencia de estela varía mucho con la altura de vuelo, la velocidad, la carga del rotor y la geometría en bancales.',
        practicalTip:
          'Mantener una distancia constante al terreno reduce el rebote turbulento por encima de hileras densas o escalonadas.',
        sourceRef: 'Pulvédrone (IFV / INRAE, 2025) · ISO 23117-2',
      },
    },
    ulv: {
      label: '2. ULV y Deriva',
      topic: {
        subtitle: 'Física de Gotas · ISO 23117',
        title: 'Evaporación ULV y Deriva Fuera del Objetivo',
        explanation:
          'Dado que los UAS operan con volúmenes de caldo ultrabajos (ULV), las gotas finas se evaporan con rapidez en aire cálido o seco, reduciendo su diámetro y aumentando el riesgo de deriva a sotavento.',
        practicalTip:
          'Los ensayos revisados por pares muestran de forma consistente que las boquillas antideriva de inyección de aire reducen la fracción fina arrastrable frente a boquillas de cono hueco convencionales.',
        sourceRef: 'ISO 23117-1:2023 · ICAERUS (GA 101060643)',
      },
    },
    exposure: {
      label: '3. Seguridad Operador',
      topic: {
        subtitle: 'Salud Laboral · Métrica No Financiera',
        title: 'Exposición del Operador y Transeúntes',
        explanation:
          'El pilotaje remoto aleja al operador del contacto directo con la vegetación en pendientes pronunciadas respecto a la mochila manual, siempre que se mantenga una mezcla segura, trasvase cerrado y distancias de seguridad a sotavento.',
        practicalTip:
          'Las zonas de exclusión para transeúntes y el Equipo de Protección Individual (EPI) durante la carga del depósito siguen siendo obligatorios.',
        sourceRef: '3E-UAVspray (UNITO, 2025) · Pulvédrone (FR)',
      },
    },
    gaps: {
      label: '4. Lagunas EFSA / OCDE',
      topic: {
        subtitle: 'EFSA · OCDE · ISO 23117-1/-2',
        title: 'Lagunas de Datos Armonizados y Normalización',
        explanation:
          'Los grupos de trabajo de EFSA y OCDE señalan que los modelos actuales de evaluación de riesgo de plaguicidas en la UE fueron calibrados para equipos terrestres y aeronaves tripuladas, faltando curvas validadas de dispersión de estela para UAS.',
        practicalTip:
          'Los ensayos normalizados bajo ISO 23117-1/-2 aportan la evidencia reproducible necesaria para cubrir estas lagunas regulatorias.',
        sourceRef: 'EFSA Journal (2022) · OECD Series on Pesticides No. 105',
      },
    },
  },
  filterAll: 'Todas las Fuentes',
  filterProjects: 'Proyectos',
  filterIsoStandards: 'Normas ISO',
  filterEfsaOecd: 'EFSA / OCDE',
  projectFocusLabel: 'Enfoque',
  projectCropsLabel: 'Cultivos',
  projectEntityLabels: {
    coordinator: 'Coordinador',
    standard_body: 'Comité Técnico / Organismo',
    scientific_body: 'Entidad Emisora',
  },
  projectFindingsLabel: 'Resultados Publicados',
  projectFindingsPendingNote: 'Proyecto iniciado en 2026; resultados revisados por pares en curso.',
  projectOpenSourceCta: 'Fuente Oficial',

  videosTitleSuffix: 'Guía',
  videosHeaderSubtitle: 'Eventos, vídeos educativos, checklist, FAQs y glosario',
  verifiedProgressTemplate: 'Confirmados',
  checklistGuideAria: 'Acerca de la Guía',
  videosTabsAria: 'Secciones de la Guía',
  tabBriefings: 'Medios',
  mediaEventsHeading: 'Foros Técnicos y Transferencia de Conocimiento',
  mediaVideosHeading: 'Microvídeos Educativos',
  eventWebsiteCta: 'Web del Evento',
  eventVideoCta: 'Reportaje RTP2',
  eventReportPdfCta: 'Informe Completo (PDF)',
  eventReportSummaryTitle: 'Conclusiones Clave del Informe',
  tabChecklist: 'Checklist',
  tabFaq: 'FAQ',
  tabGlossary: 'Glosario',
  readyForDispatch: 'Todo Confirmado',
  dispatchReadiness: 'Comprobaciones Previas',
  resetBtn: 'Reiniciar',
  groupReady: 'Listo',
  groupPending: 'Pendiente',
  verifiedUnit: 'marcados',
  checklistGroups: {
    legal_label: {
      label: 'Legal y Etiqueta PPP',
      tip: 'Excepción nacional vigente y autorización aérea explícita en el producto.',
    },
    aviation_geozones: {
      label: 'Aviación y Zonas Geográficas',
      tip: 'Categoría Específica, zonas geográficas UAS ED-318 y doble acreditación piloto/aplicador.',
    },
    safety_weather: {
      label: 'Seguridad, Boquillas y Clima',
      tip: 'Calibración de boquillas aprobadas, bandas de seguridad y registro meteorológico.',
    },
  },
  checklistInfo: {
    subtitle: 'Vídeos · Checklist · FAQ · Glosario',
    title: 'Cómo Usar la Guía de Campo',
    explanation:
      'Acceda a píldoras de vídeo de 1–2 min, lista de comprobación legal y de seguridad (guardada solo en su dispositivo), preguntas frecuentes basadas en evidencia y definiciones técnicas.',
    practicalTip:
      'Verifique siempre los límites operacionales cuantitativos directamente en su autorización nacional y la etiqueta del producto.',
  },
  videoProductionBadge: 'En producción · Vista previa de guion y capítulos',
  videoPublishedBadge: 'Vídeo Oficial Disponible',
  videoSubtitlesLabel: 'Idiomas de Subtítulos Previstos',
  videoChaptersTitle: 'Capítulos del Vídeo',
  videoRuntimeLabel: 'Duración',
  closeVideoSheetAria: 'Cerrar reproductor de vídeo',
  watchVideoCta: 'Abrir',
  videoTagLabels: {
    regulatory: 'Normativa UE',
    field_comparison: 'Ámbito de Campo',
    physics_consensus: 'Física 3D',
    operator_safety: 'Seguridad y ULV',
  },
  faqLead: 'Respuestas concisas a las dudas legales, operacionales y científicas más habituales.',
  faqCategoryLabels: {
    legal: 'Legal',
    technical: 'Técnico',
    operations: 'Operacional',
  },
  glossaryLead: 'Toque cualquier término para consultar una definición concisa basada en evidencia.',
  glossaryTermMeta: {
    'gl-droplet-spectrum': {
      code: 'µm · ASABE',
      subtitle: 'Distribución Volumétrica y Numérica (µm)',
    },
    'gl-air-induction': {
      code: 'Venturi',
      subtitle: 'Generador de Gotas Antideriva',
    },
    'gl-sdrt': {
      code: 'TRD',
      subtitle: 'Equipos y Configuraciones Antideriva',
    },
    'gl-buffer-zone': {
      code: 'Banda de Seguridad',
      subtitle: 'Distancia de Protección a Sotavento',
    },
    'gl-thermal-inversion': {
      code: 'Inversión',
      subtitle: 'Condición Atmosférica de Alto Riesgo',
    },
    'gl-spot-application': {
      code: 'Aplicación Localizada',
      subtitle: 'Tratamiento Dirigido a Focos Específicos',
    },
    'gl-vra': {
      code: 'VRA',
      subtitle: 'Dosificación Ajustada por Copa y Zonas',
    },
    'gl-rtk': {
      code: 'RTK',
      subtitle: 'Posicionamiento GNSS Centimétrico',
    },
    'gl-canopy-lai': {
      code: 'Copa · LAI',
      subtitle: 'Estructura 3D del Cultivo y Densidad Foliar',
    },
    'gl-ppe': {
      code: 'EPI',
      subtitle: 'Protección Obligatoria del Operador',
    },
  },
};

const IT_IT_DICTIONARY: UiDictionary = {
  inPracticeLabel: 'Contesto Scientifico e Normativo',
  gotItLabel: 'Capito',
  closePopupAria: 'Chiudi finestra informativa',
  moreInfoAriaPrefix: 'Maggiori informazioni su',
  expandAriaPrefix: 'Espandi',
  collapseAriaPrefix: 'Comprimi',
  pendingConfirmationBadge: 'In attesa di conferma ufficiale',
  verifiedSourceBadge: 'Fonte ufficiale verificata',
  sourceRefLabel: 'Fonte',

  brandHomeAria: 'Home Guida RENOVATE AKTA Droni',
  brandMarkAlt: 'Marchio ufficiale RENOVATE',
  tpTopicKicker: 'TP4 · Topic 4.5',
  selectLanguageAria: 'Seleziona lingua del partner',
  partnerLanguagesLabel: 'Lingue del consorzio',
  headerTitle: 'RENOVATE · Guida AKTA Droni',
  headerSubtitle: 'Osservatorio Normativo e Scientifico di Campo',
  navAria: 'Navigazione principale RENOVATE',
  navEuLaw: 'Norme',
  navPrerequisite: 'Requisiti',
  navScience: 'Scienza UE',
  navVideos: 'Guida',
  euFlagAria: 'Bandiera dell’Unione europea',
  footerFunding:
    'Finanziato dall’Unione europea · Horizon Europe Grant Agreement n. 101134024 · Consorzio RENOVATE',
  footerDisclaimer:
    'Le opinioni espresse appartengono esclusivamente agli autori e non riflettono necessariamente quelle dell’Unione europea o della REA.',

  welcomeBadge: 'Horizon Europe · GA 101134024',
  welcomeTitle: 'Irrorazione con Droni in Colture Speciali',
  welcomeLead:
    'Risorsa educativa aperta sviluppata nel progetto Horizon Europe RENOVATE per supportare agricoltori, consulenti e formatori nella comprensione delle norme UE e nazionali, delle evidenze scientifiche e dei requisiti di sicurezza operativa per i Sistemi Aerei a Pilotaggio Remoto per l’Irrorazione (UASS).',
  welcomeQuickLangLabel: 'Seleziona Lingua dell’Interfaccia',
  welcomePillarsAria: 'Pilastri della guida',
  welcomePillarLawTitle: 'Norme UE e Nazionali',
  welcomePillarLawNote:
    'Quadri fitosanitario e aeronautico negli Stati membri.',
  welcomePillarScienceTitle: 'Evidenze Scientifiche',
  welcomePillarScienceNote:
    'Prove europee pubblicate, mitigazione della deriva e norme ISO.',
  welcomePillarVideosTitle: 'Guida Operativa',
  welcomePillarVideosNote:
    'Verifiche pre-volo, video formativi, FAQ e glossario.',
  welcomeConsortiumTitle: 'Ambito del Consorzio RENOVATE',
  welcomeConsortiumNote:
    'Sviluppato nel WP5 AKTA Droni (TP4 Topic 4.5) su norme UE, paesi del consorzio (PT, ES, FR, IT, BE, PL, CY, CZ), altri Stati membri e riferimenti internazionali.',
  welcomeExploreCta: 'Esplora la Guida',

  lawTitleSuffix: 'Norme',
  lawHeaderSubtitle: 'Quadri normativi fitosanitari e aeronautici UE e nazionali',
  lawOverviewLabel: 'Panoramica Norme',
  lawOverviewTopic: {
    subtitle: 'Direttiva 2009/128/CE · Reg. (UE) 2019/947',
    title: 'Doppio Quadro Europeo',
    explanation:
      'L’irrorazione agricola con UAS rientra in due quadri paralleli in Europa: (1) Fitosanitario (Direttiva 2009/128/CE Art. 9 e Reg. 1107/2009, più la proposta Omnibus X Art. 9 bis), e (2) Aviazione Civile (Reg. EASA 2019/947 e Categoria Specifica SORA 2.5).',
    practicalTip:
      'Tocca la barra Paese per passare dalla panoramica dell’Unione europea ai singoli regimi nazionali.',
  },
  countryBarLabel: 'Paese',
  euBaselineName: 'Unione europea',
  changeCountryLabel: 'Cambia',
  sheetSelectCountryTitle: 'Seleziona Paese',
  closeSheetAria: 'Chiudi selettore paese',
  sectionEuLabel: 'Unione europea',
  sectionConsortiumLabel: 'Consorzio RENOVATE',
  sectionBenchmarkLabel: 'Riferimenti Europei',
  otherEuGuidance: {
    title: 'Altri Stati membri dell’UE',
    body: 'Negli Stati membri dell’UE non elencati singolarmente si applica per difetto il divieto di irrorazione aerea previsto dalla Direttiva 2009/128/CE (Art. 9) e il regime di Categoria Specifica EASA (Reg. (UE) 2019/947). Verificare sempre le deroghe nazionali presso l’autorità fitosanitaria e consultare le zone geografiche ufficiali.',
    ctaLabel: 'Geozone UE (EASA)',
  },
  countrySearchPlaceholder: 'Cerca paese...',
  countrySearchAria: 'Cerca paesi',
  countrySelectorAria: 'Seleziona paese o Unione europea',
  noCountriesMatch: 'Nessun paese corrisponde a questo filtro.',
  backToEuOverview: 'Torna alla UE',
  trackBadgePhyto: 'Fitosanitario',
  trackBadgeAviation: 'Aviazione',
  lineLegalBasis: '1. Base Giuridica',
  lineEligibleScenarios: '2. Scenari Ammessi',
  lineAuthorisedPpps: '3. Prodotti Fitosanitari Autorizzati',
  lineAviationReq: '4. Requisiti Aeronautici',
  lineApplicatorReq: '5. Abilitazioni dell’Applicatore',
  portalBtnPhyto: 'Portale Fitosanitario',
  portalBtnAviation: 'Portale Aviazione',
  portalBtnGeoZones: 'Mappa Zone Geografiche',
  portalBtnLegislation: 'Normativa Nazionale',
  portalsPendingNote: 'I link ai portali ufficiali delle autorità nazionali sono in fase di validazione.',
  runPrerequisitePrefix: 'Verifica Requisiti per',
  euTracksLinksPending: 'I link ufficiali EUR-Lex ed EASA sono in fase di verifica.',

  prereqTitleSuffix: 'Verifica Legale',
  prereqSubtitle: 'Verifica normativa preliminare per giurisdizione e scenario',
  prereqInfoAria: 'Informazioni sulla verifica dei prerequisiti',
  prereqInfoTopic: {
    subtitle: 'Albero Decisionale in 4 Passi',
    title: 'Come Funziona la Verifica',
    explanation:
      'Lo strumento controlla quattro prerequisiti legali essenziali rispetto al paese selezionato: stato giuridico, scenario di pendenza/accessibilità da terra, autorizzazione aerea esplicita del prodotto fitosanitario e abilitazioni aeronautiche + applicatore.',
    practicalTip:
      'Non rilascia autorizzazioni al volo né classi SAIL; verificare sempre i requisiti vigenti sui portali ufficiali.',
  },
  scenarioBarLabel: 'Scenario Attivo',
  editScenarioLabel: 'Modifica',
  sheetScenarioTitle: 'Parametri dello Scenario',
  closeScenarioSheetAria: 'Chiudi editor scenario',
  viewResultCta: 'Vedi Risultato',
  scenarioShort: {
    steepNoGround: 'Forte pendenza',
    flatAccessible: 'Terreno pianeggiante',
    experimentalRd: 'Prova R&S',
  },
  pppShort: {
    yes: 'Etichetta aerea',
    no: 'Senza etichetta aerea',
    unsure: 'Etichetta incerta',
  },
  credentialsShort: {
    yes: 'Abilitazioni valide',
    no: 'Abilitazioni mancanti',
  },
  q1Country: '1. Stato membro / Giurisdizione',
  q2Scenario: '2. Scenario di Campo / Accesso da Terra',
  q3PppLabel: '3. Etichetta del Prodotto Fitosanitario per Uso Aereo',
  q4Credentials: '4. Abilitazioni Aeronautiche (SORA) e Applicatore',
  scenarioOptions: {
    steepNoGround: 'Forte pendenza / inaccessibile alle irroratrici terrestri',
    flatAccessible: 'Terreno pianeggiante / accessibile a irroratrici terrestri',
    experimentalRd: 'Parcella autorizzata per prove sperimentali / R&S',
  },
  pppOptions: {
    yes: 'Sì — Il prodotto dispone di autorizzazione aerea/UAS esplicita',
    no: 'No — Etichetta convenzionale senza approvazione aerea',
    unsure: 'Incerto — Stato dell’etichetta non ancora verificato',
  },
  credentialsOptions: {
    yes: 'Sì — Autorizzazione Categoria Specifica e patentino applicatore validi',
    no: 'No — Abilitazioni aeronautiche o fitosanitarie mancanti',
  },
  verdictLegalBlock: 'BLOCCO LEGALE',
  verdictDerogationRequired: 'DEROGA / PROVA OBBLIGATORIA',
  verdictVerifyNational: 'VERIFICARE NORME NAZIONALI',
  verdictSummaryLabel: 'Esito Preliminare',
  missingPrerequisitesTitle: 'Prerequisiti e Note Legali',
  noMissingPrerequisitesNote:
    'I prerequisiti di base risultano coerenti con un percorso in deroga; confermare i permessi attivi presso le autorità indicate.',
  officialAuthoritiesBoxTitle: 'Autorità Nazionali Competenti',
  officialEuAuthoritiesBoxTitle: 'Autorità Europee Competenti',
  prereqDisclaimerTitle: 'Solo Orientamento Informativo',
  prereqDisclaimerBody:
    'Questo strumento fornisce un orientamento normativo preliminare e non sostituisce valutazioni o autorizzazioni formali delle autorità fitosanitarie e aeronautiche.',
  prereqReasons: {
    euBaselineArt9Note:
      'Ai sensi della Direttiva 2009/128/CE (Art. 9), l’irrorazione aerea è vietata per difetto salvo deroga nazionale, autorizzazione aerea esplicita del prodotto fitosanitario (Reg. (CE) 1107/2009) e autorizzazione EASA in Categoria Specifica / SORA 2.5 (Reg. (UE) 2019/947).',
    euSelectMemberStatePrompt:
      'Seleziona il tuo Stato membro nell’editor sopra per verificare i percorsi nazionali di deroga e le autorità competenti.',
    noCommercialRAndDOnly:
      'Questa giurisdizione consente attualmente solo attività sperimentali o di R&S; ogni altra irrorazione è legalmente bloccata.',
    flatGroundAlternative:
      'Ai sensi dell’Art. 9 della Direttiva 2009/128/CE, l’irrorazione aerea è generalmente preclusa se esistono macchine terrestri idonee.',
    pppLabelMissing:
      'È vietato irrorare un prodotto fitosanitario privo di autorizzazione aerea/UAS esplicita o di permesso d’emergenza attivo (Art. 53).',
    pppLabelUnsure:
      'Verificare se il prodotto è incluso nel registro nazionale delle deroghe aeree prima di pianificare il trattamento.',
    credentialsMissing:
      'Sono obbligatori sia l’Autorizzazione Operativa EASA in Categoria Specifica (OA/PDRA/LUC) sia il patentino nazionale di applicatore.',
    derogationPathNote:
      'Prima del volo è necessaria una deroga nazionale esplicita (Art. 9), un piano annuale o un permesso sperimentale.',
    confirmPortalsNote:
      'Confermare finestre di preavviso, colture ammesse e zone geografiche UAS sui portali ufficiali.',
  },

  scienceTitleSuffix: 'Scienza UE',
  scienceSubtitle: 'Progetti europei di ricerca, consenso scientifico e norme ISO',
  scienceTabsAria: 'Sezioni Scienza UE',
  tabProjects: 'Progetti',
  tabConsensusInfographic: 'Consenso Chiave',
  projectSearchPlaceholder: 'Cerca progetti e ISO...',
  projectSearchAria: 'Cerca progetti scientifici e norme',
  filterButtonLabel: 'Filtra',
  sheetFilterProjectsTitle: 'Filtra Fonti',
  closeFilterSheetAria: 'Chiudi filtro fonti',
  noProjectsMatch: 'Nessun progetto corrisponde alla ricerca o al filtro.',
  projectDetailsExpand: 'Dettagli',
  projectDetailsCollapse: 'Nascondi',
  infographicTitle: 'Consenso Scientifico e Lacune nei Dati Normativi',
  infographicLead:
    'Sintesi dei principi fisici consolidati e delle lacune nei modelli EFSA/OCSE. Tocca ogni area per i dettagli.',
  infographicTapHint: 'Tocca i punti (1–4) per esaminare evidenze e lacune',
  infographicSvgAria:
    'Infografica vettoriale statica su downwash dei rotori, intercettazione della chioma, evaporazione ULV e zone di sicurezza dell’operatore',
  infographicDisclaimerTitle: 'Sintesi Scientifica Peer-Reviewed',
  infographicDisclaimerBody:
    'Illustra principi fisici qualitativi consolidati ed esigenze di valutazione EFSA/OCSE; le soglie quantitative appartengono ai singoli studi citati.',
  infographicHotspots: {
    downwash: {
      label: '1. Downwash e Chioma',
      topic: {
        subtitle: 'Aerodinamica · Intercettazione 3D',
        title: 'Downwash dei Rotori e Intercettazione 3D nella Chioma',
        explanation:
          'Il flusso discendente dei rotori spinge le gocce verso la parte superiore della chioma. Tuttavia, la turbolenza di scia varia fortemente con altezza di volo, velocità, carico dei rotori e geometria a terrazzamenti.',
        practicalTip:
          'Mantenere una quota costante dal suolo riduce il rimbalzo turbolento sopra filari densi o terrazzati.',
        sourceRef: 'Pulvédrone (IFV / INRAE, 2025) · ISO 23117-2',
      },
    },
    ulv: {
      label: '2. ULV e Deriva',
      topic: {
        subtitle: 'Fisica delle Gocce · ISO 23117',
        title: 'Evaporazione ULV e Deriva Fuori Bersaglio',
        explanation:
          'Operando a volume ultra-basso (ULV), le gocce fini evaporano rapidamente in aria calda o secca, riducendo il diametro e aumentando il potenziale di deriva sottovento.',
        practicalTip:
          'Le prove peer-reviewed dimostrano costantemente che gli ugelli antideriva a iniezione d’aria riducono la frazione fine rispetto agli ugelli a cono cavo tradizionali.',
        sourceRef: 'ISO 23117-1:2023 · ICAERUS (GA 101060643)',
      },
    },
    exposure: {
      label: '3. Sicurezza Operatore',
      topic: {
        subtitle: 'Salute Occupazionale · Metrica Non Finanziaria',
        title: 'Esposizione dell’Operatore e degli Astanti',
        explanation:
          'Il pilotaggio remoto allontana l’operatore dal contatto diretto con la vegetazione su pendii ripidi rispetto all’irrorazione a spalla, purché siano rispettate miscelazione sicura, travaso chiuso e distanze di sicurezza.',
        practicalTip:
          'Restano obbligatori le aree di esclusione per gli astanti e i Dispositivi di Protezione Individuale (DPI) durante il carico del serbatoio.',
        sourceRef: '3E-UAVspray (UNITO, 2025) · Pulvédrone (FR)',
      },
    },
    gaps: {
      label: '4. Lacune EFSA / OCSE',
      topic: {
        subtitle: 'EFSA · OCDE · ISO 23117-1/-2',
        title: 'Lacune nei Dati Armonizzati e Standardizzazione',
        explanation:
          'I gruppi di lavoro EFSA e OCSE evidenziano che gli attuali modelli europei di valutazione del rischio sono stati calibrati su macchine terrestri e aeromobili con equipaggio, mancando curve validate di dispersione della scia UAS.',
        practicalTip:
          'Le prove standardizzate secondo ISO 23117-1/-2 forniscono i dati riproducibili necessari a colmare tali lacune.',
        sourceRef: 'EFSA Journal (2022) · OECD Series on Pesticides No. 105',
      },
    },
  },
  filterAll: 'Tutte le Fonti',
  filterProjects: 'Progetti',
  filterIsoStandards: 'Norme ISO',
  filterEfsaOecd: 'EFSA / OCSE',
  projectFocusLabel: 'Focus',
  projectCropsLabel: 'Colture',
  projectEntityLabels: {
    coordinator: 'Coordinatore',
    standard_body: 'Comitato Tecnico / Ente',
    scientific_body: 'Ente Emittente',
  },
  projectFindingsLabel: 'Risultati Pubblicati',
  projectFindingsPendingNote: 'Progetto avviato nel 2026; risultati peer-reviewed in corso.',
  projectOpenSourceCta: 'Fonte Ufficiale',

  videosTitleSuffix: 'Guida',
  videosHeaderSubtitle: 'Eventi, video formativi, checklist, FAQ e glossario',
  verifiedProgressTemplate: 'Confermati',
  checklistGuideAria: 'Informazioni sulla Guida',
  videosTabsAria: 'Sezioni della Guida',
  tabBriefings: 'Media',
  mediaEventsHeading: 'Forum Tecnici e Trasferimento di Conoscenze',
  mediaVideosHeading: 'Micro-Video Formativi',
  eventWebsiteCta: 'Sito dell’Evento',
  eventVideoCta: 'Servizio TV RTP2',
  eventReportPdfCta: 'Rapporto Completo (PDF)',
  eventReportSummaryTitle: 'Sintesi e Risultati del Rapporto',
  tabChecklist: 'Checklist',
  tabFaq: 'FAQ',
  tabGlossary: 'Glossario',
  readyForDispatch: 'Tutto Confermato',
  dispatchReadiness: 'Verifiche Pre-Operazione',
  resetBtn: 'Ripristina',
  groupReady: 'OK',
  groupPending: 'Da fare',
  verifiedUnit: 'verificati',
  checklistGroups: {
    legal_label: {
      label: 'Normativa ed Etichetta PPP',
      tip: 'Deroga nazionale attiva e autorizzazione aerea esplicita sul prodotto.',
    },
    aviation_geozones: {
      label: 'Aviazione e Zone Geografiche',
      tip: 'Categoria Specifica, zone geografiche UAS ED-318 e doppia abilitazione pilota/applicatore.',
    },
    safety_weather: {
      label: 'Sicurezza, Ugelli e Meteo',
      tip: 'Calibrazione ugelli approvati, fasce di rispetto e registrazione meteo.',
    },
  },
  checklistInfo: {
    subtitle: 'Video · Checklist · FAQ · Glossario',
    title: 'Come Usare la Guida Operativa',
    explanation:
      'Consulta brevi video di 1–2 min, una checklist legale e di sicurezza (salvata solo sul dispositivo), FAQ basate su evidenze e definizioni tecniche.',
    practicalTip:
      'Verifica sempre i limiti operativi quantitativi direttamente nella deroga nazionale e sull’etichetta del prodotto.',
  },
  videoProductionBadge: 'In produzione · Anteprima copione e capitoli',
  videoPublishedBadge: 'Video Ufficiale Disponibile',
  videoSubtitlesLabel: 'Lingue Sottotitoli Previste',
  videoChaptersTitle: 'Capitoli del Video',
  videoRuntimeLabel: 'Durata',
  closeVideoSheetAria: 'Chiudi lettore video',
  watchVideoCta: 'Apri',
  videoTagLabels: {
    regulatory: 'Norme UE',
    field_comparison: 'Ambito di Campo',
    physics_consensus: 'Fisica 3D',
    operator_safety: 'Sicurezza & ULV',
  },
  faqLead: 'Risposte sintetiche ai quesiti legali, operativi e scientifici più comuni.',
  faqCategoryLabels: {
    legal: 'Legale',
    technical: 'Tecnico',
    operations: 'Operativo',
  },
  glossaryLead: 'Tocca qualsiasi termine per una definizione sintetica basata su evidenze.',
  glossaryTermMeta: {
    'gl-droplet-spectrum': {
      code: 'µm · ASABE',
      subtitle: 'Distribuzione Volumetrica e Numerica (µm)',
    },
    'gl-air-induction': {
      code: 'Venturi',
      subtitle: 'Generatore di Gocce Antideriva',
    },
    'gl-sdrt': {
      code: 'SDRT',
      subtitle: 'Dispositivi e Configurazioni Antideriva',
    },
    'gl-buffer-zone': {
      code: 'Fascia di Rispetto',
      subtitle: 'Distanza di Protezione Sottovento',
    },
    'gl-thermal-inversion': {
      code: 'Inversione',
      subtitle: 'Condizione Atmosferica ad Alto Rischio',
    },
    'gl-spot-application': {
      code: 'Trattamento Localizzato',
      subtitle: 'Applicazione Localizzata su Focolai',
    },
    'gl-vra': {
      code: 'VRA',
      subtitle: 'Dosaggio Variabile per Chioma e Zone',
    },
    'gl-rtk': {
      code: 'RTK',
      subtitle: 'Posizionamento GNSS Centimetrico',
    },
    'gl-canopy-lai': {
      code: 'Chioma · LAI',
      subtitle: 'Struttura 3D della Coltura e Densità Fogliare',
    },
    'gl-ppe': {
      code: 'DPI',
      subtitle: 'Protezione Obbligatoria dell’Operatore',
    },
  },
};

const FR_FR_DICTIONARY: UiDictionary = {
  inPracticeLabel: 'Contexte Scientifique et Réglementaire',
  gotItLabel: 'Compris',
  closePopupAria: 'Fermer la fenêtre d’information',
  moreInfoAriaPrefix: 'Plus d’informations sur',
  expandAriaPrefix: 'Déplier',
  collapseAriaPrefix: 'Replier',
  pendingConfirmationBadge: 'En attente de confirmation officielle',
  verifiedSourceBadge: 'Source officielle vérifiée',
  sourceRefLabel: 'Source',

  brandHomeAria: 'Accueil du Guide RENOVATE AKTA Drones',
  brandMarkAlt: 'Logo officiel RENOVATE',
  tpTopicKicker: 'TP4 · Thème 4.5',
  selectLanguageAria: 'Sélectionner la langue du partenaire',
  partnerLanguagesLabel: 'Langues du consortium',
  headerTitle: 'RENOVATE · Guide AKTA Drones',
  headerSubtitle: 'Observatoire Réglementaire et Scientifique de Terrain',
  navAria: 'Navigation principale RENOVATE',
  navEuLaw: 'Règles',
  navPrerequisite: 'Prérequis',
  navScience: 'Science UE',
  navVideos: 'Guide',
  euFlagAria: 'Drapeau de l’Union européenne',
  footerFunding:
    'Financé par l’Union européenne · Convention de subvention Horizon Europe n° 101134024 · Consortium RENOVATE',
  footerDisclaimer:
    'Les points de vue et avis exprimés n’engagent que leurs auteurs et ne reflètent pas nécessairement ceux de l’Union européenne ou de la REA.',

  welcomeBadge: 'Horizon Europe · GA 101134024',
  welcomeTitle: 'Pulvérisation par Drones en Cultures Spécialisées',
  welcomeLead:
    'Ressource éducative ouverte développée dans le cadre du projet Horizon Europe RENOVATE pour aider les agriculteurs, conseillers et formateurs à comprendre les réglementations européennes et nationales, les données scientifiques et les exigences de sécurité opérationnelle des systèmes de pulvérisation aérienne sans pilote (UASS).',
  welcomeQuickLangLabel: 'Choisir la Langue de l’Interface',
  welcomePillarsAria: 'Piliers du guide',
  welcomePillarLawTitle: 'Règles UE et Nationales',
  welcomePillarLawNote:
    'Cadres phytosanitaire et aéronautique dans les États membres.',
  welcomePillarScienceTitle: 'Preuves Scientifiques',
  welcomePillarScienceNote:
    'Essais européens publiés, atténuation de la dérive et normes ISO.',
  welcomePillarVideosTitle: 'Guide Opérationnel',
  welcomePillarVideosNote:
    'Vérifications pré-vol, vidéos pédagogiques, FAQ et glossaire.',
  welcomeConsortiumTitle: 'Périmètre du Consortium RENOVATE',
  welcomeConsortiumNote:
    'Développé dans le WP5 AKTA Drones (TP4 Thème 4.5) couvrant le droit de l’UE, les pays du consortium (PT, ES, FR, IT, BE, PL, CY, CZ), les autres États membres et les références internationales.',
  welcomeExploreCta: 'Explorer le Guide',

  lawTitleSuffix: 'Règles',
  lawHeaderSubtitle: 'Cadres phytosanitaires et aéronautiques européens et nationaux',
  lawOverviewLabel: 'Aperçu des Règles',
  lawOverviewTopic: {
    subtitle: 'Directive 2009/128/CE · Règl. (UE) 2019/947',
    title: 'Double Cadre Européen',
    explanation:
      'La pulvérisation agricole par UAS relève de deux cadres parallèles en Europe : (1) Phytosanitaire (Directive 2009/128/CE Art. 9 et Règl. 1107/2009, ainsi que la proposition Omnibus X Art. 9 bis), et (2) Aviation Civile (Règl. EASA 2019/947 et Catégorie Spécifique SORA 2.5).',
    practicalTip:
      'Touchez la barre Pays pour basculer entre la vue d’ensemble de l’Union européenne et chaque régime national.',
  },
  countryBarLabel: 'Pays',
  euBaselineName: 'Union européenne',
  changeCountryLabel: 'Changer',
  sheetSelectCountryTitle: 'Sélectionner un Pays',
  closeSheetAria: 'Fermer le sélecteur de pays',
  sectionEuLabel: 'Union européenne',
  sectionConsortiumLabel: 'Consortium RENOVATE',
  sectionBenchmarkLabel: 'Références Européennes',
  otherEuGuidance: {
    title: 'Autres États membres de l’UE',
    body: 'Dans les États membres de l’UE non listés individuellement, l’interdiction générale de pulvérisation aérienne de la Directive 2009/128/CE (Art. 9) et les règles de la Catégorie Spécifique EASA (Règl. (UE) 2019/947) s’appliquent par défaut. Vérifiez toujours les dérogations nationales auprès de votre autorité phytosanitaire et consultez les zones géographiques officielles.',
    ctaLabel: 'Zones géo UE (EASA)',
  },
  countrySearchPlaceholder: 'Rechercher un pays...',
  countrySearchAria: 'Rechercher des pays',
  countrySelectorAria: 'Sélectionner un pays ou l’Union européenne',
  noCountriesMatch: 'Aucun pays ne correspond à ce filtre.',
  backToEuOverview: 'Retour à l’UE',
  trackBadgePhyto: 'Phytosanitaire',
  trackBadgeAviation: 'Aviation',
  lineLegalBasis: '1. Base Juridique',
  lineEligibleScenarios: '2. Scénarios Éligibles',
  lineAuthorisedPpps: '3. Produits Phytopharmaceutiques Autorisés',
  lineAviationReq: '4. Exigences Aéronautiques',
  lineApplicatorReq: '5. Certifications de l’Applicateur',
  portalBtnPhyto: 'Portail Phytosanitaire',
  portalBtnAviation: 'Portail Aviation',
  portalBtnGeoZones: 'Carte Zones Géographiques',
  portalBtnLegislation: 'Texte National',
  portalsPendingNote: 'Les liens vers les portails officiels des autorités nationales sont en cours de validation.',
  runPrerequisitePrefix: 'Vérifier les Prérequis pour',
  euTracksLinksPending: 'Les liens officiels EUR-Lex et EASA sont en cours de vérification.',

  prereqTitleSuffix: 'Vérification Légale',
  prereqSubtitle: 'Contrôle réglementaire préliminaire par juridiction et scénario',
  prereqInfoAria: 'À propos de la vérification des prérequis',
  prereqInfoTopic: {
    subtitle: 'Arbre de Décision en 4 Étapes',
    title: 'Fonctionnement de la Vérification',
    explanation:
      'Cet outil vérifie quatre prérequis juridiques essentiels selon le pays sélectionné : statut national, scénario de pente/accessibilité au sol, autorisation aérienne explicite du produit phytopharmaceutique et qualifications aéronautique + applicateur.',
    practicalTip:
      'Il ne délivre ni autorisation de vol ni classe SAIL ; vérifiez toujours les exigences en vigueur sur les portails officiels.',
  },
  scenarioBarLabel: 'Scénario Actif',
  editScenarioLabel: 'Modifier',
  sheetScenarioTitle: 'Paramètres du Scénario',
  closeScenarioSheetAria: 'Fermer l’éditeur de scénario',
  viewResultCta: 'Voir le Résultat',
  scenarioShort: {
    steepNoGround: 'Forte pente',
    flatAccessible: 'Terrain plat',
    experimentalRd: 'Essai R&D',
  },
  pppShort: {
    yes: 'Mention aérienne',
    no: 'Sans mention aérienne',
    unsure: 'Mention incertaine',
  },
  credentialsShort: {
    yes: 'Titres valides',
    no: 'Titres manquants',
  },
  q1Country: '1. État membre / Juridiction',
  q2Scenario: '2. Scénario de Terrain / Accès au Sol',
  q3PppLabel: '3. Mention Aérienne du Produit Phytopharmaceutique',
  q4Credentials: '4. Qualifications Aéronautiques (SORA) et Applicateur',
  scenarioOptions: {
    steepNoGround: 'Forte pente / inaccessible aux pulvérisateurs terrestres',
    flatAccessible: 'Parcelle plane / accessible aux équipements terrestres',
    experimentalRd: 'Parcelle autorisée pour essai expérimental / R&D',
  },
  pppOptions: {
    yes: 'Oui — Le produit dispose d’une autorisation aérienne/UAS explicite',
    no: 'Non — Étiquette conventionnelle sans autorisation aérienne',
    unsure: 'Incertain — Statut de l’étiquette non encore vérifié',
  },
  credentialsOptions: {
    yes: 'Oui — Autorisation Catégorie Spécifique et Certiphyto/carte valides',
    no: 'Non — Qualifications aéronautiques ou phytosanitaires manquantes',
  },
  verdictLegalBlock: 'BLOCAGE LÉGAL',
  verdictDerogationRequired: 'DÉROGATION / ESSAI REQUIS',
  verdictVerifyNational: 'VÉRIFIER LES RÈGLES NATIONALES',
  verdictSummaryLabel: 'Statut Préliminaire',
  missingPrerequisitesTitle: 'Prérequis et Notes Juridiques',
  noMissingPrerequisitesNote:
    'Les prérequis de base concordent avec une voie dérogatoire ; confirmez les autorisations actives auprès des autorités ci-dessous.',
  officialAuthoritiesBoxTitle: 'Autorités Nationales Compétentes',
  officialEuAuthoritiesBoxTitle: 'Autorités Européennes Compétentes',
  prereqDisclaimerTitle: 'Orientation Informative Uniquement',
  prereqDisclaimerBody:
    'Cet outil fournit une orientation réglementaire préliminaire et ne remplace pas l’évaluation ni les autorisations formelles des autorités phytosanitaires et aéronautiques.',
  prereqReasons: {
    euBaselineArt9Note:
      'En vertu de la Directive 2009/128/CE (Art. 9), l’épandage aérien est interdit par défaut sauf dérogation nationale, autorisation aérienne explicite du produit phytopharmaceutique (Règl. (CE) 1107/2009) et autorisation EASA en Catégorie Spécifique / SORA 2.5 (Règl. (UE) 2019/947).',
    euSelectMemberStatePrompt:
      'Sélectionnez votre État membre ci-dessus pour consulter les voies nationales de dérogation et les autorités compétentes.',
    noCommercialRAndDOnly:
      'Cette juridiction n’autorise actuellement que les essais expérimentaux ou de R&D ; toute autre pulvérisation est légalement bloquée.',
    flatGroundAlternative:
      'Selon l’Art. 9 de la Directive 2009/128/CE, la pulvérisation aérienne est généralement bloquée lorsqu’un équipement terrestre viable peut intervenir en sécurité.',
    pppLabelMissing:
      'L’application d’un produit phytopharmaceutique sans mention aérienne/UAS explicite ni dérogation d’urgence (Art. 53) est interdite.',
    pppLabelUnsure:
      'Vérifiez si le produit figure sur la liste nationale des dérogations aériennes avant toute planification.',
    credentialsMissing:
      'Une Autorisation Opérationnelle EASA en Catégorie Spécifique (OA/PDRA/LUC) et un certificat national d’applicateur sont tous deux obligatoires.',
    derogationPathNote:
      'Une dérogation nationale explicite (Art. 9), un plan annuel ou un permis expérimental est requis avant le vol.',
    confirmPortalsNote:
      'Confirmez les délais d’information préalable, les cultures éligibles et les zones géographiques UAS sur les portails officiels.',
  },

  scienceTitleSuffix: 'Science UE',
  scienceSubtitle: 'Projets de recherche européens, consensus scientifique et normes ISO',
  scienceTabsAria: 'Sections Science UE',
  tabProjects: 'Projets',
  tabConsensusInfographic: 'Consensus Clé',
  projectSearchPlaceholder: 'Rechercher projets et ISO...',
  projectSearchAria: 'Rechercher des projets scientifiques et normes',
  filterButtonLabel: 'Filtrer',
  sheetFilterProjectsTitle: 'Filtrer les Sources',
  closeFilterSheetAria: 'Fermer le filtre de sources',
  noProjectsMatch: 'Aucun projet ne correspond à cette recherche ou ce filtre.',
  projectDetailsExpand: 'Détails',
  projectDetailsCollapse: 'Masquer',
  infographicTitle: 'Consensus Scientifique et Lacunes Réglementaires',
  infographicLead:
    'Synthèse des principes physiques établis et des lacunes des modèles EFSA/OCDE. Touchez chaque zone pour voir les preuves.',
  infographicTapHint: 'Touchez les points (1–4) pour explorer preuves et lacunes',
  infographicSvgAria:
    'Infographie vectorielle statique sur le downwash des rotors, l’interception du feuillage, l’évaporation ULV et les zones de sécurité de l’opérateur',
  infographicDisclaimerTitle: 'Synthèse Scientifique Évaluée par des Pairs',
  infographicDisclaimerBody:
    'Illustre des principes physiques qualitatifs établis et les besoins d’évaluation EFSA/OCDE ; les seuils quantitatifs appartiennent strictement aux études citées.',
  infographicHotspots: {
    downwash: {
      label: '1. Downwash & Couvert',
      topic: {
        subtitle: 'Aérodynamique · Interception 3D',
        title: 'Souffle des Rotors (Downwash) et Interception 3D',
        explanation:
          'Le flux descendant multi-rotors entraîne les gouttelettes vers le haut de la canopée. Toutefois, la turbulence de sillage varie fortement selon la hauteur de vol, la vitesse, la charge des rotors et la géométrie en terrasses.',
        practicalTip:
          'Maintenir une hauteur constante par suivi de terrain réduit le rebond turbulent au-dessus des rangs denses ou en gradins.',
        sourceRef: 'Pulvédrone (IFV / INRAE, 2025) · ISO 23117-2',
      },
    },
    ulv: {
      label: '2. ULV & Dérive',
      topic: {
        subtitle: 'Physique des Gouttes · ISO 23117',
        title: 'Évaporation ULV et Dérive Hors Cible',
        explanation:
          'Les UAS opérant en ultra-bas volume (ULV), les fines gouttelettes s’évaporent rapidement par temps chaud ou sec, diminuant leur diamètre et augmentant la dérive sous le vent.',
        practicalTip:
          'Les essais évalués par des pairs montrent de façon constante que les buses anti-dérive à injection d’air réduisent la fraction fine par rapport aux buses à cône creux classiques.',
        sourceRef: 'ISO 23117-1:2023 · ICAERUS (GA 101060643)',
      },
    },
    exposure: {
      label: '3. Sécurité Opérateur',
      topic: {
        subtitle: 'Santé au Travail · Indicateur Non Financier',
        title: 'Exposition de l’Opérateur et des Riverains',
        explanation:
          'Le télépilotage éloigne l’opérateur du contact direct avec le feuillage en forte pente par rapport au pulvérisateur à dos, sous réserve d’une préparation sûre, d’un transfert fermé et du respect des distances sous le vent.',
        practicalTip:
          'Les périmètres d’exclusion pour les tiers et les Équipements de Protection Individuelle (EPI) lors du remplissage restent obligatoires.',
        sourceRef: '3E-UAVspray (UNITO, 2025) · Pulvédrone (FR)',
      },
    },
    gaps: {
      label: '4. Lacunes EFSA / OCDE',
      topic: {
        subtitle: 'EFSA · OCDE · ISO 23117-1/-2',
        title: 'Lacunes de Données et Normalisation',
        explanation:
          'Les groupes de travail EFSA et OCDE soulignent que les modèles européens actuels d’évaluation des risques ont été calibrés pour les pulvérisateurs terrestres et l’aviation habitée, sans courbes validées de dispersion pour UAS.',
        practicalTip:
          'Les essais normalisés selon ISO 23117-1/-2 fournissent les données reproductibles nécessaires pour combler ces lacunes.',
        sourceRef: 'EFSA Journal (2022) · OECD Series on Pesticides No. 105',
      },
    },
  },
  filterAll: 'Toutes les Sources',
  filterProjects: 'Projets',
  filterIsoStandards: 'Normes ISO',
  filterEfsaOecd: 'EFSA / OCDE',
  projectFocusLabel: 'Objectif',
  projectCropsLabel: 'Cultures',
  projectEntityLabels: {
    coordinator: 'Coordinateur',
    standard_body: 'Comité Technique / Organisme',
    scientific_body: 'Autorité Émettrice',
  },
  projectFindingsLabel: 'Résultats Publiés',
  projectFindingsPendingNote: 'Projet démarré en 2026 ; publications scientifiques à venir.',
  projectOpenSourceCta: 'Source Officielle',

  videosTitleSuffix: 'Guide',
  videosHeaderSubtitle: 'Événements, vidéos pédagogiques, checklist, FAQ et glossaire',
  verifiedProgressTemplate: 'Confirmés',
  checklistGuideAria: 'À propos du Guide',
  videosTabsAria: 'Sections du Guide',
  tabBriefings: 'Médias',
  mediaEventsHeading: 'Forums Techniques et Transfert de Connaissances',
  mediaVideosHeading: 'Micro-Vidéos Pédagogiques',
  eventWebsiteCta: 'Site de l’Événement',
  eventVideoCta: 'Reportage RTP2',
  eventReportPdfCta: 'Rapport Complet (PDF)',
  eventReportSummaryTitle: 'Synthèse et Conclusions du Rapport',
  tabChecklist: 'Checklist',
  tabFaq: 'FAQ',
  tabGlossary: 'Glossaire',
  readyForDispatch: 'Tout est Confirmé',
  dispatchReadiness: 'Contrôles Pré-Opération',
  resetBtn: 'Réinitialiser',
  groupReady: 'OK',
  groupPending: 'À faire',
  verifiedUnit: 'cochés',
  checklistGroups: {
    legal_label: {
      label: 'Légal & Étiquette PPP',
      tip: 'Dérogation nationale active et mention aérienne explicite sur le produit.',
    },
    aviation_geozones: {
      label: 'Aviation & Zones Géographiques',
      tip: 'Catégorie Spécifique, zones géographiques UAS ED-318 et double qualification.',
    },
    safety_weather: {
      label: 'Sécurité, Buses & Météo',
      tip: 'Calibrage des buses agréées, zones non traitées (ZNT) légales et relevé météorologique.',
    },
  },
  checklistInfo: {
    subtitle: 'Vidéos · Checklist · FAQ · Glossaire',
    title: 'Utiliser le Guide de Terrain',
    explanation:
      'Consultez des vidéos concises de 1–2 min, une checklist légale et de sécurité (enregistrée localement), une FAQ fondée sur les preuves et des définitions techniques.',
    practicalTip:
      'Vérifiez toujours les seuils quantitatifs exacts dans votre arrêté dérogatoire national et sur l’étiquette du produit.',
  },
  videoProductionBadge: 'En production · Aperçu du script et des chapitres',
  videoPublishedBadge: 'Vidéo Officielle Disponible',
  videoSubtitlesLabel: 'Langues de Sous-titres Prévues',
  videoChaptersTitle: 'Chapitres de la Vidéo',
  videoRuntimeLabel: 'Durée',
  closeVideoSheetAria: 'Fermer le lecteur vidéo',
  watchVideoCta: 'Ouvrir',
  videoTagLabels: {
    regulatory: 'Droit UE',
    field_comparison: 'Terrain vs. Sol',
    physics_consensus: 'Physique 3D',
    operator_safety: 'Sécurité & ULV',
  },
  faqLead: 'Réponses concises aux questions juridiques, opérationnelles et scientifiques fréquentes.',
  faqCategoryLabels: {
    legal: 'Juridique',
    technical: 'Technique',
    operations: 'Opérationnel',
  },
  glossaryLead: 'Touchez un terme pour afficher une définition concise fondée sur les preuves.',
  glossaryTermMeta: {
    'gl-droplet-spectrum': {
      code: 'µm · ASABE',
      subtitle: 'Distribution Volumique et Numérique (µm)',
    },
    'gl-air-induction': {
      code: 'Venturi',
      subtitle: 'Générateur de Gouttes Anti-Dérive',
    },
    'gl-sdrt': {
      code: 'SDRT',
      subtitle: 'Équipements et Réglages Anti-Dérive',
    },
    'gl-buffer-zone': {
      code: 'ZNT',
      subtitle: 'Distance de Protection Sous le Vent',
    },
    'gl-thermal-inversion': {
      code: 'Inversion',
      subtitle: 'Condition Atmosphérique à Haut Risque',
    },
    'gl-spot-application': {
      code: 'Traitement Localisé',
      subtitle: 'Application Localisée par Foyers',
    },
    'gl-vra': {
      code: 'VRA',
      subtitle: 'Modulation de Dose par Zone et Couvert',
    },
    'gl-rtk': {
      code: 'RTK',
      subtitle: 'Positionnement GNSS Centimétrique',
    },
    'gl-canopy-lai': {
      code: 'Canopée · LAI',
      subtitle: 'Structure 3D et Indice de Surface Foliaire',
    },
    'gl-ppe': {
      code: 'EPI',
      subtitle: 'Protection Obligatoire de l’Opérateur',
    },
  },
};

const NL_BE_DICTIONARY: UiDictionary = {
  inPracticeLabel: 'Wetenschappelijke en Juridische Context',
  gotItLabel: 'Begrepen',
  closePopupAria: 'Informatievenster sluiten',
  moreInfoAriaPrefix: 'Meer info over',
  expandAriaPrefix: 'Uitklappen',
  collapseAriaPrefix: 'Inklappen',
  pendingConfirmationBadge: 'In afwachting van officiële bevestiging',
  verifiedSourceBadge: 'Geverifieerde officiële bron',
  sourceRefLabel: 'Bron',

  brandHomeAria: 'Startpagina RENOVATE AKTA Drones Gids',
  brandMarkAlt: 'Officieel RENOVATE-logo',
  tpTopicKicker: 'TP4 · Topic 4.5',
  selectLanguageAria: 'Selecteer partnertaal',
  partnerLanguagesLabel: 'Consortiumtalen',
  headerTitle: 'RENOVATE · AKTA Drones Gids',
  headerSubtitle: 'Wettelijk en Wetenschappelijk Praktijkobservatorium',
  navAria: 'RENOVATE Hoofdnavigatie',
  navEuLaw: 'Regels',
  navPrerequisite: 'Vereisten',
  navScience: 'EU-Wetenschap',
  navVideos: 'Gids',
  euFlagAria: 'Vlag van de Europese Unie',
  footerFunding:
    'Gefinancierd door de Europese Unie · Horizon Europe-subsidieovereenkomst nr. 101134024 · RENOVATE-consortium',
  footerDisclaimer:
    'De geuite standpunten en meningen zijn uitsluitend die van de auteurs en weerspiegelen niet noodzakelijk die van de Europese Unie of het REA.',

  welcomeBadge: 'Horizon Europe · GA 101134024',
  welcomeTitle: 'Dronesproeien in Gespecialiseerde Teelten',
  welcomeLead:
    'Een open educatieve bron ontwikkeld binnen het Horizon Europe-project RENOVATE om landbouwers, adviseurs en opleiders te ondersteunen bij het begrijpen van Europese en nationale regelgeving, wetenschappelijk bewijs en operationele veiligheidsvereisten voor onbemande spuitsystemen (UASS).',
  welcomeQuickLangLabel: 'Selecteer Interfacetaal',
  welcomePillarsAria: 'Pijlers van de gids',
  welcomePillarLawTitle: 'EU- en Nationale Regels',
  welcomePillarLawNote:
    'Fytosanitaire en luchtvaartkaders in de lidstaten.',
  welcomePillarScienceTitle: 'Wetenschappelijk Bewijs',
  welcomePillarScienceNote:
    'Gepubliceerde Europese proeven, driftbeperking en ISO-normen.',
  welcomePillarVideosTitle: 'Operationele Gids',
  welcomePillarVideosNote:
    'Pre-flight checklists, educatieve video’s, FAQ’s en verklarende woordenlijst.',
  welcomeConsortiumTitle: 'Reikwijdte van het RENOVATE-consortium',
  welcomeConsortiumNote:
    'Ontwikkeld binnen WP5 AKTA Drones (TP4 Topic 4.5) met dekking van EU-regels, consortiumlanden (PT, ES, FR, IT, BE, PL, CY, CZ), overige lidstaten en internationale referenties.',
  welcomeExploreCta: 'Gids Verkennen',

  lawTitleSuffix: 'Regels',
  lawHeaderSubtitle: 'Europese en nationale fytosanitaire en luchtvaartkaders',
  lawOverviewLabel: 'Regelgeving Overzicht',
  lawOverviewTopic: {
    subtitle: 'Richtlijn 2009/128/EG · Verord. (EU) 2019/947',
    title: 'Tweeledig Europees Kader',
    explanation:
      'Luchtbespuiting in de landbouw met UAS valt in Europa onder twee parallelle kaders: (1) Fytosanitair (Richtlijn 2009/128/EG Art. 9 en Verord. 1107/2009, plus het voorstel Omnibus X Art. 9 bis), en (2) Burgerluchtvaart (EASA Verord. 2019/947 en Specifieke Categorie SORA 2.5).',
    practicalTip:
      'Tik op de balk Land om te wisselen tussen het EU-overzicht en de afzonderlijke nationale stelsels.',
  },
  countryBarLabel: 'Land',
  euBaselineName: 'Europese Unie',
  changeCountryLabel: 'Wijzigen',
  sheetSelectCountryTitle: 'Selecteer Land',
  closeSheetAria: 'Landselectie sluiten',
  sectionEuLabel: 'Europese Unie',
  sectionConsortiumLabel: 'RENOVATE-consortium',
  sectionBenchmarkLabel: 'Europese Referenties',
  otherEuGuidance: {
    title: 'Overige EU-lidstaten',
    body: 'Voor niet afzonderlijk vermelde EU-lidstaten gelden standaard het algemene verbod op luchtbespuiting onder Richtlijn 2009/128/EG (Art. 9) en de regels voor de Specifieke Categorie van EASA (Verord. (EU) 2019/947). Controleer altijd nationale afwijkingen bij uw fytosanitaire autoriteit en raadpleeg de officiële geozones.',
    ctaLabel: 'EASA EU-geozones',
  },
  countrySearchPlaceholder: 'Zoek land...',
  countrySearchAria: 'Landen zoeken',
  countrySelectorAria: 'Selecteer land of Europese Unie',
  noCountriesMatch: 'Geen landen komen overeen met dit filter.',
  backToEuOverview: 'Terug naar EU-overzicht',
  trackBadgePhyto: 'Fytosanitair',
  trackBadgeAviation: 'Luchtvaart',
  lineLegalBasis: '1. Rechtsgrondslag',
  lineEligibleScenarios: '2. In Aanmerking Komende Scenario’s',
  lineAuthorisedPpps: '3. Toegelaten Gewasbeschermingsmiddelen',
  lineAviationReq: '4. Luchtvaartvereisten',
  lineApplicatorReq: '5. Erkenning Toepasser',
  portalBtnPhyto: 'Fytosanitair Portaal',
  portalBtnAviation: 'Luchtvaartportaal',
  portalBtnGeoZones: 'Kaart Geografische Zones',
  portalBtnLegislation: 'Nationale Wetgeving',
  portalsPendingNote: 'Officiële portaallinks worden geverifieerd met nationale partners.',
  runPrerequisitePrefix: '4-Stappencheck Uitvoeren voor',
  euTracksLinksPending: 'Officiële EUR-Lex- en EASA-referentielinks worden geverifieerd.',

  prereqTitleSuffix: 'Juridische Check',
  prereqSubtitle: 'Voorafgaande reglementaire toetsing per rechtsgebied en scenario',
  prereqInfoAria: 'Over de vereistencheck',
  prereqInfoTopic: {
    subtitle: '4-Stappen Beslisboom',
    title: 'Hoe de Vereistencheck Werkt',
    explanation:
      'Dit hulpmiddel toetst vier essentiële wettelijke vereisten aan het gekozen land: status van de regelgeving, terrein-/bodemtoegangsscenario, uitdrukkelijke luchttoelating van het gewasbeschermingsmiddel en dubbele luchtvaart- en toepassingslicenties.',
    practicalTip:
      'Het kent geen vliegvergunningen of SAIL-klassen toe; controleer altijd de actuele eisen op de officiële portalen.',
  },
  scenarioBarLabel: 'Actief Scenario',
  editScenarioLabel: 'Bewerken',
  sheetScenarioTitle: 'Scenarioparameters',
  closeScenarioSheetAria: 'Scenario-editor sluiten',
  viewResultCta: 'Resultaat Bekijken',
  scenarioShort: {
    steepNoGround: 'Steile helling',
    flatAccessible: 'Vlak perceel',
    experimentalRd: 'O&O-proef',
  },
  pppShort: {
    yes: 'Luchttoelating',
    no: 'Geen luchttoelating',
    unsure: 'Etiket onzeker',
  },
  credentialsShort: {
    yes: 'Geldige attesten',
    no: 'Attesten ontbreken',
  },
  q1Country: '1. Lidstaat / Rechtsgebied',
  q2Scenario: '2. Veldscenario / Toegang vanaf de Grond',
  q3PppLabel: '3. Luchttoelating op het Etiket van het Middel',
  q4Credentials: '4. Luchtvaart- (SORA) en Toepasserscertificaten',
  scenarioOptions: {
    steepNoGround: 'Steile helling / ontoegankelijk voor veldspuiten',
    flatAccessible: 'Vlak akkerperceel / toegankelijk voor grondmachines',
    experimentalRd: 'Vergund perceel voor onderzoek / experimentele proef',
  },
  pppOptions: {
    yes: 'Ja — Product heeft expliciete lucht-/UAS-toelating',
    no: 'Nee — Regulier etiket zonder toelating voor luchtbespuiting',
    unsure: 'Onzeker — Etiketstatus nog niet geverifieerd',
  },
  credentialsOptions: {
    yes: 'Ja — Geldige Specifieke Categorie OA & fytolicentie',
    no: 'Nee — Luchtvaart- of fytosanitaire certificaten ontbreken',
  },
  verdictLegalBlock: 'WETTELIJKE BLOKKADE',
  verdictDerogationRequired: 'AFWIJKING / PROEFVERGUNNING VEREIST',
  verdictVerifyNational: 'NATIONALE REGELS CONTROLEREN',
  verdictSummaryLabel: 'Voorlopige Status',
  missingPrerequisitesTitle: 'Vereisten en Juridische Aantekeningen',
  noMissingPrerequisitesNote:
    'De basisvereisten sluiten aan bij een afwijkingsprocedure; bevestig geldige perceelvergunningen bij onderstaande autoriteiten.',
  officialAuthoritiesBoxTitle: 'Bevoegde Nationale Autoriteiten',
  officialEuAuthoritiesBoxTitle: 'Bevoegde Europese Autoriteiten',
  prereqDisclaimerTitle: 'Uitsluitend ter Oriëntatie',
  prereqDisclaimerBody:
    'Dit hulpmiddel biedt voorlopige reglementaire oriëntatie en vervangt geen formele beoordelingen of vergunningen van bevoegde fytosanitaire en luchtvaartautoriteiten.',
  prereqReasons: {
    euBaselineArt9Note:
      'Volgens Richtlijn 2009/128/EG (Art. 9) is luchtbespuiting standaard verboden, tenzij een nationale afwijking, expliciete luchttoelating van het gewasbeschermingsmiddel (Verord. (EG) 1107/2009) en een EASA Specifieke Categorie / SORA 2.5-vergunning (Verord. (EU) 2019/947) van toepassing zijn.',
    euSelectMemberStatePrompt:
      'Selecteer uw EU-lidstaat in de scenario-editor hierboven om nationale afwijkingsroutes en bevoegde autoriteiten te bekijken.',
    noCommercialRAndDOnly:
      'Dit rechtsgebied staat momenteel enkel O&O- of sandbox-proeven toe; niet-experimentele bespuiting is wettelijk geblokkeerd.',
    flatGroundAlternative:
      'Volgens Art. 9 van Richtlijn 2009/128/EG is luchtbespuiting doorgaans verboden wanneer veilige grondapparatuur inzetbaar is.',
    pppLabelMissing:
      'Het toepassen van gewasbeschermingsmiddelen zonder uitdrukkelijke lucht-/UAS-toelating of Art. 53-noodvergunning is verboden.',
    pppLabelUnsure:
      'Controleer of het beoogde middel op de nationale lijst voor luchtbespuiting staat voordat u een vlucht plant.',
    credentialsMissing:
      'Zowel een EASA Operationele Vergunning in de Specifieke Categorie (OA/PDRA/LUC) als een nationale fytolicentie zijn verplicht.',
    derogationPathNote:
      'Voorafgaand aan de vlucht is een uitdrukkelijke nationale Art. 9-afwijking, jaarplan of proefvergunning vereist.',
    confirmPortalsNote:
      'Controleer verplichte voorafgaande meldingen, toegestane teelten en UAS-geografische zones via de officiële portalen.',
  },

  scienceTitleSuffix: 'EU-Wetenschap',
  scienceSubtitle: 'Europese onderzoeksprojecten, wetenschappelijke consensus en ISO-normen',
  scienceTabsAria: 'Onderdelen EU-Wetenschap',
  tabProjects: 'Projecten',
  tabConsensusInfographic: 'Kernconsensus',
  projectSearchPlaceholder: 'Zoek projecten & ISO...',
  projectSearchAria: 'Zoek wetenschappelijke projecten en normen',
  filterButtonLabel: 'Filter',
  sheetFilterProjectsTitle: 'Bronnen Filteren',
  closeFilterSheetAria: 'Bronnenfilter sluiten',
  noProjectsMatch: 'Geen projecten gevonden voor deze zoekopdracht of filter.',
  projectDetailsExpand: 'Details',
  projectDetailsCollapse: 'Verbergen',
  infographicTitle: 'Wetenschappelijke Consensus & Kennislacunes',
  infographicLead:
    'Synthese van vastgestelde fysische principes en openstaande EFSA/OESO-modelleringslacunes. Tik op een zone voor bewijs.',
  infographicTapHint: 'Tik op hotspots (1–4) voor bewijs en lacunes',
  infographicSvgAria:
    'Statische vectorinfografiek over rotor-downwash, gewaspenetratie, ULV-verdamping en veiligheidszones voor de operator',
  infographicDisclaimerTitle: 'Peer-Reviewed Wetenschappelijke Synthese',
  infographicDisclaimerBody:
    'Illustreert gevestigde kwalitatieve spuitfysica en EFSA/OESO-beoordelingsbehoeften; kwantitatieve drempels behoren strikt tot de geciteerde studies.',
  infographicHotspots: {
    downwash: {
      label: '1. Downwash & Gewas',
      topic: {
        subtitle: 'Aerodynamica · 3D-Gewaspenetratie',
        title: 'Rotor-Downwash & 3D-Bladbedekking',
        explanation:
          'De neerwaartse luchtstroom van multirotors drijft druppels naar de bovenste gewaslaag. De zogturbulentie varieert echter sterk met vlieghoogte, snelheid, rotorbelasting en getrapte teeltgeometrie.',
        practicalTip:
          'Een constante terreinvolgende hoogte vermindert turbulente terugslag boven dichte of geterrasseerde wijngaardrijen.',
        sourceRef: 'Pulvédrone (IFV / INRAE, 2025) · ISO 23117-2',
      },
    },
    ulv: {
      label: '2. ULV & Drift',
      topic: {
        subtitle: 'Druppelfysica · ISO 23117',
        title: 'ULV-Verdamping & Drift buiten het Doelgebied',
        explanation:
          'Omdat UAS werken met ultralage spuitvolumes (ULV), verdampen fijne druppels snel bij warm of droog weer, waardoor ze krimpen en het risico op verwaaiing benedenwinds toeneemt.',
        practicalTip:
          'Peer-reviewed proeven tonen consequent aan dat driftreducerende luchtinjectiedoppen het aandeel fijne driftgevoelige druppels verlagen ten opzichte van klassieke werveldoppen.',
        sourceRef: 'ISO 23117-1:2023 · ICAERUS (GA 101060643)',
      },
    },
    exposure: {
      label: '3. Veiligheid Operator',
      topic: {
        subtitle: 'Arbeidsveiligheid · Niet-Financiële Maatstaf',
        title: 'Blootstelling van Operator en Omstanders',
        explanation:
          'Besturing op afstand haalt de operator weg van direct contact met het gewas op steile hellingen vergeleken met rugspuiten, mits veilig mengen, gesloten vullen en benedenwindse veiligheidsafstanden worden gerespecteerd.',
        practicalTip:
          'Afgebakende veiligheidszones voor omstanders en Persoonlijke Beschermingsmiddelen (PBM) bij het vullen blijven verplicht.',
        sourceRef: '3E-UAVspray (UNITO, 2025) · Pulvédrone (FR)',
      },
    },
    gaps: {
      label: '4. EFSA / OESO-Lacunes',
      topic: {
        subtitle: 'EFSA · OESO · ISO 23117-1/-2',
        title: 'Geharmoniseerde Datalacunes & Standaardisatie',
        explanation:
          'Werkgroepen van EFSA en OESO merken op dat huidige Europese risicobeoordelingsmodellen zijn gekalibreerd voor veldspuiten en bemande luchtvaartuigen, zonder gevalideerde UAS-driftcurven per teelttype.',
        practicalTip:
          'Gestandaardiseerde veldproeven volgens ISO 23117-1/-2 leveren de reproduceerbare data om deze regelgevende lacunes te dichten.',
        sourceRef: 'EFSA Journal (2022) · OECD Series on Pesticides No. 105',
      },
    },
  },
  filterAll: 'Alle Bronnen',
  filterProjects: 'Projecten',
  filterIsoStandards: 'ISO-Normen',
  filterEfsaOecd: 'EFSA / OESO',
  projectFocusLabel: 'Focus',
  projectCropsLabel: 'Teelten',
  projectEntityLabels: {
    coordinator: 'Coördinator',
    standard_body: 'Technische Commissie / Instantie',
    scientific_body: 'Uitgevende Instantie',
  },
  projectFindingsLabel: 'Gepubliceerde Bevindingen',
  projectFindingsPendingNote: 'Project gestart in 2026; peer-reviewed resultaten volgen.',
  projectOpenSourceCta: 'Officiële Bron',

  videosTitleSuffix: 'Gids',
  videosHeaderSubtitle: 'Evenementen, educatieve video’s, checklist, FAQ en woordenlijst',
  verifiedProgressTemplate: 'Bevestigd',
  checklistGuideAria: 'Over de Gids',
  videosTabsAria: 'Gidsonderdelen',
  tabBriefings: 'Media',
  mediaEventsHeading: 'Technische Fora en Kennisuitwisseling',
  mediaVideosHeading: 'Educatieve Microvideo’s',
  eventWebsiteCta: 'Evenementwebsite',
  eventVideoCta: 'RTP2 TV-Reportage',
  eventReportPdfCta: 'Volledig Rapport (PDF)',
  eventReportSummaryTitle: 'Kernbevindingen en Samenvatting',
  tabChecklist: 'Checklist',
  tabFaq: 'FAQ',
  tabGlossary: 'Woordenlijst',
  readyForDispatch: 'Alles Bevestigd',
  dispatchReadiness: 'Controles vóór Operatie',
  resetBtn: 'Resetten',
  groupReady: 'Klaar',
  groupPending: 'Open',
  verifiedUnit: 'afgevinkt',
  checklistGroups: {
    legal_label: {
      label: 'Wetgeving & Etiket',
      tip: 'Geldige nationale afwijking en expliciete luchttoelating voor het middel.',
    },
    aviation_geozones: {
      label: 'Luchtvaart & Geozones',
      tip: 'Specifieke Categorie OA, ED-318 UAS-geografische zones en dubbele licenties.',
    },
    safety_weather: {
      label: 'Veiligheid, Doppen & Weer',
      tip: 'Kalibratie van goedgekeurde doppen, wettelijke bufferzones en weerregistratie.',
    },
  },
  checklistInfo: {
    subtitle: 'Video’s · Checklist · FAQ · Woordenlijst',
    title: 'Gebruik van de Praktijkgids',
    explanation:
      'Raadpleeg korte video’s van 1–2 min, een lokale juridische en veiligheidschecklist (alleen op uw toestel opgeslagen), op bewijs gebaseerde FAQ’s en technische definities.',
    practicalTip:
      'Controleer kwantitatieve grenswaarden altijd rechtstreeks in uw nationale vergunning en op het productetiket.',
  },
  videoProductionBadge: 'In productie · Voorvertoning script en hoofdstukken',
  videoPublishedBadge: 'Officiële Video Beschikbaar',
  videoSubtitlesLabel: 'Geplande Ondertitelingstalen',
  videoChaptersTitle: 'Videohoofdstukken',
  videoRuntimeLabel: 'Duur',
  closeVideoSheetAria: 'Videospeler sluiten',
  watchVideoCta: 'Openen',
  videoTagLabels: {
    regulatory: 'EU-Recht',
    field_comparison: 'Praktijkbereik',
    physics_consensus: '3D-Fysica',
    operator_safety: 'Veiligheid & ULV',
  },
  faqLead: 'Beknopte antwoorden op veelgestelde juridische, operationele en wetenschappelijke vragen.',
  faqCategoryLabels: {
    legal: 'Juridisch',
    technical: 'Technisch',
    operations: 'Operationeel',
  },
  glossaryLead: 'Tik op een term voor een beknopte, onderbouwde definitie.',
  glossaryTermMeta: {
    'gl-droplet-spectrum': {
      code: 'µm · ASABE',
      subtitle: 'Volume- en Aantalverdeling (µm)',
    },
    'gl-air-induction': {
      code: 'Venturi',
      subtitle: 'Driftreducerende Druppelgenerator',
    },
    'gl-sdrt': {
      code: 'DRT',
      subtitle: 'Driftreducerende Technieken en Opstellingen',
    },
    'gl-buffer-zone': {
      code: 'Bufferzone',
      subtitle: 'Beschermingsafstand Benedenwinds',
    },
    'gl-thermal-inversion': {
      code: 'Inversie',
      subtitle: 'Atmosferische Conditie met Hoog Risico',
    },
    'gl-spot-application': {
      code: 'Pleksgewijze Toepassing',
      subtitle: 'Gerichte Behandeling van Haarden',
    },
    'gl-vra': {
      code: 'VRA',
      subtitle: 'Dosering op Maat van Gewas en Zone',
    },
    'gl-rtk': {
      code: 'RTK',
      subtitle: 'Centimeternauwkeurige GNSS-Positionering',
    },
    'gl-canopy-lai': {
      code: 'Bladerdek · LAI',
      subtitle: '3D-Gewasstructuur en Bladdichtheid',
    },
    'gl-ppe': {
      code: 'PBM',
      subtitle: 'Verplichte Bescherming van Operator',
    },
  },
};

const PL_PL_DICTIONARY: UiDictionary = {
  inPracticeLabel: 'Kontekst Naukowy i Prawny',
  gotItLabel: 'Rozumiem',
  closePopupAria: 'Zamknij okno informacyjne',
  moreInfoAriaPrefix: 'Więcej informacji o',
  expandAriaPrefix: 'Rozwiń',
  collapseAriaPrefix: 'Zwiń',
  pendingConfirmationBadge: 'Oczekuje na oficjalne potwierdzenie',
  verifiedSourceBadge: 'Zweryfikowane źródło oficjalne',
  sourceRefLabel: 'Źródło',

  brandHomeAria: 'Strona główna Przewodnika RENOVATE AKTA Drony',
  brandMarkAlt: 'Oficjalny znak RENOVATE',
  tpTopicKicker: 'TP4 · Temat 4.5',
  selectLanguageAria: 'Wybierz język partnera',
  partnerLanguagesLabel: 'Języki konsorcjum',
  headerTitle: 'RENOVATE · Przewodnik AKTA Drony',
  headerSubtitle: 'Obserwatorium Prawne i Naukowe w Praktyce',
  navAria: 'Główna nawigacja RENOVATE',
  navEuLaw: 'Przepisy',
  navPrerequisite: 'Wymogi',
  navScience: 'Nauka UE',
  navVideos: 'Poradnik',
  euFlagAria: 'Flaga Unii Europejskiej',
  footerFunding:
    'Finansowane przez Unię Europejską · Umowa o dotację Horizon Europe nr 101134024 · Konsorcjum RENOVATE',
  footerDisclaimer:
    'Wyrażone poglądy i opinie są wyłącznie poglądami autorów i niekoniecznie odzwierciedlają stanowisko Unii Europejskiej ani REA.',

  welcomeBadge: 'Horyzont Europa · GA 101134024',
  welcomeTitle: 'Opryski Dronami w Uprawach Specjalistycznych',
  welcomeLead:
    'Otwarty zasób edukacyjny opracowany w ramach projektu Horyzont Europa RENOVATE, wspierający rolników, doradców i szkoleniowców w zrozumieniu przepisów UE i krajowych, dowodów naukowych oraz wymogów bezpieczeństwa operacyjnego dla bezzałogowych systemów oprysku (UASS).',
  welcomeQuickLangLabel: 'Wybierz Język Interfejsu',
  welcomePillarsAria: 'Filary przewodnika',
  welcomePillarLawTitle: 'Przepisy UE i Krajowe',
  welcomePillarLawNote:
    'Ramy fitosanitarne i lotnicze w państwach członkowskich.',
  welcomePillarScienceTitle: 'Dowody Naukowe',
  welcomePillarScienceNote:
    'Opublikowane badania europejskie, ograniczanie znoszenia cieczy użytkowej i normy ISO.',
  welcomePillarVideosTitle: 'Poradnik Operacyjny',
  welcomePillarVideosNote:
    'Listy kontrolne przed lotem, materiały wideo, FAQ i słowniczek.',
  welcomeConsortiumTitle: 'Zakres Konsorcjum RENOVATE',
  welcomeConsortiumNote:
    'Opracowano w ramach WP5 AKTA Drones (TP4 Temat 4.5) obejmując przepisy UE, kraje konsorcjum (PT, ES, FR, IT, BE, PL, CY, CZ), pozostałe państwa członkowskie i odniesienia światowe.',
  welcomeExploreCta: 'Przejdź do Poradnika',

  lawTitleSuffix: 'Przepisy',
  lawHeaderSubtitle: 'Europejskie i krajowe ramy fitosanitarne oraz lotnicze',
  lawOverviewLabel: 'Przegląd Przepisów',
  lawOverviewTopic: {
    subtitle: 'Dyrektywa 2009/128/WE · Rozp. (UE) 2019/947',
    title: 'Podwójne Ramy Europejskie',
    explanation:
      'Opryski agrolotnicze z użyciem UAS podlegają w Europie dwóm równoległym reżimom: (1) Fitosanitarnemu (Dyrektywa 2009/128/WE Art. 9 i Rozp. 1107/2009 oraz projekt Omnibus X Art. 9a), oraz (2) Lotnictwa Cywilnego (Rozp. EASA 2019/947 i Kategoria Szczególna SORA 2.5).',
    practicalTip:
      'Dotknij paska Kraj, aby przełączać między przeglądem Unii Europejskiej a poszczególnymi reżimami krajowymi.',
  },
  countryBarLabel: 'Kraj',
  euBaselineName: 'Unia Europejska',
  changeCountryLabel: 'Zmień',
  sheetSelectCountryTitle: 'Wybierz Kraj',
  closeSheetAria: 'Zamknij wybór kraju',
  sectionEuLabel: 'Unia Europejska',
  sectionConsortiumLabel: 'Konsorcjum RENOVATE',
  sectionBenchmarkLabel: 'Europejskie Odniesienia',
  otherEuGuidance: {
    title: 'Pozostałe państwa członkowskie UE',
    body: 'W państwach członkowskich UE niewymienionych osobno domyślnie obowiązuje ogólny zakaz oprysków z powietrza na mocy Dyrektywy 2009/128/WE (Art. 9) oraz przepisy Kategorii Szczególnej EASA (Rozp. (UE) 2019/947). Zawsze weryfikuj krajowe odstępstwa w organie fitosanitarnym i sprawdzaj oficjalne strefy geograficzne.',
    ctaLabel: 'Strefy geo UE (EASA)',
  },
  countrySearchPlaceholder: 'Szukaj kraju...',
  countrySearchAria: 'Szukaj krajów',
  countrySelectorAria: 'Wybierz kraj lub Unię Europejską',
  noCountriesMatch: 'Żaden kraj nie pasuje do tego filtra.',
  backToEuOverview: 'Powrót do UE',
  trackBadgePhyto: 'Fitosanitarne',
  trackBadgeAviation: 'Lotnictwo',
  lineLegalBasis: '1. Podstawa Prawna',
  lineEligibleScenarios: '2. Dopuszczalne Scenariusze',
  lineAuthorisedPpps: '3. Dopuszczone Środki Ochrony Roślin',
  lineAviationReq: '4. Wymogi Lotnicze',
  lineApplicatorReq: '5. Uprawnienia Wykonawcy Oprysku',
  portalBtnPhyto: 'Portal Fitosanitarny',
  portalBtnAviation: 'Portal Lotniczy',
  portalBtnGeoZones: 'Mapa Stref Geograficznych',
  portalBtnLegislation: 'Prawo Krajowe',
  portalsPendingNote: 'Linki do portali właściwych organów są w trakcie weryfikacji z partnerami.',
  runPrerequisitePrefix: 'Sprawdź Wymogi dla',
  euTracksLinksPending: 'Oficjalne linki EUR-Lex i EASA są w trakcie weryfikacji.',

  prereqTitleSuffix: 'Weryfikacja Prawna',
  prereqSubtitle: 'Wstępna weryfikacja prawna według jurysdykcji i scenariusza',
  prereqInfoAria: 'O narzędziu weryfikacji wymogów',
  prereqInfoTopic: {
    subtitle: '4-Etapowe Drzewo Decyzyjne',
    title: 'Jak Działa Weryfikacja Wymogów',
    explanation:
      'Narzędzie sprawdza cztery kluczowe przesłanki prawne dla wybranego kraju: status regulacyjny, scenariusz ukształtowania terenu i dostępu naziemnego, wyraźną rejestrację środka ochrony roślin do zabiegów z powietrza oraz uprawnienia lotnicze i operatora.',
    practicalTip:
      'Narzędzie nie wydaje zezwoleń na lot ani klas SAIL; zawsze potwierdzaj aktualne wymagania na oficjalnych portalach.',
  },
  scenarioBarLabel: 'Aktywny Scenariusz',
  editScenarioLabel: 'Edytuj',
  sheetScenarioTitle: 'Parametry Scenariusza',
  closeScenarioSheetAria: 'Zamknij edytor scenariusza',
  viewResultCta: 'Zobacz Wynik',
  scenarioShort: {
    steepNoGround: 'Strome zbocze',
    flatAccessible: 'Teren płaski',
    experimentalRd: 'Próba B+R',
  },
  pppShort: {
    yes: 'Etykieta lotnicza',
    no: 'Brak etykiety lotniczej',
    unsure: 'Etykieta niepewna',
  },
  credentialsShort: {
    yes: 'Ważne uprawnienia',
    no: 'Brak uprawnień',
  },
  q1Country: '1. Państwo członkowskie / Jurysdykcja',
  q2Scenario: '2. Scenariusz Polowy / Dostęp Naziemny',
  q3PppLabel: '3. Rejestracja Środka Ochrony Roślin do Oprysku z Powietrza',
  q4Credentials: '4. Uprawnienia Lotnicze (SORA) i Szkolenie ŚOR',
  scenarioOptions: {
    steepNoGround: 'Strome zbocze / teren niedostępny dla opryskiwaczy naziemnych',
    flatAccessible: 'Teren płaski / dostępny dla opryskiwaczy naziemnych',
    experimentalRd: 'Zatwierdzone poletko doświadczalne / B+R',
  },
  pppOptions: {
    yes: 'Tak — Środek ma wyraźne dopuszczenie do oprysku z powietrza/UAS',
    no: 'Nie — Konwencjonalna etykieta bez zgody na aplikację z powietrza',
    unsure: 'Niepewne — Status etykiety nie został jeszcze zweryfikowany',
  },
  credentialsOptions: {
    yes: 'Tak — Ważne zezwolenie w Kategorii Szczególnej i zaświadczenie ŚOR',
    no: 'Nie — Brak uprawnień lotniczych lub fitosanitarnych',
  },
  verdictLegalBlock: 'BLOKADA PRAWNA',
  verdictDerogationRequired: 'WYMAGANE ODSTĘPSTWO / PRÓBA',
  verdictVerifyNational: 'ZWERYFIKUJ PRZEPISY KRAJOWE',
  verdictSummaryLabel: 'Status Wstępny',
  missingPrerequisitesTitle: 'Wymogi i Uwagi Prawne',
  noMissingPrerequisitesNote:
    'Podstawowe przesłanki odpowiadają ścieżce odstępstwa; potwierdź ważne pozwolenia dla działki u wskazanych poniżej organów.',
  officialAuthoritiesBoxTitle: 'Właściwe Organy Krajowe',
  officialEuAuthoritiesBoxTitle: 'Właściwe Organy Europejskie',
  prereqDisclaimerTitle: 'Wyłącznie Wskazówka Informacyjna',
  prereqDisclaimerBody:
    'Narzędzie zapewnia wstępną orientację prawną i nie zastępuje formalnych ocen ani zezwoleń właściwych organów fitosanitarnych i lotniczych.',
  prereqReasons: {
    euBaselineArt9Note:
      'Zgodnie z Dyrektywą 2009/128/WE (Art. 9) opryski z powietrza są co do zasady zakazane, chyba że ma zastosowanie krajowe odstępstwo, wyraźne dopuszczenie środka ochrony roślin do aplikacji z powietrza (Rozp. (WE) 1107/2009) oraz zezwolenie EASA w Kategorii Szczególnej / SORA 2.5 (Rozp. (UE) 2019/947).',
    euSelectMemberStatePrompt:
      'Wybierz państwo członkowskie UE w edytorze powyżej, aby sprawdzić krajowe ścieżki odstępstw i właściwe organy.',
    noCommercialRAndDOnly:
      'Ta jurysdykcja dopuszcza obecnie wyłącznie badania B+R lub piaskownice regulacyjne; inne opryski są prawnie zablokowane.',
    flatGroundAlternative:
      'Zgodnie z Art. 9 Dyrektywy 2009/128/WE oprysk z powietrza jest z zasady zablokowany, gdy możliwe jest bezpieczne użycie sprzętu naziemnego.',
    pppLabelMissing:
      'Stosowanie środków ochrony roślin bez wyraźnej zgody na aplikację z powietrza/UAS lub zezwolenia wyjątkowego (Art. 53) jest zabronione.',
    pppLabelUnsure:
      'Przed planowaniem zabiegu sprawdź, czy środek figuruje w krajowym wykazie odstępstw dla oprysków z powietrza.',
    credentialsMissing:
      'Obowiązkowe są zarówno Zezwolenie Operacyjne EASA w Kategorii Szczególnej (OA/PDRA/LUC), jak i krajowe zaświadczenie o ukończeniu szkolenia ŚOR.',
    derogationPathNote:
      'Przed lotem wymagane jest wyraźne krajowe odstępstwo (Art. 9), roczny plan zabiegów lub pozwolenie na próby doświadczalne.',
    confirmPortalsNote:
      'Potwierdź terminy zgłoszeń, dopuszczone uprawy oraz strefy geograficzne UAS na oficjalnych portalach.',
  },

  scienceTitleSuffix: 'Nauka UE',
  scienceSubtitle: 'Europejskie projekty badawcze, konsensus naukowy i normy ISO',
  scienceTabsAria: 'Sekcje Nauki UE',
  tabProjects: 'Projekty',
  tabConsensusInfographic: 'Konsensus',
  projectSearchPlaceholder: 'Szukaj projektów i ISO...',
  projectSearchAria: 'Szukaj projektów naukowych i norm',
  filterButtonLabel: 'Filtruj',
  sheetFilterProjectsTitle: 'Filtruj Źródła',
  closeFilterSheetAria: 'Zamknij filtr źródeł',
  noProjectsMatch: 'Brak projektów pasujących do wyszukiwania lub filtra.',
  projectDetailsExpand: 'Szczegóły',
  projectDetailsCollapse: 'Ukryj',
  infographicTitle: 'Konsensus Naukowy i Luki w Danych Regulacyjnych',
  infographicLead:
    'Synteza ustalonych praw fizyki i luk w modelach EFSA/OECD. Dotknij dowolnej strefy, aby poznać dowody.',
  infographicTapHint: 'Dotknij punktów (1–4), aby sprawdzić dowody i luki',
  infographicSvgAria:
    'Statyczna infografika wektorowa przedstawiająca strumień zaśmigłowy wirników, penetrację łanu, parowanie ULV oraz strefy bezpieczeństwa operatora',
  infographicDisclaimerTitle: 'Recenzowana Synteza Naukowa',
  infographicDisclaimerBody:
    'Ilustruje ustalone zasady jakościowe fizyki oprysku oraz potrzeby oceny EFSA/OECD; wartości ilościowe odnoszą się wyłącznie do cytowanych badań.',
  infographicHotspots: {
    downwash: {
      label: '1. Downwash i Łan',
      topic: {
        subtitle: 'Aerodynamika · Przechwytywanie 3D w Łanie',
        title: 'Strumień Zaśmigłowy Wirników i Penetracja 3D',
        explanation:
          'Strumień zstępujący wielowirnikowców kieruje krople w górną warstwę korony roślin. Turbulencje śladu aerodynamicznego zależą jednak silnie od wysokości lotu, prędkości, obciążenia wirników oraz geometrii upraw tarasowych.',
        practicalTip:
          'Utrzymywanie stałej wysokości nad rzędami ogranicza odbicia turbulentne nad gęstymi lub tarasowymi winnicami.',
        sourceRef: 'Pulvédrone (IFV / INRAE, 2025) · ISO 23117-2',
      },
    },
    ulv: {
      label: '2. ULV i Znoszenie',
      topic: {
        subtitle: 'Fizyka Kropel · ISO 23117',
        title: 'Parowanie ULV i Znoszenie Cieczy Użytkowej',
        explanation:
          'Ponieważ UAS pracują w ultraniskich dawkach cieczy (ULV), drobne krople szybko odparowują w ciepłym i suchym powietrzu, zmniejszając średnicę i zwiększając ryzyko znoszenia z wiatrem.',
        practicalTip:
          'Recenzowane badania potwierdzają, że rozpylacze eżektorowe przeciwznoszeniowe ograniczają frakcję drobnokroplistą w porównaniu z klasycznymi rozpylaczami wirowymi.',
        sourceRef: 'ISO 23117-1:2023 · ICAERUS (GA 101060643)',
      },
    },
    exposure: {
      label: '3. Bezpieczeństwo Operatora',
      topic: {
        subtitle: 'Higiena Pracy · Wskaźnik Pozafinansowy',
        title: 'Narażenie Operatora i Osób Postronnych',
        explanation:
          'Zdalne pilotowanie odsuwa operatora od bezpośredniego kontaktu z roślinami na stromych zboczach w porównaniu z opryskiwaczem plecakowym, pod warunkiem bezpiecznego sporządzania cieczy i zachowania stref z wiatrem.',
        practicalTip:
          'Wyznaczone strefy wykluczenia dla osób postronnych oraz Środki Ochrony Indywidualnej (ŚOI) podczas napełniania zbiornika pozostają obowiązkowe.',
        sourceRef: '3E-UAVspray (UNITO, 2025) · Pulvédrone (FR)',
      },
    },
    gaps: {
      label: '4. Luki EFSA / OECD',
      topic: {
        subtitle: 'EFSA · OECD · ISO 23117-1/-2',
        title: 'Luki w Danych i Normalizacja',
        explanation:
          'Grupy robocze EFSA i OECD wskazują, że obecne unijne modele oceny ryzyka były kalibrowane dla opryskiwaczy polowych/sadowniczych i samolotów załogowych, bez zwalidowanych krzywych dyspersji dla UAS.',
        practicalTip:
          'Standaryzowane badania polowe według ISO 23117-1/-2 dostarczają powtarzalnych danych do uzupełnienia tych luk.',
        sourceRef: 'EFSA Journal (2022) · OECD Series on Pesticides No. 105',
      },
    },
  },
  filterAll: 'Wszystkie Źródła',
  filterProjects: 'Projekty',
  filterIsoStandards: 'Normy ISO',
  filterEfsaOecd: 'EFSA / OECD',
  projectFocusLabel: 'Zakres',
  projectCropsLabel: 'Uprawy',
  projectEntityLabels: {
    coordinator: 'Koordynator',
    standard_body: 'Komitet Techniczny / Organ',
    scientific_body: 'Organ Wydający',
  },
  projectFindingsLabel: 'Opublikowane Wyniki',
  projectFindingsPendingNote: 'Projekt rozpoczęty w 2026 r.; wyniki recenzowane w toku.',
  projectOpenSourceCta: 'Oficjalne Źródło',

  videosTitleSuffix: 'Poradnik',
  videosHeaderSubtitle: 'Wydarzenia, filmy edukacyjne, lista kontrolna, FAQ i słowniczek',
  verifiedProgressTemplate: 'Potwierdzono',
  checklistGuideAria: 'O Poradniku',
  videosTabsAria: 'Sekcje Poradnika',
  tabBriefings: 'Media',
  mediaEventsHeading: 'Fora Techniczne i Wymiana Wiedzy',
  mediaVideosHeading: 'Mikrowideo Edukacyjne',
  eventWebsiteCta: 'Strona Wydarzenia',
  eventVideoCta: 'Reportaż TV RTP2',
  eventReportPdfCta: 'Pełny Raport (PDF)',
  eventReportSummaryTitle: 'Kluczowe Wnioski z Raportu',
  tabChecklist: 'Checklista',
  tabFaq: 'FAQ',
  tabGlossary: 'Słowniczek',
  readyForDispatch: 'Wszystko Potwierdzone',
  dispatchReadiness: 'Kontrola Przed Lotem',
  resetBtn: 'Resetuj',
  groupReady: 'Gotowe',
  groupPending: 'Brakuje',
  verifiedUnit: 'zaznaczonych',
  checklistGroups: {
    legal_label: {
      label: 'Prawo i Etykieta ŚOR',
      tip: 'Aktywne krajowe odstępstwo i wyraźna zgoda na oprysk z powietrza w etykiecie.',
    },
    aviation_geozones: {
      label: 'Lotnictwo i Strefy Geograficzne',
      tip: 'Kategoria Szczególna, strefy geograficzne UAS ED-318 i podwójne kwalifikacje.',
    },
    safety_weather: {
      label: 'BHP, Rozpylacze i Pogoda',
      tip: 'Kalibracja zatwierdzonych rozpylaczy, strefy buforowe i zapis pogody.',
    },
  },
  checklistInfo: {
    subtitle: 'Wideo · Checklista · FAQ · Słowniczek',
    title: 'Jak Korzystać z Poradnika',
    explanation:
      'Korzystaj z krótkich 1–2 min materiałów wideo, lokalnej listy kontrolnej przed lotem (zapisywanej wyłącznie na urządzeniu), opartego na dowodach FAQ i definicji technicznych.',
    practicalTip:
      'Zawsze sprawdzaj ilościowe limity operacyjne bezpośrednio w krajowym pozwoleniu oraz w etykiecie środka.',
  },
  videoProductionBadge: 'W produkcji · Podgląd scenariusza i rozdziałów',
  videoPublishedBadge: 'Oficjalne Wideo Gotowe',
  videoSubtitlesLabel: 'Planowane Języki Napisów',
  videoChaptersTitle: 'Rozdziały Wideo',
  videoRuntimeLabel: 'Czas trwania',
  closeVideoSheetAria: 'Zamknij odtwarzacz wideo',
  watchVideoCta: 'Otwórz',
  videoTagLabels: {
    regulatory: 'Prawo UE',
    field_comparison: 'Zakres Polowy',
    physics_consensus: 'Fizyka 3D',
    operator_safety: 'BHP i ULV',
  },
  faqLead: 'Zwięzłe odpowiedzi na najczęstsze pytania prawne, operacyjne i naukowe.',
  faqCategoryLabels: {
    legal: 'Prawo',
    technical: 'Techniczne',
    operations: 'Operacyjne',
  },
  glossaryLead: 'Dotknij dowolnego hasła, aby zobaczyć zwięzłą, naukową definicję.',
  glossaryTermMeta: {
    'gl-droplet-spectrum': {
      code: 'µm · ASABE',
      subtitle: 'Rozkład Objętościowy i Liczbowy (µm)',
    },
    'gl-air-induction': {
      code: 'Venturi',
      subtitle: 'Rozpylacz Eżektorowy Antyznoszeniowy',
    },
    'gl-sdrt': {
      code: 'SDRT',
      subtitle: 'Techniki i Konfiguracje Ograniczające Znoszenie',
    },
    'gl-buffer-zone': {
      code: 'Strefa Buforowa',
      subtitle: 'Odległość Ochronna po Stronie Zawietrznej',
    },
    'gl-thermal-inversion': {
      code: 'Inwersja',
      subtitle: 'Warunek Atmosferyczny Wysokiego Ryzyka',
    },
    'gl-spot-application': {
      code: 'Zabieg Punktowy',
      subtitle: 'Zabieg Celowany na Ogniska Agrofagów',
    },
    'gl-vra': {
      code: 'VRA',
      subtitle: 'Zmienne Dawkowanie według Łanu i Stref',
    },
    'gl-rtk': {
      code: 'RTK',
      subtitle: 'Pozycjonowanie GNSS o Dokładności Centymetrowej',
    },
    'gl-canopy-lai': {
      code: 'Korona · LAI',
      subtitle: 'Struktura 3D Roślin i Wskaźnik Powierzchni Liści',
    },
    'gl-ppe': {
      code: 'ŚOI',
      subtitle: 'Obowiązkowa Ochrona Operatora',
    },
  },
};

const EL_CY_DICTIONARY: UiDictionary = {
  inPracticeLabel: 'Επιστημονικό και Κανονιστικό Πλαίσιο',
  gotItLabel: 'Κατανοητό',
  closePopupAria: 'Κλείσιμο παραθύρου πληροφοριών',
  moreInfoAriaPrefix: 'Περισσότερες πληροφορίες για',
  expandAriaPrefix: 'Ανάπτυξη',
  collapseAriaPrefix: 'Σύμπτυξη',
  pendingConfirmationBadge: 'Εκκρεμεί επίσημη επιβεβαίωση',
  verifiedSourceBadge: 'Επαληθευμένη επίσημη πηγή',
  sourceRefLabel: 'Πηγή',

  brandHomeAria: 'Αρχική σελίδα Οδηγού RENOVATE AKTA Drones',
  brandMarkAlt: 'Επίσημο σήμα RENOVATE',
  tpTopicKicker: 'TP4 · Θέμα 4.5',
  selectLanguageAria: 'Επιλογή γλώσσας εταίρου',
  partnerLanguagesLabel: 'Γλώσσες κοινοπραξίας',
  headerTitle: 'RENOVATE · Οδηγός AKTA Drones',
  headerSubtitle: 'Νομικό και Επιστημονικό Παρατηρητήριο Πεδίου',
  navAria: 'Κύρια πλοήγηση RENOVATE',
  navEuLaw: 'Κανόνες',
  navPrerequisite: 'Προϋποθέσεις',
  navScience: 'Επιστήμη ΕΕ',
  navVideos: 'Οδηγός',
  euFlagAria: 'Σημαία της Ευρωπαϊκής Ένωσης',
  footerFunding:
    'Χρηματοδοτείται από την Ευρωπαϊκή Ένωση · Συμφωνία επιχορήγησης Horizon Europe αρ. 101134024 · Κοινοπραξία RENOVATE',
  footerDisclaimer:
    'Οι απόψεις που εκφράζονται ανήκουν αποκλειστικά στους συγγραφείς και δεν αντικατοπτρίζουν κατ’ ανάγκη εκείνες της Ευρωπαϊκής Ένωσης ή του REA.',

  welcomeBadge: 'Ορίζοντας Ευρώπη · GA 101134024',
  welcomeTitle: 'Ψεκασμός με Drones σε Ειδικές Καλλιέργειες',
  welcomeLead:
    'Ανοικτός εκπαιδευτικός πόρος που αναπτύχθηκε στο έργο Ορίζοντας Ευρώπη RENOVATE για να υποστηρίξει γεωργούς, συμβούλους και εκπαιδευτές στην κατανόηση της ενωσιακής και εθνικής νομοθεσίας, των επιστημονικών δεδομένων και των απαιτήσεων επιχειρησιακής ασφάλειας για Μη Επανδρωμένα Συστήματα Αεροψεκασμού (UASS).',
  welcomeQuickLangLabel: 'Επιλογή Γλώσσας Διεπαφής',
  welcomePillarsAria: 'Πυλώνες του οδηγού',
  welcomePillarLawTitle: 'Κανόνες ΕΕ & Εθνικοί',
  welcomePillarLawNote:
    'Φυτοπροστατευτικό και αεροπορικό πλαίσιο στα κράτη μέλη.',
  welcomePillarScienceTitle: 'Επιστημονικά Δεδομένα',
  welcomePillarScienceNote:
    'Δημοσιευμένες ευρωπαϊκές δοκιμές, μείωση παρασυρμού ψεκαστικού νέφους και πρότυπα ISO.',
  welcomePillarVideosTitle: 'Επιχειρησιακός Οδηγός',
  welcomePillarVideosNote:
    'Έλεγχοι προ πτήσης, εκπαιδευτικά βίντεο, συχνές ερωτήσεις και γλωσσάρι.',
  welcomeConsortiumTitle: 'Εμβέλεια Κοινοπραξίας RENOVATE',
  welcomeConsortiumNote:
    'Αναπτύχθηκε στο WP5 AKTA Drones (TP4 Θέμα 4.5) καλύπτοντας κανόνες ΕΕ, χώρες της κοινοπραξίας (PT, ES, FR, IT, BE, PL, CY, CZ), λοιπά κράτη μέλη και διεθνή παραδείγματα.',
  welcomeExploreCta: 'Εξερεύνηση Οδηγού',

  lawTitleSuffix: 'Κανόνες',
  lawHeaderSubtitle: 'Ενωσιακό και εθνικό φυτοπροστατευτικό και αεροπορικό πλαίσιο',
  lawOverviewLabel: 'Σύνοψη Κανόνων',
  lawOverviewTopic: {
    subtitle: 'Οδηγία 2009/128/ΕΚ · Καν. (ΕΕ) 2019/947',
    title: 'Διπλό Ευρωπαϊκό Πλαίσιο',
    explanation:
      'Ο γεωργικός αεροψεκασμός με UAS διέπεται από δύο παράλληλα πλαίσια στην Ευρώπη: (1) Φυτοπροστασία (Οδηγία 2009/128/ΕΚ Άρθρο 9 και Καν. 1107/2009, καθώς και η πρόταση Omnibus X Άρθρο 9α), και (2) Πολιτική Αεροπορία (Καν. EASA 2019/947 και Ειδική Κατηγορία SORA 2.5).',
    practicalTip:
      'Πατήστε στη γραμμή Χώρα για εναλλαγή μεταξύ της επισκόπησης της Ευρωπαϊκής Ένωσης και των εθνικών καθεστώτων.',
  },
  countryBarLabel: 'Χώρα',
  euBaselineName: 'Ευρωπαϊκή Ένωση',
  changeCountryLabel: 'Αλλαγή',
  sheetSelectCountryTitle: 'Επιλογή Χώρας',
  closeSheetAria: 'Κλείσιμο επιλογέα χώρας',
  sectionEuLabel: 'Ευρωπαϊκή Ένωση',
  sectionConsortiumLabel: 'Κοινοπραξία RENOVATE',
  sectionBenchmarkLabel: 'Ευρωπαϊκά Κριτήρια Αναφοράς',
  otherEuGuidance: {
    title: 'Λοιπά Κράτη Μέλη της ΕΕ',
    body: 'Για τα κράτη μέλη της ΕΕ που δεν αναφέρονται μεμονωμένα, ισχύει εξ ορισμού η γενική απαγόρευση αεροψεκασμού βάσει της Οδηγίας 2009/128/ΕΚ (Άρθρο 9) και οι κανόνες Ειδικής Κατηγορίας EASA (Καν. (ΕΕ) 2019/947). Επαληθεύετε πάντα τις εθνικές παρεκκλίσεις στην αρμόδια φυτοπροστατευτική αρχή και ελέγχετε τις επίσημες γεωγραφικές ζώνες.',
    ctaLabel: 'Γεωζώνες ΕΕ (EASA)',
  },
  countrySearchPlaceholder: 'Αναζήτηση χώρας...',
  countrySearchAria: 'Αναζήτηση χωρών',
  countrySelectorAria: 'Επιλογή χώρας ή Ευρωπαϊκής Ένωσης',
  noCountriesMatch: 'Καμία χώρα δεν αντιστοιχεί σε αυτό το φίλτρο.',
  backToEuOverview: 'Επιστροφή στην ΕΕ',
  trackBadgePhyto: 'Φυτοπροστασία',
  trackBadgeAviation: 'Αεροπορία',
  lineLegalBasis: '1. Νομική Βάση',
  lineEligibleScenarios: '2. Επιλέξιμα Σενάρια',
  lineAuthorisedPpps: '3. Εγκεκριμένα Φυτοπροστατευτικά Προϊόντα',
  lineAviationReq: '4. Αεροπορικές Απαιτήσεις',
  lineApplicatorReq: '5. Πιστοποιήσεις Εφαρμοστή',
  portalBtnPhyto: 'Πύλη Φυτοπροστασίας',
  portalBtnAviation: 'Πύλη Αεροπορίας',
  portalBtnGeoZones: 'Χάρτης Γεωγραφικών Ζωνών',
  portalBtnLegislation: 'Εθνική Νομοθεσία',
  portalsPendingNote: 'Οι επίσημοι σύνδεσμοι εθνικών αρχών επαληθεύονται με τους εταίρους.',
  runPrerequisitePrefix: 'Έλεγχος Προϋποθέσεων για',
  euTracksLinksPending: 'Οι επίσημοι σύνδεσμοι EUR-Lex και EASA επαληθεύονται.',

  prereqTitleSuffix: 'Νομικός Έλεγχος',
  prereqSubtitle: 'Προκαταρκτική κανονιστική επαλήθευση ανά δικαιοδοσία και σενάριο',
  prereqInfoAria: 'Σχετικά με τον έλεγχο προϋποθέσεων',
  prereqInfoTopic: {
    subtitle: 'Δένδρο Απόφασης 4 Βημάτων',
    title: 'Πώς Λειτουργεί ο Έλεγχος',
    explanation:
      'Το εργαλείο ελέγχει τέσσερις βασικές νομικές προϋποθέσεις βάσει της επιλεγμένης χώρας: κανονιστικό καθεστώς, σενάριο κλίσης/πρόσβασης εδάφους, ρητή άδεια αεροψεκασμού για το φυτοπροστατευτικό προϊόν και διπλή πιστοποίηση αεροπορίας + εφαρμοστή.',
    practicalTip:
      'Δεν χορηγεί άδειες πτήσης ούτε κατηγορίες SAIL· επιβεβαιώνετε πάντα τις ισχύουσες απαιτήσεις στις επίσημες πύλες.',
  },
  scenarioBarLabel: 'Ενεργό Σενάριο',
  editScenarioLabel: 'Επεξεργασία',
  sheetScenarioTitle: 'Παράμετροι Σεναρίου',
  closeScenarioSheetAria: 'Κλείσιμο επεξεργαστή σεναρίου',
  viewResultCta: 'Προβολή Αποτελέσματος',
  scenarioShort: {
    steepNoGround: 'Απότομη κλίση',
    flatAccessible: 'Επίπεδη έκταση',
    experimentalRd: 'Δοκιμή Ε&Α',
  },
  pppShort: {
    yes: 'Ετικέτα αεροψεκασμού',
    no: 'Χωρίς ετικέτα αεροψεκασμού',
    unsure: 'Αβέβαιη ετικέτα',
  },
  credentialsShort: {
    yes: 'Έγκυρα πιστοποιητικά',
    no: 'Ελλιπή πιστοποιητικά',
  },
  q1Country: '1. Κράτος μέλος / Δικαιοδοσία',
  q2Scenario: '2. Σενάριο Πεδίου / Επίγεια Πρόσβαση',
  q3PppLabel: '3. Εγκεκριμένη Ετικέτα Φυτοπροστατευτικού Προϊόντος για Αεροψεκασμό',
  q4Credentials: '4. Πιστοποιητικά Αεροπορίας (SORA) & Εφαρμοστή',
  scenarioOptions: {
    steepNoGround: 'Απότομη κλίση / απρόσιτη για επίγεια ψεκαστικά',
    flatAccessible: 'Επίπεδη αρόσιμη έκταση / προσβάσιμη από επίγεια μηχανήματα',
    experimentalRd: 'Εγκεκριμένο αγροτεμάχιο ερευνητικής / πειραματικής δοκιμής',
  },
  pppOptions: {
    yes: 'Ναι — Το προϊόν διαθέτει ρητή έγκριση αεροψεκασμού/UAS',
    no: 'Όχι — Συμβατική ετικέτα χωρίς έγκριση αεροψεκασμού',
    unsure: 'Αβέβαιο — Η ετικέτα δεν έχει επαληθευτεί ακόμη',
  },
  credentialsOptions: {
    yes: 'Ναι — Έγκυρη Άδεια Ειδικής Κατηγορίας και πιστοποιητικό ορθολογικής χρήσης',
    no: 'Όχι — Ελλείπουν αεροπορικά ή φυτοπροστατευτικά πιστοποιητικά',
  },
  verdictLegalBlock: 'ΝΟΜΙΚΗ ΑΠΑΓΟΡΕΥΣΗ',
  verdictDerogationRequired: 'ΑΠΑΙΤΕΙΤΑΙ ΠΑΡΕΚΚΛΙΣΗ / ΔΟΚΙΜΗ',
  verdictVerifyNational: 'ΕΛΕΓΧΟΣ ΕΘΝΙΚΩΝ ΚΑΝΟΝΩΝ',
  verdictSummaryLabel: 'Προκαταρκτική Κατάσταση',
  missingPrerequisitesTitle: 'Προϋποθέσεις και Νομικές Σημειώσεις',
  noMissingPrerequisitesNote:
    'Οι βασικές προϋποθέσεις ευθυγραμμίζονται με διαδικασία παρέκκλισης· επιβεβαιώστε τις ενεργές άδειες αγροτεμαχίου στις αρμόδιες αρχές.',
  officialAuthoritiesBoxTitle: 'Αρμόδιες Εθνικές Αρχές',
  officialEuAuthoritiesBoxTitle: 'Αρμόδιες Ευρωπαϊκές Αρχές',
  prereqDisclaimerTitle: 'Μόνο Πληροφοριακή Καθοδήγηση',
  prereqDisclaimerBody:
    'Το εργαλείο παρέχει προκαταρκτικό κανονιστικό προσανατολισμό και δεν υποκαθιστά επίσημες αξιολογήσεις ή άδειες από τις αρμόδιες φυτοπροστατευτικές και αεροπορικές αρχές.',
  prereqReasons: {
    euBaselineArt9Note:
      'Βάσει της Οδηγίας 2009/128/ΕΚ (Άρθρο 9), ο αεροψεκασμός απαγορεύεται εξ ορισμού εκτός αν ισχύουν εθνική παρέκκλιση, ρητή έγκριση αεροψεκασμού για το φυτοπροστατευτικό προϊόν (Καν. (ΕΚ) 1107/2009) και άδεια EASA Ειδικής Κατηγορίας / SORA 2.5 (Καν. (ΕΕ) 2019/947).',
    euSelectMemberStatePrompt:
      'Επιλέξτε το κράτος μέλος σας παραπάνω για να ελέγξετε τις εθνικές διαδικασίες παρέκκλισης και τις αρμόδιες αρχές.',
    noCommercialRAndDOnly:
      'Η δικαιοδοσία αυτή επιτρέπει επί του παρόντος μόνο ερευνητικές δοκιμές Ε&Α· κάθε άλλη εφαρμογή αποκλείεται νομικά.',
    flatGroundAlternative:
      'Σύμφωνα με το Άρθρο 9 της Οδηγίας 2009/128/ΕΚ, ο αεροψεκασμός απαγορεύεται όταν υπάρχει ασφαλής επίγειος εξοπλισμός.',
    pppLabelMissing:
      'Απαγορεύεται ο ψεκασμός προϊόντος χωρίς ρητή έγκριση αεροψεκασμού/UAS ή ενεργή άδεια έκτακτης ανάγκης (Άρθρο 53).',
    pppLabelUnsure:
      'Ελέγξτε αν το προϊόν περιλαμβάνεται στον εθνικό κατάλογο αεροψεκασμού πριν προγραμματίσετε εφαρμογή.',
    credentialsMissing:
      'Απαιτούνται υποχρεωτικά τόσο Επιχειρησιακή Άδεια EASA Ειδικής Κατηγορίας (OA/PDRA/LUC) όσο και εθνικό πιστοποιητικό χρήστη φυτοπροστατευτικών προϊόντων.',
    derogationPathNote:
      'Απαιτείται ρητή εθνική παρέκκλιση (Άρθρο 9), ετήσιο σχέδιο ή πειραματική άδεια πριν από την πτήση.',
    confirmPortalsNote:
      'Επιβεβαιώστε προθεσμίες προειδοποίησης, επιλέξιμες καλλιέργειες και γεωγραφικές ζώνες UAS στις επίσημες πύλες.',
  },

  scienceTitleSuffix: 'Επιστήμη ΕΕ',
  scienceSubtitle: 'Ευρωπαϊκά ερευνητικά έργα, επιστημονική συναίνεση και πρότυπα ISO',
  scienceTabsAria: 'Ενότητες Επιστήμης ΕΕ',
  tabProjects: 'Έργα',
  tabConsensusInfographic: 'Κύρια Συναίνεση',
  projectSearchPlaceholder: 'Αναζήτηση έργων & ISO...',
  projectSearchAria: 'Αναζήτηση επιστημονικών έργων και προτύπων',
  filterButtonLabel: 'Φίλτρο',
  sheetFilterProjectsTitle: 'Φιλτράρισμα Πηγών',
  closeFilterSheetAria: 'Κλείσιμο φίλτρου πηγών',
  noProjectsMatch: 'Κανένα έργο δεν αντιστοιχεί στην αναζήτηση ή το φίλτρο.',
  projectDetailsExpand: 'Λεπτομέρειες',
  projectDetailsCollapse: 'Απόκρυψη',
  infographicTitle: 'Επιστημονική Συναίνεση και Κενά Κανονιστικών Δεδομένων',
  infographicLead:
    'Σύνθεση καθιερωμένων φυσικών αρχών και κενών στα μοντέλα EFSA/ΟΟΣΑ. Πατήστε κάθε ζώνη για τεκμηρίωση.',
  infographicTapHint: 'Πατήστε τα σημεία (1–4) για τεκμηρίωση και κενά',
  infographicSvgAria:
    'Στατικό διανυσματικό γράφημα για το καθοδικό ρεύμα στροφείων, την αναχαίτιση φυλλώματος, την εξάτμιση ULV και τις ζώνες ασφαλείας χειριστή',
  infographicDisclaimerTitle: 'Αξιολογημένη Επιστημονική Σύνθεση',
  infographicDisclaimerBody:
    'Απεικονίζει καθιερωμένες ποιοτικές αρχές φυσικής ψεκασμού και ανάγκες αξιολόγησης EFSA/ΟΟΣΑ· τα ποσοτικά όρια ανήκουν αυστηρά στις αναφερόμενες μελέτες.',
  infographicHotspots: {
    downwash: {
      label: '1. Καθοδική Ροή & Κόμη',
      topic: {
        subtitle: 'Αεροδυναμική · 3D Αναχαίτιση Φυλλώματος',
        title: 'Καθοδική Ροή Στροφείων (Downwash) & Κάλυψη Κόμης',
        explanation:
          'Το καθοδικό ρεύμα των πολυκοπτέρων ωθεί τα σταγονίδια προς το ανώτερο φύλλωμα. Ωστόσο, η τύρβη μεταβάλλεται έντονα ανάλογα με το ύψος πτήσης, την ταχύτητα, το φορτίο στροφείων και τη γεωμετρία αναβαθμίδων.',
        practicalTip:
          'Η διατήρηση σταθερού ύψους παρακολούθησης εδάφους μειώνει την αναπήδηση λόγω τύρβης πάνω από πυκνές γραμμές αμπελώνα.',
        sourceRef: 'Pulvédrone (IFV / INRAE, 2025) · ISO 23117-2',
      },
    },
    ulv: {
      label: '2. ULV & Παρασυρμός',
      topic: {
        subtitle: 'Φυσική Σταγονιδίων · ISO 23117',
        title: 'Εξάτμιση ULV και Παρασυρμός Ψεκαστικού Νέφους',
        explanation:
          'Καθώς τα UAS εφαρμόζουν πολύ χαμηλούς όγκους ψεκασμού (ULV), τα λεπτά σταγονίδια εξατμίζονται γρήγορα σε θερμό ή ξηρό αέρα, συρρικνώνονται και αυξάνουν τον κίνδυνο παρασυρμού με τον άνεμο.',
        practicalTip:
          'Δοκιμές με κριτές δείχνουν σταθερά ότι τα ακροφύσια έγχυσης αέρα μείωσης διασποράς μειώνουν το λεπτό κλάσμα σε σύγκριση με συμβατικά ακροφύσια.',
        sourceRef: 'ISO 23117-1:2023 · ICAERUS (GA 101060643)',
      },
    },
    exposure: {
      label: '3. Ασφάλεια Χειριστή',
      topic: {
        subtitle: 'Επαγγελματική Υγεία · Μη Οικονομικός Δείκτης',
        title: 'Έκθεση Χειριστή και Παρευρισκομένων',
        explanation:
          'Ο τηλεχειρισμός απομακρύνει τον χειριστή από την άμεση επαφή με το φύλλωμα σε απότομες κλίσεις σε σχέση με τους ψεκαστήρες πλάτης, εφόσον τηρούνται ασφαλής ανάμειξη, κλειστή μεταφορά και αποστάσεις ασφαλείας.',
        practicalTip:
          'Οι ζώνες αποκλεισμού για παρευρισκομένους και τα Μέσα Ατομικής Προστασίας (ΜΑΠ) κατά την πλήρωση παραμένουν υποχρεωτικά.',
        sourceRef: '3E-UAVspray (UNITO, 2025) · Pulvédrone (FR)',
      },
    },
    gaps: {
      label: '4. Κενά EFSA / ΟΟΣΑ',
      topic: {
        subtitle: 'EFSA · ΟΟΣΑ · ISO 23117-1/-2',
        title: 'Εναρμονισμένα Κενά Δεδομένων & Τυποποίηση',
        explanation:
          'Οι ομάδες εργασίας EFSA και ΟΟΣΑ σημειώνουν ότι τα υφιστάμενα ευρωπαϊκά μοντέλα εκτίμησης κινδύνου βαθμονομήθηκαν για επίγεια ψεκαστικά και επανδρωμένα αεροσκάφη, χωρίς επικυρωμένες καμπύλες διασποράς για UAS.',
        practicalTip:
          'Οι τυποποιημένες δοκιμές πεδίου βάσει ISO 23117-1/-2 παρέχουν τα αναπαραγώγιμα δεδομένα για τη γεφύρωση αυτών των κενών.',
        sourceRef: 'EFSA Journal (2022) · OECD Series on Pesticides No. 105',
      },
    },
  },
  filterAll: 'Όλες οι Πηγές',
  filterProjects: 'Έργα',
  filterIsoStandards: 'Πρότυπα ISO',
  filterEfsaOecd: 'EFSA / ΟΟΣΑ',
  projectFocusLabel: 'Εστίαση',
  projectCropsLabel: 'Καλλιέργειες',
  projectEntityLabels: {
    coordinator: 'Συντονιστής',
    standard_body: 'Τεχνική Επιτροπή / Φορέας',
    scientific_body: 'Εκδούσα Αρχή',
  },
  projectFindingsLabel: 'Δημοσιευμένα Ευρήματα',
  projectFindingsPendingNote: 'Έναρξη έργου το 2026· επιστημονικά αποτελέσματα εν αναμονή.',
  projectOpenSourceCta: 'Επίσημη Πηγή',

  videosTitleSuffix: 'Οδηγός',
  videosHeaderSubtitle: 'Εκδηλώσεις, εκπαιδευτικά βίντεο, λίστα ελέγχου, FAQ και γλωσσάρι',
  verifiedProgressTemplate: 'Επιβεβαιωμένα',
  checklistGuideAria: 'Σχετικά με τον Οδηγό',
  videosTabsAria: 'Ενότητες Οδηγού',
  tabBriefings: 'Πολυμέσα',
  mediaEventsHeading: 'Τεχνικά Φόρουμ και Ανταλλαγή Γνώσης',
  mediaVideosHeading: 'Εκπαιδευτικά Μικροβίντεο',
  eventWebsiteCta: 'Ιστότοπος Εκδήλωσης',
  eventVideoCta: 'Ρεπορτάζ RTP2',
  eventReportPdfCta: 'Πλήρης Έκθεση (PDF)',
  eventReportSummaryTitle: 'Βασικά Συμπεράσματα Έκθεσης',
  tabChecklist: 'Λίστα Ελέγχου',
  tabFaq: 'FAQ',
  tabGlossary: 'Γλωσσάρι',
  readyForDispatch: 'Όλα Επιβεβαιώθηκαν',
  dispatchReadiness: 'Έλεγχοι Προ Πτήσης',
  resetBtn: 'Επαναφορά',
  groupReady: 'ΟΚ',
  groupPending: 'Εκκρεμεί',
  verifiedUnit: 'επιλεγμένα',
  checklistGroups: {
    legal_label: {
      label: 'Νομοθεσία & Ετικέτα',
      tip: 'Ενεργή εθνική παρέκκλιση και ρητή άδεια αεροψεκασμού στο προϊόν.',
    },
    aviation_geozones: {
      label: 'Αεροπορία & Γεωγραφικές Ζώνες',
      tip: 'Ειδική Κατηγορία OA, γεωγραφικές ζώνες UAS ED-318 και διπλά πιστοποιητικά.',
    },
    safety_weather: {
      label: 'Ασφάλεια, Ακροφύσια & Καιρός',
      tip: 'Βαθμονόμηση εγκεκριμένων ακροφυσίων, ζώνες ανάσχεσης και καταγραφή καιρού.',
    },
  },
  checklistInfo: {
    subtitle: 'Βίντεο · Λίστα Ελέγχου · FAQ · Γλωσσάρι',
    title: 'Χρήση του Οδηγού Πεδίου',
    explanation:
      'Αποκτήστε πρόσβαση σε σύντομα βίντεο 1–2 λεπτών, τοπική λίστα ελέγχου προ πτήσης (αποθηκεύεται μόνο στη συσκευή σας), τεκμηριωμένες απαντήσεις FAQ και τεχνικούς ορισμούς.',
    practicalTip:
      'Επιβεβαιώνετε πάντα τα ποσοτικά όρια λειτουργίας απευθείας στην εθνική άδεια παρέκκλισης και την ετικέτα του προϊόντος.',
  },
  videoProductionBadge: 'Υπό παραγωγή · Προεπισκόπηση σεναρίου και κεφαλαίων',
  videoPublishedBadge: 'Επίσημο Βίντεο Διαθέσιμο',
  videoSubtitlesLabel: 'Προβλεπόμενες Γλώσσες Υποτίτλων',
  videoChaptersTitle: 'Κεφάλαια Βίντεο',
  videoRuntimeLabel: 'Διάρκεια',
  closeVideoSheetAria: 'Κλείσιμο προγράμματος αναπαραγωγής βίντεο',
  watchVideoCta: 'Άνοιγμα',
  videoTagLabels: {
    regulatory: 'Νομοθεσία ΕΕ',
    field_comparison: 'Πεδίο Εφαρμογής',
    physics_consensus: 'Φυσική 3D',
    operator_safety: 'Ασφάλεια & ULV',
  },
  faqLead: 'Συνοπτικές απαντήσεις σε συνήθη νομικά, επιχειρησιακά και επιστημονικά ερωτήματα.',
  faqCategoryLabels: {
    legal: 'Νομικό',
    technical: 'Τεχνικό',
    operations: 'Επιχειρησιακό',
  },
  glossaryLead: 'Πατήστε οποιονδήποτε όρο για έναν συνοπτικό, επιστημονικά τεκμηριωμένο ορισμό.',
  glossaryTermMeta: {
    'gl-droplet-spectrum': {
      code: 'µm · ASABE',
      subtitle: 'Ογκομετρική & Αριθμητική Κατανομή (µm)',
    },
    'gl-air-induction': {
      code: 'Venturi',
      subtitle: 'Ακροφύσιο Μείωσης Διασποράς',
    },
    'gl-sdrt': {
      code: 'SDRT',
      subtitle: 'Εξοπλισμός & Ρυθμίσεις Μείωσης Διασποράς',
    },
    'gl-buffer-zone': {
      code: 'Ζώνη Ανάσχεσης',
      subtitle: 'Υπήνεμη Απόσταση Προστασίας',
    },
    'gl-thermal-inversion': {
      code: 'Αναστροφή',
      subtitle: 'Ατμοσφαιρική Συνθήκη Υψηλού Κινδύνου',
    },
    'gl-spot-application': {
      code: 'Τοπική Εφαρμογή',
      subtitle: 'Στοχευμένη Εφαρμογή σε Εστίες',
    },
    'gl-vra': {
      code: 'VRA',
      subtitle: 'Μεταβλητή Δόση ανά Κόμη και Ζώνη',
    },
    'gl-rtk': {
      code: 'RTK',
      subtitle: 'Εντοπισμός Θέσης GNSS Εκατοστομετρικής Ακρίβειας',
    },
    'gl-canopy-lai': {
      code: 'Κόμη · LAI',
      subtitle: 'Τρισδιάστατη Δομή & Πυκνότητα Φυλλώματος',
    },
    'gl-ppe': {
      code: 'ΜΑΠ',
      subtitle: 'Υποχρεωτική Προστασία Χειριστή',
    },
  },
};

const CS_CZ_DICTIONARY: UiDictionary = {
  inPracticeLabel: 'Vědecký a Právní Kontext',
  gotItLabel: 'Rozumím',
  closePopupAria: 'Zavřít informační okno',
  moreInfoAriaPrefix: 'Více informací o',
  expandAriaPrefix: 'Rozbalit',
  collapseAriaPrefix: 'Sbalit',
  pendingConfirmationBadge: 'Čeká na oficiální potvrzení',
  verifiedSourceBadge: 'Ověřený oficiální zdroj',
  sourceRefLabel: 'Zdroj',

  brandHomeAria: 'Domovská stránka Průvodce RENOVATE AKTA Drony',
  brandMarkAlt: 'Oficiální znak RENOVATE',
  tpTopicKicker: 'TP4 · Téma 4.5',
  selectLanguageAria: 'Vybrat jazyk partnera',
  partnerLanguagesLabel: 'Jazyky konsorcia',
  headerTitle: 'RENOVATE · Průvodce AKTA Drony',
  headerSubtitle: 'Právní a Vědecká Observatoř v Praxi',
  navAria: 'Hlavní navigace RENOVATE',
  navEuLaw: 'Pravidla',
  navPrerequisite: 'Předpoklady',
  navScience: 'Věda EU',
  navVideos: 'Průvodce',
  euFlagAria: 'Vlajka Evropské unie',
  footerFunding:
    'Financováno Evropskou unií · Grantová dohoda Horizon Europe č. 101134024 · Konsorcium RENOVATE',
  footerDisclaimer:
    'Vyjádřené názory a stanoviska jsou výhradně názory autorů a nemusí nutně odrážet postoje Evropské unie ani agentury REA.',

  welcomeBadge: 'Horizont Evropa · GA 101134024',
  welcomeTitle: 'Postřik Drony ve Speciálních Plodinách',
  welcomeLead:
    'Otevřený vzdělávací zdroj vytvořený v projektu Horizont Evropa RENOVATE pro zemědělce, poradce a školitele za účelem pochopení evropských a národních předpisů, vědeckých poznatků a požadavků na provozní bezpečnost bezpilotních postřikových systémů (UASS).',
  welcomeQuickLangLabel: 'Vybrat Jazyk Rozhraní',
  welcomePillarsAria: 'Pilíře průvodce',
  welcomePillarLawTitle: 'Pravidla EU a Národní',
  welcomePillarLawNote:
    'Rostlinolékařské a letecké předpisy v členských státech.',
  welcomePillarScienceTitle: 'Vědecké Důkazy',
  welcomePillarScienceNote:
    'Publikované evropské pokusy, omezování úletu postřiku a normy ISO.',
  welcomePillarVideosTitle: 'Provozní Průvodce',
  welcomePillarVideosNote:
    'Předletové kontrolní seznamy, výuková videa, FAQ a slovníček.',
  welcomeConsortiumTitle: 'Rozsah Konsorcia RENOVATE',
  welcomeConsortiumNote:
    'Vyvinuto v WP5 AKTA Drones (TP4 Téma 4.5) se zaměřením na pravidla EU, země konsorcia (PT, ES, FR, IT, BE, PL, CY, CZ), ostatní členské státy a mezinárodní srovnání.',
  welcomeExploreCta: 'Prozkoumat Průvodce',

  lawTitleSuffix: 'Pravidla',
  lawHeaderSubtitle: 'Evropský a národní rostlinolékařský a letecký rámec',
  lawOverviewLabel: 'Přehled Pravidel',
  lawOverviewTopic: {
    subtitle: 'Směrnice 2009/128/ES · Nař. (EU) 2019/947',
    title: 'Dvojí Evropský Rámec',
    explanation:
      'Zemědělská letecká aplikace pomocí UAS spadá v Evropě pod dva souběžné rámce: (1) Rostlinolékařský (Směrnice 2009/128/ES čl. 9 a Nař. 1107/2009, plus návrh Omnibus X čl. 9a), a (2) Civilní letectví (Nař. EASA 2019/947 a Specifická kategorie SORA 2.5).',
    practicalTip:
      'Klepnutím na lištu Země přepnete mezi přehledem Evropské unie a jednotlivými národními režimy.',
  },
  countryBarLabel: 'Země',
  euBaselineName: 'Evropská unie',
  changeCountryLabel: 'Změnit',
  sheetSelectCountryTitle: 'Vybrat Zemi',
  closeSheetAria: 'Zavřít výběr země',
  sectionEuLabel: 'Evropská unie',
  sectionConsortiumLabel: 'Konsorcium RENOVATE',
  sectionBenchmarkLabel: 'Evropské Referenční Rámce',
  otherEuGuidance: {
    title: 'Ostatní členské státy EU',
    body: 'Pro členské státy EU neuvedené samostatně platí obecný zákaz leteckého postřiku podle Směrnice 2009/128/ES (čl. 9) a pravidla Specifické kategorie EASA (Nař. (EU) 2019/947). Vždy si ověřte národní výjimky u rostlinolékařského úřadu a zkontrolujte oficiální zeměpisné zóny.',
    ctaLabel: 'Geozóny EU (EASA)',
  },
  countrySearchPlaceholder: 'Hledat zemi...',
  countrySearchAria: 'Hledat země',
  countrySelectorAria: 'Vybrat zemi nebo Evropskou unii',
  noCountriesMatch: 'Tomuto filtru neodpovídá žádná země.',
  backToEuOverview: 'Zpět na přehled EU',
  trackBadgePhyto: 'Rostlinolékařství',
  trackBadgeAviation: 'Letectví',
  lineLegalBasis: '1. Právní Základ',
  lineEligibleScenarios: '2. Způsobilé Scénáře',
  lineAuthorisedPpps: '3. Povolené Přípravky na Ochranu Rostlin',
  lineAviationReq: '4. Letecké Požadavky',
  lineApplicatorReq: '5. Oprávnění Aplikátora',
  portalBtnPhyto: 'Rostlinolékařský Portál',
  portalBtnAviation: 'Letecký Portál',
  portalBtnGeoZones: 'Mapa Zeměpisných Zón',
  portalBtnLegislation: 'Národní Legislativa',
  portalsPendingNote: 'Odkazy na portály národních orgánů jsou ověřovány s partnery.',
  runPrerequisitePrefix: 'Spustit 4-Krokovou Kontrolu pro',
  euTracksLinksPending: 'Oficiální odkazy EUR-Lex a EASA se ověřují.',

  prereqTitleSuffix: 'Právní Kontrola',
  prereqSubtitle: 'Předběžné právní ověření podle jurisdikce a scénáře',
  prereqInfoAria: 'O kontrole předpokladů',
  prereqInfoTopic: {
    subtitle: '4-Krokový Rozhodovací Strom',
    title: 'Jak Kontrola Funguje',
    explanation:
      'Nástroj ověřuje čtyři klíčové zákonné předpoklady pro vybranou zemi: právní režim, terénní scénář a přístupnost ze země, výslovné povolení letecké aplikace u přípravku na ochranu rostlin a leteckou i rostlinolékařskou kvalifikaci.',
    practicalTip:
      'Nepřiděluje letová povolení ani třídy SAIL; vždy ověřte aktuální požadavky přímo na oficiálních portálech.',
  },
  scenarioBarLabel: 'Aktivní Scénář',
  editScenarioLabel: 'Upravit',
  sheetScenarioTitle: 'Parametry Scénáře',
  closeScenarioSheetAria: 'Zavřít editor scénáře',
  viewResultCta: 'Zobrazit Výsledek',
  scenarioShort: {
    steepNoGround: 'Strmý svah',
    flatAccessible: 'Rovinný pozemek',
    experimentalRd: 'Pokus VaV',
  },
  pppShort: {
    yes: 'Letecká etiketa',
    no: 'Bez letecké etikety',
    unsure: 'Nejistá etiketa',
  },
  credentialsShort: {
    yes: 'Platná oprávnění',
    no: 'Chybí oprávnění',
  },
  q1Country: '1. Členský stát / Jurisdikce',
  q2Scenario: '2. Polní Scénář / Pozemní Přístup',
  q3PppLabel: '3. Povolení Letecké Aplikace na Etiketě Přípravku',
  q4Credentials: '4. Letecká (SORA) a Rostlinolékařská Oprávnění',
  scenarioOptions: {
    steepNoGround: 'Strmý svah / nepřístupný pro pozemní postřikovače',
    flatAccessible: 'Rovinný pozemek / přístupný pro pozemní postřikovače',
    experimentalRd: 'Schválená plocha pro výzkumný / pokusný provoz',
  },
  pppOptions: {
    yes: 'Ano — Přípravek má výslovné povolení pro leteckou aplikaci/UAS',
    no: 'Ne — Běžná etiketa bez schválení pro leteckou aplikaci',
    unsure: 'Nejisté — Stav etikety zatím nebyl ověřen',
  },
  credentialsOptions: {
    yes: 'Ano — Platné oprávnění Specifické kategorie a osvědčení POR',
    no: 'Ne — Chybí letecká nebo rostlinolékařská oprávnění',
  },
  verdictLegalBlock: 'PRÁVNÍ ZÁKAZ',
  verdictDerogationRequired: 'NUTNÁ VÝJIMKA / POKUS',
  verdictVerifyNational: 'OVĚŘIT NÁRODNÍ PRAVIDLA',
  verdictSummaryLabel: 'Předběžný Stav',
  missingPrerequisitesTitle: 'Předpoklady a Právní Poznámky',
  noMissingPrerequisitesNote:
    'Základní předpoklady odpovídají cestě výjimky; potvrďte platná povolení pozemku u níže uvedených orgánů.',
  officialAuthoritiesBoxTitle: 'Příslušné Národní Orgány',
  officialEuAuthoritiesBoxTitle: 'Příslušné Evropské Orgány',
  prereqDisclaimerTitle: 'Pouze Orientační Informace',
  prereqDisclaimerBody:
    'Tento nástroj poskytuje předběžnou regulační orientaci a nenahrazuje formální posouzení ani povolení příslušných rostlinolékařských a leteckých úřadů.',
  prereqReasons: {
    euBaselineArt9Note:
      'Podle Směrnice 2009/128/ES (čl. 9) je letecká aplikace přípravků na ochranu rostlin zakázána, pokud neplatí národní výjimka, výslovné povolení letecké aplikace přípravku (Nař. (ES) 1107/2009) a oprávnění EASA ve Specifické kategorii / SORA 2.5 (Nař. (EU) 2019/947).',
    euSelectMemberStatePrompt:
      'Vyberte svůj členský stát EU v editoru výše pro kontrolu národních výjimek a příslušných orgánů.',
    noCommercialRAndDOnly:
      'Tato jurisdikce v současnosti umožňuje pouze výzkumné pokusy VaV nebo regulační sandbox; ostatní aplikace jsou právně blokovány.',
    flatGroundAlternative:
      'Podle čl. 9 Směrnice 2009/128/ES je letecká aplikace zpravidla blokována, pokud lze bezpečně použít pozemní techniku.',
    pppLabelMissing:
      'Aplikace přípravku bez výslovného povolení pro leteckou aplikaci/UAS nebo mimořádného povolení dle čl. 53 je zakázána.',
    pppLabelUnsure:
      'Před plánováním aplikace ověřte, zda je přípravek uveden v národním seznamu výjimek pro leteckou aplikaci.',
    credentialsMissing:
      'Povinné je jak Oprávnění k provozu EASA ve Specifické kategorii (OA/PDRA/LUC), tak národní osvědčení o odborné způsobilosti pro nakládání s POR.',
    derogationPathNote:
      'Před letem je vyžadována výslovná národní výjimka (čl. 9), roční plán nebo pokusné povolení.',
    confirmPortalsNote:
      'Na oficiálních portálech ověřte lhůty ohlášení, způsobilé plodiny a zeměpisné zóny UAS.',
  },

  scienceTitleSuffix: 'Věda EU',
  scienceSubtitle: 'Evropské výzkumné projekty, vědecký konsenzus a normy ISO',
  scienceTabsAria: 'Sekce Vědy EU',
  tabProjects: 'Projekty',
  tabConsensusInfographic: 'Klíčový Konsenzus',
  projectSearchPlaceholder: 'Hledat projekty a ISO...',
  projectSearchAria: 'Hledat vědecké projekty a normy',
  filterButtonLabel: 'Filtrovat',
  sheetFilterProjectsTitle: 'Filtrovat Zdroje',
  closeFilterSheetAria: 'Zavřít filtr zdrojů',
  noProjectsMatch: 'Žádný projekt neodpovídá vyhledávání ani filtru.',
  projectDetailsExpand: 'Podrobnosti',
  projectDetailsCollapse: 'Skrýt',
  infographicTitle: 'Vědecký Konsenzus a Mezery v Regulačních Datech',
  infographicLead:
    'Syntéza ověřených fyzikálních principů a otevřených mezer v modelech EFSA/OECD. Klepněte na zónu pro důkazy.',
  infographicTapHint: 'Klepněte na body (1–4) pro zobrazení důkazů a mezer',
  infographicSvgAria:
    'Statická vektorová infografika proudění pod rotory, průniku do porostu, odparu ULV a bezpečnostních zón obsluhy',
  infographicDisclaimerTitle: 'Recenzovaná Vědecká Syntéza',
  infographicDisclaimerBody:
    'Ilustruje zavedenou kvalitativní fyziku postřiku a potřeby hodnocení EFSA/OECD; kvantitativní prahy náleží výhradně citovaným studiím.',
  infographicHotspots: {
    downwash: {
      label: '1. Downwash a Porost',
      topic: {
        subtitle: 'Aerodynamika · 3D Záchyt v Porostu',
        title: 'Proudění Rotorů (Downwash) a 3D Průnik do Porostu',
        explanation:
          'Sestupný proud vzduchu od rotorů směruje kapky do horní části porostu. Turbulence úplavu se však výrazně mění podle výšky letu, rychlosti, zatížení rotorů a geometrie terasových výsadeb.',
        practicalTip:
          'Udržování stálé výšky nad terénem snižuje turbulentní odraz nad hustými nebo terasovanými řádky révy.',
        sourceRef: 'Pulvédrone (IFV / INRAE, 2025) · ISO 23117-2',
      },
    },
    ulv: {
      label: '2. ULV a Úlet',
      topic: {
        subtitle: 'Fyzika Kapek · ISO 23117',
        title: 'Odpar ULV a Úlet Postřiku mimo Cíl',
        explanation:
          'Protože UAS pracují s ultranízkými objemy jíchy (ULV), jemné kapky se v teplém či suchém vzduchu rychle odpařují, zmenšují svůj průměr a zvyšují riziko úletu po větru.',
        practicalTip:
          'Recenzované pokusy soustavně potvrzují, že protiúletové injektorové trysky snižují podíl jemných kapek oproti běžným vířivým tryskám.',
        sourceRef: 'ISO 23117-1:2023 · ICAERUS (GA 101060643)',
      },
    },
    exposure: {
      label: '3. Bezpečnost Obsluhy',
      topic: {
        subtitle: 'Ochrana Zdraví při Práci · Nefinanční Metrika',
        title: 'Expozice Obsluhy a Okolních Osob',
        explanation:
          'Dálkové řízení oddaluje obsluhu od přímého kontaktu s porostem na strmých svazích oproti zádovým postřikovačům za předpokladu bezpečného míchání, uzavřeného plnění a dodržení odstupu po větru.',
        practicalTip:
          'Vyhrazené bezpečnostní zóny pro okolní osoby a Osobní Ochranné Pracovní Prostředky (OOPP) při plnění nádrže zůstávají povinné.',
        sourceRef: '3E-UAVspray (UNITO, 2025) · Pulvédrone (FR)',
      },
    },
    gaps: {
      label: '4. Mezery EFSA / OECD',
      topic: {
        subtitle: 'EFSA · OECD · ISO 23117-1/-2',
        title: 'Harmonizované Mezery v Datech a Standardizace',
        explanation:
          'Pracovní skupiny EFSA a OECD uvádějí, že stávající evropské modely hodnocení rizik byly kalibrovány pro pozemní postřikovače a pilotovaná letadla a postrádají ověřené křivky rozptylu pro UAS.',
        practicalTip:
          'Standardizované polní zkoušky podle ISO 23117-1/-2 poskytují reprodukovatelné údaje k překlenutí těchto regulačních mezer.',
        sourceRef: 'EFSA Journal (2022) · OECD Series on Pesticides No. 105',
      },
    },
  },
  filterAll: 'Všechny Zdroje',
  filterProjects: 'Projekty',
  filterIsoStandards: 'Normy ISO',
  filterEfsaOecd: 'EFSA / OECD',
  projectFocusLabel: 'Zaměření',
  projectCropsLabel: 'Plodiny',
  projectEntityLabels: {
    coordinator: 'Koordinátor',
    standard_body: 'Technická Komise / Orgán',
    scientific_body: 'Vydávající Orgán',
  },
  projectFindingsLabel: 'Publikované Výsledky',
  projectFindingsPendingNote: 'Projekt zahájen v roce 2026; recenzované výsledky probíhají.',
  projectOpenSourceCta: 'Oficiální Zdroj',

  videosTitleSuffix: 'Průvodce',
  videosHeaderSubtitle: 'Události, výuková videa, checklist, FAQ a slovníček',
  verifiedProgressTemplate: 'Potvrzeno',
  checklistGuideAria: 'O Průvodci',
  videosTabsAria: 'Sekce Průvodce',
  tabBriefings: 'Média',
  mediaEventsHeading: 'Technická Fóra a Sdílení Znalostí',
  mediaVideosHeading: 'Výuková Mikrovidea',
  eventWebsiteCta: 'Web Akce',
  eventVideoCta: 'Reportáž RTP2',
  eventReportPdfCta: 'Celá Zpráva (PDF)',
  eventReportSummaryTitle: 'Hlavní Závěry a Shrnutí Zprávy',
  tabChecklist: 'Checklist',
  tabFaq: 'FAQ',
  tabGlossary: 'Slovníček',
  readyForDispatch: 'Vše Potvrzeno',
  dispatchReadiness: 'Předprovozní Kontroly',
  resetBtn: 'Obnovit',
  groupReady: 'Hotovo',
  groupPending: 'Zbývá',
  verifiedUnit: 'zaškrtnuto',
  checklistGroups: {
    legal_label: {
      label: 'Právo a Etiketa POR',
      tip: 'Aktivní národní výjimka a výslovné letecké povolení u přípravku.',
    },
    aviation_geozones: {
      label: 'Letectví a Zeměpisné Zóny',
      tip: 'Specifická kategorie OA, zeměpisné zóny UAS ED-318 a dvojí oprávnění.',
    },
    safety_weather: {
      label: 'Bezpečnost, Trysky a Počasí',
      tip: 'Kalibrace schválených trysek, ochranné vzdálenosti a záznam počasí.',
    },
  },
  checklistInfo: {
    subtitle: 'Videa · Checklist · FAQ · Slovníček',
    title: 'Jak Používat Terénního Průvodce',
    explanation:
      'Získejte stručná 1–2min videa, místní předletový právní a bezpečnostní kontrolní seznam (uložený jen ve vašem zařízení), podložené FAQ a technické definice.',
    practicalTip:
      'Kvantitativní provozní limity vždy ověřte přímo ve svém národním povolení a na etiketě přípravku.',
  },
  videoProductionBadge: 'Ve výrobě · Náhled scénáře a kapitol',
  videoPublishedBadge: 'Oficiální Video Připraveno',
  videoSubtitlesLabel: 'Plánované Jazyky Titulků',
  videoChaptersTitle: 'Kapitoly Videa',
  videoRuntimeLabel: 'Délka',
  closeVideoSheetAria: 'Zavřít přehrávač videa',
  watchVideoCta: 'Otevřít',
  videoTagLabels: {
    regulatory: 'Právo EU',
    field_comparison: 'Terénní Rámec',
    physics_consensus: '3D Fyzika',
    operator_safety: 'BOZP a ULV',
  },
  faqLead: 'Stručné odpovědi na nejčastější právní, provozní a vědecké otázky.',
  faqCategoryLabels: {
    legal: 'Právní',
    technical: 'Technické',
    operations: 'Provozní',
  },
  glossaryLead: 'Klepněte na libovolný pojem pro stručnou a vědecky podloženou definici.',
  glossaryTermMeta: {
    'gl-droplet-spectrum': {
      code: 'µm · ASABE',
      subtitle: 'Objemové a Početní Rozdělení (µm)',
    },
    'gl-air-induction': {
      code: 'Venturi',
      subtitle: 'Protiúletová Injektorová Tryska',
    },
    'gl-sdrt': {
      code: 'SDRT',
      subtitle: 'Technologie a Sestavy Omezující Úlet',
    },
    'gl-buffer-zone': {
      code: 'Ochranné Pásmo',
      subtitle: 'Závětrná Ochranná Vzdálenost',
    },
    'gl-thermal-inversion': {
      code: 'Inverze',
      subtitle: 'Rizikový Atmosférický Stav',
    },
    'gl-spot-application': {
      code: 'Bodová Aplikace',
      subtitle: 'Cílené Ošetření Ohnisek',
    },
    'gl-vra': {
      code: 'VRA',
      subtitle: 'Variabilní Dávkování podle Porostu a Zón',
    },
    'gl-rtk': {
      code: 'RTK',
      subtitle: 'Centimetrové Polohování GNSS',
    },
    'gl-canopy-lai': {
      code: 'Porost · LAI',
      subtitle: '3D Struktura Porostu a Index Listové Plochy',
    },
    'gl-ppe': {
      code: 'OOPP',
      subtitle: 'Povinná Ochrana Obsluhy',
    },
  },
};

export const UI_COPY: Record<LangCode, UiDictionary> = {
  'en-GB': EN_GB_DICTIONARY,
  'pt-PT': PT_PT_DICTIONARY,
  'es-ES': ES_ES_DICTIONARY,
  'it-IT': IT_IT_DICTIONARY,
  'fr-FR': FR_FR_DICTIONARY,
  'nl-BE': NL_BE_DICTIONARY,
  'pl-PL': PL_PL_DICTIONARY,
  'el-CY': EL_CY_DICTIONARY,
  'cs-CZ': CS_CZ_DICTIONARY,
};

