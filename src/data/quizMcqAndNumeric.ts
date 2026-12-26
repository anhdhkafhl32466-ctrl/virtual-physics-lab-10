import { QuizQuestion } from '../types/physics';

// DẠNG 1: TRẮC NGHIỆM 4 ĐÁP ÁN (10 CÂU)
export const QUIZ_MCQ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'mcq-01',
    chapterId: 'chuong-1',
    simulationId: 'bai-3-sai-so',
    type: 'mcq',
    typeLabel: 'Trắc nghiệm 4 đáp án',
    question:
      'Trong công thức tính sai số tuyệt đối của phép đo trực tiếp ΔA = ΔĀ + ΔA_dc, biện pháp nào giúp giảm thiểu hiệu quả thành phần sai số ngẫu nhiên trung bình ΔĀ?',
    options: [
      'Thực hiện đo cẩn thận lặp lại nhiều lần rồi tính giá trị trung bình',
      'Chỉ thực hiện duy nhất 1 lần đo thật nhanh',
      'Đổi đơn vị kết quả từ mét sang mi-li-mét',
      'Cộng thêm một hằng số cố định vào mọi lần đo',
    ],
    correctOptionIndex: 0,
    explanation:
      'Sai số ngẫu nhiên làm kết quả lệch về hai phía một cách không có quy luật; đo lặp lại nhiều lần giúp giá trị trung bình Ā ổn định và giảm ảnh hưởng của nhiễu ngẫu nhiên.',
    relatedFormulaLatex: '\\bar{A} = \\frac{A_1 + A_2 + \\dots + A_n}{n}',
  },
  {
    id: 'mcq-02',
    chapterId: 'chuong-1',
    simulationId: 'bai-3-sai-so',
    type: 'mcq',
    typeLabel: 'Trắc nghiệm 4 đáp án',
    question:
      'Khi so sánh mức độ chính xác của hai phép đo các đại lượng khác nhau, người ta căn cứ vào đại lượng nào sau đây?',
    options: [
      'Sai số tỉ đối δA (δA càng nhỏ thì phép đo càng chính xác)',
      'Giá trị trung bình Ā (Ā càng lớn thì càng kém chính xác)',
      'Chỉ riêng giá trị của lần đo cuối cùng A_n',
      'Đơn vị đo được sử dụng trong bảng số liệu',
    ],
    correctOptionIndex: 0,
    explanation:
      'Sai số tỉ đối δA = (ΔA / Ā) × 100% cho biết tỉ lệ phần trăm sai số so với giá trị trung bình; phép đo nào có δA nhỏ hơn thì chính xác hơn.',
    relatedFormulaLatex: '\\delta A = \\frac{\\Delta A}{\\bar{A}} \\times 100\\%',
  },
  {
    id: 'mcq-03',
    chapterId: 'chuong-2',
    simulationId: 'bai-6-do-toc-do',
    type: 'mcq',
    typeLabel: 'Trắc nghiệm 4 đáp án',
    question:
      'Trong thí nghiệm đo tốc độ của xe lăn bằng cổng quang điện, việc đo thời gian rất ngắn Δt khi tấm chắn sáng hẹp (bề rộng Δs) đi qua MỘT cổng quang điện nhằm xác định đại lượng nào?',
    options: [
      'Tốc độ tức thời của xe lăn tại vị trí đặt cổng quang điện đó',
      'Tốc độ trung bình của xe trên toàn bộ chiều dài máng trượt',
      'Khối lượng tổng cộng của xe lăn và tấm chắn sáng',
      'Hệ số ma sát trượt giữa bánh xe và máng nhôm',
    ],
    correctOptionIndex: 0,
    explanation:
      'Vì tấm chắn sáng có bề rộng Δs nhỏ nên thời gian chắn tia Δt rất ngắn, thương số v = Δs / Δt biểu thị tốc độ tức thời của xe ngay tại cổng.',
    relatedFormulaLatex: 'v = \\frac{\\Delta s}{\\Delta t}',
  },
  {
    id: 'mcq-04',
    chapterId: 'chuong-2',
    simulationId: 'bai-9-bien-doi-deu',
    type: 'mcq',
    typeLabel: 'Trắc nghiệm 4 đáp án',
    question:
      'Trong chuyển động thẳng biến đổi đều dọc theo trục Ox, dấu hiệu nào cho biết vật đang chuyển động thẳng CHẬM DẦN ĐỀU?',
    options: [
      'Vectơ gia tốc a⃗ cùng phương nhưng ngược chiều với vectơ vận tốc v⃗ (tích a·v < 0)',
      'Vectơ gia tốc a⃗ cùng phương và cùng chiều với vectơ vận tốc v⃗ (tích a·v > 0)',
      'Gia tốc a bắt buộc phải luôn mang dấu âm trong mọi hệ trục tọa độ',
      'Vận tốc tức thời v của vật giữ nguyên độ lớn không đổi theo thời gian',
    ],
    correctOptionIndex: 0,
    explanation:
      'Dấu của a phụ thuộc chiều trục tọa độ được chọn; bản chất vật lý của chuyển động chậm dần đều là a⃗ ngược chiều với v⃗ (nên a và v trái dấu: a·v < 0).',
    relatedFormulaLatex: 'v = v_0 + a \\cdot t',
  },
  {
    id: 'mcq-05',
    chapterId: 'chuong-3',
    simulationId: 'bai-14-dinh-luat-1-newton',
    type: 'mcq',
    typeLabel: 'Trắc nghiệm 4 đáp án',
    question:
      'Theo Định luật 1 Newton, nếu hợp lực của tất cả các lực tác dụng lên một vật bằng 0⃗ (F⃗_hl = 0⃗) thì trạng thái chuyển động của vật sẽ như thế nào?',
    options: [
      'Vật đang đứng yên sẽ tiếp tục đứng yên; vật đang chuyển động sẽ chuyển động thẳng đều',
      'Vật luôn dừng lại ngay lập tức dù trước đó đang có vận tốc khác 0',
      'Vật bắt buộc phải chuyển động nhanh dần đều theo hướng cũ',
      'Vật chuyển sang quỹ đạo tròn đều với tốc độ góc tăng dần',
    ],
    correctOptionIndex: 0,
    explanation:
      'Lực không phải nguyên nhân duy trì chuyển động. Khi F⃗_hl = 0⃗ thì vectơ vận tốc bảo toàn v⃗ = const (gồm đứng yên v = 0 hoặc chuyển động thẳng đều).',
    relatedFormulaLatex: '\\vec{F}_{hl} = \\vec{0} \\implies \\vec{v} = \\text{const}',
  },
  {
    id: 'mcq-06',
    chapterId: 'chuong-3',
    simulationId: 'bai-15-dinh-luat-2-newton',
    type: 'mcq',
    typeLabel: 'Trắc nghiệm 4 đáp án',
    question:
      'Theo Định luật 2 Newton, vectơ gia tốc a⃗ mà vật thu được luôn có hướng như thế nào so với vectơ hợp lực F⃗ tác dụng lên vật?',
    options: [
      'Luôn cùng phương, cùng chiều với hợp lực F⃗',
      'Luôn cùng phương nhưng ngược chiều với hợp lực F⃗',
      'Luôn vuông góc với giá của hợp lực F⃗',
      'Luôn cùng chiều với vectơ vận tốc tức thời v⃗ trong mọi trường hợp',
    ],
    correctOptionIndex: 0,
    explanation:
      'Do khối lượng m > 0 là đại lượng vô hướng dương nên từ a⃗ = F⃗ / m suy ra a⃗ luôn cùng phương, cùng chiều với hợp lực F⃗.',
    relatedFormulaLatex: '\\vec{a} = \\frac{\\vec{F}}{m}',
  },
  {
    id: 'mcq-07',
    chapterId: 'chuong-3',
    simulationId: 'bai-16-dinh-luat-3-newton',
    type: 'mcq',
    typeLabel: 'Trắc nghiệm 4 đáp án',
    question:
      'Vì sao cặp lực tương tác F⃗_AB và F⃗_BA trong Định luật 3 Newton có cùng giá, cùng độ lớn và ngược chiều nhưng lại KHÔNG triệt tiêu lẫn nhau?',
    options: [
      'Vì hai lực này có điểm đặt nằm trên hai vật khác nhau (một lực đặt lên B, một lực đặt lên A)',
      'Vì hai lực này xuất hiện ở hai thời điểm hoàn toàn lệch nhau',
      'Vì chỉ có vật có khối lượng lớn hơn mới thực sự sinh ra lực',
      'Vì độ lớn của chúng chỉ bằng nhau khi hai vật đứng yên',
    ],
    correctOptionIndex: 0,
    explanation:
      'Hai lực cân bằng phải cùng tác dụng vào MỘT vật; còn cặp lực trực đối F⃗_AB = −F⃗_BA đặt lên HAI vật riêng biệt A và B nên gây tác dụng riêng lên từng vật.',
    relatedFormulaLatex: '\\vec{F}_{AB} = -\\vec{F}_{BA}',
  },
  {
    id: 'mcq-08',
    chapterId: 'chuong-4',
    simulationId: 'bai-26-bao-toan-co-nang',
    type: 'mcq',
    typeLabel: 'Trắc nghiệm 4 đáp án',
    question:
      'Định luật bảo toàn cơ năng W = ½mv² + mgh = const đối với con lắc đơn dao động trong trọng trường được nghiệm đúng trong điều kiện nào?',
    options: [
      'Bỏ qua lực cản không khí và ma sát tại trục treo (các lực không phải lực thế không sinh công)',
      'Con lắc dao động trong thùng chứa dầu nhớt có lực cản lớn',
      'Có thêm ngoại lực kéo đẩy liên tục cùng chiều chuyển động ở mỗi chu kỳ',
      'Chỉ đúng tại duy nhất một điểm thấp nhất trên quỹ đạo',
    ],
    correctOptionIndex: 0,
    explanation:
      'Khi bỏ qua ma sát và lực cản (còn lực căng dây luôn vuông góc vận tốc nên không sinh công), cơ năng W = W_đ + W_t được bảo toàn ở mọi vị trí.',
    relatedFormulaLatex: 'W = \\frac{1}{2} m v^2 + m g h = \\text{const}',
  },
  {
    id: 'mcq-09',
    chapterId: 'chuong-5',
    simulationId: 'bai-29-30-bao-toan-dong-luong',
    type: 'mcq',
    typeLabel: 'Trắc nghiệm 4 đáp án',
    question:
      'Phát biểu nào sau đây là ĐÚNG khi nói về động lượng p⃗ = m·v⃗ của một vật đang chuyển động?',
    options: [
      'Động lượng là đại lượng vectơ luôn cùng hướng với vectơ vận tốc v⃗, có đơn vị kg·m/s',
      'Động lượng là đại lượng vô hướng luôn dương giống như động năng',
      'Động lượng luôn cùng hướng với gia tốc trọng trường g⃗',
      'Động lượng không phụ thuộc vào khối lượng m của vật',
    ],
    correctOptionIndex: 0,
    explanation:
      'Vì m > 0 nên vectơ p⃗ = m·v⃗ luôn cùng phương, cùng chiều với vectơ vận tốc v⃗ và có đơn vị chuẩn SI là kg·m/s.',
    relatedFormulaLatex: '\\vec{p} = m \\cdot \\vec{v}',
  },
  {
    id: 'mcq-10',
    chapterId: 'chuong-7',
    simulationId: 'bai-33-bien-dang-lo-xo',
    type: 'mcq',
    typeLabel: 'Trắc nghiệm 4 đáp án',
    question:
      'Theo Định luật Hooke, trong giới hạn đàn hồi của một lò xo có độ cứng k, độ lớn lực đàn hồi xuất hiện ở lò xo có đặc điểm nào?',
    options: [
      'Tỉ lệ thuận với độ biến dạng |Δl| và có chiều ngược với chiều biến dạng của lò xo',
      'Tỉ lệ nghịch với độ biến dạng |Δl| của lò xo',
      'Tỉ lệ thuận với bình phương chiều dài tự nhiên l₀ của lò xo',
      'Luôn hướng cùng chiều với ngoại lực làm dãn lò xo',
    ],
    correctOptionIndex: 0,
    explanation:
      'Trong giới hạn đàn hồi, F_đh = k·|Δl| và lực đàn hồi luôn có xu hướng khôi phục lò xo về chiều dài tự nhiên ban đầu.',
    relatedFormulaLatex: 'F_{\\text{đh}} = k \\cdot |\\Delta l|',
  },
];

