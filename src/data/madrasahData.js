const HADITH_AND_KALIMA = 'হাদিস ও কালেমা';
const TARIKAYE_TALEEM = 'ত্বরিকায় তালিম';

export const SUBJECTS_BY_CLASS = {
  'প্লে শ্রেণী': ['বাংলা', 'ইংরেজি', 'গণিত', 'আরবী', 'কায়দা', HADITH_AND_KALIMA, TARIKAYE_TALEEM],
  নার্সারী: ['বাংলা', 'ইংরেজি', 'গণিত', 'আরবী', 'আমপাড়া', HADITH_AND_KALIMA, TARIKAYE_TALEEM],
  '১ম শ্রেণী': ['বাংলা', 'ইংরেজি', 'গণিত', 'সাধারণ জ্ঞান(মৌখিক)', 'কুরআন', HADITH_AND_KALIMA, TARIKAYE_TALEEM],
  '২য় শ্রেণী': ['বাংলা', 'ইংরেজি', 'গণিত', 'সাধারণ জ্ঞান', 'কুরআন', HADITH_AND_KALIMA, TARIKAYE_TALEEM],
  '৩য় শ্রেণী': ['বাংলা', 'ইংরেজি', 'গণিত', 'সমাজ বিজ্ঞান', 'কুরআন ও সাধারণ জ্ঞান', HADITH_AND_KALIMA, TARIKAYE_TALEEM],
  '৪র্থ শ্রেণী': ['বাংলা', 'ইংরেজি', 'গণিত', 'সমাজ', 'ভূগোল ইতিহাস', HADITH_AND_KALIMA, 'ত্বরিকায় তালিম কুরআন'],
  '৫ম শ্রেণী': ['বাংলা', 'ইংরেজি', 'গণিত', 'ভূগোল ইতিহাস', 'কুরআন', HADITH_AND_KALIMA, TARIKAYE_TALEEM],
};

export const GRADING_SCALE = [
  { minimum: 80, maximum: 100, grade: 'A+', points: 5 },
  { minimum: 70, maximum: 79, grade: 'A', points: 4 },
  { minimum: 60, maximum: 69, grade: 'A-', points: 3.5 },
  { minimum: 50, maximum: 59, grade: 'B', points: 3 },
  { minimum: 40, maximum: 49, grade: 'C', points: 2 },
  { minimum: 33, maximum: 39, grade: 'D', points: 1 },
  { minimum: 0, maximum: 32, grade: 'F', points: 0 },
];

export const EXAM_OPTIONS = [
  '৩য় সাময়িক পরীক্ষা ২০২৬',
  'বার্ষিক পরীক্ষা',
  '১ম সাময়িক পরীক্ষা',
  '২য় সাময়িক পরীক্ষা',
];

export const DEFAULT_SCHOOL = {
  name: 'আত্-তাইসির হিফজ মাদ্রাসা',
  address: 'কবিরপুর রোড, পাগলাবাজার, সিটি মার্কেট, আশুলিয়া, ঢাকা',
  exam: EXAM_OPTIONS[0],
};

export const DEFAULT_STUDENT = {
  name: '',
  father: '',
  mother: '',
  roll: '',
  className: Object.keys(SUBJECTS_BY_CLASS)[0],
  year: '২০২৬',
};
