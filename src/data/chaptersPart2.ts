import { ChapterItem } from '../types/physics';

export const CHAPTERS_PART_2: ChapterItem[] = [
  {
    id: 'chuong-4',
    roman: 'Chương IV',
    title: 'Năng lượng, công, công suất',
    subtitle: 'Sự chuyển hóa giữa động năng, thế năng và định luật bảo toàn cơ năng',
    accentColor: 'from-amber-500 to-orange-500',
    iconName: 'Zap',
    totalLessonsCount: 5,
    simulationsCount: 1,
    lessons: [
      {
        id: 'bai-23',
        code: 'Bài 23',
        title: 'Năng lượng và công cơ học',
        chapterId: 'chuong-4',
        hasSimulation: false,
        theory: {
          phenomenon: 'Năng lượng truyền từ vật này sang vật khác thông qua thực hiện công cơ học hoặc truyền nhiệt.',
          essence: 'Công cơ học đo phần năng lượng trao đổi khi lực làm vật dịch chuyển một quãng đường.',
          sgkNote: 'Bài lý thuyết xây dựng khái niệm — không có thí nghiệm tổng quát riêng trong tài liệu nguồn.',
        },
        formulas: [],
        miniQuestions: [],
      },
      {
        id: 'bai-24',
        code: 'Bài 24',
        title: 'Công suất',
        chapterId: 'chuong-4',
        hasSimulation: false,
        theory: {
          phenomenon: 'Cần cẩu điện nâng cùng một kiện hàng lên tầng cao nhanh hơn nhiều so với tời kéo tay.',
          essence: 'Công suất đặc trưng cho tốc độ sinh công nhanh hay chậm của máy móc trong một đơn vị thời gian.',
          sgkNote: 'Bài lý thuyết xây dựng khái niệm — không có thí nghiệm tổng quát riêng trong tài liệu nguồn.',
        },
        formulas: [],
        miniQuestions: [],
      },
      {
        id: 'bai-25',
        code: 'Bài 25',
        title: 'Động năng và thế năng trọng trường',
        chapterId: 'chuong-4',
        hasSimulation: false,
        theory: {
          phenomenon: 'Nước tích trên hồ thủy điện cao mang thế năng lớn; khi đổ xuống làm quay tuabin biến thành động năng.',
          essence: 'Động năng gắn với vận tốc chuyển động; thế năng trọng trường gắn với độ cao so với mốc chọn trước.',
          sgkNote: 'Bài lý thuyết nền tảng — được khảo sát trực quan đầy đủ trong mô phỏng Bài 26.',
        },
        formulas: [],
        miniQuestions: [],
      },
      {
        id: 'bai-26',
        code: 'Bài 26',
        title: 'Cơ năng và định luật bảo toàn cơ năng',
        chapterId: 'chuong-4',
        hasSimulation: true,
        simulationId: 'bai-26-bao-toan-co-nang',
        generalExperimentDocx:
          'Khảo sát quá trình chuyển hóa qua lại giữa động năng và thế năng thông qua dao động của con lắc đơn trong trọng trường.',
        theory: {
          phenomenon:
            'Kéo quả nặng con lắc lên độ cao ban đầu h₀ rồi buông nhẹ: khi đi xuống vị trí thấp nhất vật lao nhanh nhất, khi lên đến biên bên kia vật chậm dần rồi dừng lại ở đúng độ cao h₀ ban đầu!',
          essence:
            'Trong quá trình vật chuyển động chỉ dưới tác dụng của trọng lực (lực thế), thế năng giảm bao nhiêu thì động năng tăng bấy nhiêu và ngược lại. Tổng động năng và thế năng (gọi là cơ năng W) luôn được bảo toàn không đổi ở mọi vị trí trên quỹ đạo.',
          idealAssumptions: [
            'Bỏ qua lực cản không khí và ma sát tại điểm treo; dây treo nhẹ và không dãn (lực căng dây luôn vuông góc vận tốc nên không sinh công).',
          ],
          quantities: [
            { symbolLatex: 'W_{\\text{đ}}', name: 'Động năng', unit: 'J (Joule)', isVector: false, description: 'Năng lượng do chuyển động: W_đ = ½mv².' },
            { symbolLatex: 'W_t', name: 'Thế năng trọng trường', unit: 'J (Joule)', isVector: false, description: 'Năng lượng theo độ cao h so với vị trí cân bằng thấp nhất: W_t = mgh.' },
            { symbolLatex: 'W', name: 'Cơ năng toàn phần', unit: 'J (Joule)', isVector: false, description: 'Tổng W = W_đ + W_t luôn không đổi trong hệ lý tưởng.' },
          ],
        },
        formulas: [
          {
            id: 'f-b26-energy',
            chapterId: 'chuong-4',
            lessonId: 'bai-26',
            lessonTitle: 'Bài 26: Cơ năng và định luật bảo toàn cơ năng',
            title: 'Cơ năng và Định luật bảo toàn cơ năng',
            latex: 'W = W_{\\text{đ}} + W_t = \\frac{1}{2} m \\cdot v^2 + m \\cdot g \\cdot h = \\text{const}',
            rawDocxText: 'W = W_đ + W_t = ½·m·v² + m·g·h = const',
            symbols: [
              { symbolLatex: 'm', meaning: 'Khối lượng của vật nặng', unit: 'kg', isVector: false },
              { symbolLatex: 'v', meaning: 'Tốc độ tức thời của vật', unit: 'm/s', isVector: false },
              { symbolLatex: 'h', meaning: 'Độ cao của vật so với mốc thế năng', unit: 'm', isVector: false },
              { symbolLatex: 'W', meaning: 'Tổng cơ năng của vật', unit: 'J', isVector: false },
            ],
            conditions: 'Vật chuyển động trong trọng trường chỉ chịu tác dụng của trọng lực (hoặc các lực khác không sinh công, bỏ qua ma sát/lực cản).',
            relationships: 'Tại vị trí cao nhất (v = 0): W = mgh_max (thế năng cực đại). Tại vị trí thấp nhất (h = 0): W = ½mv_max² (động năng cực đại). Suy ra v_max = √(2gh_max).',
            realWorldExample: 'Tàu lượn siêu tốc (Roller Coaster) được kéo lên đỉnh dốc đầu tiên để tích thế năng, sau đó tự lao xuống chuyển hóa thành động năng.',
            simulationId: 'bai-26-bao-toan-co-nang',
          },
        ],
        miniQuestions: [
          {
            id: 'q-b26-1',
            chapterId: 'chuong-4',
            lessonId: 'bai-26',
            simulationId: 'bai-26-bao-toan-co-nang',
            type: 'mcq',
            typeLabel: 'Bảo toàn cơ năng',
            question:
              'Khi con lắc đơn đi từ vị trí biên cao nhất xuống vị trí cân bằng thấp nhất (bỏ qua lực cản không khí), nhận định nào đúng?',
            options: [
              'Thế năng giảm dần, động năng tăng dần nhưng tổng cơ năng không đổi',
              'Cả động năng và thế năng đều tăng dần',
              'Động năng giảm dần còn thế năng tăng dần',
              'Tổng cơ năng tăng gấp đôi tại vị trí thấp nhất',
            ],
            correctOptionIndex: 0,
            explanation: 'Độ cao h giảm về 0 nên W_t giảm, tốc độ v tăng cực đại nên W_đ tăng, còn tổng W = W_đ + W_t bảo toàn.',
            relatedFormulaLatex: 'W = \\frac{1}{2} m v^2 + m g h = \\text{const}',
          },
        ],
      },
      {
        id: 'bai-27',
        code: 'Bài 27',
        title: 'Hiệu suất',
        chapterId: 'chuong-4',
        hasSimulation: false,
        theory: {
          phenomenon: 'Động cơ thực tế luôn tỏa một phần nhiệt hao phí ra môi trường bên cạnh phần năng lượng có ích.',
          essence: 'Hiệu suất đánh giá tỉ lệ năng lượng có ích thu được so với tổng năng lượng toàn phần cung cấp.',
          sgkNote: 'Bài lý thuyết ứng dụng — không có thí nghiệm tổng quát riêng trong tài liệu nguồn.',
        },
        formulas: [],
        miniQuestions: [],
      },
    ],
  },
  {
    id: 'chuong-5',
    roman: 'Chương V',
    title: 'Động lượng',
    subtitle: 'Vectơ động lượng, va chạm mềm, va chạm đàn hồi và bảo toàn động lượng',
    accentColor: 'from-violet-500 to-blue-500',
    iconName: 'ArrowLeftRight',
    totalLessonsCount: 3,
    simulationsCount: 1,
    lessons: [
      {
        id: 'bai-28',
        code: 'Bài 28',
        title: 'Khái niệm động lượng và xung lượng',
        chapterId: 'chuong-5',
        hasSimulation: false,
        theory: {
          phenomenon: 'Một quả bóng đá bay nhanh hoặc một xe tải lăn chậm đều rất khó chặn dừng đột ngột.',
          essence: 'Tích khối lượng và vectơ vận tốc đặc trưng cho khả năng truyền chuyển động khi tương tác va chạm.',
          sgkNote: 'Bài xây dựng khái niệm — tích hợp trực tiếp trong mô phỏng va chạm Bài 29 & 30.',
        },
        formulas: [],
        miniQuestions: [],
      },
      {
        id: 'bai-29-30',
        code: 'Bài 29 & 30',
        title: 'Định luật bảo toàn động lượng & Các loại va chạm',
        chapterId: 'chuong-5',
        hasSimulation: true,
        simulationId: 'bai-29-30-bao-toan-dong-luong',
        generalExperimentDocx:
          'Khảo sát hai xe lăn chuyển động va chạm mềm và va chạm đàn hồi trên đệm khí nằm ngang có cổng quang điện đo vận tốc trước và sau va chạm.',
        theory: {
          phenomenon:
            'Trong va chạm mềm, hai xe khóa dính vào nhau cùng trôi đi với vận tốc chung. Trong va chạm đàn hồi (nhờ lá thép đàn hồi ở đầu xe), hai xe nảy tách nhau ra. Ở cả hai chế độ, tổng vectơ động lượng trước và sau va chạm luôn bằng nhau!',
          essence:
            'Một hệ vật được coi là hệ kín trên phương ngang khi ngoại lực triệt tiêu (trọng lực cân bằng phản lực đệm khí, bỏ qua ma sát). Trong hệ kín, tổng vectơ động lượng của hệ được bảo toàn. Lưu ý động lượng là đại lượng vectơ nên khi chiếu lên trục tọa độ phải chú ý dấu âm/dương của vận tốc!',
          idealAssumptions: [
            'Hệ hai xe trên đệm khí ngang là hệ kín theo phương ngang (bỏ qua ma sát trượt và sức cản không khí).',
          ],
          quantities: [
            { symbolLatex: '\\vec{p}', name: 'Động lượng của một vật', unit: 'kg·m/s', isVector: true, description: 'Luôn cùng hướng với vectơ vận tốc v⃗: p⃗ = m·v⃗.' },
            { symbolLatex: '\\vec{v}_1, \\vec{v}_2', name: 'Vận tốc hai xe trước va chạm', unit: 'm/s', isVector: true, description: 'Mang dấu dương (+) nếu theo chiều trục Ox, dấu âm (−) nếu ngược chiều.' },
            { symbolLatex: "\\vec{v}'_1, \\vec{v}'_2", name: 'Vận tốc hai xe sau va chạm', unit: 'm/s', isVector: true, description: 'Bằng nhau nếu là va chạm mềm hoàn toàn.' },
          ],
        },
        formulas: [
          {
            id: 'f-b29-momentum',
            chapterId: 'chuong-5',
            lessonId: 'bai-29-30',
            lessonTitle: 'Bài 29 & 30: Định luật bảo toàn động lượng',
            title: 'Động lượng và Định luật bảo toàn động lượng',
            latex:
              "\\vec{p} = m \\cdot \\vec{v} \\quad ; \\quad m_1 \\vec{v}_1 + m_2 \\vec{v}_2 = m_1 \\vec{v}'_1 + m_2 \\vec{v}'_2",
            rawDocxText: "p⃗ = m·v⃗ ; m₁·v⃗₁ + m₂·v⃗₂ = m₁·v⃗'₁ + m₂·v⃗'₂",
            symbols: [
              { symbolLatex: 'm_1, m_2', meaning: 'Khối lượng xe 1 và xe 2', unit: 'kg', isVector: false },
              { symbolLatex: '\\vec{v}_1, \\vec{v}_2', meaning: 'Vectơ vận tốc hai xe ngay trước va chạm', unit: 'm/s', isVector: true },
              { symbolLatex: "\\vec{v}'_1, \\vec{v}'_2", meaning: 'Vectơ vận tốc hai xe ngay sau va chạm', unit: 'm/s', isVector: true },
            ],
            conditions: 'Hệ cô lập (hệ kín) hoặc tổng ngoại lực theo phương khảo sát bằng 0.',
            relationships: 'Trong cả va chạm đàn hồi lẫn va chạm mềm, tổng động lượng đều bảo toàn (nhưng va chạm mềm có một phần động năng biến thành nhiệt/biến dạng).',
            realWorldExample: 'Tên lửa đẩy phụt luồng khí nóng tốc độ cao về phía sau để tạo động lượng đẩy thân tên lửa bay lên phía trước trong chân không.',
            simulationId: 'bai-29-30-bao-toan-dong-luong',
          },
        ],
        miniQuestions: [
          {
            id: 'q-b29-1',
            chapterId: 'chuong-5',
            lessonId: 'bai-29-30',
            simulationId: 'bai-29-30-bao-toan-dong-luong',
            type: 'numeric',
            typeLabel: 'Bài tập va chạm',
            question:
              'Xe 1 (m₁ = 2 kg) chuyển động với v₁ = 3 m/s đến va chạm mềm dính vào xe 2 (m₂ = 1 kg) đang đứng yên (v₂ = 0). Vận tốc chung của hai xe sau va chạm là bao nhiêu m/s?',
            correctNumeric: 2,
            numericTolerance: 0.05,
            numericUnit: 'm/s',
            explanation: "Bảo toàn động lượng: m₁v₁ + 0 = (m₁ + m₂)v' ⇒ v' = (2 × 3) / (2 + 1) = 2 m/s.",
            relatedFormulaLatex: "m_1 \\vec{v}_1 + m_2 \\vec{v}_2 = m_1 \\vec{v}'_1 + m_2 \\vec{v}'_2",
          },
        ],
      },
    ],
  },
  {
    id: 'chuong-6',
    roman: 'Chương VI',
    title: 'Chuyển động tròn',
    subtitle: 'Quỹ đạo tròn đều, tốc độ góc, gia tốc hướng tâm và lực hướng tâm',
    accentColor: 'from-rose-500 to-purple-600',
    iconName: 'Orbit',
    totalLessonsCount: 2,
    simulationsCount: 1,
    lessons: [
      {
        id: 'bai-31',
        code: 'Bài 31',
        title: 'Động học chuyển động tròn đều',
        chapterId: 'chuong-6',
        hasSimulation: false,
        theory: {
          phenomenon: 'Đầu cánh quạt hay cabin vòng đu quay vạch ra đường tròn với tốc độ không đổi nhưng hướng vận tốc xoay liên tục.',
          essence: 'Vectơ vận tốc trong chuyển động tròn đều luôn tiếp tuyến với quỹ đạo tại mỗi điểm.',
          sgkNote: 'Bài khái niệm động học tròn — trực quan hóa các vectơ trực tiếp trong mô phỏng Bài 32.',
        },
        formulas: [],
        miniQuestions: [],
      },
      {
        id: 'bai-32',
        code: 'Bài 32',
        title: 'Lực hướng tâm và gia tốc hướng tâm',
        chapterId: 'chuong-6',
        hasSimulation: true,
        simulationId: 'bai-32-luc-huong-tam',
        generalExperimentDocx:
          'Quay tròn đều vật nặng buộc dây luồn qua ống trụ thẳng đứng nối với lực kế/quả nặng đối trọng để kiểm nghiệm độ lớn lực hướng tâm theo bán kính và tốc độ quay.',
        theory: {
          phenomenon:
            'Khi quay vật nhanh hơn hoặc thu ngắn bán kính dây quay ở cùng tốc độ dài, lực kế giữ dây bị kéo căng mạnh hơn rõ rệt. Nếu tuột dây (mất lực hướng tâm), vật lập tức văng theo phương tiếp tuyến!',
          essence:
            'Dù tốc độ dài v không đổi, hướng của vectơ vận tốc v⃗ đổi liên tục nên vật luôn có gia tốc hướng thẳng vào tâm quỹ đạo (a_ht). Hợp lực gây ra gia tốc này gọi là lực hướng tâm (không phải một loại lực mới, mà là vai trò của lực căng dây, lực hấp dẫn, lực ma sát nghỉ...).',
          idealAssumptions: [
            'Vật chuyển động tròn đều trên mặt phẳng ngang nhẵn; bỏ qua ma sát giữa dây với miệng ống trụ.',
          ],
          quantities: [
            { symbolLatex: '\\vec{v}', name: 'Vận tốc dài (tiếp tuyến)', unit: 'm/s', isVector: true, description: 'Luôn vuông góc với bán kính quỹ đạo.' },
            { symbolLatex: '\\omega', name: 'Tốc độ góc', unit: 'rad/s', isVector: false, description: 'Góc quét được ở tâm trong một giây (v = ω·r).' },
            { symbolLatex: '\\vec{a}_{ht}', name: 'Gia tốc hướng tâm', unit: 'm/s²', isVector: true, description: 'Luôn hướng vuông góc với v⃗ vào tâm quỹ đạo.' },
            { symbolLatex: '\\vec{F}_{ht}', name: 'Lực hướng tâm', unit: 'N', isVector: true, description: 'Hợp lực hướng về tâm giữ vật trên đường tròn.' },
          ],
        },
        formulas: [
          {
            id: 'f-b32-centripetal',
            chapterId: 'chuong-6',
            lessonId: 'bai-32',
            lessonTitle: 'Bài 32: Lực hướng tâm và gia tốc hướng tâm',
            title: 'Gia tốc hướng tâm và lực hướng tâm',
            latex:
              'a_{ht} = \\frac{v^2}{r} = \\omega^2 \\cdot r \\quad ; \\quad F_{ht} = \\frac{m \\cdot v^2}{r} = m \\cdot \\omega^2 \\cdot r',
            rawDocxText: 'a_ht = v² / r = ω²·r ; F_ht = m·v² / r = m·ω²·r',
            symbols: [
              { symbolLatex: 'm', meaning: 'Khối lượng vật chuyển động tròn', unit: 'kg', isVector: false },
              { symbolLatex: 'v', meaning: 'Tốc độ dài trên quỹ đạo', unit: 'm/s', isVector: true },
              { symbolLatex: '\\omega', meaning: 'Tốc độ góc', unit: 'rad/s', isVector: false },
              { symbolLatex: 'r', meaning: 'Bán kính quỹ đạo tròn', unit: 'm', isVector: false },
            ],
            conditions: 'Chuyển động tròn đều bán kính r.',
            relationships: 'Khi giữ v không đổi: F_ht tỉ lệ nghịch với r và tỉ lệ thuận với v². Khi giữ ω không đổi: F_ht tỉ lệ thuận với r.',
            realWorldExample: 'Mặt đường ở đoạn cua cao tốc được thiết kế nghiêng vào tâm khúc cua để hợp lực của trọng lực và phản lực đóng vai trò lực hướng tâm giữ xe không văng ra ngoài.',
            simulationId: 'bai-32-luc-huong-tam',
          },
        ],
        miniQuestions: [
          {
            id: 'q-b32-1',
            chapterId: 'chuong-6',
            lessonId: 'bai-32',
            simulationId: 'bai-32-luc-huong-tam',
            type: 'numeric',
            typeLabel: 'Tính toán',
            question:
              'Một vật khối lượng m = 0,5 kg chuyển động tròn đều trên quỹ đạo bán kính r = 2 m với tốc độ dài v = 4 m/s. Độ lớn lực hướng tâm tác dụng lên vật là bao nhiêu Newton?',
            correctNumeric: 4,
            numericTolerance: 0.05,
            numericUnit: 'N',
            explanation: 'F_ht = m·v² / r = 0,5 × 4² / 2 = 0,5 × 16 / 2 = 4 N.',
            relatedFormulaLatex: 'F_{ht} = \\frac{m \\cdot v^2}{r}',
          },
        ],
      },
    ],
  },
  {
    id: 'chuong-7',
    roman: 'Chương VII',
    title: 'Biến dạng của vật rắn. Áp suất chất lỏng',
    subtitle: 'Định luật Hooke về lực đàn hồi lò xo, khối lượng riêng và áp suất thủy tĩnh',
    accentColor: 'from-cyan-400 to-teal-500',
    iconName: 'Droplets',
    totalLessonsCount: 2,
    simulationsCount: 2,
    lessons: [
      {
        id: 'bai-33',
        code: 'Bài 33',
        title: 'Biến dạng của vật rắn (Định luật Hooke)',
        chapterId: 'chuong-7',
        hasSimulation: true,
        simulationId: 'bai-33-bien-dang-lo-xo',
        generalExperimentDocx:
          'Treo lần lượt các quả nặng có khối lượng tăng dần vào đầu dưới lò xo thẳng đứng, đo độ dãn Δl để khảo sát sự tỉ lệ giữa lực đàn hồi và độ biến dạng.',
        theory: {
          phenomenon:
            'Treo 1 quả nặng lò xo dãn thêm 2 cm; treo 2 quả nặng giống nhau lò xo dãn 4 cm; treo 3 quả nặng lò xo dãn 6 cm. Khi tháo quả nặng ra (trong giới hạn đàn hồi), lò xo co về đúng chiều dài tự nhiên ban đầu l₀.',
          essence:
            'Trong giới hạn đàn hồi, độ lớn lực đàn hồi của lò xo tỉ lệ thuận với độ biến dạng |Δl| = |l − l₀|. Hệ số tỉ lệ k gọi là độ cứng của lò xo. Lực đàn hồi luôn hướng ngược chiều biến dạng để đưa lò xo về chiều dài tự nhiên.',
          idealAssumptions: [
            'Biến dạng của lò xo nằm trong giới hạn đàn hồi; bỏ qua khối lượng bản thân lò xo.',
          ],
          quantities: [
            { symbolLatex: '\\vec{F}_{\\text{đh}}', name: 'Lực đàn hồi của lò xo', unit: 'N', isVector: true, description: 'Cân bằng với trọng lượng P = mg khi quả nặng đứng yên.' },
            { symbolLatex: 'k', name: 'Độ cứng (hệ số đàn hồi) của lò xo', unit: 'N/m', isVector: false, description: 'Đặc trưng cho từng lò xo (lò xo càng cứng k càng lớn).' },
            { symbolLatex: '|\\Delta l|', name: 'Độ biến dạng (độ dãn hoặc nén)', unit: 'm', isVector: false, description: '|l − l₀|, phải đổi sang mét (m) khi tính với k theo N/m!' },
          ],
        },
        formulas: [
          {
            id: 'f-b33-hooke',
            chapterId: 'chuong-7',
            lessonId: 'bai-33',
            lessonTitle: 'Bài 33: Biến dạng của vật rắn',
            title: 'Định luật Hooke',
            latex: 'F_{\\text{đh}} = k \\cdot |\\Delta l|',
            rawDocxText: 'F_đh = k · |Δl|',
            symbols: [
              { symbolLatex: 'F_{\\text{đh}}', meaning: 'Độ lớn lực đàn hồi xuất hiện ở lò xo', unit: 'N', isVector: true },
              { symbolLatex: 'k', meaning: 'Độ cứng của lò xo', unit: 'N/m', isVector: false },
              { symbolLatex: '|\\Delta l|', meaning: 'Độ biến dạng |l − l₀| của lò xo', unit: 'm', isVector: false },
            ],
            conditions: 'Trong giới hạn đàn hồi của lò xo.',
            relationships: 'Đồ thị F_đh theo |Δl| là đoạn thẳng đi qua gốc tọa độ có hệ số góc chính bằng độ cứng k.',
            realWorldExample: 'Hệ thống giảm xóc lò xo trên xe máy và lực kế lò xo trong phòng thí nghiệm đều chế tạo dựa trên Định luật Hooke.',
            simulationId: 'bai-33-bien-dang-lo-xo',
          },
        ],
        miniQuestions: [
          {
            id: 'q-b33-1',
            chapterId: 'chuong-7',
            lessonId: 'bai-33',
            simulationId: 'bai-33-bien-dang-lo-xo',
            type: 'numeric',
            typeLabel: 'Định luật Hooke',
            question:
              'Một lò xo có độ cứng k = 50 N/m treo thẳng đứng. Khi kéo dãn một đoạn |Δl| = 0,06 m (trong giới hạn đàn hồi) thì độ lớn lực đàn hồi là bao nhiêu Newton?',
            correctNumeric: 3,
            numericTolerance: 0.05,
            numericUnit: 'N',
            explanation: 'F_đh = k · |Δl| = 50 × 0,06 = 3 N.',
            relatedFormulaLatex: 'F_{\\text{đh}} = k \\cdot |\\Delta l|',
          },
        ],
      },
      {
        id: 'bai-34',
        code: 'Bài 34',
        title: 'Khối lượng riêng. Áp suất chất lỏng',
        chapterId: 'chuong-7',
        hasSimulation: true,
        simulationId: 'bai-34-ap-suat-chat-long',
        generalExperimentDocx:
          'Sử dụng bình chất lỏng có áp kế đo tại nhiều độ sâu khác nhau và bình thông nhau để khảo sát sự phụ thuộc của áp suất chất lỏng vào độ sâu h và khối lượng riêng ρ.',
        theory: {
          phenomenon:
            'Khi lặn càng sâu dưới hồ bơi, màng nhĩ chịu sức ép càng lớn. Trong bình có các lỗ nhỏ ở thành bên, lỗ ở càng sâu gần đáy thì tia nước bắn ra càng mạnh và xa hơn.',
          essence:
            'Do chịu trọng lực, các lớp chất lỏng phía trên đè lên các lớp phía dưới tạo ra áp suất thủy tĩnh truyền đi theo mọi hướng. Tại độ sâu h tính từ mặt thoáng, áp suất tuyệt đối bằng tổng áp suất khí quyển p₀ trên mặt thoáng và áp suất cột chất lỏng ρgh.',
          idealAssumptions: [
            'Chất lỏng đứng yên, đồng chất và không chịu nén (khối lượng riêng ρ không đổi theo độ sâu).',
          ],
          quantities: [
            { symbolLatex: '\\rho', name: 'Khối lượng riêng của chất lỏng', unit: 'kg/m³', isVector: false, description: 'Khối lượng của một đơn vị thể tích chất lỏng (ρ = m/V).' },
            { symbolLatex: 'h', name: 'Độ sâu tính từ mặt thoáng chất lỏng', unit: 'm', isVector: false, description: 'Lưu ý tính từ mặt thoáng đi xuống, không phải từ đáy bình đi lên!' },
            { symbolLatex: 'p_0', name: 'Áp suất khí quyển trên mặt thoáng', unit: 'Pa (N/m²)', isVector: false, description: 'Xấp xỉ 101 325 Pa (thường lấy 10⁵ Pa ở mực nước biển).' },
            { symbolLatex: 'p', name: 'Áp suất toàn phần tại độ sâu h', unit: 'Pa', isVector: false, description: 'Đại lượng vô hướng tác dụng vuông góc lên mọi diện tích đặt trong lòng chất lỏng.' },
          ],
        },
        formulas: [
          {
            id: 'f-b34-fluid',
            chapterId: 'chuong-7',
            lessonId: 'bai-34',
            lessonTitle: 'Bài 34: Khối lượng riêng. Áp suất chất lỏng',
            title: 'Khối lượng riêng và Áp suất chất lỏng theo độ sâu',
            latex:
              '\\rho = \\frac{m}{V} \\quad ; \\quad \\Delta p = \\rho \\cdot g \\cdot \\Delta h \\quad ; \\quad p = p_0 + \\rho \\cdot g \\cdot h',
            rawDocxText: 'ρ = m / V ; Δp = ρ·g·Δh ; p = p₀ + ρ·g·h',
            symbols: [
              { symbolLatex: 'm, V', meaning: 'Khối lượng và thể tích khối chất', unit: 'kg, m³', isVector: false },
              { symbolLatex: '\\rho', meaning: 'Khối lượng riêng chất lỏng', unit: 'kg/m³', isVector: false },
              { symbolLatex: '\\Delta h, h', meaning: 'Độ chênh lệch độ sâu và độ sâu dưới mặt thoáng', unit: 'm', isVector: false },
              { symbolLatex: 'p_0, p', meaning: 'Áp suất khí quyển và áp suất tuyệt đối tại độ sâu h', unit: 'Pa', isVector: false },
            ],
            conditions: 'Chất lỏng đứng yên (thủy tĩnh) trong trọng trường đều g.',
            relationships: 'Trong bình thông nhau chứa cùng một chất lỏng đứng yên, mọi điểm trên cùng mặt phẳng ngang có cùng áp suất nên mực mặt thoáng ở các nhánh luôn ngang bằng nhau.',
            realWorldExample: 'Thân đập thủy điện luôn được xây rất dày ở phần chân đáy đập để chịu được áp suất nước cực lớn ở độ sâu lớn.',
            simulationId: 'bai-34-ap-suat-chat-long',
          },
        ],
        miniQuestions: [
          {
            id: 'q-b34-1',
            chapterId: 'chuong-7',
            lessonId: 'bai-34',
            simulationId: 'bai-34-ap-suat-chat-long',
            type: 'numeric',
            typeLabel: 'Tính toán áp suất',
            question:
              'Cho nước có ρ = 1000 kg/m³ và g = 9,8 m/s². Độ chênh lệch áp suất Δp giữa hai điểm cách nhau độ sâu Δh = 2 m trong lòng nước là bao nhiêu kPa (1 kPa = 1000 Pa)?',
            correctNumeric: 19.6,
            numericTolerance: 0.2,
            numericUnit: 'kPa',
            explanation: 'Δp = ρ·g·Δh = 1000 × 9,8 × 2 = 19 600 Pa = 19,6 kPa.',
            relatedFormulaLatex: '\\Delta p = \\rho \\cdot g \\cdot \\Delta h',
          },
        ],
      },
    ],
  },
];
