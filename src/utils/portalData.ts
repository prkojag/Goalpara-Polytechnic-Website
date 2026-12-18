import {
  CalendarEvent,
  DepartmentData,
  FacultyMember,
  NoticeItem,
  PageRoute,
  TenderItem,
} from '../types/portal';

export interface SearchEntry {
  id: string;
  title: string;
  section: string;
  snippet: string;
  route: PageRoute;
}

export interface NoticeFilterOptions {
  query?: string;
  category?: string;
  dateFrom?: string;
  dateTo?: string;
}

export interface FacultyFilterOptions {
  query?: string;
  unitSlug?: string;
}

export function filterNotices(
  notices: NoticeItem[],
  options: NoticeFilterOptions = {}
): NoticeItem[] {
  const q = (options.query ?? '').trim().toLowerCase();
  const category = options.category ?? 'All';
  const dateFrom = options.dateFrom ?? '';
  const dateTo = options.dateTo ?? '';

  return notices.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.department.toLowerCase().includes(q) ||
      (item.referenceNo ?? '').toLowerCase().includes(q);
    const matchesFrom = !dateFrom || item.date >= dateFrom;
    const matchesTo = !dateTo || item.date <= dateTo;
    return matchesCategory && matchesQuery && matchesFrom && matchesTo;
  });
}

export function filterFaculty(
  faculty: FacultyMember[],
  options: FacultyFilterOptions = {}
): FacultyMember[] {
  const q = (options.query ?? '').trim().toLowerCase();
  const unitSlug = options.unitSlug ?? 'all';

  return faculty.filter((f) => {
    const matchDept = unitSlug === 'all' || f.departmentSlug === unitSlug;
    const matchQuery =
      !q ||
      f.name.toLowerCase().includes(q) ||
      f.designation.toLowerCase().includes(q) ||
      f.qualification.toLowerCase().includes(q) ||
      f.specialization.toLowerCase().includes(q) ||
      f.departmentName.toLowerCase().includes(q) ||
      f.emailPlaceholder.toLowerCase().includes(q);
    return matchDept && matchQuery;
  });
}

export function filterCalendarEvents(
  events: CalendarEvent[],
  category = 'All'
): CalendarEvent[] {
  return events.filter((ev) => category === 'All' || ev.category === category);
}

export function filterTenders(
  tenders: TenderItem[],
  statusFilter: 'All' | 'Active' | 'Archived'
): TenderItem[] {
  return tenders.filter((item) => {
    if (statusFilter === 'All') return true;
    if (statusFilter === 'Active') return item.status.startsWith('Active');
    return item.status.startsWith('Archived');
  });
}

