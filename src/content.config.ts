import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Giá trị dùng chung -------------------------------------------------------------
export const LEVELS = ['MN', 'TH', 'THCS', 'THPT'] as const;
export const ROLES = ['HT', 'PHT', 'TTCM', 'GV', 'CV', 'NV', 'GVBD'] as const;
export const PROFICIENCY = ['co-ban', 'thanh-thao', 'nang-cao'] as const;
export const SOURCE_TAGS = ['GỐC', 'HIỆU CHỈNH', 'MỞ RỘNG'] as const;
export const REVIEW = ['draft', 'review', 'published', 'archived'] as const;

const level = z.enum(LEVELS);
const role = z.enum(ROLES);
const sourceTag = z.enum(SOURCE_TAGS);
// YAML frontmatter đọc ngày thành Date; JSON giữ chuỗi. Chuẩn hóa về chuỗi YYYY-MM-DD.
const isoDate = z
  .union([z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Ngày dạng YYYY-MM-DD'), z.date()])
  .transform((v) => (typeof v === 'string' ? v : v.toISOString().slice(0, 10)));
const legalRef = z.object({ id: z.string(), article: z.string().optional() });

// Kho pháp quy ----------------------------------------------------------------------
const legal = defineCollection({
  loader: file('content/legal/records.json'),
  schema: z.object({
    id: z.string(),
    number: z.string(),
    title: z.string(),
    issuer: z.string(),
    issueDate: isoDate,
    effectiveDate: isoDate.nullable(),
    expiredDate: isoDate.optional(),
    status: z.enum(['in_force', 'amended', 'expired', 'historical', 'to_verify', 'superseded_to_verify']),
    scope: z.string(),
    supersedes: z.array(z.string()),
    amendedBy: z.array(z.string()),
    replacedBy: z.array(z.string()).optional(),
    officialUrl: z.url().nullable(),
    articleRefs: z.array(z.string()),
    verification: z.enum(['official_text', 'official_metadata', 'secondary', 'spec_link']),
    verifiedAt: isoDate.nullable(),
    reviewer: z.string().nullable(),
    notes: z.string(),
  }),
});

// Buổi học (khung 8 buổi) --------------------------------------------------------------
const agendaItem = z.object({
  time: z.string(),
  minutes: z.number().int().positive(),
  title: z.string(),
  kind: z.enum(['lecture', 'practice', 'discussion', 'break', 'survey', 'presentation']),
  trainer: z.array(z.string()).default([]),
  learner: z.array(z.string()).default([]),
  materials: z.array(z.string()).default([]),
  sourceTag: sourceTag.default('GỐC'),
});
const variant = z.object({ task: z.string().min(40), product: z.string(), cautions: z.array(z.string()).default([]) });

const sessions = defineCollection({
  loader: glob({ pattern: '*.json', base: 'content/sessions' }),
  schema: z.object({
    id: z.string().regex(/^b[1-8]$/),
    order: z.number().int(),
    day: z.number().int().min(1).max(4),
    slot: z.enum(['sang', 'chieu']),
    timeRange: z.string(),
    title: z.string(),
    focus: z.string(),
    sourceTag,
    module: z.string(),
    objectives: z.array(z.string()).min(2),
    agenda: z.array(agendaItem).min(4),
    variants: z.object({ MN: variant, TH: variant, THCS: variant, THPT: variant }),
    portfolioId: z.enum(['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7']),
    product: z.string(),
    labIds: z.array(z.string()).default([]),
    lessonIds: z.array(z.string()).default([]),
    slides: z.string(),
    corrections: z.array(z.string()).default([]),
    legalRefs: z.array(legalRef).default([]),
  }),
});

// Bài học 10 cấu phần (dùng chung cho bài buổi học, playbook, hướng dẫn công cụ, lesson kit) --------------------------
const question = z.object({
  q: z.string(),
  options: z.array(z.string()).min(2),
  answer: z.number().int().min(0),
  explain: z.string().min(10),
});
const rubricRow = z.object({ criterion: z.string(), levels: z.tuple([z.string(), z.string(), z.string(), z.string()]) });

const lessons = defineCollection({
  loader: glob({ pattern: '**/*.md', base: 'content/lessons' }),
  schema: z.object({
    id: z.string(),
    kind: z.enum(['session', 'playbook', 'tool', 'kit', 'leadership']),
    code: z.string().optional(),
    title: z.string(),
    summary: z.string().min(40),
    levels: z.array(level).min(1),
    grades: z.array(z.string()).default([]),
    subject: z.string().optional(),
    topic: z.string().optional(),
    pedagogicalProblem: z.string().optional(),
    roles: z.array(role).min(1),
    proficiency: z.enum(PROFICIENCY),
    objectives: z.array(z.string().min(10)).min(2),
    prerequisites: z.array(z.string()).default([]),
    durationMinutes: z.number().int().positive(),
    sourceTag,
    sessionId: z.string().optional(),
    labIds: z.array(z.string()).default([]),
    promptIds: z.array(z.string()).default([]),
    resourceIds: z.array(z.string()).default([]),
    legalRefs: z.array(legalRef).default([]),
    keywords: z.array(z.string()).default([]),
    assessment: z.object({ rubric: z.array(rubricRow).min(2), questions: z.array(question).min(2) }),
    version: z.string(),
    updatedAt: isoDate,
    reviewStatus: z.enum(REVIEW),
    reviewers: z.array(z.object({ role: z.string(), name: z.string().nullable(), date: isoDate.nullable() })).default([]),
  }),
});

// Prompt --------------------------------------------------------------------------------
const prompts = defineCollection({
  loader: glob({ pattern: '*.json', base: 'content/prompts' }),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    problem: z.string(),
    audience: z.array(role).min(1),
    levels: z.array(level).min(1),
    related: z.array(z.string()).default([]),
    template: z.string().min(80),
    variables: z.array(z.object({ name: z.string().regex(/^[a-z_]+$/), label: z.string(), example: z.string(), required: z.boolean().default(true), multiline: z.boolean().default(false) })).min(1),
    sampleInput: z.string(),
    sampleOutput: z.string(),
    verify: z.array(z.string()).min(2),
    safeguards: z.array(z.string()).min(2),
    sourceTag,
    version: z.string(),
    updatedAt: isoDate,
    reviewStatus: z.enum(REVIEW),
  }),
});