// DẠNG 2: ĐIỀN KẾT QUẢ TÍNH TOÁN (10 CÂU)
export const QUIZ_NUMERIC_QUESTIONS: QuizQuestion[] = [
  {
    id: 'num-01',
    chapterId: 'chuong-1',
    simulationId: 'bai-3-sai-so',
    type: 'numeric',
    typeLabel: 'Điền kết quả tính toán',
    question:
      'Một học sinh đo chiều dài thanh nhôm và ghi kết quả L = 250 ± 5 (mm). Sai số tỉ đối δL của phép đo này bằng bao nhiêu phần trăm (%)?',
    correctNumeric: 2,
    numericTolerance: 0.05,
    numericUnit: '%',
    explanation: 'Áp dụng công thức δL = (ΔL / L̄) × 100% = (5 / 250) × 100% = 2%.',
    relatedFormulaLatex: '\\delta A = \\frac{\\Delta A}{\\bar{A}} \\times 100\\%',
  },
  {
    id: 'num-02',
    chapterId: 'chuong-2',
    simulationId: 'bai-6-do-toc-do',
    type: 'numeric',
    typeLabel: 'Điền kết quả tính toán',
    question:
      'Hai cổng quang điện trên máng trượt đặt cách nhau quãng đường s = 0,72 m. Đồng hồ hiện số ghi thời gian xe đi từ cổng E đến cổng F là t = 0,90 s. Tốc độ trung bình v_tb của xe bằng bao nhiêu m/s?',
    correctNumeric: 0.8,
    numericTolerance: 0.02,
    numericUnit: 'm/s',
    explanation: 'Tốc độ trung bình v_tb = s / t = 0,72 / 0,90 = 0,8 m/s.',
    relatedFormulaLatex: 'v_{tb} = \\frac{s}{t}',
  },
  {
    id: 'num-03',
    chapterId: 'chuong-2',
    simulationId: 'bai-10-roi-tu-do',
    type: 'numeric',
    typeLabel: 'Điền kết quả tính toán',
    question:
      'Một viên bi rơi tự do không vận tốc đầu tại nơi có gia tốc rơi tự do g = 9,8 m/s². Sau thời gian t = 2,5 s kể từ lúc thả, tốc độ v của viên bi đạt bao nhiêu m/s?',
    correctNumeric: 24.5,
    numericTolerance: 0.1,
    numericUnit: 'm/s',
    explanation: 'Áp dụng công thức vận tốc rơi tự do: v = g · t = 9,8 × 2,5 = 24,5 m/s.',
    relatedFormulaLatex: 'v = g \\cdot t',
  },
  {
    id: 'num-04',
    chapterId: 'chuong-2',
    simulationId: 'bai-11-do-gia-toc-roi',
    type: 'numeric',
    typeLabel: 'Điền kết quả tính toán',
    question:
      'Trong bài thực hành đo gia tốc rơi tự do, trụ thép rơi quãng đường s = 0,80 m qua cổng quang điện hết thời gian t = 0,404 s. Giá trị gia tốc g tính từ lần đo này bằng bao nhiêu m/s² (làm tròn 1 chữ số thập phân)?',
    correctNumeric: 9.8,
    numericTolerance: 0.15,
    numericUnit: 'm/s²',
    explanation: 'g = 2s / t² = (2 × 0,80) / (0,404)² = 1,60 / 0,163216 ≈ 9,80 m/s².',
    relatedFormulaLatex: 'g = \\frac{2s}{t^2}',
  },
  {
    id: 'num-05',
    chapterId: 'chuong-3',
    simulationId: 'bai-13-22-tong-hop-luc',
    type: 'numeric',
    typeLabel: 'Điền kết quả tính toán',
    question:
      'Hai lực song song cùng chiều có độ lớn F₁ = 9 N và F₂ = 15 N cùng tác dụng lên một thanh cứng. Độ lớn hợp lực F của hai lực này bằng bao nhiêu Newton?',
    correctNumeric: 24,
    numericTolerance: 0.05,
    numericUnit: 'N',
    explanation: 'Với hai lực song song cùng chiều, độ lớn hợp lực bằng tổng hai lực: F = F₁ + F₂ = 9 + 15 = 24 N.',
    relatedFormulaLatex: 'F = F_1 + F_2',
  },
  {
    id: 'num-06',
    chapterId: 'chuong-3',
    simulationId: 'bai-15-dinh-luat-2-newton',
    type: 'numeric',
    typeLabel: 'Điền kết quả tính toán',
    question:
      'Trên đệm khí nằm ngang không ma sát, tác dụng hợp lực kéo không đổi F = 4,5 N lên xe lăn có khối lượng m = 1,5 kg. Độ lớn gia tốc a của xe bằng bao nhiêu m/s²?',
    correctNumeric: 3,
    numericTolerance: 0.05,
    numericUnit: 'm/s²',
    explanation: 'Theo Định luật 2 Newton: a = F / m = 4,5 / 1,5 = 3 m/s².',
    relatedFormulaLatex: '\\vec{a} = \\frac{\\vec{F}}{m}',
  },
  {
    id: 'num-07',
    chapterId: 'chuong-3',
    simulationId: 'bai-18-luc-ma-sat',
    type: 'numeric',
    typeLabel: 'Điền kết quả tính toán',
    question:
      'Một khối gỗ đè lên mặt bàn nằm ngang một áp lực pháp tuyến N = 30 N. Biết hệ số ma sát trượt giữa gỗ và mặt bàn là μ_t = 0,20. Khi khối gỗ trượt, độ lớn lực ma sát trượt F_mst bằng bao nhiêu Newton?',
    correctNumeric: 6,
    numericTolerance: 0.05,
    numericUnit: 'N',
    explanation: 'F_mst = μ_t · N = 0,20 × 30 = 6 N.',
    relatedFormulaLatex: 'F_{mst} = \\mu_t \\cdot N',
  },
  {
    id: 'num-08',
    chapterId: 'chuong-5',
    simulationId: 'bai-29-30-bao-toan-dong-luong',
    type: 'numeric',
    typeLabel: 'Điền kết quả tính toán',
    question:
      'Hai xe lăn chuyển động NGƯỢC CHIỀU trên đệm khí đến va chạm mềm dính vào nhau: xe 1 (m₁ = 2 kg, v₁ = +4 m/s) và xe 2 (m₂ = 2 kg, v₂ = −2 m/s). Vận tốc chung sau va chạm bằng bao nhiêu m/s (lấy chiều dương theo v₁)?',
    correctNumeric: 1,
    numericTolerance: 0.05,
    numericUnit: 'm/s',
    explanation:
      "Tổng động lượng đại số trước va chạm: p = 2·(+4) + 2·(−2) = +4 kg·m/s. Sau va chạm mềm: (2 + 2)·v' = +4 ⇒ v' = 1 m/s.",
    relatedFormulaLatex: "m_1 \\vec{v}_1 + m_2 \\vec{v}_2 = (m_1 + m_2)\\vec{v}'",
  },
  {
    id: 'num-09',
    chapterId: 'chuong-6',
    simulationId: 'bai-32-luc-huong-tam',
    type: 'numeric',
    typeLabel: 'Điền kết quả tính toán',
    question:
      'Một vật nhỏ khối lượng m = 0,4 kg quay tròn đều trên bàn ngang nhẵn với bán kính quỹ đạo r = 0,5 m và tốc độ góc ω = 5 rad/s. Độ lớn lực hướng tâm F_ht bằng bao nhiêu Newton?',
    correctNumeric: 5,
    numericTolerance: 0.05,
    numericUnit: 'N',
    explanation: 'F_ht = m · ω² · r = 0,4 × 5² × 0,5 = 0,4 × 25 × 0,5 = 5 N.',
    relatedFormulaLatex: 'F_{ht} = m \\cdot \\omega^2 \\cdot r',
  },
  {
    id: 'num-10',
    chapterId: 'chuong-7',
    simulationId: 'bai-34-ap-suat-chat-long',
    type: 'numeric',
    typeLabel: 'Điền kết quả tính toán',
    question:
      'Một lượng dầu thực vật có khối lượng m = 1,6 kg chiếm thể tích V = 0,002 m³. Khối lượng riêng ρ của loại dầu này bằng bao nhiêu kg/m³?',
    correctNumeric: 800,
    numericTolerance: 1,
    numericUnit: 'kg/m³',
    explanation: 'Áp dụng công thức khối lượng riêng: ρ = m / V = 1,6 / 0,002 = 800 kg/m³.',
    relatedFormulaLatex: '\\rho = \\frac{m}{V}',
  },
];
