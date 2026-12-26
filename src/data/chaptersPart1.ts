import { ChapterItem } from '../types/physics';

export const CHAPTERS_PART_1: ChapterItem[] = [
  {
    id: 'chuong-1',
    roman: 'Chương I',
    title: 'Mở đầu',
    subtitle: 'Phương pháp thực nghiệm, an toàn phòng lab và xử lý sai số phép đo',
    accentColor: 'from-cyan-500 to-blue-600',
    iconName: 'Ruler',
    totalLessonsCount: 3,
    simulationsCount: 1,
    lessons: [
      {
        id: 'bai-1',
        code: 'Bài 1',
        title: 'Nhập môn Vật lý học',
        chapterId: 'chuong-1',
        hasSimulation: false,
        theory: {
          phenomenon:
            'Các quy luật tự nhiên từ chuyển động cơ học đến điện từ và vũ trụ đều được khám phá qua quan sát và thực nghiệm định lượng.',
          essence:
            'Phương pháp thực nghiệm gồm: quan sát hiện tượng, đặt giả thuyết, thiết kế thí nghiệm kiểm chứng và khái quát thành quy luật.',
          sgkNote:
            'Bài học khái niệm mở đầu — không có mô phỏng thí nghiệm định lượng riêng trong tài liệu nguồn.',
        },
        formulas: [],
        miniQuestions: [],
      },
      {
        id: 'bai-2',
        code: 'Bài 2',
        title: 'An toàn trong phòng thực hành',
        chapterId: 'chuong-1',
        hasSimulation: false,
        theory: {
          phenomenon:
            'Thiết bị điện, nguồn nhiệt, dụng cụ thủy tinh và quang học đòi hỏi quy trình thao tác chuẩn xác.',
          essence:
            'Nhận diện biển cảnh báo, kiểm tra thiết bị trước khi cấp nguồn và giữ khu vực thao tác gọn gàng giúp phòng ngừa rủi ro.',
          sgkNote:
            'Bài học quy tắc an toàn — không có mô phỏng thí nghiệm định lượng riêng trong tài liệu nguồn.',
        },
        formulas: [],
        miniQuestions: [],
      },
      {
        id: 'bai-3',
        code: 'Bài 3',
        title: 'Thực hành tính sai số trong phép đo',
        chapterId: 'chuong-1',
        hasSimulation: true,
        simulationId: 'bai-3-sai-so',
        generalExperimentDocx:
          'Tiến hành đo lặp lại nhiều lần một đại lượng trực tiếp (chiều dài hoặc thời gian) nhằm tách biệt và đánh giá sai số ngẫu nhiên cùng sai số dụng cụ.',
        theory: {
          phenomenon:
            'Khi đo cùng một vật nhiều lần bằng thước hoặc đồng hồ bấm giờ, các lần đo thường lệch nhẹ nhau dù thao tác cẩn thận.',
          essence:
            'Không có phép đo thực nghiệm nào tuyệt đối chính xác. Kết quả đo cần biểu diễn bằng giá trị trung bình kèm khoảng không chắc chắn (sai số tuyệt đối) gồm cả độ lệch ngẫu nhiên qua các lần đo và giới hạn độ chia nhỏ nhất của dụng cụ.',
          idealAssumptions: [
            'Đã loại bỏ sai số hệ thống bằng cách hiệu chỉnh vạch số 0 trước khi đo.',
            'Sai số dụng cụ thường lấy bằng một nửa hoặc một độ chia nhỏ nhất tùy loại thiết bị.',
          ],
          quantities: [
            {
              symbolLatex: '\\bar{A}',
              name: 'Giá trị trung bình',
              unit: 'Đơn vị của A (mm, s...)',
              isVector: false,
              description: 'Trung bình cộng của n lần đo lặp lại.',
            },
            {
              symbolLatex: '\\Delta \\bar{A}',
              name: 'Sai số ngẫu nhiên trung bình',
              unit: 'Đơn vị của A',
              isVector: false,
              description: 'Trung bình cộng độ lệch tuyệt đối |Ā − Aᵢ| của từng lần đo.',
            },
            {
              symbolLatex: '\\Delta A_{dc}',
              name: 'Sai số dụng cụ',
              unit: 'Đơn vị của A',
              isVector: false,
              description: 'Phụ thuộc độ chia nhỏ nhất của thước đo hoặc đồng hồ hiện số.',
            },
            {
              symbolLatex: '\\delta A',
              name: 'Sai số tỉ đối',
              unit: '%',
              isVector: false,
              description: 'Tỉ số phần trăm giữa sai số tuyệt đối và giá trị trung bình; càng nhỏ phép đo càng chính xác.',
            },
          ],
        },
        formulas: [
          {
            id: 'f-b3-mean',
            chapterId: 'chuong-1',
            lessonId: 'bai-3',
            lessonTitle: 'Bài 3: Thực hành tính sai số trong phép đo',
            title: 'Giá trị trung bình và sai số phép đo trực tiếp',
            latex:
              '\\bar{A} = \\frac{A_1 + A_2 + \\dots + A_n}{n} \\quad ; \\quad \\Delta A = \\Delta \\bar{A} + \\Delta A_{dc}',
            rawDocxText: 'Ā = (A₁ + A₂ + ... + Aₙ)/n ; ΔA = ΔĀ + ΔA_dc',
            symbols: [
              { symbolLatex: 'A_1 \\dots A_n', meaning: 'Giá trị từng lần đo', unit: 'm, mm, s...', isVector: false },
              { symbolLatex: 'n', meaning: 'Số lần đo lặp lại', unit: 'lần', isVector: false },
              { symbolLatex: '\\Delta A', meaning: 'Sai số tuyệt đối của phép đo', unit: 'cùng đơn vị với A', isVector: false },
              { symbolLatex: '\\Delta A_{dc}', meaning: 'Sai số dụng cụ đo', unit: 'cùng đơn vị với A', isVector: false },
            ],
            conditions: 'Áp dụng cho phép đo trực tiếp nhiều lần cùng một đại lượng vật lý.',
            relationships:
              'Tăng số lần đo n giúp giá trị trung bình hội tụ ổn định hơn; dùng dụng cụ có độ chia nhỏ hơn làm giảm ΔA_dc.',
            realWorldExample:
              'Đo thời gian rơi của viên bi 5 lần bằng đồng hồ bấm giờ độ phân giải 0,01 s để ghi nhận kết quả chuẩn khoa học.',
            simulationId: 'bai-3-sai-so',
          },
          {
            id: 'f-b3-rel',
            chapterId: 'chuong-1',
            lessonId: 'bai-3',
            lessonTitle: 'Bài 3: Thực hành tính sai số trong phép đo',
            title: 'Biểu diễn kết quả đo và sai số tỉ đối',
            latex:
              'A = \\bar{A} \\pm \\Delta A \\quad ; \\quad \\delta A = \\frac{\\Delta A}{\\bar{A}} \\times 100\\%',
            rawDocxText: 'A = Ā ± ΔA ; δA = (ΔA / Ā) × 100%',
            symbols: [
              { symbolLatex: 'A', meaning: 'Kết quả phép đo ghi trong báo cáo', unit: 'cùng đơn vị Ā', isVector: false },
              { symbolLatex: '\\delta A', meaning: 'Sai số tỉ đối đánh giá mức chính xác', unit: '%', isVector: false },
            ],
            conditions: 'Giá trị trung bình Ā khác 0; chữ số có nghĩa của Ā làm tròn theo bậc của ΔA.',
            relationships: 'Với cùng một ΔA, đại lượng có giá trị trung bình Ā càng lớn thì sai số tỉ đối δA càng nhỏ.',
            realWorldExample:
              'Sai số 1 mm khi đo chiều dài bàn học 1200 mm chỉ là 0,083%, nhưng khi đo bề dày đồng xu 2 mm lại lên tới 50%.',
            simulationId: 'bai-3-sai-so',
          },
        ],
        miniQuestions: [
          {
            id: 'q-b3-1',
            chapterId: 'chuong-1',
            lessonId: 'bai-3',
            simulationId: 'bai-3-sai-so',
            type: 'mcq',
            typeLabel: 'Trắc nghiệm',
            question:
              'Đại lượng nào cho phép đánh giá trực tiếp mức độ chính xác cao hay thấp khi so sánh hai phép đo khác nhau?',
            options: [
              'Sai số tỉ đối δA',
              'Giá trị trung bình Ā',
              'Số lần thực hiện phép đo n',
              'Giá trị lần đo đầu tiên A₁',
            ],
            correctOptionIndex: 0,
            explanation:
              'Sai số tỉ đối δA = (ΔA / Ā) × 100% phản ánh tỉ lệ sai lệch so với độ lớn đại lượng đo; δA càng nhỏ thì phép đo càng chính xác.',
            relatedFormulaLatex: '\\delta A = \\frac{\\Delta A}{\\bar{A}} \\times 100\\%',
          },
        ],
      },
    ],
  },
  {
    id: 'chuong-2',
    roman: 'Chương II',
    title: 'Động học',
    subtitle: 'Tốc độ, vận tốc, gia tốc, rơi tự do và chuyển động ném ngang',
    accentColor: 'from-blue-600 to-indigo-500',
    iconName: 'Gauge',
    totalLessonsCount: 9,
    simulationsCount: 6,
    lessons: [
      {
        id: 'bai-4',
        code: 'Bài 4',
        title: 'Quãng đường và độ dịch chuyển',
        chapterId: 'chuong-2',
        hasSimulation: true,
        simulationId: 'bai-4-quang-duong-do-dich-chuyen',
        generalExperimentDocx:
          '[Mô phỏng trực quan bổ sung] Khảo sát chuyển động có đổi chiều trên trục tọa độ Ox và chuyển động 2 chiều Đông – Tây – Nam – Bắc để phân biệt trực quan quãng đường s và vectơ độ dịch chuyển d⃗.',
        theory: {
          phenomenon:
            'Một chiếc xe đi từ nhà đến trường cách 3 km rồi quay trở về đúng nhà: đồng hồ công-tơ-mét trên xe tăng thêm 6 km (quãng đường s = 6 km), nhưng vị trí cuối trùng vị trí đầu nên độ dịch chuyển bằng 0!',
          essence:
            'Quãng đường đi được (s) là đại lượng vô hướng không âm đo toàn bộ chiều dài vết quỹ đạo mà vật đã đi qua. Độ dịch chuyển (d⃗) là đại lượng vectơ nối thẳng từ vị trí đầu tới vị trí cuối, cho biết cả khoảng cách ngắn nhất lẫn hướng thay đổi vị trí.',
          idealAssumptions: [
            'Kích thước của xe rất nhỏ so với quãng đường khảo sát nên coi xe là một chất điểm.',
          ],
          quantities: [
            {
              symbolLatex: 's',
              name: 'Quãng đường đi được',
              unit: 'm',
              isVector: false,
              description: 'Luôn không âm (s ≥ 0) và chỉ tăng thêm chứ không bao giờ giảm khi vật tiếp tục chuyển động.',
            },
            {
              symbolLatex: '\\vec{d}',
              name: 'Vectơ độ dịch chuyển',
              unit: 'm',
              isVector: true,
              description: 'Vectơ nối gốc xuất phát tới vị trí cuối; hình chiếu đại số d = x₂ − x₁ có thể dương, âm hoặc bằng 0.',
            },
          ],
          sgkNote:
            'Nội dung mở rộng bổ sung: Thí nghiệm mô phỏng trực quan giúp học sinh phân biệt rõ đại lượng vô hướng s và đại lượng vectơ d⃗ (luôn có s ≥ |d⃗|).',
        },
        formulas: [
          {
            id: 'f-b4-disp',
            chapterId: 'chuong-2',
            lessonId: 'bai-4',
            lessonTitle: 'Bài 4: Quãng đường và độ dịch chuyển [Nội dung bổ sung]',
            title: 'Độ dịch chuyển trên trục thẳng và tổng hợp 2 độ dịch chuyển vuông góc [Nội dung bổ sung]',
            latex:
              'd = x_2 - x_1 \\quad ; \\quad |\\vec{d}| = \\sqrt{\\Delta x^2 + \\Delta y^2} \\quad ; \\quad s \\ge |\\vec{d}|',
            rawDocxText: '[Nội dung bổ sung] d = x₂ − x₁ ; |d⃗| = √(Δx² + Δy²) ; s ≥ |d⃗|',
            symbols: [
              { symbolLatex: 'x_1, x_2', meaning: 'Tọa độ vị trí đầu và vị trí cuối trên trục Ox', unit: 'm', isVector: false },
              { symbolLatex: 'd', meaning: 'Giá trị đại số độ dịch chuyển trên trục Ox', unit: 'm', isVector: true },
              { symbolLatex: 's', meaning: 'Tổng quãng đường thực tế vật đã đi', unit: 'm', isVector: false },
              { symbolLatex: '\\Delta x, \\Delta y', meaning: 'Hai độ dịch chuyển thành phần vuông góc (Đông-Tây, Bắc-Nam)', unit: 'm', isVector: true },
            ],
            conditions: 'Dấu bằng s = |d⃗| chỉ xảy ra khi vật chuyển động thẳng và không đổi chiều.',
            relationships: 'Khi vật đổi chiều hoặc đi theo đường gấp khúc/đường cong thì quãng đường s luôn lớn hơn độ lớn độ dịch chuyển |d⃗|.',
            realWorldExample: 'Bản đồ hàng không hiển thị khoảng cách đường chim bay giữa hai sân bay chính là độ lớn độ dịch chuyển |d⃗|, còn lộ trình đường bộ vòng vèo là quãng đường s.',
            simulationId: 'bai-4-quang-duong-do-dich-chuyen',
          },
        ],
        miniQuestions: [
          {
            id: 'q-b4-1',
            chapterId: 'chuong-2',
            lessonId: 'bai-4',
            lessonLabel: 'Bài 4: Quãng đường và độ dịch chuyển',
            simulationId: 'bai-4-quang-duong-do-dich-chuyen',
            type: 'numeric',
            typeLabel: 'Tính toán 2 chiều',
            question:
              'Một học sinh đi bộ 40 m về hướng Đông rồi rẽ vuông góc đi tiếp 30 m về hướng Bắc. Tổng quãng đường đi được là 70 m, còn độ lớn độ dịch chuyển |d⃗| của học sinh đó bằng bao nhiêu mét?',
            correctNumeric: 50,
            numericTolerance: 0.1,
            numericUnit: 'm',
            explanation: 'Hai chặng Đông và Bắc vuông góc nhau nên |d⃗| = √(40² + 30²) = √(1600 + 900) = 50 m.',
            relatedFormulaLatex: '|\\vec{d}| = \\sqrt{\\Delta x^2 + \\Delta y^2}',
          },
        ],
      },
      {
        id: 'bai-5',
        code: 'Bài 5',
        title: 'Khái niệm tốc độ và vận tốc',
        chapterId: 'chuong-2',
        hasSimulation: false,
        theory: {
          phenomenon: 'Đồng hồ tốc kế trên xe máy hiển thị độ nhanh chậm tức thời, còn GPS cho biết thêm hướng di chuyển.',
          essence: 'Tốc độ gắn với quãng đường (vô hướng), còn vận tốc gắn với độ dịch chuyển (vectơ có hướng).',
          sgkNote: 'Bài lý thuyết xây dựng khái niệm — thực hành đo trực tiếp tại Bài 6.',
        },
        formulas: [],
        miniQuestions: [],
      },
      {
        id: 'bai-6',
        code: 'Bài 6',
        title: 'Thực hành đo tốc độ của vật chuyển động',
        chapterId: 'chuong-2',
        hasSimulation: true,
        simulationId: 'bai-6-do-toc-do',
        generalExperimentDocx:
          'Sử dụng xe lăn trên máng trượt kết hợp cổng quang điện và đồng hồ hiện số để xác định tốc độ trung bình giữa hai cổng và tốc độ tức thời tại một cổng.',
        theory: {
          phenomenon:
            'Khi tấm chắn sáng gắn trên xe lăn đi qua chùm tia hồng ngoại của cổng quang điện, đồng hồ hiện số ghi lại khoảng thời gian chính xác tới hàng phần nghìn giây.',
          essence:
            'Đo khoảng cách lớn s giữa hai cổng chia cho thời gian đi giữa chúng cho tốc độ trung bình. Đo bề rộng rất hẹp Δs của tấm chắn sáng chia cho thời gian chắn tia Δt tại một cổng cho tốc độ tức thời tại vị trí đó.',
          idealAssumptions: [
            'Bề rộng tấm chắn sáng Δs đủ nhỏ để tốc độ xe gần như không đổi trong suốt khoảng thời gian Δt.',
          ],
          quantities: [
            { symbolLatex: 'v_{tb}', name: 'Tốc độ trung bình', unit: 'm/s', isVector: false, description: 'Thương số giữa quãng đường s và thời gian t đi giữa 2 cổng.' },
            { symbolLatex: 'v', name: 'Tốc độ tức thời', unit: 'm/s', isVector: false, description: 'Tốc độ trong khoảng thời gian rất ngắn Δt khi tấm chắn đi qua 1 cổng.' },
            { symbolLatex: 's, \\Delta s', name: 'Khoảng cách 2 cổng & bề rộng tấm chắn', unit: 'm', isVector: false, description: 'Các độ dài không gian đo trên thước gắn dọc máng.' },
          ],
        },
        formulas: [
          {
            id: 'f-b6-speed',
            chapterId: 'chuong-2',
            lessonId: 'bai-6',
            lessonTitle: 'Bài 6: Thực hành đo tốc độ của vật chuyển động',
            title: 'Tốc độ trung bình và tốc độ tức thời',
            latex: 'v_{tb} = \\frac{s}{t} \\quad ; \\quad v = \\frac{\\Delta s}{\\Delta t}',
            rawDocxText: 'v_tb = s / t ; v = Δs / Δt',
            symbols: [
              { symbolLatex: 's', meaning: 'Quãng đường giữa hai cổng quang điện', unit: 'm', isVector: false },
              { symbolLatex: 't', meaning: 'Thời gian xe đi từ cổng 1 tới cổng 2', unit: 's', isVector: false },
              { symbolLatex: '\\Delta s', meaning: 'Chiều rộng tấm chắn sáng gắn trên xe', unit: 'm', isVector: false },
              { symbolLatex: '\\Delta t', meaning: 'Thời gian tấm chắn sáng che khuất một cổng quang', unit: 's', isVector: false },
            ],
            conditions: 'Δt rất nhỏ khi đo tốc độ tức thời qua một cổng quang điện.',
            relationships: 'Nếu xe chuyển động đều thì v_tb bằng tốc độ tức thời tại mọi cổng; nếu xe tăng tốc thì tốc độ tức thời ở cổng sau lớn hơn cổng trước.',
            realWorldExample: 'Camera bắn tốc độ giao thông trên cao tốc đo thời gian xe vượt qua chùm laser rất ngắn để suy ra tốc độ tức thời.',
            simulationId: 'bai-6-do-toc-do',
          },
        ],
        miniQuestions: [
          {
            id: 'q-b6-1',
            chapterId: 'chuong-2',
            lessonId: 'bai-6',
            simulationId: 'bai-6-do-toc-do',
            type: 'numeric',
            typeLabel: 'Tính toán',
            question:
              'Tấm chắn sáng rộng Δs = 0,04 m gắn trên xe lăn đi qua cổng quang điện trong thời gian Δt = 0,05 s. Tốc độ tức thời của xe tại cổng là bao nhiêu m/s?',
            correctNumeric: 0.8,
            numericTolerance: 0.02,
            numericUnit: 'm/s',
            explanation: 'Áp dụng v = Δs / Δt = 0,04 / 0,05 = 0,8 m/s.',
            relatedFormulaLatex: 'v = \\frac{\\Delta s}{\\Delta t}',
          },
        ],
      },
      {
        id: 'bai-7',
        code: 'Bài 7',
        title: 'Đồ thị độ dịch chuyển theo thời gian',
        chapterId: 'chuong-2',
        hasSimulation: false,
        theory: {
          phenomenon: 'Độ dốc của đường biểu diễn vị trí theo thời gian cho biết vật đi nhanh hay chậm và theo chiều nào.',
          essence: 'Trong chuyển động thẳng đều, đồ thị (d - t) là đường thẳng có hệ số góc bằng vận tốc v.',
          sgkNote: 'Bài phân tích đồ thị lý thuyết — được tích hợp trực tiếp vào đồ thị thời gian thực ở Bài 9.',
        },
        formulas: [],
        miniQuestions: [],
      },
      {
        id: 'bai-8',
        code: 'Bài 8',
        title: 'Chuyển động biến đổi và khái niệm gia tốc',
        chapterId: 'chuong-2',
        hasSimulation: false,
        theory: {
          phenomenon: 'Tàu cao tốc rời ga tăng dần vận tốc, khi vào ga lại giảm dần vận tốc.',
          essence: 'Gia tốc đặc trưng cho tốc độ biến thiên nhanh hay chậm của vectơ vận tốc theo thời gian.',
          sgkNote: 'Bài xây dựng khái niệm — khảo sát thực nghiệm đầy đủ tại Bài 9.',
        },
        formulas: [],
        miniQuestions: [],
      },
      {
        id: 'bai-9',
        code: 'Bài 9',
        title: 'Chuyển động thẳng biến đổi đều',
        chapterId: 'chuong-2',
        hasSimulation: true,
        simulationId: 'bai-9-bien-doi-deu',
        generalExperimentDocx:
          'Khảo sát xe lăn chuyển động trên máng nghiêng tại nhiều thời điểm để chứng minh vận tốc biến thiên đều theo thời gian (gia tốc không đổi).',
        theory: {
          phenomenon:
            'Xe lăn thả trên máng nghiêng đi được những đoạn đường ngày càng dài hơn trong các khoảng thời gian bằng nhau liên tiếp.',
          essence:
            'Chuyển động thẳng có gia tốc a không đổi theo thời gian gọi là chuyển động thẳng biến đổi đều. Đồ thị v(t) là đường thẳng xiên góc, còn đồ thị độ dịch chuyển d(t) là một nhánh parabol.',
          idealAssumptions: [
            'Quỹ đạo là đường thẳng cố định dọc theo máng nghiêng.',
            'Gia tốc a giữ giá trị hằng số trong suốt quá trình khảo sát.',
          ],
          quantities: [
            { symbolLatex: '\\vec{v}_0, \\vec{v}', name: 'Vận tốc đầu và vận tốc tức thời', unit: 'm/s', isVector: true, description: 'Cho biết chiều và độ nhanh chậm của chuyển động tại t = 0 và thời điểm t.' },
            { symbolLatex: '\\vec{a}', name: 'Gia tốc', unit: 'm/s²', isVector: true, description: 'Cùng chiều v⃗ khi nhanh dần đều (a·v > 0), ngược chiều v⃗ khi chậm dần đều (a·v < 0).' },
            { symbolLatex: '\\vec{d}', name: 'Độ dịch chuyển', unit: 'm', isVector: true, description: 'Độ biến thiên tọa độ của xe dọc theo trục chuyển động.' },
          ],
        },
        formulas: [
          {
            id: 'f-b9-all',
            chapterId: 'chuong-2',
            lessonId: 'bai-9',
            lessonTitle: 'Bài 9: Chuyển động thẳng biến đổi đều',
            title: 'Hệ công thức động học chuyển động thẳng biến đổi đều',
            latex:
              'a = \\frac{\\Delta v}{\\Delta t} = \\text{const} \\ ; \\quad v = v_0 + a t \\ ; \\quad d = v_0 t + \\frac{1}{2} a t^2 \\ ; \\quad v^2 - v_0^2 = 2 a d',
            rawDocxText: 'a = Δv/Δt = const ; v = v₀ + at ; d = v₀t + ½at² ; v² − v₀² = 2ad',
            symbols: [
              { symbolLatex: 'v_0', meaning: 'Giá trị đại số vận tốc ban đầu', unit: 'm/s', isVector: true },
              { symbolLatex: 'v', meaning: 'Giá trị đại số vận tốc ở thời điểm t', unit: 'm/s', isVector: true },
              { symbolLatex: 'a', meaning: 'Giá trị đại số gia tốc không đổi', unit: 'm/s²', isVector: true },
              { symbolLatex: 'd', meaning: 'Độ dịch chuyển sau thời gian t', unit: 'm', isVector: true },
            ],
            conditions: 'Chuyển động trên đường thẳng với gia tốc không đổi (a = const).',
            relationships: 'Khi v₀ = 0, độ dịch chuyển d tỉ lệ thuận với bình phương thời gian t², còn vận tốc v tỉ lệ bậc nhất với t.',
            realWorldExample: 'Tính quãng đường phanh an toàn của ô tô khi biết vận tốc trước khi phanh v₀ và gia tốc hãm phanh a < 0.',
            simulationId: 'bai-9-bien-doi-deu',
          },
        ],
        miniQuestions: [
          {
            id: 'q-b9-1',
            chapterId: 'chuong-2',
            lessonId: 'bai-9',
            simulationId: 'bai-9-bien-doi-deu',
            type: 'numeric',
            typeLabel: 'Vận dụng công thức',
            question:
              'Xe lăn xuất phát với v₀ = 1 m/s và tăng tốc đều với a = 2 m/s². Sau t = 3 s, độ dịch chuyển d của xe bằng bao nhiêu mét?',
            correctNumeric: 12,
            numericTolerance: 0.05,
            numericUnit: 'm',
            explanation: 'd = v₀·t + ½·a·t² = 1·3 + 0,5·2·3² = 3 + 9 = 12 m.',
            relatedFormulaLatex: 'd = v_0 t + \\frac{1}{2} a t^2',
          },
        ],
      },
      {
        id: 'bai-10',
        code: 'Bài 10',
        title: 'Sự rơi tự do',
        chapterId: 'chuong-2',
        hasSimulation: true,
        simulationId: 'bai-10-roi-tu-do',
        generalExperimentDocx:
          'Thí nghiệm ống Newton: Thả rơi cùng lúc viên bi kim loại và chiếc lông chim trong ống có không khí và khi đã hút chân không.',
        theory: {
          phenomenon:
            'Trong không khí, viên bi chạm đáy ống rất nhanh còn lông chim lơ lửng rơi chậm. Khi hút hết không khí ra khỏi ống, cả hai chạm đáy cùng một thời điểm!',
          essence:
            'Sở dĩ các vật rơi nhanh chậm khác nhau trong không khí là do sức cản không khí. Khi chỉ chịu tác dụng của trọng lực (rơi tự do), mọi vật nặng nhẹ khác nhau tại cùng một nơi đều rơi thẳng đứng nhanh dần đều với cùng gia tốc g.',
          idealAssumptions: [
            'Ở chế độ chân không: bỏ qua hoàn toàn lực cản môi trường, vật thả không vận tốc đầu (v₀ = 0).',
          ],
          quantities: [
            { symbolLatex: '\\vec{g}', name: 'Gia tốc rơi tự do', unit: 'm/s²', isVector: true, description: 'Luôn hướng thẳng đứng từ trên xuống dưới (thường lấy g ≈ 9,8 m/s²).' },
            { symbolLatex: 'h', name: 'Quãng đường rơi', unit: 'm', isVector: false, description: 'Độ cao vật đã rơi xuống sau thời gian t.' },
            { symbolLatex: 'v', name: 'Tốc độ rơi tức thời', unit: 'm/s', isVector: false, description: 'Tăng tuyến tính theo thời gian rơi.' },
          ],
        },
        formulas: [
          {
            id: 'f-b10-freefall',
            chapterId: 'chuong-2',
            lessonId: 'bai-10',
            lessonTitle: 'Bài 10: Sự rơi tự do',
            title: 'Vận tốc và quãng đường rơi tự do',
            latex: 'v = g \\cdot t \\quad ; \\quad h = \\frac{1}{2} g \\cdot t^2',
            rawDocxText: 'v = g·t ; h = ½·g·t²',
            symbols: [
              { symbolLatex: 'g', meaning: 'Gia tốc rơi tự do tại nơi thí nghiệm', unit: 'm/s²', isVector: true },
              { symbolLatex: 't', meaning: 'Thời gian rơi kể từ lúc thả', unit: 's', isVector: false },
              { symbolLatex: 'h', meaning: 'Quãng đường rơi được', unit: 'm', isVector: false },
            ],
            conditions: 'Vật thả rơi không vận tốc đầu (v₀ = 0) trong chân không hoặc khi lực cản không khí không đáng kể so với trọng lượng.',
            relationships: 'Không phụ thuộc khối lượng m của vật! Quãng đường h tỉ lệ thuận với t².',
            realWorldExample: 'Phi hành gia Apollo 15 từng thả búa địa chất và lông chim trên Mặt Trăng (chân không): cả hai chạm bề mặt cùng lúc.',
            simulationId: 'bai-10-roi-tu-do',
          },
        ],
        miniQuestions: [
          {
            id: 'q-b10-1',
            chapterId: 'chuong-2',
            lessonId: 'bai-10',
            simulationId: 'bai-10-roi-tu-do',
            type: 'prediction',
            typeLabel: 'Dự đoán thí nghiệm',
            question:
              'Trong ống Newton đã hút hết không khí, nếu tăng khối lượng viên bi chì lên gấp 5 lần rồi thả cùng chiếc lông chim từ độ cao 1,2 m thì kết quả nào xảy ra?',
            options: [
              'Viên bi chì và lông chim vẫn chạm đáy ống cùng một lúc',
              'Viên bi chì chạm đáy sớm hơn gấp 5 lần',
              'Viên bi chì chạm đáy sớm hơn gấp √5 lần',
              'Lông chim lơ lửng không rơi vì không có áp suất khí quyển',
            ],
            correctOptionIndex: 0,
            explanation:
              'Trong chân không, mọi vật rơi tự do với cùng gia tốc g không phụ thuộc vào khối lượng (h = ½gt²).',
            relatedFormulaLatex: 'h = \\frac{1}{2} g t^2',
          },
        ],
      },
      {
        id: 'bai-11',
        code: 'Bài 11',
        title: 'Thực hành đo gia tốc rơi tự do',
        chapterId: 'chuong-2',
        hasSimulation: true,
        simulationId: 'bai-11-do-gia-toc-roi',
        generalExperimentDocx:
          'Sử dụng nam châm điện giữ và thả trụ thép rơi tự do qua cổng quang điện để đo thời gian rơi t ứng với các quãng đường s khác nhau.',
        theory: {
          phenomenon:
            'Ngay khoảnh khắc ngắt dòng điện qua nam châm điện, đồng hồ hiện số bắt đầu đếm và tự động dừng khi trụ thép cắt tia hồng ngoại ở cổng quang điện phía dưới.',
          essence:
            'Bằng cách dịch chuyển cổng quang điện để thay đổi quãng đường s và đo thời gian t tương ứng, ta kiểm chứng tỉ số 2s/t² luôn không đổi và chính bằng gia tốc rơi tự do g tại phòng thí nghiệm.',
          idealAssumptions: [
            'Trụ thép nhỏ, đặc và nặng nên lực cản không khí không đáng kể trên quãng đường dưới 1 m.',
            'Nam châm điện nhả vật tức thời không gây vận tốc đầu (v₀ = 0).',
          ],
          quantities: [
            { symbolLatex: 's', name: 'Quãng đường từ đáy trụ thép đến cổng quang', unit: 'm', isVector: false, description: 'Đọc trên thước thẳng đứng gắn trên giá đỡ.' },
            { symbolLatex: 't', name: 'Thời gian rơi hiện trên đồng hồ số', unit: 's', isVector: false, description: 'Đo tự động với độ chia 0,001 s.' },
            { symbolLatex: 'g', name: 'Gia tốc rơi tự do tính từ thực nghiệm', unit: 'm/s²', isVector: true, description: 'Xác định qua hệ thức g = 2s / t².' },
          ],
        },
        formulas: [
          {
            id: 'f-b11-g',
            chapterId: 'chuong-2',
            lessonId: 'bai-11',
            lessonTitle: 'Bài 11: Thực hành đo gia tốc rơi tự do',
            title: 'Công thức xác định gia tốc rơi tự do từ phép đo s và t',
            latex: 's = \\frac{1}{2} g \\cdot t^2 \\implies g = \\frac{2s}{t^2}',
            rawDocxText: 's = ½·g·t² ⇒ g = 2s / t²',
            symbols: [
              { symbolLatex: 's', meaning: 'Quãng đường rơi đo trên giá thí nghiệm', unit: 'm', isVector: false },
              { symbolLatex: 't', meaning: 'Thời gian rơi đo bởi cổng quang điện', unit: 's', isVector: false },
              { symbolLatex: 'g', meaning: 'Gia tốc rơi tự do thực nghiệm', unit: 'm/s²', isVector: true },
            ],
            conditions: 'Thả vật không vận tốc đầu (v₀ = 0) dọc phương thẳng đứng qua tâm cổng quang điện.',
            relationships: 'Đồ thị biểu diễn s theo t² là đường thẳng đi qua gốc tọa độ có hệ số góc bằng g/2.',
            realWorldExample: 'Các phòng địa vật lý đo chính xác g tại từng vùng địa chất để phát hiện mỏ quặng ngầm hoặc túi dầu khí.',
            simulationId: 'bai-11-do-gia-toc-roi',
          },
        ],
        miniQuestions: [
          {
            id: 'q-b11-1',
            chapterId: 'chuong-2',
            lessonId: 'bai-11',
            simulationId: 'bai-11-do-gia-toc-roi',
            type: 'numeric',
            typeLabel: 'Xử lý số liệu',
            question:
              'Trong bài thực hành, trụ thép rơi quãng đường s = 0,49 m hết thời gian t = 0,316 s. Hãy tính gia tốc rơi tự do g (làm tròn 1 chữ số thập phân, m/s²).',
            correctNumeric: 9.8,
            numericTolerance: 0.15,
            numericUnit: 'm/s²',
            explanation: 'g = 2s / t² = (2 × 0,49) / (0,316)² ≈ 0,98 / 0,099856 ≈ 9,81 m/s².',
            relatedFormulaLatex: 'g = \\frac{2s}{t^2}',
          },
        ],
      },
      {
        id: 'bai-12',
        code: 'Bài 12',
        title: 'Chuyển động ném',
        chapterId: 'chuong-2',
        hasSimulation: true,
        simulationId: 'bai-12-chuyen-dong-nem',
        generalExperimentDocx:
          'Thả rơi tự do viên bi thứ nhất đồng thời truyền vận tốc ngang cho viên bi thứ hai từ cùng độ cao để chứng minh tính độc lập của hai chuyển động thành phần.',
        theory: {
          phenomenon:
            'Dù viên bi ném ngang bay vạch ra một đường cong parabol ra xa chân giá đỡ, nó vẫn chạm sàn phát ra tiếng gõ cùng đúng một khoảnh khắc với viên bi rơi thẳng đứng!',
          essence:
            'Chuyển động ném ngang có thể phân tích thành hai chuyển động thành phần vuông góc và hoàn toàn độc lập nhau: theo phương ngang Ox là chuyển động thẳng đều với vận tốc v₀ (không chịu lực ngang), còn theo phương thẳng đứng Oy là sự rơi tự do dưới tác dụng của trọng lực.',
          idealAssumptions: [
            'Bỏ qua lực cản không khí; gia tốc trọng trường g không đổi về hướng và độ lớn.',
          ],
          quantities: [
            { symbolLatex: '\\vec{v}_0', name: 'Vận tốc ném ngang ban đầu', unit: 'm/s', isVector: true, description: 'Có phương nằm ngang, quyết định tầm bay xa L.' },
            { symbolLatex: 'h', name: 'Độ cao vị trí ném', unit: 'm', isVector: false, description: 'Quyết định hoàn toàn thời gian bay t của vật.' },
            { symbolLatex: 'L', name: 'Tầm bay xa', unit: 'm', isVector: false, description: 'Khoảng cách ngang từ hình chiếu điểm ném tới điểm chạm đất.' },
          ],
        },
        formulas: [
          {
            id: 'f-b12-proj',
            chapterId: 'chuong-2',
            lessonId: 'bai-12',
            lessonTitle: 'Bài 12: Chuyển động ném',
            title: 'Thời gian rơi và tầm xa của chuyển động ném ngang',
            latex: 't = \\sqrt{\\frac{2h}{g}} \\quad ; \\quad L = v_0 \\cdot \\sqrt{\\frac{2h}{g}}',
            rawDocxText: 't = √(2h / g) ; L = v₀ · √(2h / g)',
            symbols: [
              { symbolLatex: 'h', meaning: 'Độ cao ban đầu so với mặt đất', unit: 'm', isVector: false },
              { symbolLatex: 'v_0', meaning: 'Độ lớn vận tốc ném theo phương ngang', unit: 'm/s', isVector: true },
              { symbolLatex: 't', meaning: 'Thời gian từ lúc ném đến khi chạm đất', unit: 's', isVector: false },
              { symbolLatex: 'L', meaning: 'Tầm xa cực đại trên phương ngang', unit: 'm', isVector: false },
            ],
            conditions: 'Vật được ném theo phương nằm ngang từ độ cao h, bỏ qua sức cản không khí.',
            relationships: 'Thời gian rơi t chỉ phụ thuộc độ cao h (không phụ thuộc v₀). Tầm xa L tỉ lệ bậc nhất với v₀ và tỉ lệ với √h.',
            realWorldExample: 'Máy bay cứu trợ bay ngang thả hàng tiếp tế cần thả trước mục tiêu một khoảng ngang L = v₀√(2h/g).',
            simulationId: 'bai-12-chuyen-dong-nem',
          },
        ],
        miniQuestions: [
          {
            id: 'q-b12-1',
            chapterId: 'chuong-2',
            lessonId: 'bai-12',
            simulationId: 'bai-12-chuyen-dong-nem',
            type: 'prediction',
            typeLabel: 'Dự đoán kết quả',
            question:
              'Hai viên bi A (rơi tự do) và B (ném ngang với v₀ = 6 m/s) xuất phát đồng thời từ cùng độ cao h = 5 m. Nếu tăng v₀ của bi B lên 12 m/s thì thời gian chạm đất của bi B thay đổi thế nào?',
            options: [
              'Không đổi và vẫn bằng thời gian rơi của bi A',
              'Tăng gấp đôi vì quãng đường cong dài hơn',
              'Giảm một nửa vì bi bay nhanh hơn',
              'Tăng gấp √2 lần',
            ],
            correctOptionIndex: 0,
            explanation:
              'Chuyển động theo phương thẳng đứng độc lập với phương ngang. Thời gian rơi t = √(2h/g) chỉ phụ thuộc vào h và g.',
            relatedFormulaLatex: 't = \\sqrt{\\frac{2h}{g}}',
          },
        ],
      },
    ],
  },
  {
    id: 'chuong-3',
    roman: 'Chương III',
    title: 'Động lực học',
    subtitle: 'Tổng hợp lực, ba định luật Newton, lực ma sát và cân bằng moment lực',
    accentColor: 'from-emerald-500 to-cyan-500',
    iconName: 'Compass',
    totalLessonsCount: 10,
    simulationsCount: 6,
    lessons: [
      {
        id: 'bai-13-22',
        code: 'Bài 13 & 22',
        title: 'Tổng hợp và phân tích lực (Đồng quy & Song song)',
        chapterId: 'chuong-3',
        hasSimulation: true,
        simulationId: 'bai-13-22-tong-hop-luc',
        generalExperimentDocx:
          'Sử dụng bảng từ, hai lực kế và lò xo để kiểm chứng quy tắc hình bình hành cho hai lực đồng quy và quy tắc chia trong cho hai lực song song cùng chiều.',
        theory: {
          phenomenon:
            'Hai sợi dây cùng kéo một vòng nhẫn tới vị trí cân bằng có thể được thay thế hoàn toàn bởi một lực duy nhất tạo ra đúng độ dãn lò xo theo đúng hướng đó.',
          essence:
            'Tổng hợp lực là thay thế các lực tác dụng đồng thời lên cùng một vật bằng một hợp lực có tác dụng giống hệt. Với hai lực đồng quy ta dùng quy tắc hình bình hành; với hai lực song song cùng chiều, hợp lực có độ lớn bằng tổng hai lực và có giá chia trong khoảng cách giữa hai lực theo tỉ lệ nghịch.',
          idealAssumptions: [
            'Các lực đồng phẳng; dây nối và thanh treo rất nhẹ (bỏ qua trọng lượng thanh trong thí nghiệm lực song song).',
          ],
          quantities: [
            { symbolLatex: '\\vec{F}_1, \\vec{F}_2', name: 'Hai lực thành phần', unit: 'N', isVector: true, description: 'Hai vectơ lực đồng thời tác dụng lên vật.' },
            { symbolLatex: '\\vec{F}', name: 'Hợp lực', unit: 'N', isVector: true, description: 'Vectơ tổng F⃗ = F⃗₁ + F⃗₂.' },
            { symbolLatex: '\\alpha', name: 'Góc hợp bởi hai lực đồng quy', unit: 'độ (°)', isVector: false, description: 'Quyết định độ lớn hợp lực từ |F₁ − F₂| đến F₁ + F₂.' },
            { symbolLatex: 'd_1, d_2', name: 'Khoảng cách từ giá hợp lực tới hai lực song song', unit: 'm (hoặc cm)', isVector: false, description: 'Thỏa mãn F₁/F₂ = d₂/d₁.' },
          ],
        },
        formulas: [
          {
            id: 'f-b13-concurrent',
            chapterId: 'chuong-3',
            lessonId: 'bai-13-22',
            lessonTitle: 'Bài 13 & 22: Tổng hợp và phân tích lực',
            title: 'Tổng hợp hai lực đồng quy',
            latex: '\\vec{F} = \\vec{F}_1 + \\vec{F}_2 \\quad ; \\quad F^2 = F_1^2 + F_2^2 + 2 F_1 F_2 \\cos(\\alpha)',
            rawDocxText: 'F⃗ = F⃗₁ + F⃗₂ ; F² = F₁² + F₂² + 2·F₁·F₂·cos(α)',
            symbols: [
              { symbolLatex: 'F_1, F_2', meaning: 'Độ lớn hai lực đồng quy', unit: 'N', isVector: true },
              { symbolLatex: '\\alpha', meaning: 'Góc xen giữa hai vectơ F⃗₁ và F⃗₂', unit: '° hoặc rad', isVector: false },
              { symbolLatex: 'F', meaning: 'Độ lớn hợp lực', unit: 'N', isVector: true },
            ],
            conditions: 'Hai lực có giá cắt nhau (đồng quy) tác dụng lên cùng một chất điểm/vật.',
            relationships: 'Khi α = 0° thì F_max = F₁ + F₂; khi α = 180° thì F_min = |F₁ − F₂|; khi α = 90° thì F = √(F₁² + F₂²).',
            realWorldExample: 'Hai tàu kéo lai dắt một tàu hàng lớn vào cảng theo hai dây cáp tạo góc α.',
            simulationId: 'bai-13-22-tong-hop-luc',
          },
          {
            id: 'f-b22-parallel',
            chapterId: 'chuong-3',
            lessonId: 'bai-13-22',
            lessonTitle: 'Bài 13 & 22: Tổng hợp và phân tích lực',
            title: 'Tổng hợp hai lực song song cùng chiều',
            latex: 'F = F_1 + F_2 \\quad ; \\quad \\frac{F_1}{F_2} = \\frac{d_2}{d_1}',
            rawDocxText: 'F = F₁ + F₂ ; F₁ / F₂ = d₂ / d₁',
            symbols: [
              { symbolLatex: 'F', meaning: 'Độ lớn hợp lực song song cùng chiều', unit: 'N', isVector: true },
              { symbolLatex: 'd_1, d_2', meaning: 'Khoảng cách từ giá của hợp lực đến giá của F⃗₁ và F⃗₂', unit: 'm', isVector: false },
            ],
            conditions: 'Hai lực có giá song song, cùng chiều tác dụng lên một vật rắn.',
            relationships: 'Giá của hợp lực nằm trong mặt phẳng hai lực, chia trong khoảng cách giữa chúng và nằm gần lực có độ lớn lớn hơn.',
            realWorldExample: 'Hai người khiêng một thùng hàng trên đòn gánh: người khỏe hơn đặt vai gần thùng hàng hơn (d nhỏ hơn) để chịu lực lớn hơn.',
            simulationId: 'bai-13-22-tong-hop-luc',
          },
        ],
        miniQuestions: [
          {
            id: 'q-b13-1',
            chapterId: 'chuong-3',
            lessonId: 'bai-13-22',
            simulationId: 'bai-13-22-tong-hop-luc',
            type: 'numeric',
            typeLabel: 'Tính toán vectơ',
            question:
              'Hai lực đồng quy có độ lớn F₁ = 6 N và F₂ = 8 N hợp với nhau góc α = 90°. Độ lớn hợp lực F bằng bao nhiêu Newton?',
            correctNumeric: 10,
            numericTolerance: 0.05,
            numericUnit: 'N',
            explanation: 'Vì cos(90°) = 0 nên F = √(6² + 8²) = √(36 + 64) = 10 N.',
            relatedFormulaLatex: 'F^2 = F_1^2 + F_2^2 + 2 F_1 F_2 \\cos(\\alpha)',
          },
        ],
      },
      {
        id: 'bai-14',
        code: 'Bài 14',
        title: 'Định luật 1 Newton',
        chapterId: 'chuong-3',
        hasSimulation: true,
        simulationId: 'bai-14-dinh-luat-1-newton',
        generalExperimentDocx:
          'Thí nghiệm máng nghiêng đôi của Galilei: Thả viên bi lăn từ máng nghiêng thứ nhất sang máng nghiêng thứ hai rồi hạ dần góc nghiêng máng thứ hai về 0°.',
        theory: {
          phenomenon:
            'Khi giảm dần độ dốc của máng thứ hai, viên bi phải lăn quãng đường ngày càng xa hơn để vươn tới độ cao ban đầu. Nếu máng thứ hai nằm ngang hoàn toàn và không có ma sát, viên bi sẽ lăn thẳng đều mãi mãi!',
          essence:
            'Lực không phải là nguyên nhân duy trì chuyển động, mà là nguyên nhân làm biến đổi vận tốc. Khi không chịu lực nào hoặc hợp lực bằng 0⃗, vật đang đứng yên sẽ tiếp tục đứng yên, vật đang chuyển động sẽ chuyển động thẳng đều (quán tính).',
          idealAssumptions: [
            'Ở chế độ lý tưởng Galilei: bỏ qua ma sát lăn trên máng và sức cản không khí.',
          ],
          quantities: [
            { symbolLatex: '\\vec{F}_{hl}', name: 'Hợp lực tác dụng lên vật', unit: 'N', isVector: true, description: 'Tổng vectơ của mọi ngoại lực tác dụng lên vật.' },
            { symbolLatex: '\\vec{v}', name: 'Vectơ vận tốc', unit: 'm/s', isVector: true, description: 'Giữ nguyên cả hướng và độ lớn khi hợp lực bằng 0⃗.' },
          ],
        },
        formulas: [
          {
            id: 'f-b14-n1',
            chapterId: 'chuong-3',
            lessonId: 'bai-14',
            lessonTitle: 'Bài 14: Định luật 1 Newton',
            title: 'Biểu thức Định luật 1 Newton (Định luật quán tính)',
            latex: '\\vec{F}_{hl} = \\vec{0} \\implies \\vec{v} = \\text{const}',
            rawDocxText: 'Nếu F⃗_hl = 0⃗ thì v⃗ = const (vật đứng yên hoặc chuyển động thẳng đều)',
            symbols: [
              { symbolLatex: '\\vec{F}_{hl}', meaning: 'Tổng hợp các lực tác dụng lên vật', unit: 'N', isVector: true },
              { symbolLatex: '\\vec{v}', meaning: 'Vận tốc của vật (bằng 0⃗ hoặc hằng vectơ khác 0⃗)', unit: 'm/s', isVector: true },
            ],
            conditions: 'Xét trong hệ quy chiếu quán tính.',
            relationships: 'Trạng thái v⃗ = const bao gồm cả đứng yên (v = 0) và chuyển động thẳng đều.',
            realWorldExample: 'Tàu thăm dò Voyager 1 ngoài không gian sâu gần như không chịu lực cản nên bay thẳng đều hàng chục năm dù đã tắt động cơ đẩy.',
            simulationId: 'bai-14-dinh-luat-1-newton',
          },
        ],
        miniQuestions: [
          {
            id: 'q-b14-1',
            chapterId: 'chuong-3',
            lessonId: 'bai-14',
            simulationId: 'bai-14-dinh-luat-1-newton',
            type: 'mcq',
            typeLabel: 'Hiểu bản chất',
            question:
              'Một vật đang chuyển động với vận tốc 5 m/s bỗng nhiên tất cả các lực tác dụng lên nó cân bằng nhau (F⃗_hl = 0⃗). Ngay sau đó vật sẽ:',
            options: [
              'Tiếp tục chuyển động thẳng đều với vận tốc 5 m/s theo hướng cũ',
              'Dừng lại ngay lập tức',
              'Chuyển động chậm dần rồi mới dừng lại',
              'Chuyển động tròn đều với tốc độ 5 m/s',
            ],
            correctOptionIndex: 0,
            explanation: 'Theo Định luật 1 Newton, khi F⃗_hl = 0⃗ thì vectơ vận tốc v⃗ bảo toàn cả hướng và độ lớn (5 m/s).',
            relatedFormulaLatex: '\\vec{F}_{hl} = \\vec{0} \\implies \\vec{v} = \\text{const}',
          },
        ],
      },
      {
        id: 'bai-15',
        code: 'Bài 15',
        title: 'Định luật 2 Newton',
        chapterId: 'chuong-3',
        hasSimulation: true,
        simulationId: 'bai-15-dinh-luat-2-newton',
        generalExperimentDocx:
          'Kéo xe lăn trên đệm khí/máng ngang thông qua dây vắt qua ròng rọc: khảo sát hai trường hợp giữ khối lượng m cố định để thay đổi lực F và giữ lực F cố định để thay đổi khối lượng m.',
        theory: {
          phenomenon:
            'Cùng một chiếc xe lăn, kéo mạnh hơn thì xe tăng tốc nhanh hơn. Ngược lại, chất thêm quả nặng lên xe mà giữ nguyên lực kéo thì xe tăng tốc ì ạch hơn.',
          essence:
            'Gia tốc a⃗ của một vật luôn cùng hướng với hợp lực F⃗ tác dụng lên vật, có độ lớn tỉ lệ thuận với độ lớn của lực và tỉ lệ nghịch với khối lượng m của vật. Khối lượng chính là số đo mức quán tính của vật.',
          idealAssumptions: [
            'Bỏ qua ma sát trên đệm khí, khối lượng dây nối và ma sát ở trục ròng rọc.',
          ],
          quantities: [
            { symbolLatex: '\\vec{F}', name: 'Hợp lực gây gia tốc', unit: 'N', isVector: true, description: 'Nguyên nhân làm thay đổi vận tốc của xe.' },
            { symbolLatex: 'm', name: 'Khối lượng của hệ vật', unit: 'kg', isVector: false, description: 'Đại lượng vô hướng dương đặc trưng cho mức quán tính.' },
            { symbolLatex: '\\vec{a}', name: 'Gia tốc của xe', unit: 'm/s²', isVector: true, description: 'Luôn cùng hướng với hợp lực F⃗.' },
          ],
        },
        formulas: [
          {
            id: 'f-b15-n2',
            chapterId: 'chuong-3',
            lessonId: 'bai-15',
            lessonTitle: 'Bài 15: Định luật 2 Newton',
            title: 'Biểu thức Định luật 2 Newton',
            latex: '\\vec{a} = \\frac{\\vec{F}}{m} \\quad \\text{hay} \\quad \\vec{F} = m \\cdot \\vec{a}',
            rawDocxText: 'a⃗ = F⃗ / m hay F⃗ = m·a⃗',
            symbols: [
              { symbolLatex: '\\vec{a}', meaning: 'Vectơ gia tốc mà vật thu được', unit: 'm/s²', isVector: true },
              { symbolLatex: '\\vec{F}', meaning: 'Hợp lực tác dụng lên vật', unit: 'N', isVector: true },
              { symbolLatex: 'm', meaning: 'Khối lượng của vật', unit: 'kg', isVector: false },
            ],
            conditions: 'Vận tốc vật nhỏ hơn rất nhiều so với tốc độ ánh sáng, xét trong hệ quy chiếu quán tính.',
            relationships: 'Khi m không đổi: a ~ F. Khi F không đổi: a ~ 1/m.',
            realWorldExample: 'Xe tải chở đầy hàng (m lớn) cần lực kéo động cơ lớn hơn nhiều so với khi chạy không tải để đạt cùng một gia tốc vượt dốc.',
            simulationId: 'bai-15-dinh-luat-2-newton',
          },
        ],
        miniQuestions: [
          {
            id: 'q-b15-1',
            chapterId: 'chuong-3',
            lessonId: 'bai-15',
            simulationId: 'bai-15-dinh-luat-2-newton',
            type: 'numeric',
            typeLabel: 'Tính toán',
            question:
              'Tác dụng hợp lực F = 3 N không đổi lên xe lăn có khối lượng m = 1,2 kg trên đệm khí nằm ngang. Gia tốc của xe bằng bao nhiêu m/s²?',
            correctNumeric: 2.5,
            numericTolerance: 0.05,
            numericUnit: 'm/s²',
            explanation: 'a = F / m = 3 / 1,2 = 2,5 m/s².',
            relatedFormulaLatex: '\\vec{a} = \\frac{\\vec{F}}{m}',
          },
        ],
      },
      {
        id: 'bai-16',
        code: 'Bài 16',
        title: 'Định luật 3 Newton',
        chapterId: 'chuong-3',
        hasSimulation: true,
        simulationId: 'bai-16-dinh-luat-3-newton',
        generalExperimentDocx:
          'Cho hai xe đẩy gắn lò xo tương tác đẩy nhau trên máng ngang (hoặc móc hai lực kế kéo ngược chiều) để so sánh độ lớn và chiều của cặp lực tương tác.',
        theory: {
          phenomenon:
            'Khi lò xo nén giữa hai xe bung ra, dù một xe rất nặng và một xe rất nhẹ, hai cảm biến lực gắn trên đầu hai xe luôn chỉ cùng một số Newton ở mọi thời điểm!',
          essence:
            'Lực luôn xuất hiện từng cặp trực đối khi hai vật tương tác: cùng giá, cùng độ lớn, ngược chiều nhưng đặt vào hai vật khác nhau (nên không triệt tiêu nhau). Xe nhẹ bật ra nhanh hơn chỉ vì khối lượng nhỏ hơn (a = F/m), không phải vì chịu lực lớn hơn.',
          idealAssumptions: [
            'Máng ngang nhẵn, bỏ qua ma sát giữa bánh xe với mặt máng trong thời gian bung lò xo.',
          ],
          quantities: [
            { symbolLatex: '\\vec{F}_{AB}', name: 'Lực do xe A tác dụng lên xe B', unit: 'N', isVector: true, description: 'Điểm đặt nằm trên xe B.' },
            { symbolLatex: '\\vec{F}_{BA}', name: 'Phản lực do xe B tác dụng ngược lại xe A', unit: 'N', isVector: true, description: 'Điểm đặt nằm trên xe A, ngược chiều F⃗_AB.' },
          ],
        },
        formulas: [
          {
            id: 'f-b16-n3',
            chapterId: 'chuong-3',
            lessonId: 'bai-16',
            lessonTitle: 'Bài 16: Định luật 3 Newton',
            title: 'Biểu thức Định luật 3 Newton',
            latex: '\\vec{F}_{AB} = -\\vec{F}_{BA}',
            rawDocxText: 'F⃗_AB = −F⃗_BA',
            symbols: [
              { symbolLatex: '\\vec{F}_{AB}', meaning: 'Vectơ lực vật A tác dụng vào vật B', unit: 'N', isVector: true },
              { symbolLatex: '\\vec{F}_{BA}', meaning: 'Vectơ lực vật B tác dụng vào vật A', unit: 'N', isVector: true },
            ],
            conditions: 'Đúng cho mọi loại lực tương tác trực tiếp hoặc qua trường vật lý, bất kể hai vật đứng yên hay chuyển động.',
            relationships: 'Luôn có |F⃗_AB| = |F⃗_BA| tại mọi thời điểm tương tác, dù m_A ≠ m_B.',
            realWorldExample: 'Khi bơi, bàn chân đạp nước về phía sau (F⃗_AB), nước đẩy cơ thể người bơi tiến về phía trước một lực đúng bằng độ lớn đó (F⃗_BA).',
            simulationId: 'bai-16-dinh-luat-3-newton',
          },
        ],
        miniQuestions: [
          {
            id: 'q-b16-1',
            chapterId: 'chuong-3',
            lessonId: 'bai-16',
            simulationId: 'bai-16-dinh-luat-3-newton',
            type: 'mcq',
            typeLabel: 'Phân tích hiện tượng',
            question:
              'Xe đẩy A có khối lượng 3 kg và xe đẩy B có khối lượng 1 kg đặt ép lò xo ở giữa. Khi buông tay cho lò xo đẩy hai xe, nhận xét nào đúng?',
            options: [
              'Độ lớn lực tác dụng lên hai xe bằng nhau, nhưng gia tốc của xe B gấp 3 lần xe A',
              'Xe A nặng hơn nên đẩy xe B một lực lớn gấp 3 lần lực xe B đẩy xe A',
              'Hai lực trực đối cân bằng nhau nên cả hai xe đứng yên',
              'Hai xe bật ra với cùng một tốc độ như nhau',
            ],
            correctOptionIndex: 0,
            explanation: 'Theo Định luật 3 Newton: F_AB = F_BA = F. Theo Định luật 2 Newton: a_B = F/1 = 3·(F/3) = 3·a_A.',
            relatedFormulaLatex: '\\vec{F}_{AB} = -\\vec{F}_{BA}',
          },
        ],
      },
      {
        id: 'bai-17',
        code: 'Bài 17',
        title: 'Trọng lực và lực căng dây',
        chapterId: 'chuong-3',
        hasSimulation: false,
        theory: {
          phenomenon: 'Quả dọi treo trên sợi dây thẳng đứng chịu trọng lực hướng xuống cân bằng với lực căng dây hướng lên.',
          essence: 'Trọng lực là lực hấp dẫn của Trái Đất gần bề mặt; lực căng xuất hiện dọc sợi dây chống lại xu hướng bị kéo dãn.',
          sgkNote: 'Bài lý thuyết xây dựng khái niệm — không có thí nghiệm tổng quát riêng trong tài liệu nguồn.',
        },
        formulas: [],
        miniQuestions: [],
      },
      {
        id: 'bai-18',
        code: 'Bài 18',
        title: 'Lực ma sát',
        chapterId: 'chuong-3',
        hasSimulation: true,
        simulationId: 'bai-18-luc-ma-sat',
        generalExperimentDocx:
          'Dùng lực kế kéo khối gỗ trên mặt bàn ngang để quan sát giá trị lực ma sát nghỉ cực đại ngay trước khi trượt và lực ma sát trượt khi vật đã chuyển động.',
        theory: {
          phenomenon:
            'Kéo nhẹ khối gỗ thì gỗ chưa nhúc nhích vì lực ma sát nghỉ tự cân bằng với lực kéo. Khi tăng lực kéo vượt qua một ngưỡng cực đại, khối gỗ bật trượt và số chỉ lực kế khi kéo đều giảm nhẹ xuống mức ổn định.',
          essence:
            'Ma sát xuất hiện ở mặt tiếp xúc cản trở xu hướng trượt (ma sát nghỉ) hoặc cản trở chuyển động trượt (ma sát trượt). Lực ma sát trượt tỉ lệ thuận với độ lớn áp lực pháp tuyến N và phụ thuộc bản chất, độ nhám của hai bề mặt.',
          idealAssumptions: [
            'Mặt bàn phẳng nằm ngang nên áp lực pháp tuyến N = P = m·g; lực kéo có phương song song mặt bàn.',
          ],
          quantities: [
            { symbolLatex: '\\vec{F}_{msn}', name: 'Lực ma sát nghỉ', unit: 'N', isVector: true, description: 'Bằng và ngược chiều lực kéo ngoại cảnh khi vật còn đứng yên (0 ≤ F_msn ≤ F_msn max).' },
            { symbolLatex: '\\vec{F}_{mst}', name: 'Lực ma sát trượt', unit: 'N', isVector: true, description: 'Ngược chiều vận tốc tương đối khi vật đang trượt trên bề mặt.' },
            { symbolLatex: '\\mu_t', name: 'Hệ số ma sát trượt', unit: 'không thứ nguyên', isVector: false, description: 'Phụ thuộc vật liệu và tình trạng hai mặt tiếp xúc.' },
            { symbolLatex: 'N', name: 'Độ lớn áp lực (phản lực pháp tuyến)', unit: 'N', isVector: false, description: 'Vuông góc với bề mặt tiếp xúc.' },
          ],
        },
        formulas: [
          {
            id: 'f-b18-friction',
            chapterId: 'chuong-3',
            lessonId: 'bai-18',
            lessonTitle: 'Bài 18: Lực ma sát',
            title: 'Độ lớn lực ma sát trượt',
            latex: 'F_{mst} = \\mu_t \\cdot N',
            rawDocxText: 'F_mst = μ_t · N',
            symbols: [
              { symbolLatex: 'F_{mst}', meaning: 'Độ lớn lực ma sát trượt', unit: 'N', isVector: true },
              { symbolLatex: '\\mu_t', meaning: 'Hệ số ma sát trượt', unit: '(không đơn vị)', isVector: false },
              { symbolLatex: 'N', meaning: 'Độ lớn áp lực vuông góc lên mặt tiếp xúc', unit: 'N', isVector: false },
            ],
            conditions: 'Vật đang trượt tương đối trên bề mặt vật khác.',
            relationships: 'F_mst tỉ lệ thuận với N, không phụ thuộc diện tích mặt tiếp xúc (khi bản chất bề mặt không đổi).',
            realWorldExample: 'Rãnh gai lốp xe ô tô giúp thoát nước mưa trên mặt đường để giữ hệ số ma sát μ_t cao, tránh trượt bánh khi phanh.',
            simulationId: 'bai-18-luc-ma-sat',
          },
        ],
        miniQuestions: [
          {
            id: 'q-b18-1',
            chapterId: 'chuong-3',
            lessonId: 'bai-18',
            simulationId: 'bai-18-luc-ma-sat',
            type: 'numeric',
            typeLabel: 'Tính toán',
            question:
              'Khối gỗ tạo áp lực N = 20 N lên mặt bàn ngang có hệ số ma sát trượt μ_t = 0,25. Khi khối gỗ đang trượt, độ lớn lực ma sát trượt bằng bao nhiêu Newton?',
            correctNumeric: 5,
            numericTolerance: 0.05,
            numericUnit: 'N',
            explanation: 'F_mst = μ_t · N = 0,25 × 20 = 5 N.',
            relatedFormulaLatex: 'F_{mst} = \\mu_t \\cdot N',
          },
        ],
      },
      {
        id: 'bai-19',
        code: 'Bài 19',
        title: 'Lực cản và lực nâng trong chất lưu',
        chapterId: 'chuong-3',
        hasSimulation: false,
        theory: {
          phenomenon: 'Chiếc dù bung rộng giúp vận động viên hạ cánh an toàn; cánh máy bay cong tạo lực nâng khí động học.',
          essence: 'Chuyển động trong không khí hoặc nước chịu lực cản phụ thuộc hình dạng và tốc độ của vật.',
          sgkNote: 'Bài lý thuyết thực tiễn — hiệu ứng cản không khí cũng được minh họa trực quan trong ống Newton (Bài 10).',
        },
        formulas: [],
        miniQuestions: [],
      },
      {
        id: 'bai-20',
        code: 'Bài 20',
        title: 'Phương pháp giải bài toán động lực học',
        chapterId: 'chuong-3',
        hasSimulation: false,
        theory: {
          phenomenon: 'Phân tích sơ đồ lực tự do (Free-Body Diagram) giúp giải quyết mọi bài toán chuyển động cơ học.',
          essence: 'Chọn hệ trục tọa độ thuận lợi, chiếu phương trình F⃗_hl = m·a⃗ lên từng trục để tìm gia tốc hoặc lực.',
          sgkNote: 'Bài tổng hợp phương pháp giải toán — không có thí nghiệm riêng.',
        },
        formulas: [],
        miniQuestions: [],
      },
      {
        id: 'bai-21',
        code: 'Bài 21',
        title: 'Moment lực. Cân bằng của vật rắn',
        chapterId: 'chuong-3',
        hasSimulation: true,
        simulationId: 'bai-21-moment-luc',
        generalExperimentDocx:
          'Sử dụng đĩa moment hoặc thanh có trục quay cố định, treo các quả nặng ở hai bên với các cánh tay đòn khác nhau để xác lập điều kiện cân bằng quay.',
        theory: {
          phenomenon:
            'Một quả nặng nhỏ treo ở xa trục quay hoàn toàn có thể giữ thăng bằng cho một quả nặng lớn hơn gấp nhiều lần treo ở sát trục quay.',
          essence:
            'Tác dụng làm quay của lực quanh một trục không chỉ phụ thuộc độ lớn lực F mà còn phụ thuộc cánh tay đòn d (khoảng cách vuông góc từ trục quay đến giá của lực). Vật rắn có trục quay cố định nằm cân bằng khi tổng moment lực làm vật quay cùng chiều kim đồng hồ bằng tổng moment lực làm vật quay ngược chiều kim đồng hồ.',
          idealAssumptions: [
            'Thanh/đĩa đồng chất có trọng tâm nằm đúng tại trục quay cố định O; bỏ qua ma sát ở ổ trục.',
          ],
          quantities: [
            { symbolLatex: 'M', name: 'Moment lực', unit: 'N·m', isVector: false, description: 'Đại lượng đặc trưng cho tác dụng làm quay của lực quanh trục.' },
            { symbolLatex: 'F', name: 'Độ lớn lực tác dụng', unit: 'N', isVector: true, description: 'Trọng lượng các quả nặng treo vào đĩa/thanh.' },
            { symbolLatex: 'd', name: 'Cánh tay đòn của lực', unit: 'm', isVector: false, description: 'Khoảng cách từ trục quay đến giá của lực.' },
          ],
        },
        formulas: [
          {
            id: 'f-b21-moment',
            chapterId: 'chuong-3',
            lessonId: 'bai-21',
            lessonTitle: 'Bài 21: Moment lực. Cân bằng của vật rắn',
            title: 'Moment lực và quy tắc cân bằng moment',
            latex:
              'M = F \\cdot d \\quad ; \\quad \\sum M_{\\text{cùng chiều}} = \\sum M_{\\text{ngược chiều}}',
            rawDocxText: 'M = F · d ; ΣM_cùng chiều = ΣM_ngược chiều',
            symbols: [
              { symbolLatex: 'M', meaning: 'Moment của lực đối với trục quay', unit: 'N·m', isVector: false },
              { symbolLatex: 'F', meaning: 'Độ lớn lực gây quay', unit: 'N', isVector: true },
              { symbolLatex: 'd', meaning: 'Cánh tay đòn (khoảng cách từ trục quay đến giá của lực)', unit: 'm', isVector: false },
            ],
            conditions: 'Vật rắn có trục quay cố định; lực không song song với trục quay.',
            relationships: 'Để cân bằng với một moment cố định, nếu tăng cánh tay đòn d lên k lần thì chỉ cần lực F giảm đi k lần.',
            realWorldExample: 'Cờ-lê cán dài giúp thợ máy tháo bu-lông chặt dễ dàng nhờ tăng cánh tay đòn d để tạo moment quay lớn.',
            simulationId: 'bai-21-moment-luc',
          },
        ],
        miniQuestions: [
          {
            id: 'q-b21-1',
            chapterId: 'chuong-3',
            lessonId: 'bai-21',
            simulationId: 'bai-21-moment-luc',
            type: 'numeric',
            typeLabel: 'Cân bằng vật rắn',
            question:
              'Bên trái trục quay treo vật có trọng lượng F₁ = 6 N cách trục d₁ = 0,2 m. Để thanh cân bằng ngang, vật nặng F₂ = 4 N bên phải cần treo cách trục quay đoạn d₂ bằng bao nhiêu mét?',
            correctNumeric: 0.3,
            numericTolerance: 0.01,
            numericUnit: 'm',
            explanation: 'Áp dụng F₁·d₁ = F₂·d₂ ⇒ 6 × 0,2 = 4 × d₂ ⇒ d₂ = 1,2 / 4 = 0,3 m.',
            relatedFormulaLatex: '\\sum M_{\\text{cùng chiều}} = \\sum M_{\\text{ngược chiều}}',
          },
        ],
      },
    ],
  },
];
