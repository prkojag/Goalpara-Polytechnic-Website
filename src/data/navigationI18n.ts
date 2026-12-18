import { LanguageCode, PageRoute } from '../types/portal';

export interface NavTranslationBundle {
  languageLabel: string;
  skipToMain: string;
  screenReaderAccess: string;
  textSizeLabel: string;
  contrastLight: string;
  contrastHigh: string;
  searchPlaceholder: string;
  searchButton: string;
  menuToggle: string;
  collegeShortName: string;
  applyCta: string;
  nav: {
    home: string;
    about: string;
    departments: string;
    civil: string;
    mechanical: string;
    electrical: string;
    academics: string;
    admissions: string;
    faculty: string;
    calendar: string;
    studentServices: string;
    notices: string;
    disclosures: string;
    mandatoryDisclosures: string;
    tenders: string;
    gallery: string;
    contact: string;
    complianceDocs: string;
  };
  breadcrumbs: {
    home: string;
    youAreHere: string;
  };
}

export const NAVIGATION_I18N: Record<LanguageCode, NavTranslationBundle> = {
  en: {
    languageLabel: 'Language',
    skipToMain: 'Skip to Main Content',
    screenReaderAccess: 'Screen Reader Access',
    textSizeLabel: 'Text Size',
    contrastLight: 'Standard View',
    contrastHigh: 'High Contrast',
    searchPlaceholder: 'Search the site (notices, faculty, syllabus, RTI)...',
    searchButton: 'Search Site',
    menuToggle: 'Menu',
    collegeShortName: 'Goalpara Polytechnic',
    applyCta: 'Apply for Admission',
    nav: {
      home: 'Home',
      about: 'About',
      departments: 'Departments',
      civil: 'Civil Engineering',
      mechanical: 'Mechanical Engineering',
      electrical: 'Electrical Engineering',
      academics: 'Academics',
      admissions: 'Admissions & FAQ',
      faculty: 'Faculty Directory',
      calendar: 'Academic Calendar',
      studentServices: 'Student Services',
      notices: 'Notices',
      disclosures: 'Disclosures',
      mandatoryDisclosures: 'Mandatory Disclosures & RTI',
      tenders: 'Tenders',
      gallery: 'Photo Gallery',
      contact: 'Contact',
      complianceDocs: 'Compliance & Docs',
    },
    breadcrumbs: {
      home: 'Home',
      youAreHere: 'Breadcrumb',
    },
  },
  as: {
    languageLabel: 'ভাষা',
    skipToMain: 'মূল বিষয়বস্তুলৈ যাওক',
    screenReaderAccess: 'স্ক্ৰীণ ৰিডাৰ সুবিধা',
    textSizeLabel: 'আখৰৰ আকাৰ',
    contrastLight: 'সাধাৰণ দৃশ্য',
    contrastHigh: 'উচ্চ বৈপৰীত্য',
    searchPlaceholder: 'ৱেবছাইটত অনুসন্ধান কৰক (জাননী, অধ্যাপক, পাঠ্যক্ৰম)...',
    searchButton: 'অনুসন্ধান',
    menuToggle: 'মেনু',
    collegeShortName: 'গোৱালপাৰা পলিটেকনিক',
    applyCta: 'নামভৰ্তিৰ আবেদন',
    nav: {
      home: 'গৃহপৃষ্ঠা',
      about: 'প্ৰতিষ্ঠানৰ বিষয়ে',
      departments: 'বিভাগসমূহ',
      civil: 'চিভিল ইঞ্জিনিয়াৰিং',
      mechanical: 'মেকানিকেল ইঞ্জিনিয়াৰিং',
      electrical: 'ইলেক্ট্ৰিকেল ইঞ্জিনিয়াৰিং',
      academics: 'শৈক্ষিক',
      admissions: 'নামভৰ্তি আৰু প্ৰশ্নোত্তৰ',
      faculty: 'অধ্যাপক নিৰ্দেশিকা',
      calendar: 'শৈক্ষিক দিনপঞ্জী',
      studentServices: 'ছাত্ৰ সেৱা',
      notices: 'জাননী ফলক',
      disclosures: 'বাধ্যতামূলক তথ্য',
      mandatoryDisclosures: 'বাধ্যতামূলক তথ্য আৰু RTI',
      tenders: 'নিবিদা',
      gallery: 'আলোকচিত্ৰ গেলাৰী',
      contact: 'যোগাযোগ',
      complianceDocs: 'সম্মতি আৰু নথি',
    },
    breadcrumbs: {
      home: 'গৃহপৃষ্ঠা',
      youAreHere: 'অৱস্থান',
    },
  },
  hi: {
    languageLabel: 'भाषा',
    skipToMain: 'मुख्य सामग्री पर जाएं',
    screenReaderAccess: 'स्क्रीन रीडर एक्सेस',
    textSizeLabel: 'टेक्स्ट आकार',
    contrastLight: 'सामान्य दृश्य',
    contrastHigh: 'उच्च कंट्रास्ट',
    searchPlaceholder: 'साइट खोजें (सूचनाएं, संकाय, पाठ्यक्रम, आरटीआई)...',
    searchButton: 'साइट खोजें',
    menuToggle: 'मेनू',
    collegeShortName: 'गोवालपारा पॉलिटेक्निक',
    applyCta: 'प्रवेश हेतु आवेदन',
    nav: {
      home: 'मुख्य पृष्ठ',
      about: 'संस्थान परिचय',
      departments: 'विभाग',
      civil: 'सिविल इंजीनियरिंग',
      mechanical: 'मैकेनिकल इंजीनियरिंग',
      electrical: 'इलेक्ट्रिकल इंजीनियरिंग',
      academics: 'शैक्षणिक',
      admissions: 'प्रवेश एवं प्रश्न',
      faculty: 'संकाय निर्देशिका',
      calendar: 'शैक्षणिक कैलेंडर',
      studentServices: 'छात्र सेवाएं',
      notices: 'सूचना पट्ट',
      disclosures: 'प्रकटीकरण',
      mandatoryDisclosures: 'अनिवार्य प्रकटीकरण एवं RTI',
      tenders: 'निविदाएं',
      gallery: 'फोटो गैलरी',
      contact: 'संपर्क',
      complianceDocs: 'अनुपालन एवं दस्तावेज़',
    },
    breadcrumbs: {
      home: 'मुख्य पृष्ठ',
      youAreHere: 'वर्तमान पृष्ठ',
    },
  },
};

