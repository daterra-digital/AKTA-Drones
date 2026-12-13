export type LangCode =
  | 'en-GB'
  | 'pt-PT'
  | 'es-ES'
  | 'it-IT'
  | 'fr-FR'
  | 'nl-BE'
  | 'pl-PL'
  | 'el-CY'
  | 'cs-CZ';

export type HubTab =
  | 'law-observatory'
  | 'prerequisite-check'
  | 'science-hub'
  | 'videos-checklist';

export type ScreenId = 'welcome' | HubTab;

export type LocalizedText = {
  'en-GB': string;
} & Partial<Record<LangCode, string>>;

export type VerificationStatus = 'verified' | 'pending_confirmation';

export type CountryScopeGroup = 'eu_overview' | 'consortium' | 'benchmark';

export type RegimeStatus = 'structured' | 'conditional' | 'restricted';

export interface CountryRecord {
  countryCode: string;
  isoNameEnGb: string;
  scopeGroup: CountryScopeGroup;
  displayName: LocalizedText;
  regimeStatus: RegimeStatus;
  statusLabel: LocalizedText;
  legalBasis: LocalizedText;
  eligibleScenarios: LocalizedText;
  authorisedPpps: LocalizedText;
  aviationRequirements: LocalizedText;
  applicatorRequirements: LocalizedText;
  prerequisiteRules: {
    commercialAllowed: boolean;
    derogationPathExists: boolean;
    requiresPppAerialLabel: boolean;
  };
  officialUrls: {
    phytosanitaryAuthorityName: string;
    phytosanitaryPortalUrl: string;
    aviationAuthorityName: string;
    aviationPortalUrl: string;
    geoZonesPortalUrl: string;
    nationalLegislationUrl: string;
  };
  lastVerifiedDate: string;
  verificationStatus: VerificationStatus;
}

export type ProjectCategory =
  | 'projects'
  | 'iso_standard'
  | 'efsa_oecd';

export type ProjectEntityRole =
  | 'coordinator'
  | 'standard_body'
  | 'scientific_body';

export interface ProjectRecord {
  id: string;
  category: ProjectCategory;
  shortName: string;
  period: string;
  entityRole: ProjectEntityRole;
  entityName: string;
  title: LocalizedText;
  focus: LocalizedText;
  crops: LocalizedText;
  publishedFindings: LocalizedText[];
  doiOrUrl: string;
  verificationStatus: VerificationStatus;
}

export type VideoTopicTag =
  | 'regulatory'
  | 'field_comparison'
  | 'physics_consensus'
  | 'operator_safety';

export interface VideoChapterRecord {
  timestampMmSs: string;
  label: LocalizedText;
}

export interface MicroVideoRecord {
  id: string;
  topicTag: VideoTopicTag;
  durationMmSs: string;
  title: LocalizedText;
  summary: LocalizedText;
  videoUrl: string;
  availableSubtitleLocales: LangCode[];
  chapters: VideoChapterRecord[];
  verificationStatus: VerificationStatus;
}

export interface EuTrackLink {
  label: LocalizedText;
  url: string;
}

export interface EuTrackRecord {
  id: 'phytosanitary' | 'aviation';
  badge: LocalizedText;
  meta: string;
  title: LocalizedText;
  summary: LocalizedText;
  keyPoints: LocalizedText[];
  links: EuTrackLink[];
  verificationStatus: VerificationStatus;
}

export type ChecklistCategory =
  | 'legal_label'
  | 'aviation_geozones'
  | 'safety_weather';

export interface ChecklistItemRecord {
  id: string;
  category: ChecklistCategory;
  title: LocalizedText;
  detail: LocalizedText;
  refCode: string;
}

export interface GlossaryTermRecord {
  id: string;
  code: string;
  title: LocalizedText;
  summary: LocalizedText;
  refCode: string;
}

export type FaqCategory = 'legal' | 'technical' | 'operations';

export interface FaqRecord {
  id: string;
  category: FaqCategory;
  question: LocalizedText;
  answer: LocalizedText;
  sourceRef?: string;
  verificationStatus: VerificationStatus;
}

export interface AktaEvent {
  id: string;
  badge: LocalizedText;
  locationMeta: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  websiteUrlEn: string;
  websiteUrlPt: string;
  videoUrl: string;
  reportUrlEn: string;
  reportUrlPt: string;
  reportHighlights: LocalizedText[];
}

export interface PartnerLanguage {
  code: LangCode;
  shortTag: string;
  name: string;
}
