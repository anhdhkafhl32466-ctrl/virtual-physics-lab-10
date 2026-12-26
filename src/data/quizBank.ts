import { QuizQuestion } from '../types/physics';
import { QUIZ_MCQ_QUESTIONS, QUIZ_NUMERIC_QUESTIONS } from './quizMcqAndNumeric';
import { QUIZ_VISUAL_QUESTIONS, QUIZ_PREDICTION_QUESTIONS } from './quizVisualAndPrediction';
import { QUIZ_APPLICATION_QUESTIONS } from './quizApplication';

export const QUIZ_CATEGORIES: {
  id: 'all' | QuizQuestion['type'];
  label: string;
  shortDesc: string;
}[] = [
  { id: 'all', label: 'Tất cả 5 dạng', shortDesc: 'Tổng hợp toàn bộ 50 câu hỏi' },
  { id: 'mcq', label: 'Trắc nghiệm 4 đáp án', shortDesc: '10 câu lý thuyết & bản chất' },
  { id: 'numeric', label: 'Điền kết quả tính toán', shortDesc: '10 câu tính số trực tiếp' },
  { id: 'visual', label: 'Nhận diện qua hình ảnh', shortDesc: '10 câu phân tích sơ đồ SVG' },
  { id: 'prediction', label: 'Dự đoán thí nghiệm', shortDesc: '10 câu suy luận hiện tượng' },
  { id: 'application', label: 'Bài tập vận dụng', shortDesc: '10 bài toán thực tiễn' },
];

export const CHAPTER_QUIZ_BANK: QuizQuestion[] = [
  ...QUIZ_MCQ_QUESTIONS,
  ...QUIZ_NUMERIC_QUESTIONS,
  ...QUIZ_VISUAL_QUESTIONS,
  ...QUIZ_PREDICTION_QUESTIONS,
  ...QUIZ_APPLICATION_QUESTIONS,
];
