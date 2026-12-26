import { QuizQuestion } from '../types/physics';

// DẠNG 3: NHẬN DIỆN HIỆN TƯỢNG QUA HÌNH ẢNH (10 CÂU VỚI SƠ ĐỒ SVG)
export const QUIZ_VISUAL_QUESTIONS: QuizQuestion[] = [
  {
    id: 'vis-01',
    chapterId: 'chuong-1',
    simulationId: 'bai-3-sai-so',
    type: 'visual',
    typeLabel: 'Nhận diện hiện tượng qua hình ảnh',
    visualType: 'ruler-reading',
    question:
      'Quan sát hình thước đo (ĐCNN = 1 mm): đầu trái thanh kim loại đặt thẳng hàng tại vạch 48 mm, đầu phải trùng đúng vạch tiếp theo sau vạch 63 là 64 mm. Nếu lấy sai số dụng cụ bằng một nửa ĐCNN thì kết quả lần đo này ghi như thế nào?',
    options: [
      'L = 16,0 ± 0,5 (mm)',
      'L = 64,0 ± 0,5 (mm)',
      'L = 16,0 ± 5,0 (mm)',
      'L = 48,0 ± 1,0 (mm)',
    ],
    correctOptionIndex: 0,
    explanation:
      'Chiều dài vật bằng hiệu hai vạch đầu - cuối: 64 − 48 = 16,0 mm. Sai số dụng cụ bằng ½ ĐCNN = 0,5 mm nên ghi L = 16,0 ± 0,5 (mm).',
    relatedFormulaLatex: 'A = \\bar{A} \\pm \\Delta A',
  },
  {
    id: 'vis-02',
    chapterId: 'chuong-2',
    simulationId: 'bai-9-bien-doi-deu',
    type: 'visual',
    typeLabel: 'Nhận diện hiện tượng qua hình ảnh',
    visualType: 'vt-graph-accel',
    question:
      'Quan sát đồ thị vận tốc – thời gian v(t) của một xe lăn tăng đều từ v₀ = 2 m/s (tại t = 0) lên v = 10 m/s (tại t = 4 s). Gia tốc a của xe lăn bằng bao nhiêu?',
    options: ['2,0 m/s²', '2,5 m/s²', '3,0 m/s²', '8,0 m/s²'],
    correctOptionIndex: 0,
    explanation:
      'Hệ số góc của đường thẳng v(t) chính là gia tốc: a = Δv / Δt = (10 − 2) / (4 − 0) = 8 / 4 = 2,0 m/s².',
    relatedFormulaLatex: 'a = \\frac{\\Delta v}{\\Delta t}',
  },
  {
    id: 'vis-03',
    chapterId: 'chuong-2',
    simulationId: 'bai-10-roi-tu-do',
    type: 'visual',
    typeLabel: 'Nhận diện hiện tượng qua hình ảnh',
    visualType: 'newton-tube',
    question:
      'Quan sát hình ống thủy tinh Newton khi viên bi kim loại và chiếc lông chim được thả đồng thời và đang rơi ngang bằng nhau (h₁ = h₂). Điều kiện bên trong ống lúc này là gì?',
    options: [
      'Ống đã được hút chân không để loại bỏ sức cản không khí',
      'Ống chứa đầy không khí ở áp suất khí quyển bình thường',
      'Ống chứa đầy dầu nhờn có độ nhớt cao',
      'Viên bi kim loại rỗng nhẹ bằng chiếc lông chim',
    ],
    correctOptionIndex: 0,
    explanation:
      'Chỉ khi hút chân không (loại bỏ lực cản môi trường), cả vật nặng và vật nhẹ mới rơi tự do cùng gia tốc g nên luôn ở cùng độ cao h₁ = h₂.',
    relatedFormulaLatex: 'h = \\frac{1}{2} g t^2',
  },
  {
    id: 'vis-04',
    chapterId: 'chuong-2',
    simulationId: 'bai-12-chuyen-dong-nem',
    type: 'visual',
    typeLabel: 'Nhận diện hiện tượng qua hình ảnh',
    visualType: 'projectile-dual',
    question:
      'Hình vẽ mô tả hai viên bi xuất phát cùng lúc từ độ cao h = 19,6 m (lấy g = 9,8 m/s²): bi đỏ rơi thẳng đứng, bi xanh ném ngang với v₀ = 10 m/s. Tầm xa L của bi xanh khi chạm mặt đất là bao nhiêu mét?',
    correctNumeric: 20,
    numericTolerance: 0.1,
    numericUnit: 'm',
    explanation: 'Thời gian rơi t = √(2h / g) = √(39,2 / 9,8) = 2 s. Tầm xa L = v₀ · t = 10 × 2 = 20 m.',
    relatedFormulaLatex: 'L = v_0 \\sqrt{\\frac{2h}{g}}',
  },
  {
    id: 'vis-05',
    chapterId: 'chuong-3',
    simulationId: 'bai-13-22-tong-hop-luc',
    type: 'visual',
    typeLabel: 'Nhận diện hiện tượng qua hình ảnh',
    visualType: 'force-parallelogram',
    question:
      'Quan sát hình bình hành lực trên bảng từ: hai lực thành phần vuông góc nhau có độ lớn F₁ = 3 N và F₂ = 4 N. Độ lớn đường chéo hợp lực F⃗ bằng bao nhiêu?',
    options: ['5 N', '7 N', '1 N', '12 N'],
    correctOptionIndex: 0,
    explanation: 'Góc α = 90° (cos 90° = 0) nên F = √(3² + 4²) = √25 = 5 N.',
    relatedFormulaLatex: 'F^2 = F_1^2 + F_2^2 + 2 F_1 F_2 \\cos(\\alpha)',
  },
  {
    id: 'vis-06',
    chapterId: 'chuong-3',
    simulationId: 'bai-21-moment-luc',
    type: 'visual',
    typeLabel: 'Nhận diện hiện tượng qua hình ảnh',
    visualType: 'lever-moment',
    question:
      'Quan sát thanh đòn bẩy đang nằm cân bằng ngang quanh trục O: bên trái treo quả nặng 8 N ở cánh tay đòn d₁ = 0,3 m; bên phải treo quả nặng F₂ ở cánh tay đòn d₂ = 0,4 m. Giá trị F₂ bằng bao nhiêu Newton?',
    correctNumeric: 6,
    numericTolerance: 0.05,
    numericUnit: 'N',
    explanation: 'Áp dụng quy tắc moment lực: 8 × 0,3 = F₂ × 0,4 ⇒ 2,4 = 0,4·F₂ ⇒ F₂ = 6 N.',
    relatedFormulaLatex: '\\sum M_{\\text{cùng chiều}} = \\sum M_{\\text{ngược chiều}}',
  },
  {
    id: 'vis-07',
    chapterId: 'chuong-4',
    simulationId: 'bai-26-bao-toan-co-nang',
    type: 'visual',
    typeLabel: 'Nhận diện hiện tượng qua hình ảnh',
    visualType: 'pendulum-energy',
    question:
      'Quan sát hình con lắc đơn lý tưởng tại khoảnh khắc quả nặng đi qua vị trí thấp nhất O (mốc thế năng h = 0). Nhận định nào đúng về năng lượng của vật tại O?',
    options: [
      'Thế năng bằng 0, động năng đạt giá trị cực đại và bằng đúng cơ năng toàn phần W',
      'Động năng bằng 0, thế năng đạt giá trị cực đại',
      'Động năng và thế năng luôn chia đôi mỗi phần bằng W / 2',
      'Cả động năng và thế năng đều triệt tiêu bằng 0',
    ],
    correctOptionIndex: 0,
    explanation: 'Tại O có h = 0 nên W_t = mgh = 0, toàn bộ thế năng ban đầu đã chuyển hóa thành động năng cực đại.',
    relatedFormulaLatex: 'W = W_{\\text{đ}} + W_t = \\frac{1}{2} m v^2 + m g h',
  },
  {
    id: 'vis-08',
    chapterId: 'chuong-5',
    simulationId: 'bai-29-30-bao-toan-dong-luong',
    type: 'visual',
    typeLabel: 'Nhận diện hiện tượng qua hình ảnh',
    visualType: 'cart-collision',
    question:
      'Hình vẽ minh họa hai xe lăn trên đệm khí sau khi tương tác đã chốt khóa dính chặt vào nhau và cùng chuyển động với vận tốc chung v⃗\'. Đây là mô hình của hiện tượng nào?',
    options: [
      'Va chạm mềm (tổng động lượng hệ vẫn được bảo toàn)',
      'Va chạm hoàn toàn đàn hồi (hai vật bật tách rời nhau)',
      'Chuyển động tròn đều quanh trục cố định',
      'Sự rơi tự do trong ống chân không',
    ],
    correctOptionIndex: 0,
    explanation:
      'Khi hai vật sau va chạm nhập làm một khối và chuyển động cùng vận tốc v⃗\', đó là va chạm mềm; trong hệ kín tổng động lượng vẫn bảo toàn.',
    relatedFormulaLatex: "m_1 \\vec{v}_1 + m_2 \\vec{v}_2 = (m_1 + m_2)\\vec{v}'",
  },
  {
    id: 'vis-09',
    chapterId: 'chuong-6',
    simulationId: 'bai-32-luc-huong-tam',
    type: 'visual',
    typeLabel: 'Nhận diện hiện tượng qua hình ảnh',
    visualType: 'circular-vectors',
    question:
      'Quan sát vật chuyển động tròn đều trên hình: mũi tên xanh lá tiếp tuyến với quỹ đạo và mũi tên đỏ hướng vuông góc vào tâm O lần lượt biểu diễn cặp đại lượng nào?',
    options: [
      'Vectơ vận tốc dài v⃗ (tiếp tuyến) và vectơ lực/gia tốc hướng tâm (hướng vào tâm O)',
      'Vectơ lực hướng tâm (tiếp tuyến) và vectơ vận tốc dài (hướng vào tâm O)',
      'Vectơ trọng lực và vectơ lực cản không khí',
      'Vectơ độ dịch chuyển thẳng và vectơ lực đàn hồi dãn',
    ],
    correctOptionIndex: 0,
    explanation:
      'Trong chuyển động tròn đều, v⃗ luôn có phương tiếp tuyến, còn a⃗_ht và F⃗_ht luôn vuông góc với v⃗ và hướng thẳng về tâm O.',
    relatedFormulaLatex: 'a_{ht} = \\frac{v^2}{r} \\quad ; \\quad F_{ht} = \\frac{m v^2}{r}',
  },
  {
    id: 'vis-10',
    chapterId: 'chuong-7',
    simulationId: 'bai-34-ap-suat-chat-long',
    type: 'visual',
    typeLabel: 'Nhận diện hiện tượng qua hình ảnh',
    visualType: 'fluid-pressure',
    question:
      'Quan sát hình bình chất lỏng có 3 lỗ phun nhỏ ở các độ sâu h₁ < h₂ < h₃ dưới mặt thoáng. Nguyên nhân vật lý nào làm tia nước ở độ sâu h₃ bắn ra mạnh và vươn xa nhất?',
    options: [
      'Áp suất thủy tĩnh tăng tuyến tính theo độ sâu (p = p₀ + ρgh), tại h₃ áp suất lớn nhất',
      'Khối lượng riêng của nước ở đáy bình lớn gấp 3 lần trên mặt thoáng',
      'Áp suất khí quyển bên ngoài lỗ h₃ nhỏ hơn lỗ h₁',
      'Gia tốc trọng trường g chỉ tác dụng lên lớp nước dưới đáy',
    ],
    correctOptionIndex: 0,
    explanation:
      'Càng xuống sâu dưới mặt thoáng (h càng lớn), cột chất lỏng đè lên càng cao làm áp suất p = p₀ + ρgh tăng, đẩy tia nước phun mạnh hơn.',
    relatedFormulaLatex: 'p = p_0 + \\rho \\cdot g \\cdot h',
  },
];

