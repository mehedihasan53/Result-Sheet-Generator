import {
  CLASS_THREE_LEGACY_QURAN_SUBJECT,
  CLASS_THREE_LEGACY_TARIKAYE_SUBJECT,
  CLASS_THREE_TARIKAYE_AND_GENERAL_KNOWLEDGE,
  GRADING_SCALE,
  NURSERY_ARABIC_SUBJECT,
  NURSERY_COMBINED_SUBJECT,
  NURSERY_KAIDA_SUBJECT,
} from '../data/madrasahData.js';

export function toBengaliDigits(value) {
  return String(value).replace(/\d/g, (digit) => '০১২৩৪৫৬৭৮৯'[Number(digit)]);
}

export function toEnglishDigits(value) {
  return String(value).replace(/[০-৯]/g, (digit) => String('০১২৩৪৫৬৭৮৯'.indexOf(digit)));
}

export function parseMark(value = '') {
  const normalized = toEnglishDigits(String(value).trim());
  if (normalized === '') return null;

  const parsed = Number.parseFloat(normalized);
  return Number.isNaN(parsed) ? null : parsed;
}

export function formatBengaliNumber(value, decimals) {
  const formatted = decimals === undefined
    ? String(Number(value.toFixed(2)))
    : value.toFixed(decimals);
  return toBengaliDigits(formatted);
}

export function calculateGrade(mark) {
  return GRADING_SCALE.find(({ minimum }) => mark >= minimum) ?? GRADING_SCALE.at(-1);
}

export function migrateLegacyNurseryMarks(marksBySubject = {}) {
  const legacyMarks = marksBySubject[NURSERY_COMBINED_SUBJECT];
  if (!legacyMarks) return marksBySubject;

  return {
    ...marksBySubject,
    [NURSERY_KAIDA_SUBJECT]: legacyMarks,
    [NURSERY_ARABIC_SUBJECT]: legacyMarks,
  };
}

export function migrateLegacyClassThreeMarks(marksBySubject = {}) {
  const migratedMarks = { ...marksBySubject };
  const legacyQuranMarks = marksBySubject[CLASS_THREE_LEGACY_QURAN_SUBJECT];
  const legacyTarikayeMarks = marksBySubject[CLASS_THREE_LEGACY_TARIKAYE_SUBJECT];

  if (legacyQuranMarks && !migratedMarks['কুরআন']) {
    migratedMarks['কুরআন'] = legacyQuranMarks;
  }
  if (legacyTarikayeMarks && !migratedMarks[CLASS_THREE_TARIKAYE_AND_GENERAL_KNOWLEDGE]) {
    migratedMarks[CLASS_THREE_TARIKAYE_AND_GENERAL_KNOWLEDGE] = legacyTarikayeMarks;
  }

  return migratedMarks;
}

export function calculateResult(subjects, marksBySubject) {
  const isNursery = subjects.length === 7
    && subjects.includes(NURSERY_KAIDA_SUBJECT)
    && subjects.includes(NURSERY_ARABIC_SUBJECT);
  const normalizedMarks = isNursery
    ? migrateLegacyNurseryMarks(marksBySubject)
    : subjects.includes('কুরআন')
        && subjects.includes(CLASS_THREE_TARIKAYE_AND_GENERAL_KNOWLEDGE)
      ? migrateLegacyClassThreeMarks(marksBySubject)
      : marksBySubject;

  const rows = subjects.map((subject) => {
    const entered = normalizedMarks[subject] ?? {};
    const obtained = parseMark(entered.obtained) ?? 0;
    const enteredMaximum = parseMark(entered.maximum);
    const maximum = enteredMaximum ?? obtained;
    const grade = calculateGrade(obtained);

    return {
      subject,
      fullMarks: 100,
      maximum,
      obtained,
      grade: grade.grade,
      points: grade.points,
      passed: grade.grade !== 'F',
    };
  });

  const totalMarks = rows.reduce((total, row) => total + row.obtained, 0);
  const totalPoints = rows.reduce((total, row) => total + row.points, 0);
  const hasFailed = rows.some((row) => !row.passed);

  const possibleMarks = rows.length * 100;

  return {
    rows,
    totalMarks: Number(totalMarks.toFixed(2)),
    possibleMarks,
    averageMarks: totalMarks / rows.length,
    percentage: possibleMarks > 0 ? (totalMarks / possibleMarks) * 100 : 0,
    gpa: hasFailed ? 0 : totalPoints / rows.length,
    passed: !hasFailed,
  };
}
