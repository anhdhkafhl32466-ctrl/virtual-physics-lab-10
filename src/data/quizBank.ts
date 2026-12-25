import { QuizQuestion } from '../types/physics';

export const CHAPTER_QUIZ_BANK: QuizQuestion[] = [
  // CHƯƠNG I
  {
    id: 'qz-c1-1',
    chapterId: 'chuong-1',
    simulationId: 'bai-3-sai-so',
    type: 'mcq',
    typeLabel: 'Trắc nghiệm 4 đáp án',
    question:
      'Trong công thức tính sai số tuyệt đối của phép đo trực tiếp ΔA = ΔĀ + ΔA_dc, thành phần ΔĀ được giảm thiểu bằng cách nào?',
    options: [
      'Thực hiện đo cẩn thận lặp lại nhiều lần rồi lấy trung bình',
      'Chỉ đo duy nhất 1 lần thật nhanh',
      'Nhân kết quả đo với 100%',
      'Đổi đơn vị từ mét sang xăng-ti-mét',
    ],
    correctOptionIndex: 0,
    explanation:
      'Sai số ngẫu nhiên xuất hiện không có quy luật rõ ràng; đo lặp lại nhiều lần giúp các sai lệch âm dương bù trừ và làm giá trị trung bình Ā tiệm cận giá trị thực.',
    relatedFormulaLatex: '\\bar{A} = \\frac{A_1 + A_2 + \\dots + A_n}{n}',
  },
  {
    id: 'qz-c1-2',
    chapterId: 'chuong-1',
    simulationId: 'bai-3-sai-so',
    type: 'numeric',
    typeLabel: 'Điền kết quả tính toán',
    question:
      'Một học sinh đo chiều dài thanh kim loại thu được kết quả L = 200 ± 4 (mm). Sai số tỉ đối δL của phép đo này bằng bao nhiêu phần trăm (%)?',
    correctNumeric: 2,
    numericTolerance: 0.05,
    numericUnit: '%',
    explanation: 'δL = (ΔL / L̄) × 100% = (4 / 200) × 100% = 2%.',
    relatedFormulaLatex: '\\delta A = \\frac{\\Delta A}{\\bar{A}} \\times 100\\%',
  },

  // CHƯƠNG II
  {
    id: 'qz-c2-1',
    chapterId: 'chuong-2',
    simulationId: 'bai-10-roi-tu-do',
    type: 'visual',
    typeLabel: 'Nhận diện hiện tượng qua hình ảnh',
    visualType: 'newton-tube',
    question:
      'Quan sát hình minh họa ống thủy tinh Newton khi viên bi chì và chiếc lông chim đang rơi ngang bằng nhau ở mọi độ cao. Trạng thái của ống thí nghiệm lúc này là gì?',
    options: [
      'Ống đã được hút chân không (loại bỏ sức cản không khí)',
      'Ống đang chứa đầy không khí ở áp suất thường',
      'Ống đang chứa đầy nước cất',
      'Viên bi chì có khối lượng nhẹ bằng chiếc lông chim',
    ],
    correctOptionIndex: 0,
    explanation:
      'Khi hút hết không khí khỏi ống Newton, không còn lực cản môi trường nên cả viên bi chì và lông chim đều rơi tự do với cùng gia tốc g.',
    relatedFormulaLatex: 'h = \\frac{1}{2} g t^2 \\quad ; \\quad v = g t',
  },
  {
    id: 'qz-c2-2',
    chapterId: 'chuong-2',
    simulationId: 'bai-12-chuyen-dong-nem',
    type: 'visual',
    typeLabel: 'Nhận diện hiện tượng qua hình ảnh',
    visualType: 'projectile-dual',
    question:
      'Hình vẽ mô tả hai viên bi xuất phát cùng lúc từ độ cao h = 19,6 m (lấy g = 9,8 m/s²): bi đỏ rơi thẳng đứng, bi xanh ném ngang với v₀ = 10 m/s. Tầm xa L của bi xanh khi chạm đất là bao nhiêu mét?',
    correctNumeric: 20,
    numericTolerance: 0.1,
    numericUnit: 'm',
    explanation: 'Thời gian rơi t = √(2h / g) = √(39,2 / 9,8) = √4 = 2 s. Tầm xa L = v₀ · t = 10 × 2 = 20 m.',
    relatedFormulaLatex: 'L = v_0 \\sqrt{\\frac{2h}{g}}',
  },
  {
    id: 'qz-c2-3',
    chapterId: 'chuong-2',
    simulationId: 'bai-9-bien-doi-deu',
    type: 'application',
    typeLabel: 'Bài tập vận dụng công thức',
    question:
      'Một xe lăn đang chuyển động với vận tốc v₀ = 2 m/s thì xuống dốc thẳng nhanh dần đều với gia tốc a = 1,5 m/s². Khi đi được độ dịch chuyển d = 8 m trên dốc, vận tốc v của xe bằng bao nhiêu m/s?',
    correctNumeric: 5.29,
    numericTolerance: 0.08,
    numericUnit: 'm/s',
    explanation: 'Áp dụng hệ thức độc lập v² − v₀² = 2ad ⇒ v² = 2² + 2 × 1,5 × 8 = 4 + 24 = 28 ⇒ v = √28 ≈ 5,29 m/s.',
    relatedFormulaLatex: 'v^2 - v_0^2 = 2 a d',
  },
  {
    id: 'qz-c2-4',
    chapterId: 'chuong-2',
    simulationId: 'bai-6-do-toc-do',
    type: 'prediction',
    typeLabel: 'Dự đoán kết quả thí nghiệm',
    question:
      'Trên máng trượt đặt hơi nghiêng cho xe lăn tăng tốc từ cổng quang điện 1 tới cổng quang điện 2. Nếu dùng cùng một tấm chắn sáng Δs để đo tại từng cổng, kết quả đồng hồ hiện số sẽ cho thấy:',
    options: [
      'Thời gian chắn tia ở cổng 2 ngắn hơn ở cổng 1 (Δt₂ < Δt₁)',
      'Thời gian chắn tia ở hai cổng bằng hệt nhau (Δt₂ = Δt₁)',
      'Thời gian chắn tia ở cổng 2 dài hơn ở cổng 1 (Δt₂ > Δt₁)',
      'Tốc độ trung bình lớn hơn tốc độ tức thời tại cổng 2',
    ],
    correctOptionIndex: 0,
    explanation:
      'Xe tăng tốc nên v₂ > v₁. Vì v = Δs / Δt với cùng Δs, tốc độ tại cổng 2 lớn hơn dẫn tới thời gian tấm chắn đi qua cổng 2 ngắn hơn (Δt₂ < Δt₁).',
    relatedFormulaLatex: 'v = \\frac{\\Delta s}{\\Delta t}',
  },

  // CHƯƠNG III
  {
    id: 'qz-c3-1',
    chapterId: 'chuong-3',
    simulationId: 'bai-13-22-tong-hop-luc',
    type: 'visual',
    typeLabel: 'Nhận diện hiện tượng qua hình ảnh',
    visualType: 'force-parallelogram',
    question:
      'Quan sát hình bình hành lực trên bảng từ: hai lực kế vuông góc nhau chỉ F₁ = 3 N và F₂ = 4 N. Đường chéo hợp lực F⃗ có độ lớn bằng bao nhiêu?',
    options: ['5 N', '7 N', '1 N', '12 N'],
    correctOptionIndex: 0,
    explanation: 'Với góc α = 90°, F = √(3² + 4² + 2·3·4·cos90°) = √25 = 5 N.',
    relatedFormulaLatex: 'F^2 = F_1^2 + F_2^2 + 2 F_1 F_2 \\cos(\\alpha)',
  },
  {
    id: 'qz-c3-2',
    chapterId: 'chuong-3',
    simulationId: 'bai-18-luc-ma-sat',
    type: 'prediction',
    typeLabel: 'Dự đoán kết quả thí nghiệm',
    question:
      'Khối gỗ nặng N = 10 N đặt trên bàn ngang có lực ma sát nghỉ cực đại là 4 N và hệ số ma sát trượt μ_t = 0,3. Nếu dùng lực kế kéo ngang một lực không đổi F_k = 2,5 N thì lực ma sát lúc đó bằng bao nhiêu?',
    options: [
      'Bằng 2,5 N (ma sát nghỉ cân bằng với lực kéo, vật đứng yên)',
      'Bằng 3,0 N (theo công thức μ_t · N)',
      'Bằng 4,0 N (bằng ma sát nghỉ cực đại)',
      'Bằng 0 N vì vật chưa chuyển động',
    ],
    correctOptionIndex: 0,
    explanation:
      'Vì F_k = 2,5 N < F_msn max (4 N) nên khối gỗ chưa trượt! Lúc này xuất hiện lực ma sát nghỉ có độ lớn đúng bằng lực kéo (2,5 N) để giữ vật cân bằng.',
    relatedFormulaLatex: 'F_{mst} = \\mu_t \\cdot N \\quad (\\text{chỉ khi vật trượt})',
  },
  {
    id: 'qz-c3-3',
    chapterId: 'chuong-3',
    simulationId: 'bai-21-moment-luc',
    type: 'application',
    typeLabel: 'Bài tập vận dụng công thức',
    question:
      'Một đòn bẩy nhẹ có trục quay cố định O. Bên trái treo quả nặng F₁ = 12 N ở vạch cách trục d₁ = 0,15 m. Bên phải treo quả nặng ở vạch cách trục d₂ = 0,30 m thì thanh cân bằng nằm ngang. Trọng lượng F₂ bên phải bằng bao nhiêu Newton?',
    correctNumeric: 6,
    numericTolerance: 0.05,
    numericUnit: 'N',
    explanation: 'Quy tắc moment: F₁ · d₁ = F₂ · d₂ ⇒ 12 × 0,15 = F₂ × 0,30 ⇒ F₂ = 1,8 / 0,3 = 6 N.',
    relatedFormulaLatex: 'M = F \\cdot d \\quad ; \\quad \\sum M_{\\text{cùng chiều}} = \\sum M_{\\text{ngược chiều}}',
  },
  {
    id: 'qz-c3-4',
    chapterId: 'chuong-3',
    simulationId: 'bai-15-dinh-luat-2-newton',
    type: 'mcq',
    typeLabel: 'Trắc nghiệm 4 đáp án',
    question:
      'Theo Định luật 2 Newton, vectơ gia tốc a⃗ của vật luôn có mối quan hệ hướng như thế nào với hợp lực F⃗ tác dụng lên vật?',
    options: [
      'Luôn cùng phương, cùng chiều với hợp lực F⃗',
      'Luôn cùng phương nhưng ngược chiều với hợp lực F⃗',
      'Luôn vuông góc với hợp lực F⃗',
      'Luôn cùng chiều với vectơ vận tốc tức thời v⃗',
    ],
    correctOptionIndex: 0,
    explanation:
      'Vì khối lượng m > 0 là số vô hướng dương nên từ a⃗ = F⃗ / m suy ra a⃗ luôn cùng hướng với hợp lực F⃗ (còn v⃗ có thể ngược hướng F⃗ khi vật chuyển động chậm dần!).',
    relatedFormulaLatex: '\\vec{a} = \\frac{\\vec{F}}{m}',
  },

  // CHƯƠNG IV
  {
    id: 'qz-c4-1',
    chapterId: 'chuong-4',
    simulationId: 'bai-26-bao-toan-co-nang',
    type: 'visual',
    typeLabel: 'Nhận diện hiện tượng qua hình ảnh',
    visualType: 'pendulum-energy',
    question:
      'Quan sát sơ đồ năng lượng của con lắc đơn lý tưởng: tại vị trí quả nặng đi qua điểm thấp nhất O (h = 0), hai cột năng lượng hiển thị như thế nào?',
    options: [
      'Cột Thế năng bằng 0, cột Động năng đạt cực đại và bằng đúng Tổng cơ năng W',
      'Cột Động năng bằng 0, cột Thế năng đạt cực đại bằng W',
      'Hai cột Động năng và Thế năng luôn bằng nhau tại điểm thấp nhất',
      'Cả hai cột đều giảm về 0',
    ],
    correctOptionIndex: 0,
    explanation:
      'Tại vị trí cân bằng thấp nhất (mốc thế năng h = 0), thế năng W_t = mgh = 0; toàn bộ cơ năng đã chuyển hóa thành động năng cực đại W_đ max = W.',
    relatedFormulaLatex: 'W = W_{\\text{đ}} + W_t = \\frac{1}{2} m v^2 + m g h = \\text{const}',
  },
  {
    id: 'qz-c4-2',
    chapterId: 'chuong-4',
    simulationId: 'bai-26-bao-toan-co-nang',
    type: 'application',
    typeLabel: 'Bài tập vận dụng công thức',
    question:
      'Thả nhẹ quả cầu con lắc đơn khối lượng m = 0,5 kg từ độ cao h₀ = 0,4 m so với vị trí thấp nhất (lấy g = 9,8 m/s², bỏ qua ma sát). Cơ năng toàn phần W của con lắc bằng bao nhiêu Joule (J)?',
    correctNumeric: 1.96,
    numericTolerance: 0.05,
    numericUnit: 'J',
    explanation: 'Tại vị trí thả (v₀ = 0): W = W_t max = m · g · h₀ = 0,5 × 9,8 × 0,4 = 1,96 J.',
    relatedFormulaLatex: 'W = \\frac{1}{2} m v^2 + m g h = \\text{const}',
  },

  // CHƯƠNG V
  {
    id: 'qz-c5-1',
    chapterId: 'chuong-5',
    simulationId: 'bai-29-30-bao-toan-dong-luong',
    type: 'prediction',
    typeLabel: 'Dự đoán kết quả thí nghiệm',
    question:
      'Trên đệm khí nằm ngang, xe 1 (m = 1 kg, v₁ = +3 m/s) đến va chạm đàn hồi trực diện với xe 2 có CÙNG khối lượng (m = 1 kg) đang đứng yên (v₂ = 0). Ngay sau va chạm, hiện tượng gì xảy ra?',
    options: [
      'Xe 1 dừng lại hoàn toàn (v₁\' = 0), còn xe 2 bật đi với vận tốc +3 m/s',
      'Hai xe dính vào nhau cùng đi với vận tốc +1,5 m/s',
      'Xe 1 bật ngược lại với −3 m/s, xe 2 đứng yên',
      'Cả hai xe cùng dừng lại',
    ],
    correctOptionIndex: 0,
    explanation:
      'Trong va chạm đàn hồi xuyên tâm giữa hai vật cùng khối lượng (như hai viên bi-a), vật 1 truyền toàn bộ động lượng và vận tốc cho vật 2 (trao đổi vận tốc)!',
    relatedFormulaLatex: "m_1 \\vec{v}_1 + m_2 \\vec{v}_2 = m_1 \\vec{v}'_1 + m_2 \\vec{v}'_2",
  },
  {
    id: 'qz-c5-2',
    chapterId: 'chuong-5',
    simulationId: 'bai-29-30-bao-toan-dong-luong',
    type: 'numeric',
    typeLabel: 'Điền kết quả tính toán',
    question:
      'Hai xe lăn chuyển động NGƯỢC CHIỀU nhau trên máng ngang đến va chạm mềm: xe 1 (m₁ = 2 kg, v₁ = +4 m/s) và xe 2 (m₂ = 2 kg, v₂ = −2 m/s). Vận tốc chung sau khi hai xe dính nhau bằng bao nhiêu m/s (lấy chiều dương theo v₁)?',
    correctNumeric: 1,
    numericTolerance: 0.05,
    numericUnit: 'm/s',
    explanation:
      "Chú ý dấu vectơ! Tổng động lượng trước va chạm: p = 2·(+4) + 2·(−2) = 8 − 4 = +4 kg·m/s. Sau va chạm mềm: (2 + 2)·v' = +4 ⇒ v' = +1 m/s.",
    relatedFormulaLatex: "\\vec{p} = m\\vec{v} \\quad ; \\quad m_1 \\vec{v}_1 + m_2 \\vec{v}_2 = (m_1 + m_2)\\vec{v}'",
  },

  // CHƯƠNG VI
  {
    id: 'qz-c6-1',
    chapterId: 'chuong-6',
    simulationId: 'bai-32-luc-huong-tam',
    type: 'visual',
    typeLabel: 'Nhận diện hiện tượng qua hình ảnh',
    visualType: 'circular-vectors',
    question:
      'Quan sát sơ đồ chuyển động tròn đều trên hình: mũi tên màu xanh lá tiếp tuyến với đường tròn và mũi tên màu đỏ hướng vuông góc vào tâm O lần lượt biểu diễn hai đại lượng vectơ nào?',
    options: [
      'Vectơ vận tốc dài v⃗ (tiếp tuyến) và vectơ lực/gia tốc hướng tâm (hướng vào tâm O)',
      'Vectơ lực hướng tâm (tiếp tuyến) và vectơ vận tốc dài (hướng vào tâm O)',
      'Vectơ trọng lực và vectơ lực ma sát trượt',
      'Vectơ lực ly tâm và vectơ độ dịch chuyển',
    ],
    correctOptionIndex: 0,
    explanation:
      'Trong chuyển động tròn đều, vectơ vận tốc v⃗ luôn tiếp tuyến với quỹ đạo, còn gia tốc hướng tâm a⃗_ht và lực hướng tâm F⃗_ht luôn vuông góc với v⃗ hướng thẳng vào tâm O.',
    relatedFormulaLatex: 'a_{ht} = \\frac{v^2}{r} = \\omega^2 r \\quad ; \\quad F_{ht} = \\frac{m v^2}{r}',
  },
  {
    id: 'qz-c6-2',
    chapterId: 'chuong-6',
    simulationId: 'bai-32-luc-huong-tam',
    type: 'numeric',
    typeLabel: 'Điền kết quả tính toán',
    question:
      'Một vật nhỏ khối lượng m = 0,2 kg quay tròn đều trên bàn ngang nhẵn với bán kính r = 0,5 m và tốc độ góc ω = 4 rad/s. Độ lớn lực hướng tâm giữ vật trên quỹ đạo là bao nhiêu Newton?',
    correctNumeric: 1.6,
    numericTolerance: 0.05,
    numericUnit: 'N',
    explanation: 'F_ht = m · ω² · r = 0,2 × 4² × 0,5 = 0,2 × 16 × 0,5 = 1,6 N.',
    relatedFormulaLatex: 'F_{ht} = m \\cdot \\omega^2 \\cdot r',
  },

  // CHƯƠNG VII
  {
    id: 'qz-c7-1',
    chapterId: 'chuong-7',
    simulationId: 'bai-33-bien-dang-lo-xo',
    type: 'visual',
    typeLabel: 'Nhận diện hiện tượng qua hình ảnh',
    visualType: 'hooke-spring',
    question:
      'Quan sát đồ thị thực nghiệm biểu diễn độ lớn lực đàn hồi F_đh (N) theo độ dãn |Δl| (m) là một đoạn thẳng đi qua gốc tọa độ: tại |Δl| = 0,05 m thì F_đh = 4 N. Độ cứng k của lò xo này là bao nhiêu N/m?',
    correctNumeric: 80,
    numericTolerance: 0.5,
    numericUnit: 'N/m',
    explanation: 'Từ Định luật Hooke F_đh = k · |Δl| ⇒ k = F_đh / |Δl| = 4 / 0,05 = 80 N/m.',
    relatedFormulaLatex: 'F_{\\text{đh}} = k \\cdot |\\Delta l|',
  },
  {
    id: 'qz-c7-2',
    chapterId: 'chuong-7',
    simulationId: 'bai-34-ap-suat-chat-long',
    type: 'visual',
    typeLabel: 'Nhận diện hiện tượng qua hình ảnh',
    visualType: 'fluid-pressure',
    question:
      'Quan sát bình nước có 3 vòi phun nhỏ ở các độ sâu h₁ < h₂ < h₃ tính từ mặt thoáng. Vì sao tia nước ở vòi thấp nhất (h₃) bắn ra mạnh và xa nhất?',
    options: [
      'Vì áp suất chất lỏng tăng tuyến tính theo độ sâu (p = p₀ + ρgh), ở h₃ áp suất lớn nhất',
      'Vì khối lượng riêng của nước ở đáy bình lớn gấp 3 lần ở mặt thoáng',
      'Vì áp suất khí quyển p₀ ở bên ngoài vòi h₃ bằng 0',
      'Vì gia tốc rơi tự do g ở đáy bình lớn hơn ở miệng bình',
    ],
    correctOptionIndex: 0,
    explanation:
      'Theo công thức p = p₀ + ρgh, độ sâu h càng lớn thì áp suất thủy tĩnh càng cao, đẩy tia chất lỏng phụt ra với vận tốc lớn hơn.',
    relatedFormulaLatex: 'p = p_0 + \\rho \\cdot g \\cdot h',
  },
];