// Skill blueprint ---------------------------------------------------------------------------
const skills = defineCollection({
  loader: glob({ pattern: '*.json', base: 'content/skills' }),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    purpose: z.string(),
    trigger: z.string(),
    sop: z.array(z.string()).min(3),
    knowledge: z.array(z.string()).min(1),
    guardrails: z.array(z.string()).min(3),
    output: z.string(),
    examples: z.array(z.object({ level: level, input: z.string(), output: z.string() })).min(1),
    tests: z.array(z.object({ name: z.string(), input: z.string(), expected: z.string() })).min(4),
    related: z.array(z.string()).default([]),
    sourceTag,
    version: z.string(),
    updatedAt: isoDate,
    reviewStatus: z.enum(REVIEW),
  }),
});

// Lab -------------------------------------------------------------------------------------------
const labs = defineCollection({
  loader: file('content/labs/labs.json'),
  schema: z.object({
    id: z.string().regex(/^L\d{2}$/),
    title: z.string(),
    purpose: z.string(),
    sessionIds: z.array(z.string()).default([]),
    lessonIds: z.array(z.string()).default([]),
    instructions: z.array(z.string()).min(3),
    checks: z.array(z.string()).min(2),
    datasetIds: z.array(z.string()).default([]),
    mode: z.literal('offline-demo'),
    status: z.enum(['ready', 'planned']),
    sourceTag,
  }),
});

// Tài nguyên tải về ---------------------------------------------------------------------------
const resources = defineCollection({
  loader: glob({ pattern: '*.json', base: 'content/resources' }),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    description: z.string(),
    type: z.enum(['dataset', 'template', 'checklist', 'rubric', 'guide', 'slide', 'prompt', 'sop', 'mini-web', 'image', 'bundle']),
    localPath: z.string().regex(/^downloads\//),
    format: z.string(),
    license: z.string(),
    provenance: z.string(),
    author: z.string(),
    levels: z.array(level).min(1),
    roles: z.array(role).min(1),
    sessionIds: z.array(z.string()).default([]),
    lessonIds: z.array(z.string()).default([]),
    fictional: z.boolean(),
    accessibility: z.string(),
    version: z.string(),
    updatedAt: isoDate,
  }),
});

// Danh mục Teaching Studio (50 hàng mục 07) -------------------------------------------------------
const catalog = defineCollection({
  loader: file('content/teaching/catalog.json'),
  schema: z.object({
    id: z.string().regex(/^K\d{2}$/),
    level: level,
    subject: z.string(),
    grades: z.array(z.string()),
    exampleBasic: z.string(),
    exampleAdvanced: z.string(),
    domain: z.string().optional(),
  }),
});

// Nghiệp vụ M01–M20 ------------------------------------------------------------------------------------
const tasks = defineCollection({
  loader: file('content/management/tasks.json'),
  schema: z.object({ id: z.string().regex(/^M\d{2}$/), name: z.string(), problem: z.string(), output: z.string(), keywords: z.array(z.string()) }),
});

// Từ điển thuật ngữ ---------------------------------------------------------------------------------
const glossary = defineCollection({
  loader: file('content/glossary.json'),
  schema: z.object({ id: z.string(), term: z.string(), en: z.string().optional(), definition: z.string().min(20), example: z.string().optional() }),
});

export const collections = { legal, sessions, lessons, prompts, skills, labs, resources, catalog, tasks, glossary };