export function buildSearchIndex(
  departments: DepartmentData[],
  notices: NoticeItem[],
  faculty: FacultyMember[],
  tenders: TenderItem[]
): SearchEntry[] {
  const staticPages: SearchEntry[] = [
    {
      id: 'pg-admissions',
      title: 'Admissions, Assam PAT & Fee Structure',
      section: 'Academics',
      snippet: '180 seats via Assam PAT, 5% AICTE TFW, ₹3,000/yr tuition, HSLC eligibility & lateral entry.',
      route: 'admissions',
    },
    {
      id: 'pg-disclosures',
      title: 'Mandatory Disclosures, AICTE, RTI, ICC & Anti-Ragging',
      section: 'Statutory',
      snippet: 'AICTE PID 1-3512808031, SPIO Pranab Kumar Ojah, ICC Dr. Sagarika Patowary, Anti-Ragging 1800-180-5522.',
      route: 'disclosures',
    },
    {
      id: 'pg-student',
      title: 'Exam Cell, Hostel, Scholarships & Placement (T&P / NATS)',
      section: 'Student Services',
      snippet: 'SCTE Centre Code 025, 70:30 scheme, NSP & Pragati scholarships, JLEE & NATS placement cell.',
      route: 'student-services',
    },
    {
      id: 'pg-calendar',
      title: 'Academic Calendar & Schedules (2026–2027)',
      section: 'Academics',
      snippet: '2026–2027 semester milestones, SCTE examinations, winter recess, and Assam Govt. holidays.',
      route: 'calendar',
    },
    {
      id: 'pg-contact',
      title: 'Contact, Nodal Officers & Campus Directions',
      section: 'Institute',
      snippet: 'Mornai Road, Beltola Chariali, East Goalpara 783121 · Phone 03663-241224 · goalparapolytechnic@gmail.com.',
      route: 'contact',
    },
    {
      id: 'pg-compliance',
      title: 'Compliance & Docs (GIGW 3.0, Wireframes, Checklist)',
      section: 'Documentation',
      snippet: 'Design rationale, sitemap, wireframes, GIGW 3.0 & WCAG 2.1 AA compliance audit matrix.',
      route: 'compliance-docs',
    },
    {
      id: 'pg-accessibility',
      title: 'Accessibility Statement & Screen Reader Access',
      section: 'GIGW 3.0 Policies',
      snippet: 'WCAG 2.1 AA conformance, NVDA/JAWS screen reader guidance, text scaling & high-contrast mode.',
      route: 'accessibility',
    },
  ];

  const deptEntries: SearchEntry[] = departments.map((d) => ({
    id: `dept-${d.slug}`,
    title: `Department of ${d.name}`,
    section: 'Departments',
    snippet: `${d.tagline} · ${d.labs.length} Labs, Faculty, Syllabus & Downloads`,
    route: d.route as PageRoute,
  }));

  const noticeEntries: SearchEntry[] = notices.map((n) => ({
    id: n.id,
    title: n.title,
    section: `Notice · ${n.category}`,
    snippet: `${n.date} · ${n.summary}`,
    route: 'notices',
  }));

  const facultyEntries: SearchEntry[] = faculty.map((f) => ({
    id: f.id,
    title: `${f.name} (${f.designation})`,
    section: `Faculty · ${f.departmentName}`,
    snippet: `${f.qualification} · ${f.specialization}`,
    route: 'faculty',
  }));

  const tenderEntries: SearchEntry[] = tenders.map((td) => ({
    id: td.id,
    title: td.title,
    section: 'Tenders',
    snippet: `${td.referenceNo} · Closing: ${td.closingDate}`,
    route: 'tenders',
  }));

  return [...staticPages, ...deptEntries, ...noticeEntries, ...facultyEntries, ...tenderEntries];
}

export function searchPortalIndex(index: SearchEntry[], query: string): SearchEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return index.slice(0, 8);
  return index.filter(
    (item) =>
      item.title.toLowerCase().includes(q) ||
      item.section.toLowerCase().includes(q) ||
      item.snippet.toLowerCase().includes(q)
  );
}

export function findPlaceholderMarkers(value: unknown, path = 'root'): string[] {
  const hits: string[] = [];
  if (typeof value === 'string') {
    if (/\[[^\]]*placeholder[^\]]*\]|\.placeholder\b/i.test(value)) {
      hits.push(`${path}: ${value}`);
    }
    return hits;
  }
  if (Array.isArray(value)) {
    value.forEach((item, idx) => {
      hits.push(...findPlaceholderMarkers(item, `${path}[${idx}]`));
    });
    return hits;
  }
  if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      hits.push(...findPlaceholderMarkers(v, `${path}.${k}`));
    }
  }
  return hits;
}

export function clampSlideIndex(index: number, total: number): number {
  if (total <= 0 || !Number.isFinite(index)) return 0;
  return Math.max(0, Math.min(Math.trunc(index), total - 1));
}

export function getNextSlideIndex(current: number, total: number): number {
  if (total <= 1) return 0;
  return (clampSlideIndex(current, total) + 1) % total;
}

export function getPrevSlideIndex(current: number, total: number): number {
  if (total <= 1) return 0;
  return (clampSlideIndex(current, total) - 1 + total) % total;
}
