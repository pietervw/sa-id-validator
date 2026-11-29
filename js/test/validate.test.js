import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateSaId, isValidSaId } from '../index.js';

const today = new Date(Date.UTC(2026, 10, 29));

test('accepts a valid number and reads its fields', () => {
  const r = validateSaId('8001015009087', { today });
  assert.equal(r.valid, true);
  assert.equal(r.dateOfBirth, '1980-01-01');
  assert.equal(r.age, 46);
  assert.equal(r.gender, 'male');
  assert.equal(r.citizenship, 'citizen');
});

test('ignores spaces and dashes', () => {
  assert.equal(isValidSaId('800101 5009 087', { today }), true);
  assert.equal(isValidSaId('800101-5009-087', { today }), true);
});

test('reports why a number fails', () => {
  assert.equal(validateSaId('123', { today }).reason, 'format');
  assert.equal(validateSaId('8013015009087', { today }).reason, 'date_of_birth');
  assert.equal(validateSaId('8002305009087', { today }).reason, 'date_of_birth');
  assert.equal(validateSaId('8001015009587', { today }).reason, 'citizenship');
  assert.equal(validateSaId('8001015009088', { today }).reason, 'checksum');
});

test('a date in the future is not a birth date', () => {
  assert.equal(validateSaId('2612315009084', { today }).reason, 'date_of_birth');
});
