import { describe, test, expect } from 'bun:test';
import { metaPrompts, auditAreas } from '../content/resources/meta-ads-prompts';
import { commandPrompts, promptCategories } from '../content/resources/ai-prompt-command-library';
import { resourceRegistry } from '../content/resources/registry';
import { buildPrompt, buildAdBrief, formatStoryboard } from '../content/resources/builders';
import { validateResourceSearch } from '../content/resources/search';
describe('Resources editorial and local-builder rules',()=>{
 test('exactly forty consecutive Meta prompts with valid related links and evidence safeguards',()=>{
  expect(metaPrompts.map(p=>p.n)).toEqual(Array.from({length:40},(_,i)=>i+1));
  for(const p of metaPrompts){expect(p.prompt).toContain('insufficient data');expect(p.prompt).toContain('Observed facts');expect(p.prompt).toContain('Calculated metrics');expect(p.prompt).toContain('Inferences');expect(p.prompt).toContain('Recommendations');expect(p.prompt).toContain('Missing data');expect(p.prompt).toContain('recommend only');for(const n of p.related)expect(metaPrompts.some(x=>x.n===n)).toBe(true);}
  expect(auditAreas).toHaveLength(22);
 });
 test('eighty unique original commands, ten per category with valid related commands',()=>{
  expect(commandPrompts).toHaveLength(80);expect(new Set(commandPrompts.map(p=>p.command)).size).toBe(80);expect(new Set(commandPrompts.map(p=>p.prompt)).size).toBe(80);
  for(const c of promptCategories)expect(commandPrompts.filter(p=>p.category===c)).toHaveLength(10);
  for(const p of commandPrompts)expect(commandPrompts.some(x=>x.id===p.related)).toBe(true);
 });
 test('all five published resources have at least two valid related resources',()=>{
  expect(resourceRegistry).toHaveLength(5);
  for(const r of resourceRegistry){expect(r.related.length).toBeGreaterThanOrEqual(2);for(const s of r.related)expect(resourceRegistry.some(x=>x.slug===s)).toBe(true);expect(r.path).toBe(`/resources/${r.slug}`);}
 });
 test('prompt builder preserves user fields and states missing information instead of inventing it',()=>{
  const fields={'Goal':'Create an event caption','Audience':'Thane businesses','Constraints':''};
  expect(buildPrompt(fields)).toContain('Goal: Create an event caption');expect(buildPrompt(fields)).toContain('Constraints: Not specified — ask if needed');expect(fields.Constraints).toBe('');
 });
 test('ad brief is a manual-review plan, not an account action',()=>{
  const text=buildAdBrief({'Business type':'Bakery','Budget and currency':'INR 2000'});
  expect(text).toContain('Business type: Bakery');expect(text).toContain('Budget and currency: INR 2000');expect(text).toContain('Nothing is automatically created, changed or activated in a Meta Ads account.');
 });
 test('storyboard preserves every scene column and approval status',()=>{
  const text=formatStoryboard([{'Time':'0–3','Spoken line':'Hello','Approval status':'Draft'}]);
  expect(text).toContain('Time: 0–3');expect(text).toContain('Spoken line: Hello');expect(text).toContain('Approval status: Draft');expect(text).toContain('Motion graphic: Not specified');
 });
 test('shareable filters retain only optional string values',()=>{
  expect(validateResourceSearch({q:'Meta',category:'Performance Marketing',difficulty:8,type:null})).toEqual({q:'Meta',category:'Performance Marketing'});expect(validateResourceSearch({q:''})).toEqual({});
 });
});
