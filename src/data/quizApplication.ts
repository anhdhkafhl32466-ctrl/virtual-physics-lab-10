import { QuizQuestion } from '../types/physics';

// DẠNG 5: BÀI TẬP VẬN DỤNG CÔNG THỨC (10 CÂU)
export const QUIZ_APPLICATION_QUESTIONS: QuizQuestion[] = [
  {
    id: 'app-01',
    chapterId: 'chuong-2',
    simulationId: 'bai-9-bien-doi-deu',
    type: 'application',
    typeLabel: 'Bài tập vận dụng công thức',
    question:
      'Một ô tô đang chạy thẳng với vận tốc v₀ = 15 m/s thì tài xế đạp phanh, xe chuyển động chậm dần đều với gia tốc a = −3 m/s². Quãng đường xe đi thêm từ lúc phanh đến khi dừng hẳn (v = 0) là bao nhiêu mét?',
    correctNumeric: 37.5,
    numericTolerance: 0.1,
    numericUnit: 'm',
    explanation:
      'Áp dụng hệ thức độc lập v² − v₀² = 2ad ⇒ 0² − 15² = 2 · (−3) · d ⇒ −225 = −6d ⇒ d = 37,5 m.',
    relatedFormulaLatex: 'v^2 - v_0^2 = 2 a d',
  },
  {
    id: 'app-02',
    chapterId: 'chuong-2',
    simulationId: 'bai-10-roi-tu-do',
    type: 'application',
    typeLabel: 'Bài tập vận dụng công thức',
    question:
      'Để ước lượng độ sâu của một giếng cạn, người ta thả rơi tự do một viên sỏi từ miệng giếng (bỏ qua sức cản không khí, lấy g = 9,8 m/s²) và đo được thời gian tới lúc sỏi chạm đáy là t = 2,0 s. Độ sâu h của giếng là bao nhiêu mét?',
    correctNumeric: 19.6,
    numericTolerance: 0.1,
    numericUnit: 'm',
    explanation: 'Áp dụng công thức quãng đường rơi tự do: h = ½ · g · t² = 0,5 × 9,8 × 2,0² = 19,6 m.',
    relatedFormulaLatex: 'h = \\frac{1}{2} g \\cdot t^2',
  },
  {
    id: 'app-03',
    chapterId: 'chuong-2',
    simulationId: 'bai-12-chuyen-dong-nem',
    type: 'application',
    typeLabel: 'Bài tập vận dụng công thức',
    question:
      'Một máy bay trực thăng cứu trợ bay ngang ổn định ở độ cao h = 80 m với tốc độ v₀ = 50 m/s (lấy g = 10 m/s², bỏ qua sức cản không khí). Phi công cần thả kiện hàng cứu trợ trước vị trí mục tiêu một khoảng ngang L bằng bao nhiêu mét?',
    correctNumeric: 200,
    numericTolerance: 0.5,
    numericUnit: 'm',
    explanation:
      'Thời gian kiện hàng rơi: t = √(2h / g) = √(160 / 10) = 4 s. Khoảng cách ngang cần thả trước: L = v₀ · t = 50 × 4 = 200 m.',
    relatedFormulaLatex: 'L = v_0 \\sqrt{\\frac{2h}{g}}',
  },
  {
    id: 'app-04',
    chapterId: 'chuong-3',
    simulationId: 'bai-13-22-tong-hop-luc',
    type: 'application',
    typeLabel: 'Bài tập vận dụng công thức',
    question:
      'Hai tàu kéo cùng lai dắt một sà lan hàng bằng hai dây cáp đồng quy có lực căng bằng nhau F₁ = F₂ = 10 kN và hợp với nhau góc α = 60°. Độ lớn hợp lực kéo F tác dụng lên sà lan bằng bao nhiêu kN (làm tròn 2 chữ số thập phân)?',
    correctNumeric: 17.32,
    numericTolerance: 0.1,
    numericUnit: 'kN',
    explanation:
      'F = √(10² + 10² + 2·10·10·cos 60°) = √(100 + 100 + 100) = √300 ≈ 17,32 kN.',
    relatedFormulaLatex: 'F^2 = F_1^2 + F_2^2 + 2 F_1 F_2 \\cos(\\alpha)',
  },
  {
    id: 'app-05',
    chapterId: 'chuong-3',
    simulationId: 'bai-15-dinh-luat-2-newton',
    type: 'application',
    typeLabel: 'Bài tập vận dụng công thức',
    question:
      'Quả bóng đá có khối lượng m = 0,45 kg đặt nằm yên trên chấm phạt đền được cầu thủ sút truyền cho gia tốc trung bình a = 40 m/s² trong thời gian chạm chân. Độ lớn hợp lực trung bình F tác dụng lên bóng là bao nhiêu Newton?',
    correctNumeric: 18,
    numericTolerance: 0.1,
    numericUnit: 'N',
    explanation: 'Theo Định luật 2 Newton: F = m · a = 0,45 × 40 = 18 N.',
    relatedFormulaLatex: '\\vec{F} = m \\cdot \\vec{a}',
  },
  {
    id: 'app-06',
    chapterId: 'chuong-3',
    simulationId: 'bai-21-moment-luc',
    type: 'application',
    typeLabel: 'Bài tập vận dụng công thức',
    question:
      'Để tháo một đai ốc bánh xe bị siết chặt cần tạo ra moment lực tối thiểu M = 18 N·m. Nếu người thợ dùng chiếc cờ-lê có cánh tay đòn dài d = 0,30 m thì cần tác dụng lực vuông góc F tối thiểu bằng bao nhiêu Newton?',
    correctNumeric: 60,
    numericTolerance: 0.2,
    numericUnit: 'N',
    explanation: 'Từ M = F · d ⇒ F = M / d = 18 / 0,30 = 60 N.',
    relatedFormulaLatex: 'M = F \\cdot d',
  },
  {
    id: 'app-07',
    chapterId: 'chuong-4',
    simulationId: 'bai-26-bao-toan-co-nang',
    type: 'application',
    typeLabel: 'Bài tập vận dụng công thức',
    question:
      'Một vận động viên trượt ván xuất phát từ trạng thái nghỉ ở đỉnh máng trượt nhẵn cao h₀ = 0,45 m so với đáy máng (lấy g = 10 m/s², bỏ qua ma sát). Áp dụng định luật bảo toàn cơ năng, tốc độ của người đó khi xuống tới đáy máng (h = 0) bằng bao nhiêu m/s?',
    correctNumeric: 3,
    numericTolerance: 0.05,
    numericUnit: 'm/s',
    explanation:
      'Bảo toàn cơ năng: m·g·h₀ = ½·m·v² ⇒ v = √(2·g·h₀) = √(2 × 10 × 0,45) = √9 = 3 m/s.',
    relatedFormulaLatex: '\\frac{1}{2} m v^2 + m g h = \\text{const}',
  },
  {
    id: 'app-08',
    chapterId: 'chuong-5',
    simulationId: 'bai-29-30-bao-toan-dong-luong',
    type: 'application',
    typeLabel: 'Bài tập vận dụng công thức',
    question:
      'Trong sân ga, toa tàu 1 có khối lượng m₁ = 6 tấn trôi thẳng với tốc độ v₁ = 2,5 m/s đến tự động ghép móc (va chạm mềm) vào toa tàu 2 có khối lượng m₂ = 4 tấn đang đứng yên. Bỏ qua ma sát đường ray, tốc độ của hai toa ngay sau khi ghép nối là bao nhiêu m/s?',
    correctNumeric: 1.5,
    numericTolerance: 0.05,
    numericUnit: 'm/s',
    explanation:
      "Bảo toàn động lượng: m₁v₁ + 0 = (m₁ + m₂)v' ⇒ v' = (6 × 2,5) / (6 + 4) = 15 / 10 = 1,5 m/s.",
    relatedFormulaLatex: "m_1 \\vec{v}_1 + m_2 \\vec{v}_2 = (m_1 + m_2)\\vec{v}'",
  },
  {
    id: 'app-09',
    chapterId: 'chuong-6',
    simulationId: 'bai-32-luc-huong-tam',
    type: 'application',
    typeLabel: 'Bài tập vận dụng công thức',
    question:
      'Một ô tô khối lượng m = 800 kg chạy đều với tốc độ v = 20 m/s qua một đoạn đường vòng cung tròn phẳng nằm ngang có bán kính r = 80 m. Độ lớn lực hướng tâm cần thiết để giữ xe trên quỹ đạo tròn là bao nhiêu kN (1 kN = 1000 N)?',
    correctNumeric: 4,
    numericTolerance: 0.05,
    numericUnit: 'kN',
    explanation:
      'F_ht = m · v² / r = 800 × 20² / 80 = 800 × 400 / 80 = 4000 N = 4 kN.',
    relatedFormulaLatex: 'F_{ht} = \\frac{m \\cdot v^2}{r}',
  },
  {
    id: 'app-10',
    chapterId: 'chuong-7',
    simulationId: 'bai-34-ap-suat-chat-long',
    type: 'application',
    typeLabel: 'Bài tập vận dụng công thức',
    question:
      'Một thợ lặn khảo sát san hô ở độ sâu h = 10 m dưới mặt nước biển (khối lượng riêng nước biển ρ = 1030 kg/m³, lấy g = 9,8 m/s² và áp suất khí quyển trên mặt biển p₀ = 101,3 kPa). Áp suất tuyệt đối p tác dụng lên thợ lặn bằng bao nhiêu kPa (làm tròn 1 chữ số thập phân)?',
    correctNumeric: 202.2,
    numericTolerance: 0.3,
    numericUnit: 'kPa',
    explanation:
      'p = p₀ + ρ·g·h = 101 300 + 1030 × 9,8 × 10 = 101 300 + 100 940 = 202 240 Pa ≈ 202,2 kPa.',
    relatedFormulaLatex: 'p = p_0 + \\rho \\cdot g \\cdot h',
  },
];
