export type LanguageCode = 'en' | 'as' | 'hi';

export type PageRoute =
  | 'home'
  | 'about'
  | 'admissions'
  | 'departments'
  | 'department-civil'
  | 'department-mechanical'
  | 'department-electrical'
  | 'notices'
  | 'faculty'
  | 'calendar'
  | 'gallery'
  | 'student-services'
  | 'disclosures'
  | 'tenders'
  | 'contact'
  | 'sitemap'
  | 'terms'
  | 'privacy'
  | 'copyright'
  | 'hyperlinking'
  | 'accessibility'
  | 'screen-reader'
  | 'help-feedback'
  | 'compliance-docs';

export type DepartmentSlug = 'civil' | 'mechanical' | 'electrical';

export type FacultyUnitSlug =
  | DepartmentSlug
  | 'science-humanities'
  | 'workshop'
  | 'office';

export interface FileAttachment {
  label: string;
  fileType: 'PDF' | 'DOCX' | 'XLSX' | 'WEB';
  fileSize: string;
  accessibleTag: string;
  url: string;
}

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  caption: string;
  dateLabel?: string;
}

export interface NoticeItem {
  id: string;
  title: string;
  category: 'Admission' | 'Examination' | 'Scholarship' | 'Tender' | 'General';
  date: string;
  department: string;
  summary: string;
  isImportant: boolean;
  referenceNo?: string;
  closingDate?: string;
  attachment?: FileAttachment;
}

export interface LabFacility {
  id: string;
  name: string;
  roomCode: string;
  capacityPlaceholder: string;
  equipmentSummary: string;
  inChargePlaceholder: string;
}

export interface SyllabusRow {
  semester: string;
  subjectCode: string;
  title: string;
  credits: string;
  attachment: FileAttachment;
}

export interface DepartmentData {
  slug: DepartmentSlug;
  route: PageRoute;
  code: string;
  name: string;
  shortName: string;
  establishedPlaceholder: string;
  intakePlaceholder: string;
  hodPlaceholder: string;
  hodEmail?: string;
  location?: string;
  image: string;
  imageAlt: string;
  tagline: string;
  overview: string;
  programmeOutcomes: string[];
  labs: LabFacility[];
  syllabus: SyllabusRow[];
  downloads: FileAttachment[];
}

export interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  departmentSlug: FacultyUnitSlug;
  departmentName: string;
  qualification: string;
  specialization: string;
  emailPlaceholder: string;
  officePlaceholder: string;
  isPlaceholder: boolean;
  photoUrl?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Campus' | 'Laboratories' | 'Events';
  dateLabel: string;
  image: string;
  alt: string;
  caption: string;
}

export interface CalendarEvent {
  id: string;
  month: string;
  dateRange: string;
  title: string;
  category: 'Academic' | 'Examination' | 'Holiday' | 'Institutional';
  details: string;
}

export interface TenderItem {
  id: string;
  referenceNo: string;
  title: string;
  publishedDate: string;
  closingDate: string;
  status: 'Active' | 'Archived';
  attachment: FileAttachment;
}

export interface ComplianceCheckItem {
  id: string;
  pillar: 'GIGW 3.0 Quality' | 'WCAG 2.1 AA Accessibility' | 'Statutory & Security' | 'Multilingual & Mobile';
  guidelineRef: string;
  requirement: string;
  status: 'implemented' | 'college-input';
  implementationNote: string;
}

export interface PlaceholderEntry {
  id: string;
  area: string;
  item: string;
  currentMarker: string;
  requiredFromCollege: string;
}
