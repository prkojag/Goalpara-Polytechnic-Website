import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  buildSearchIndex,
  clampSlideIndex,
  filterCalendarEvents,
  filterFaculty,
  filterNotices,
  filterTenders,
  findPlaceholderMarkers,
  getNextSlideIndex,
  getPrevSlideIndex,
  searchPortalIndex,
} from './portalData';
import type {
  CalendarEvent,
  DepartmentData,
  FacultyMember,
  NoticeItem,
  TenderItem,
} from '../types/portal';

const dataDir = path.resolve(process.cwd(), 'src/data');
const readJson = <T,>(filename: string): T =>
  JSON.parse(fs.readFileSync(path.join(dataDir, filename), 'utf-8')) as T;

const siteConfig = readJson<Record<string, unknown>>('siteConfig.json');
const departments = readJson<DepartmentData[]>('departments.json');
const faculty = readJson<FacultyMember[]>('faculty.json');
const notices = readJson<NoticeItem[]>('notices.json');
const tenders = readJson<TenderItem[]>('tenders.json');
const calendar = readJson<CalendarEvent[]>('calendar.json');
const gallery = readJson<unknown[]>('gallery.json');
const complianceDocs = readJson<Record<string, unknown>>('complianceDocs.json');

test('data integrity: zero [Placeholder] or .placeholder strings remain in portal JSON datasets', () => {
  const datasets: [string, unknown][] = [
    ['siteConfig.json', siteConfig],
    ['departments.json', departments],
    ['faculty.json', faculty],
    ['notices.json', notices],
    ['tenders.json', tenders],
    ['calendar.json', calendar],
    ['gallery.json', gallery],
    ['complianceDocs.json', complianceDocs],
  ];

  for (const [name, data] of datasets) {
    const hits = findPlaceholderMarkers(data, name);
    assert.deepEqual(hits, [], `Unexpected placeholder markers in ${name}: ${hits.join(', ')}`);
  }

  const syntheticHits = findPlaceholderMarkers({ a: 'Test [Placeholder]', b: 'user@x.placeholder' });
  assert.equal(syntheticHits.length, 2);
});

test('verified parent-site counts and key institutional facts match goalparapolytechnic.com', () => {
  assert.equal(departments.length, 3);
  departments.forEach((dept) => {
    assert.equal(dept.labs.length, 5, `${dept.name} should list 5 laboratories`);
    assert.match(dept.intakePlaceholder, /60 Seats/i);
  });

  assert.equal(faculty.length, 31);
  assert.equal(notices.length, 9);
  assert.equal(tenders.length, 3);
  assert.equal(calendar.length, 20);
  assert.equal(gallery.length, 7);

  assert.match(JSON.stringify(siteConfig), /Ananta Kumar Nath/);
  assert.match(JSON.stringify(siteConfig), /1-3512808031/);
  assert.match(JSON.stringify(siteConfig), /03663-241224/);
  assert.match(JSON.stringify(siteConfig), /783121/);
});

test('filterFaculty filters accurately across all 6 institutional units and keyword queries', () => {
  assert.equal(filterFaculty(faculty, { unitSlug: 'civil' }).length, 4);
  assert.equal(filterFaculty(faculty, { unitSlug: 'mechanical' }).length, 4);
  assert.equal(filterFaculty(faculty, { unitSlug: 'electrical' }).length, 4);
  assert.equal(filterFaculty(faculty, { unitSlug: 'science-humanities' }).length, 10);
  assert.equal(filterFaculty(faculty, { unitSlug: 'workshop' }).length, 5);
  assert.equal(filterFaculty(faculty, { unitSlug: 'office' }).length, 4);

  const pranab = filterFaculty(faculty, { query: 'Pranab Kumar Ojah' });
  assert.equal(pranab.length, 1);
  assert.equal(pranab[0].departmentSlug, 'civil');
  assert.equal(pranab[0].photoUrl, '/assets/aistudio/Photograph_Pranab_28d47303.jpg');
});

test('filterNotices filters by category, keyword/reference number, and ISO date range', () => {
  const tenderNotices = filterNotices(notices, { category: 'Tender' });
  assert.ok(tenderNotices.length >= 2);

  const chairNiq = filterNotices(notices, { query: '784' });
  assert.equal(chairNiq.length, 1);
  assert.match(chairNiq[0].title, /Chairs/i);

  const decNotices = filterNotices(notices, { dateFrom: '2026-12-01', dateTo: '2026-12-31' });
  assert.ok(decNotices.every((n) => n.date >= '2026-12-01' && n.date <= '2026-12-31'));
});

test('filterTenders and filterCalendarEvents partition datasets accurately', () => {
  assert.equal(filterTenders(tenders, 'All').length, 3);
  assert.equal(filterTenders(tenders, 'Active').length, 1);
  assert.equal(filterTenders(tenders, 'Archived').length, 2);

  const exams = filterCalendarEvents(calendar, 'Examination');
  assert.ok(exams.length > 0);
  assert.ok(exams.every((e) => e.category === 'Examination'));
});

test('buildSearchIndex and searchPortalIndex surface statutory, notice, and personnel matches', () => {
  const index = buildSearchIndex(departments, notices, faculty, tenders);
  assert.ok(index.length >= 3 + 9 + 31 + 3 + 7);

  assert.equal(searchPortalIndex(index, '').length, 8);
  const pidHits = searchPortalIndex(index, '1-3512808031');
  assert.ok(pidHits.some((entry) => entry.route === 'disclosures'));

  const natsHits = searchPortalIndex(index, 'NATS');
  assert.ok(natsHits.length >= 2);
});

test('carousel slider helpers wrap and clamp indices safely and include uploaded event photos', () => {
  assert.equal(clampSlideIndex(-2, 5), 0);
  assert.equal(clampSlideIndex(9, 5), 4);
  assert.equal(clampSlideIndex(2.8, 5), 2);
  assert.equal(clampSlideIndex(1, 0), 0);

  assert.equal(getNextSlideIndex(4, 5), 0);
  assert.equal(getNextSlideIndex(0, 5), 1);
  assert.equal(getPrevSlideIndex(0, 5), 4);
  assert.equal(getPrevSlideIndex(2, 5), 1);
  assert.equal(getNextSlideIndex(0, 1), 0);

  const heroSlides = (siteConfig as { heroSlides?: Array<{ image: string; caption: string }> }).heroSlides ?? [];
  assert.equal(heroSlides.length, 5);
  assert.ok(heroSlides.some((s) => s.image === '/assets/aistudio/WhatsApp_Image_2026-12-17_at_2.09.23_PM_7914353c.jpeg'));
  assert.ok(heroSlides.some((s) => s.image === '/assets/aistudio/WhatsApp_Image_2026-12-17_at_2.10.37_PM_21d6e119.jpeg'));
});
