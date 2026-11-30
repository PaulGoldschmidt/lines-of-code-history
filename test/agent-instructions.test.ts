import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { AGENT_INSTRUCTIONS } from '../src/agent-instructions.js';

test('README carries the same agent instructions as the site', () => {
  const readme = readFileSync(new URL('../../README.md', import.meta.url), 'utf8');
  assert.ok(readme.includes(AGENT_INSTRUCTIONS), 'copy src/agent-instructions.ts into the README <details> block');
});
