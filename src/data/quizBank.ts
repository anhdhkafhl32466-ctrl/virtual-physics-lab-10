import { QuizQuestion } from '../types/physics';
import { QUIZ_CHAPTERS_1_TO_3 } from './quizChapters1To3';
import { QUIZ_CHAPTERS_4_TO_5 } from './quizChapters4To5';
import { QUIZ_CHAPTERS_6_TO_7 } from './quizChapters6To7';

export const QUIZ_SECTION_GROUPS: {
  id: NonNullable<QuizQuestion['sectionGroup']>;
  roman: string;
  title: string;
  subtitle: string;
  badgeColor: string;
}[] = [
  {
    id: 'theory',
    roman: 'Phần I',
    title: 'Trắc nghiệm Lý thuyết & Hiểu bản chất',
    subtitle: 'Kiểm tra khái niệm, định luật, đại lượng vectơ/vô hướng của các bài trong chương (Câu 1 – Câu 4)',
    badgeColor: 'from-blue-600 to-cyan-500',
  },
  {
    id: 'experiment',
    roman: 'Phần II',
    title: 'Phân tích Hình ảnh & Dự đoán Thí nghiệm',
    subtitle: 'Đọc số liệu dụng cụ, phân tích đồ thị và suy luận kết quả mô phỏng thực nghiệm (Câu 5 – Câu 7)',
    badgeColor: 'from-emerald-500 to-teal-500',
  },
  {
    id: 'calculation',
    roman: 'Phần III',
    title: 'Tính toán & Bài tập Vận dụng Công thức',
    subtitle: 'Áp dụng công thức chuẩn SI giải quyết bài toán định lượng và tình huống thực tế (Câu 8 – Câu 10)',
    badgeColor: 'from-amber-500 to-orange-500',
  },
];

export const CHAPTER_QUIZ_BANK: QuizQuestion[] = [
  ...QUIZ_CHAPTERS_1_TO_3,
  ...QUIZ_CHAPTERS_4_TO_5,
  ...QUIZ_CHAPTERS_6_TO_7,
];
