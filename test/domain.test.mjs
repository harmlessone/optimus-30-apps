import test from 'node:test';
import assert from 'node:assert/strict';
import { filterRecords, metricValue, recordsToCsv, validateRecord } from '../packages/workspace/domain.mjs';

test('required and email fields are validated', () => {
  const errors = validateRecord([{ key: 'name', label: 'Name', required: true }, { key: 'email', label: 'Email', type: 'email' }], { name: '', email: 'not-an-email' });
  assert.equal(errors.name, 'Name is required.');
  assert.equal(errors.email, 'Enter a valid email address.');
});

test('numeric limits are enforced', () => {
  const low = validateRecord([{ key: 'score', label: 'Score', type: 'number', min: 0, max: 100 }], { score: '-1' });
  const high = validateRecord([{ key: 'score', label: 'Score', type: 'number', min: 0, max: 100 }], { score: '101' });
  assert.equal(low.score, 'Score must be at least 0.');
  assert.equal(high.score, 'Score must be no more than 100.');
});

test('records are filtered by query and status', () => {
  const records = [{ name: 'Alpha', status: 'Active' }, { name: 'Beta', status: 'Paused' }];
  assert.deepEqual(filterRecords(records, 'alp', 'status', 'Active'), [records[0]]);
});

test('metrics calculate sums and conditional counts', () => {
  const records = [{ status: 'Paid', amount: '100' }, { status: 'Open', amount: '50' }];
  assert.equal(metricValue({ kind: 'sum', field: 'amount' }, records), 150);
  assert.equal(metricValue({ kind: 'count', where: { status: 'Paid' } }, records), 1);
});

test('CSV output escapes embedded quotes', () => {
  const csv = recordsToCsv([{ key: 'name', label: 'Name' }], [{ name: 'A "quoted" value' }]);
  assert.match(csv, /"A ""quoted"" value"/);
});
