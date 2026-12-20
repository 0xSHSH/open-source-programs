#!/usr/bin/env node
/**
 * Data integrity gate. Run with: npm run validate:data
 *
 * Every dataset in /data is hand curated, so this script is the contract that
 * keeps it honest: required fields, enum values, unique ids, https links and
 * chronologically sane program events.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (name) => JSON.parse(readFileSync(join(root, 'data', name), 'utf8'));

const programs = read('programs.json');
const resources = read('resources.json');
const roadmap = read('roadmap.json');
const articles = read('articles.json');

const DIFFICULTIES = ['beginner', 'intermediate', 'advanced'];
const STATUSES = ['open', 'upcoming', 'rolling', 'active', 'closed'];
const LOCATION_TYPES = ['remote', 'hybrid', 'onsite'];
const RESOURCE_TYPES = ['course', 'docs', 'book', 'video', 'interactive', 'repo', 'article'];
const ACCENTS = ['emerald', 'sky', 'violet', 'amber', 'rose', 'cyan', 'lime', 'orange'];
const EVENT_TYPES = [
  'application_open',
  'application_close',
  'announcement',
  'program_start',
  'program_end',
  'other',
];
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

const errors = [];
const fail = (message) => errors.push(message);

function uniqueIds(items, label) {
  const seen = new Set();
  for (const item of items) {
    if (!item.id) fail(label + ': entry without an id');
    if (seen.has(item.id)) fail(label + ': duplicate id "' + item.id + '"');
    seen.add(item.id);
  }
}

uniqueIds(programs, 'programs');
uniqueIds(resources, 'resources');
uniqueIds(roadmap, 'roadmap');
uniqueIds(articles, 'articles');

for (const program of programs) {
  const where = 'program "' + program.id + '"';
  for (const field of [
    'title',
    'organization',
    'description',
    'stipend',
    'eligibility',
    'duration',
    'applicationLink',
    'website',
    'deadline',
    'cadence',
  ]) {
    if (!program[field]) fail(where + ': missing ' + field);
  }
  if (!DIFFICULTIES.includes(program.difficulty)) fail(where + ': bad difficulty');
  if (!STATUSES.includes(program.status)) fail(where + ': bad status');
  if (!LOCATION_TYPES.includes(program.locationType)) fail(where + ': bad locationType');
  if (!program.applicationLink.startsWith('https://')) fail(where + ': application link is not https');
  if (!program.website.startsWith('https://')) fail(where + ': website is not https');
  if (program.deadlineDate !== null && !ISO_DATE.test(program.deadlineDate))
    fail(where + ': deadlineDate must be null or YYYY-MM-DD');
  if (program.stipendMin > program.stipendMax) fail(where + ': stipendMin exceeds stipendMax');
  if (program.paid && program.stipendMax === 0) fail(where + ': marked paid with no stipend');
  if (!Array.isArray(program.events)) fail(where + ': invalid timeline');
  if (program.scheduleUrl && !program.scheduleUrl.startsWith('https://')) fail(where + ': invalid source');
  if (program.opensAt && !Number.isFinite(Date.parse(program.opensAt))) fail(where + ': invalid opening');
  if (program.closesAt && (!Number.isFinite(Date.parse(program.closesAt)) ||
      program.closesAt.slice(0, 10) !== program.deadlineDate)) fail(where + ': inconsistent cutoff');
  if (program.deadlineDate && !program.events.some((e) =>
      e.confirmed && e.date === program.deadlineDate &&
      ['application_close', 'program_end'].includes(e.type))) fail(where + ': unverified deadline');
  uniqueIds(program.events, where);

  for (const event of program.events ?? []) {
    const eventWhere = where + ' event "' + event.id + '"';
    if (!ISO_DATE.test(event.date)) fail(eventWhere + ': bad date');
    if (!EVENT_TYPES.includes(event.type)) fail(eventWhere + ': bad type');
    if (typeof event.confirmed !== 'boolean') fail(eventWhere + ': confirmed must be boolean');
    if (!event.label) fail(eventWhere + ': missing label');
  }
}

for (const resource of resources) {
  const where = 'resource "' + resource.id + '"';
  if (!RESOURCE_TYPES.includes(resource.type)) fail(where + ': bad type');
  if (!DIFFICULTIES.includes(resource.difficulty)) fail(where + ': bad difficulty');
  if (!ACCENTS.includes(resource.accent)) fail(where + ': bad accent');
  if (!resource.link?.startsWith('https://')) fail(where + ': link is not https');
  if (typeof resource.rating !== 'number' || resource.rating < 1 || resource.rating > 5)
    fail(where + ': rating out of range');
  if (!resource.why) fail(where + ': missing recommendation rationale');
  if (!Array.isArray(resource.tags) || resource.tags.length === 0) fail(where + ': no tags');
}

const expectedStages = [
  'beginner',
  'intermediate',
  'advanced',
  'open-source-contributor',
  'mentor',
  'maintainer',
];
const stageIds = [...roadmap].sort((a, b) => a.order - b.order).map((stage) => stage.id);
if (stageIds.join(',') !== expectedStages.join(',')) fail('roadmap: stage order is ' + stageIds.join(','));

for (const stage of roadmap) {
  const where = 'roadmap stage "' + stage.id + '"';
  if (!stage.checklist?.length) fail(where + ': empty checklist');
  if (!stage.projects?.length) fail(where + ': no projects');
  for (const collection of ['videos', 'articles', 'repos']) {
    for (const entry of stage[collection] ?? []) {
      if (!entry.url?.startsWith('https://')) fail(where + ': ' + collection + ' link is not https');
    }
  }
}

for (const article of articles) {
  if (!article.url?.startsWith('https://')) fail('article "' + article.id + '": link is not https');
  if (!article.summary) fail('article "' + article.id + '": missing summary');
}

const summary = [
  'programs:  ' + programs.length + ' (' + programs.filter((p) => p.paid).length + ' paid)',
  'events:    ' + programs.reduce((total, p) => total + p.events.length, 0),
  'resources: ' + resources.length + ' across ' + new Set(resources.map((r) => r.category)).size + ' categories',
  'roadmap:   ' + roadmap.length + ' stages, ' + roadmap.reduce((t, s) => t + s.checklist.length, 0) + ' checklist items',
  'articles:  ' + articles.length,
].join('\n  ');

if (errors.length > 0) {
  console.error('Data validation failed with ' + errors.length + ' error(s):');
  for (const error of errors) console.error('  - ' + error);
  process.exit(1);
}

console.log('Data validation passed.\n  ' + summary);