export interface RouteMeta {
  route: PageRoute;
  title: string;
  parent?: { route: PageRoute; labelKey: keyof NavTranslationBundle['nav'] };
  labelKey?: keyof NavTranslationBundle['nav'];
}

export const ROUTE_METADATA: Record<PageRoute, RouteMeta> = {
  home: { route: 'home', title: 'Home', labelKey: 'home' },
  about: { route: 'about', title: 'About Institution', labelKey: 'about' },
  admissions: { route: 'admissions', title: 'Admissions & FAQ', labelKey: 'admissions' },
  departments: { route: 'departments', title: 'Academic Departments', labelKey: 'departments' },
  'department-civil': {
    route: 'department-civil',
    title: 'Civil Engineering',
    parent: { route: 'departments', labelKey: 'departments' },
    labelKey: 'civil',
  },
  'department-mechanical': {
    route: 'department-mechanical',
    title: 'Mechanical Engineering',
    parent: { route: 'departments', labelKey: 'departments' },
    labelKey: 'mechanical',
  },
  'department-electrical': {
    route: 'department-electrical',
    title: 'Electrical Engineering',
    parent: { route: 'departments', labelKey: 'departments' },
    labelKey: 'electrical',
  },
  notices: { route: 'notices', title: 'Notice Board', labelKey: 'notices' },
  faculty: { route: 'faculty', title: 'Faculty Directory', labelKey: 'faculty' },
  calendar: { route: 'calendar', title: 'Academic Calendar & Timetables', labelKey: 'calendar' },
  gallery: { route: 'gallery', title: 'Events & Photo Gallery', labelKey: 'gallery' },
  'student-services': { route: 'student-services', title: 'Results, Fees & Scholarships', labelKey: 'studentServices' },
  disclosures: { route: 'disclosures', title: 'Mandatory Disclosures, RTI & Committees', labelKey: 'mandatoryDisclosures' },
  tenders: { route: 'tenders', title: 'Tenders & Procurement', labelKey: 'tenders' },
  contact: { route: 'contact', title: 'Contact & Feedback', labelKey: 'contact' },
  sitemap: { route: 'sitemap', title: 'Sitemap' },
  terms: { route: 'terms', title: 'Terms and Conditions' },
  privacy: { route: 'privacy', title: 'Privacy Policy' },
  copyright: { route: 'copyright', title: 'Copyright Policy' },
  hyperlinking: { route: 'hyperlinking', title: 'Hyperlinking Policy' },
  accessibility: { route: 'accessibility', title: 'Accessibility Statement' },
  'screen-reader': { route: 'screen-reader', title: 'Screen Reader Access' },
  'help-feedback': { route: 'help-feedback', title: 'Help & Feedback' },
  'compliance-docs': { route: 'compliance-docs', title: 'Design Rationale, Wireframes & GIGW 3.0 Docs', labelKey: 'complianceDocs' },
};