// DẠNG 4: DỰ ĐOÁN KẾT QUẢ THÍ NGHIỆM (10 CÂU)
export const QUIZ_PREDICTION_QUESTIONS: QuizQuestion[] = [
  {
    id: 'pred-01',
    chapterId: 'chuong-1',
    simulationId: 'bai-3-sai-so',
    type: 'prediction',
    typeLabel: 'Dự đoán kết quả thí nghiệm',
    question:
      'Khi đo cùng một thanh kim loại, nếu học sinh đổi từ thước gỗ chia vạch tới xăng-ti-mét (ĐCNN = 10 mm) sang thước thép chia vạch tới mi-li-mét (ĐCNN = 1 mm) thì kết quả xử lý sai số sẽ thay đổi như thế nào?',
    options: [
      'Sai số dụng cụ ΔA_dc giảm đi 10 lần, giúp giảm sai số tỉ đối của phép đo',
      'Sai số dụng cụ ΔA_dc tăng lên 10 lần',
      'Giá trị chiều dài thực của thanh kim loại tăng gấp 10 lần',
      'Sai số dụng cụ giữ nguyên không thay đổi',
    ],
    correctOptionIndex: 0,
    explanation:
      'Sai số dụng cụ tỉ lệ với độ chia nhỏ nhất (ĐCNN). Giảm ĐCNN từ 10 mm xuống 1 mm làm ΔA_dc giảm 10 lần.',
    relatedFormulaLatex: '\\Delta A = \\Delta \\bar{A} + \\Delta A_{dc}',
  },
  {
    id: 'pred-02',
    chapterId: 'chuong-2',
    simulationId: 'bai-6-do-toc-do',
    type: 'prediction',
    typeLabel: 'Dự đoán kết quả thí nghiệm',
    question:
      'Đặt máng trượt hơi nghiêng để xe lăn chuyển động nhanh dần từ cổng quang điện E xuống cổng quang điện F. Dùng cùng tấm chắn sáng Δs trên xe, đồng hồ hiện số sẽ ghi nhận kết quả nào?',
    options: [
      'Thời gian chắn tia tại cổng F ngắn hơn tại cổng E (Δt_F < Δt_E)',
      'Thời gian chắn tia tại hai cổng bằng hệt nhau (Δt_F = Δt_E)',
      'Thời gian chắn tia tại cổng F dài hơn tại cổng E (Δt_F > Δt_E)',
      'Tốc độ tức thời tại cổng F nhỏ hơn tốc độ trung bình giữa hai cổng',
    ],
    correctOptionIndex: 0,
    explanation:
      'Do xe tăng tốc nên tốc độ tại cổng F lớn hơn cổng E (v_F > v_E). Từ v = Δs / Δt suy ra thời gian chắn cổng F ngắn hơn (Δt_F < Δt_E).',
    relatedFormulaLatex: 'v = \\frac{\\Delta s}{\\Delta t}',
  },
  {
    id: 'pred-03',
    chapterId: 'chuong-2',
    simulationId: 'bai-10-roi-tu-do',
    type: 'prediction',
    typeLabel: 'Dự đoán kết quả thí nghiệm',
    question:
      'Trong ống Newton đã hút hết không khí, nếu thay viên bi chì bằng viên bi nhôm nhẹ hơn 4 lần rồi thả đồng thời cùng chiếc lông chim từ đỉnh ống cao 1,5 m thì hiện tượng gì xảy ra?',
    options: [
      'Viên bi nhôm và chiếc lông chim vẫn rơi ngang nhau và chạm đáy ống cùng một lúc',
      'Viên bi nhôm rơi chậm hơn viên bi chì 2 lần nên chạm đáy sau lông chim',
      'Viên bi nhôm chạm đáy sớm hơn chiếc lông chim 4 lần',
      'Cả hai vật lơ lửng giữa ống không rơi xuống',
    ],
    correctOptionIndex: 0,
    explanation:
      'Trong chân không, gia tốc rơi tự do g hoàn toàn không phụ thuộc khối lượng hay chất liệu vật, mọi vật thả cùng lúc từ cùng độ cao đều chạm đáy đồng thời.',
    relatedFormulaLatex: 'h = \\frac{1}{2} g t^2',
  },
  {
    id: 'pred-04',
    chapterId: 'chuong-2',
    simulationId: 'bai-12-chuyen-dong-nem',
    type: 'prediction',
    typeLabel: 'Dự đoán kết quả thí nghiệm',
    question:
      'Trên bộ thí nghiệm ném ngang ở độ cao h cố định, búa gõ thả bi A rơi tự do đồng thời đẩy bi B bay ngang với vận tốc v₀. Nếu gõ mạnh hơn để vận tốc đầu của bi B tăng gấp đôi (2v₀) thì:',
    options: [
      'Hai bi A và B vẫn chạm sàn cùng một lúc, còn tầm bay xa của bi B tăng gấp đôi',
      'Bi B bay lâu gấp đôi nên chạm sàn muộn hơn bi A',
      'Bi B bay nhanh hơn nên chạm sàn sớm hơn bi A một nửa thời gian',
      'Tầm bay xa của bi B tăng gấp 4 lần',
    ],
    correctOptionIndex: 0,
    explanation:
      'Chuyển động rơi theo phương thẳng đứng độc lập với phương ngang nên t = √(2h/g) không đổi; còn tầm xa L = v₀·t tăng tỉ lệ thuận với v₀.',
    relatedFormulaLatex: 't = \\sqrt{\\frac{2h}{g}} \\quad ; \\quad L = v_0 \\sqrt{\\frac{2h}{g}}',
  },
  {
    id: 'pred-05',
    chapterId: 'chuong-3',
    simulationId: 'bai-14-dinh-luat-1-newton',
    type: 'prediction',
    typeLabel: 'Dự đoán kết quả thí nghiệm',
    question:
      'Trong mô phỏng máng nghiêng đôi Galilei ở chế độ lý tưởng (bỏ qua mọi ma sát), khi ta hạ góc nghiêng của máng thứ hai xuống đúng 0° (nằm ngang hoàn toàn) rồi thả viên bi từ máng thứ nhất thì sau khi xuống tới máng ngang, viên bi sẽ:',
    options: [
      'Trượt thẳng đều mãi mãi với vận tốc không đổi trên máng ngang',
      'Dừng lại ngay tại chân máng thứ nhất',
      'Tăng tốc nhanh dần đều vô hạn trên máng ngang',
      'Tự động quay ngược trở lại đỉnh máng thứ nhất',
    ],
    correctOptionIndex: 0,
    explanation:
      'Trên máng ngang không ma sát, trọng lực cân bằng với phản lực (F⃗_hl = 0⃗) nên theo Định luật 1 Newton viên bi giữ nguyên vận tốc thẳng đều mãi mãi.',
    relatedFormulaLatex: '\\vec{F}_{hl} = \\vec{0} \\implies \\vec{v} = \\text{const}',
  },
  {
    id: 'pred-06',
    chapterId: 'chuong-3',
    simulationId: 'bai-16-dinh-luat-3-newton',
    type: 'prediction',
    typeLabel: 'Dự đoán kết quả thí nghiệm',
    question:
      'Đặt xe A (khối lượng 4 kg) và xe B (khối lượng 1 kg) ép sát một lò xo nén ở giữa trên đệm khí ngang. Khi nhả chốt cho lò xo bung ra đẩy hai xe, kết quả đo nào sau đây xảy ra?',
    options: [
      'Hai lực kế gắn đầu hai xe chỉ độ lớn lực bằng nhau, nhưng xe B thu được gia tốc gấp 4 lần xe A',
      'Lực kế trên xe B chỉ số lớn gấp 4 lần lực kế trên xe A',
      'Lực kế trên xe A chỉ số lớn gấp 4 lần lực kế trên xe B',
      'Hai xe bật ra hai phía với cùng một tốc độ như nhau',
    ],
    correctOptionIndex: 0,
    explanation:
      'Theo Định luật 3 Newton |F⃗_AB| = |F⃗_BA| = F. Theo Định luật 2 Newton a = F/m nên xe B nhẹ hơn 4 lần sẽ có gia tốc lớn gấp 4 lần.',
    relatedFormulaLatex: '\\vec{F}_{AB} = -\\vec{F}_{BA} \\quad ; \\quad a = \\frac{F}{m}',
  },
  {
    id: 'pred-07',
    chapterId: 'chuong-3',
    simulationId: 'bai-18-luc-ma-sat',
    type: 'prediction',
    typeLabel: 'Dự đoán kết quả thí nghiệm',
    question:
      'Một khối gỗ trên bàn ngang có ngưỡng ma sát nghỉ cực đại là 5,0 N và lực ma sát trượt là 4,0 N. Nếu móc lực kế kéo ngang khối gỗ với lực không đổi F_k = 3,5 N thì hiện tượng gì xảy ra?',
    options: [
      'Khối gỗ vẫn đứng yên và lực ma sát nghỉ xuất hiện có độ lớn đúng bằng 3,5 N',
      'Khối gỗ bị đẩy lùi ngược lại vì lực ma sát trượt 4,0 N lớn hơn 3,5 N',
      'Khối gỗ bắt đầu trượt đều với lực ma sát 4,0 N',
      'Khối gỗ đứng yên và lực ma sát bằng 0 N',
    ],
    correctOptionIndex: 0,
    explanation:
      'Vì F_k = 3,5 N < F_msn max (5,0 N) nên vật chưa thể trượt; lực ma sát nghỉ tự điều chỉnh bằng đúng ngoại lực kéo 3,5 N để cân bằng.',
    relatedFormulaLatex: 'F_{mst} = \\mu_t \\cdot N \\quad (\\text{khi đã trượt})',
  },
  {
    id: 'pred-08',
    chapterId: 'chuong-5',
    simulationId: 'bai-29-30-bao-toan-dong-luong',
    type: 'prediction',
    typeLabel: 'Dự đoán kết quả thí nghiệm',
    question:
      'Trên đệm khí nằm ngang, cho xe 1 (khối lượng m = 1,5 kg, vận tốc +2 m/s) đến va chạm ĐÀN HỒI trực diện vào xe 2 có CÙNG khối lượng (1,5 kg) đang đứng yên. Dự đoán chuyển động hai xe ngay sau va chạm:',
    options: [
      'Xe 1 dừng lại hẳn (0 m/s), còn xe 2 bật đi về phía trước với vận tốc +2 m/s',
      'Hai xe dính chặt nhau cùng đi với vận tốc +1 m/s',
      'Xe 1 bật ngược lại với −2 m/s, xe 2 vẫn đứng yên',
      'Cả hai xe cùng tiến về trước với vận tốc +2 m/s',
    ],
    correctOptionIndex: 0,
    explanation:
      'Trong va chạm đàn hồi xuyên tâm giữa hai vật có khối lượng bằng nhau, hai vật trao đổi vận tốc cho nhau (bảo toàn đồng thời động lượng và động năng).',
    relatedFormulaLatex: "m_1 \\vec{v}_1 + m_2 \\vec{v}_2 = m_1 \\vec{v}'_1 + m_2 \\vec{v}'_2",
  },
  {
    id: 'pred-09',
    chapterId: 'chuong-6',
    simulationId: 'bai-32-luc-huong-tam',
    type: 'prediction',
    typeLabel: 'Dự đoán kết quả thí nghiệm',
    question:
      'Một vật nhỏ đang quay tròn đều trên mặt bàn ngang trơn nhẵn nhờ sợi dây nối vào trụ tâm O. Nếu đúng lúc vật đi qua điểm M thì sợi dây bất ngờ bị đứt (mất lực hướng tâm), vật sẽ chuyển động tiếp theo quỹ đạo nào trên mặt bàn?',
    options: [
      'Trượt thẳng đều theo phương tiếp tuyến với đường tròn tại điểm M',
      'Văng thẳng dọc theo đường kéo dài của bán kính OM ra xa tâm',
      'Tiếp tục đi thêm một vòng tròn nữa rồi mới dừng lại',
      'Lao thẳng vào tâm quay O',
    ],
    correctOptionIndex: 0,
    explanation:
      'Khi dây đứt, hợp lực trên mặt bàn ngang nhẵn bằng 0⃗; theo quán tính (Định luật 1 Newton), vật giữ nguyên vectơ vận tốc tức thời tại M vốn có phương tiếp tuyến!',
    relatedFormulaLatex: 'F_{ht} = \\frac{m v^2}{r}',
  },
  {
    id: 'pred-10',
    chapterId: 'chuong-7',
    simulationId: 'bai-34-ap-suat-chat-long',
    type: 'prediction',
    typeLabel: 'Dự đoán kết quả thí nghiệm',
    question:
      'Rót cùng một loại nước màu vào nhánh trái của bình thông nhau hình chữ U (hai nhánh đều hở ra khí quyển, tiết diện nhánh phải rộng gấp đôi nhánh trái). Khi nước đã đứng yên cân bằng thì:',
    options: [
      'Mặt thoáng của nước ở cả hai nhánh nằm trên cùng một mặt phẳng ngang (độ cao bằng nhau)',
      'Nhánh trái hẹp hơn nên cột nước dâng cao gấp đôi nhánh phải',
      'Nhánh phải rộng hơn nên cột nước dâng cao gấp đôi nhánh trái',
      'Toàn bộ nước dồn hết sang nhánh rộng hơn',
    ],
    correctOptionIndex: 0,
    explanation:
      'Áp suất thủy tĩnh p = p₀ + ρgh chỉ phụ thuộc độ sâu h và khối lượng riêng ρ, không phụ thuộc tiết diện ống; nên bình thông nhau chứa một chất lỏng đứng yên luôn có mặt thoáng ngang nhau.',
    relatedFormulaLatex: 'p = p_0 + \\rho \\cdot g \\cdot h',
  },
];
