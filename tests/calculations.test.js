import test from 'node:test';
import assert from 'node:assert/strict';
import { SUBJECTS_BY_CLASS } from '../src/data/madrasahData.js';
import {
  calculateResult,
  migrateLegacyNurseryMarks,
} from '../src/utils/calculations.js';

test('Nursery has seven 100-mark subjects', () => {
  const subjects = SUBJECTS_BY_CLASS['নার্সারী'];

  assert.deepEqual(subjects, [
    'বাংলা',
    'ইংরেজি',
    'গণিত',
    'আমপাড়া / কায়দা',
    'আরবী শিক্ষা',
    'হাদিস ও কালেমা',
    'ত্বরিকায় তালিম',
  ]);

  const marks = Object.fromEntries(subjects.map((subject) => [
    subject,
    { obtained: '100', maximum: '100' },
  ]));
  const result = calculateResult(subjects, marks);

  assert.equal(result.rows.length, 7);
  assert.equal(result.totalMarks, 700);
  assert.equal(result.possibleMarks, 700);
  assert.equal(result.averageMarks, 100);
  assert.equal(result.percentage, 100);
  assert.equal(result.gpa, 5);
  assert.equal(result.passed, true);
});

test('Nursery legacy combined marks remain usable after subject separation', () => {
  const subjects = SUBJECTS_BY_CLASS['নার্সারী'];
  const marks = {
    'আরবী শিক্ষা ও আমপাড়া': { obtained: '80', maximum: '100' },
  };
  const migrated = migrateLegacyNurseryMarks(marks);
  const result = calculateResult(subjects, migrated);

  assert.equal(result.rows.find((row) => row.subject === 'আমপাড়া / কায়দা').obtained, 80);
  assert.equal(result.rows.find((row) => row.subject === 'আরবী শিক্ষা').obtained, 80);
});

test('Other class subject configurations remain unchanged', () => {
  assert.deepEqual(SUBJECTS_BY_CLASS['প্লে শ্রেণী'], [
    'বাংলা',
    'ইংরেজি',
    'গণিত',
    'আরবী',
    'কায়দা',
    'হাদিস ও কালেমা',
    'ত্বরিকায় তালিম',
  ]);
  assert.equal(SUBJECTS_BY_CLASS['১ম শ্রেণী'].length, 6);
  assert.equal(SUBJECTS_BY_CLASS['৩য় শ্রেণী'].length, 7);
});
