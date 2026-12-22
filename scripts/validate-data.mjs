import fs from 'node:fs';
import { z } from 'zod';

const groupIds = ['native_app', 'cli_stream', 'browser_relay', 'local_inference'];
const schema = z.object({
  name: z.string().min(1), repo_url: z.string().url().nullable(), group: z.enum(groupIds), platform: z.array(z.string()).min(1),
  access_mode: z.string().min(1), requires_paid_chatgpt: z.enum(['true', 'false', 'partial', 'needs_verification']),
  subscription_note: z.string().min(1), distribution: z.string().min(1), license: z.string().nullable(),
  star_approx: z.number().int().nonnegative().nullable(), star_as_of: z.string().min(1),
  last_verified: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), known_limitations: z.string().min(1), evidence_url: z.string().url(),
  status: z.enum(['active', 'prototype', 'demo_only']),
});
const entries = schema.array().parse(JSON.parse(fs.readFileSync('data/entries.manual.json', 'utf8')));
const metrics = JSON.parse(fs.readFileSync('data/entries.metrics.json', 'utf8'));
const names = entries.map((entry) => entry.name);
if (new Set(names).size !== names.length) throw new Error('Duplicate entry names found');
if (entries.length !== 10) throw new Error('Expected 10 seed entries');
if (entries.filter((entry) => entry.group === 'native_app').length !== 4) throw new Error('native_app must keep four primary records');
if (entries.filter((entry) => entry.group === 'cli_stream').length !== 2) throw new Error('cli_stream must keep two primary records');
if (entries.filter((entry) => entry.group === 'browser_relay').length !== 3) throw new Error('browser_relay must keep three primary records');
if (entries.filter((entry) => entry.group === 'local_inference').length !== 1) throw new Error('local_inference must keep its observation slot');
if (!metrics.repos || typeof metrics.repos !== 'object') throw new Error('Metrics repos map is missing');
console.log('Validated 10 entries across four fixed groups.');
