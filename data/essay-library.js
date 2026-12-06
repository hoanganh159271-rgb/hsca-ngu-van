/* =========================================================
 * HSCA Ngữ văn · HCMUE
 * Dữ liệu bổ sung:
 * 1. Giải mã chuyên sâu 5 câu sai bài Test đầu vào (HSCA_BASELINE_ERRORS)
 * 2. Kho Dàn ý 200 chữ & 600 chữ theo Trung tâm (HSCA_CENTER_OUTLINES)
 * 3. Kho Bài mẫu toàn văn đọc trực tiếp (HSCA_SAMPLE_ESSAYS)
 * 4. Kho Tài liệu & Bài điểm cao trên Google Drive (HSCA_DRIVE_SAMPLES)
 * ========================================================= */

window.HSCA_BASELINE_ERRORS = {
  meta: {
    testId: 'hsca-2025-minh-hoa',
    testName: 'Đề minh họa ĐGNL Chuyên biệt HSCA 2025 (Phần I: Đọc hiểu)',
    date: '03/12/2026',
    scoreText: '15/20 (7,50/10)',
    duration: '23:32',
    level: 'Mức B',
    summary: 'Văn bản thông tin đạt 5/5 (100%), Văn bản nghị luận đạt 5/7 (71,4% — sai Câu 9, Câu 12), Văn bản nghệ thuật Thơ đạt 5/8 (62,5% — sai Câu 16, Câu 17, Câu 18).'
  },
  items: [
    {
      questionId: 9,
      passageId: 'nl2',
      passageLabel: 'Ngữ liệu 2',
      category: 'Văn bản nghị luận xã hội',
      moduleId: 'cd2-nghi-luan',
      moduleCode: 'Chuyên đề 2',
      userPicked: 'C',
      correctAnswer: 'A',
      trapName: 'Bẫy cấu trúc lập luận',
      prompt: 'Dòng nào dưới đây nêu đúng cách sắp xếp, trình bày luận đề và các luận điểm trong văn bản?',
      quote: null,
      options: {
        A: 'Nêu luận đề, sau đó triển khai thành các luận điểm cụ thể.',
        B: 'Từ các luận điểm cụ thể, khái quát, tổng hợp thành luận đề.',
        C: 'Từ luận đề triển khai thành các luận điểm, sau đó tổng hợp, mở rộng các luận điểm.',
        D: 'Các luận điểm được trình bày tương đối độc lập và hướng đến luận đề ẩn.'
      },
      trapAnalysis: 'Dễ nhầm đoạn kết cảnh báo ở cuối kỹ năng thứ 3 thành phần tổng hợp, mở rộng toàn bài (mô hình tổng – phân – hợp). Thực tế văn bản không có đoạn kết luận khái quát lại cả 3 kỹ năng đã nêu.',
      detailedExplanation: 'Đoạn 1 nêu trực diện luận đề: nhà trường cần chuẩn bị cho học sinh ba loại kỹ năng quan trọng trong thế kỷ mới. Ba đoạn tiếp theo triển khai song song ba luận điểm tương ứng (tạo ra giá trị mới, điều hòa căng thẳng & mâu thuẫn, làm việc với tinh thần trách nhiệm) — đây là mô hình diễn dịch chuẩn (A). Loại B (quy nạp — luận đề nằm cuối bài) và loại D (luận đề ẩn).',
      fixStrategy: 'Đọc nhanh câu chủ đề đoạn 1 và toàn bộ đoạn cuối cùng: chỉ chọn "tổng hợp, mở rộng" khi đoạn cuối thực sự quay lại thu gọn và khái quát toàn bộ các luận điểm trước đó.',
      actionStep: 'Vẽ sơ đồ cấu trúc lập luận (diễn dịch, quy nạp, tổng-phân-hợp, song hành) cho 5 văn bản nghị luận mẫu trong Chuyên đề 2.'
    },
    {
      questionId: 12,
      passageId: 'nl2',
      passageLabel: 'Ngữ liệu 2',
      category: 'Văn bản nghị luận xã hội',
      moduleId: 'cd2-nghi-luan',
      moduleCode: 'Chuyên đề 2',
      userPicked: 'A',
      correctAnswer: 'B',
      trapName: 'Bẫy mục đích viết vs thao tác cục bộ',
      prompt: 'Dòng nào dưới đây thể hiện mục đích viết của văn bản trên?',
      quote: null,
      options: {
        A: 'Làm rõ mối quan hệ giữa các kỹ năng quan trọng của thế kỷ mới.',
        B: 'Đề xuất một triết lý giáo dục cho nhà trường trong thế kỷ mới.',
        C: 'Cảnh báo về sự xung đột giữa các ý tưởng, giữa các nền văn hóa.',
        D: 'Đề xuất biện pháp giải quyết các vấn đề cấp bách trong xã hội.'
      },
      trapAnalysis: 'Nhầm lẫn giữa mục đích viết toàn bài với mối quan hệ cục bộ tự suy diễn. Trong văn bản, ba kỹ năng được trình bày song song từng đoạn riêng, tác giả không hề phân tích quan hệ qua lại giữa chúng (nên A sai).',
      detailedExplanation: 'Toàn văn hướng về một quan niệm giáo dục cốt lõi: nhà trường thế kỷ mới không chỉ truyền đạt kiến thức mà phải trang bị cho học sinh ba năng lực nền tảng để thích ứng với thế giới đầy biến động — tức là đề xuất một triết lý giáo dục (B). Loại C vì chỉ là một chi tiết nhỏ ở đoạn 3; loại D vì phạm vi "vấn đề cấp bách trong xã hội" quá rộng so với trọng tâm nhà trường – học sinh.',
      fixStrategy: 'Áp dụng kỹ thuật Đọc ngược ý đồ: tự hỏi "Tác giả viết toàn bộ văn bản này nhằm định hướng nhận thức hoặc thay đổi cách làm nào trong đời sống?". Phương án đúng phải bao trùm tất cả các đoạn.',
      actionStep: 'Luyện nhận diện mục đích viết toàn bài qua các bài NLXH báo chí, phân biệt rạch ròi thao tác lập luận cục bộ với thông điệp bao quát.'
    },
    {
      questionId: 16,
      passageId: 'nl3',
      passageLabel: 'Ngữ liệu 3',
      category: 'Văn bản nghệ thuật - Thơ',
      moduleId: 'cd1-tho',
      moduleCode: 'Chuyên đề 1',
      userPicked: 'D',
      correctAnswer: 'B',
      trapName: 'Bẫy tách từ ngữ khỏi ngữ cảnh lịch sử',
      prompt: 'Cụm từ "tháng năm xao động" trong dòng thơ "Chúng tôi sống tháng năm xao động lắm" có ý nghĩa gì?',
      quote: null,
      options: {
        A: 'Chỉ khoảng thời gian tuổi thơ trong ký ức của chủ thể trữ tình.',
        B: 'Chỉ khoảng thời gian đầy biến động của lịch sử đất nước.',
        C: 'Chỉ khoảng thời gian tươi đẹp, nhiều hoài bão của tuổi trẻ.',
        D: 'Chỉ khoảng thời gian đáng nhớ nhất trên con đường hành quân.'
      },
      trapAnalysis: 'Hiểu cụm từ "tháng năm xao động" theo cảm xúc cá nhân bó hẹp trên đường hành quân (D), tách rời khỏi bối cảnh chiến tranh khốc liệt và hệ thống từ khóa chiến trường nằm ngay kề bên.',
      detailedExplanation: 'Đặt dòng thơ "Chúng tôi sống tháng năm xao động lắm" trong mạch liên kết trực tiếp với các câu kế tiếp ("Truy kích địch có rất nhiều đêm trắng", "Điểm chốt anh hùng", "vào mặt trận"): "tháng năm xao động" khái quát một thời đoạn lịch sử đất nước đầy biến động, ác liệt nhưng sục sôi khí thế ra trận (B). Loại A (tuổi thơ) và C (tươi đẹp, hoài bão đời thường).',
      fixStrategy: 'Nguyên tắc ngữ cảnh lịch sử: không giải mã từ ngữ thơ theo cảm tính tách lẻ; luôn đọc liền trước và liền sau 2–3 dòng để neo đúng vào không gian – thời gian nghệ thuật của tác phẩm.',
      actionStep: 'Ôn lại quy tắc giải mã từ ngữ thơ gắn liền hoàn cảnh sáng tác và thi pháp thời đại trong Chuyên đề 1.'
    },
    {
      questionId: 17,
      passageId: 'nl3',
      passageLabel: 'Ngữ liệu 3',
      category: 'Văn bản nghệ thuật - Thơ',
      moduleId: 'cd1-tho',
      moduleCode: 'Chuyên đề 1',
      userPicked: 'B',
      correctAnswer: 'A',
      trapName: 'Bẫy đồng nhất biểu tượng với bối cảnh lớn',
      prompt: 'Hình ảnh "hòn bi lăn" trong bài thơ có ý nghĩa gì?',
      quote: null,
      options: {
        A: 'Kỷ niệm tuổi thơ của người lính.',
        B: 'Ký ức chiến tranh của người lính.',
        C: 'Ước mơ thanh bình của người lính.',
        D: 'Ý chí quyết tâm của người lính.'
      },
      trapAnalysis: 'Do bài thơ mang bối cảnh mặt trận nên dễ suy diễn máy móc "hòn bi lăn" thành "Ký ức chiến tranh" (B), bỏ qua trường nghĩa gốc của trò chơi học trò và vế chú giải đứng ngay sau.',
      detailedExplanation: 'Hòn bi là đồ chơi thân thuộc của tuổi học trò; câu thơ còn viết rõ "Hòn bi lăn, lăn hết vòng tuổi nhỏ". Vì vậy đây là ẩn dụ cho thế giới kỷ niệm tuổi thơ trong trẻo, hồn nhiên vẫn được người lính trẻ mang theo vào chiến trường (A). Loại C và D vì gán ghép nghĩa trừu tượng quá xa hình tượng gốc.',
      fixStrategy: 'Kỹ thuật Phân tầng biểu tượng 3 nhịp: (1) Xác định nghĩa gốc vật thể (hòn bi = đồ chơi trẻ nhỏ), (2) Đọc cụm từ định hướng kề bên ("vòng tuổi nhỏ"), (3) Chốt lớp nghĩa biểu tượng bám sát trục nghĩa gốc.',
      actionStep: 'Luyện giải mã 20 hình tượng biểu tượng kinh điển trong thơ kháng chiến và thơ hiện đại ở Chuyên đề 1.'
    },
    {
      questionId: 18,
      passageId: 'nl3',
      passageLabel: 'Ngữ liệu 3',
      category: 'Văn bản nghệ thuật - Thơ',
      moduleId: 'cd1-tho',
      moduleCode: 'Chuyên đề 1',
      userPicked: 'D',
      correctAnswer: 'C',
      trapName: 'Bẫy bỏ sót hàm ý khẳng định của câu hỏi tu từ',
      prompt: 'Tác dụng của câu hỏi tu từ trong những dòng thơ dưới đây là gì?',
      quote: [
        'Nhưng trong những ba lô kia, ai bảo là không có',
        'Một hai ba giọng hát chú ve kim?'
      ],
      options: {
        A: 'Thể hiện sự tiếc nuối kỷ niệm tuổi thơ.',
        B: 'Thể hiện sự gắn bó với đồng đội.',
        C: 'Thể hiện sự trân trọng kỷ niệm tuổi thơ.',
        D: 'Thể hiện sự hồi tưởng về ký ức đời lính.'
      },
      trapAnalysis: 'Chọn D ("ký ức đời lính") vừa sai đối tượng hình tượng ("giọng hát chú ve kim" thuộc về tuổi thơ, không phải đời lính) vừa bỏ sót sắc thái khẳng định và thái độ nâng niu của câu hỏi tu từ.',
      detailedExplanation: 'Câu hỏi tu từ mang cấu trúc phủ định kép "ai bảo là không có / Một hai ba giọng hát chú ve kim?" thực chất là lời khẳng định chắc nịch: trong chiếc ba lô ra trận của người lính trẻ vẫn luôn cất giữ, nâng niu và trân trọng những kỷ niệm tuổi thơ êm đềm (C). Loại A vì giọng thơ không mang sắc thái "tiếc nuối" bi lụy; loại B vì đối tượng là ký ức tuổi thơ chứ không phải tình đồng đội.',
      fixStrategy: 'Gặp câu hỏi tu từ hãy đổi qua 2 bước: (1) Viết lại thành câu trần thuật để chốt ý khẳng định hay phủ định, (2) Đọc giọng điệu toàn đoạn để xác định chính xác thái độ (trân trọng, tự hào hay xót xa).',
      actionStep: 'Thực hành phân tích hiệu quả nghệ thuật của câu hỏi tu từ trong Chuyên đề 1 & Chuyên đề 7.'
    }
  ]
};

window.HSCA_CENTER_OUTLINES = [
  // ================= EMPIRE TEAM (7 DÀN Ý) =================
  {
    id: 'empire-cd4-d1',
    center: 'EMPIRE Team',
    length: '200',
    type: 'NLVH',
    title: 'Dạng 1: Đoạn văn 200 chữ phân tích Nhân vật truyện (4 trường hợp)',
    formulaTag: 'Hình tượng / Số phận – Bi kịch / Vẻ đẹp tâm hồn / Tâm trạng – Tâm lí',
    sourceDoc: 'EMPIRE Team · Chuyên đề Kĩ năng viết đoạn NLVH (Truyện) – Buổi 1',
    driveUrl: 'https://drive.google.com/drive/folders/1sfswxm3XJYZUi75ewdzm6nETMG2ptNjF?usp=drive_link',
    summary: 'Khung viết đoạn 200 chữ chuẩn biểu điểm 2,0đ EMPIRE áp dụng linh hoạt cho 4 kiểu lệnh hỏi về nhân vật (ví dụ minh họa: nhân vật Dí trong "Con dê bốn mắt" – Đỗ Bích Thúy).',
    steps: [
      {
        title: '1. Mở đoạn (0,25đ · 1–2 câu, KHÔNG xuống dòng)',
        detail: 'Dẫn dắt (trực tiếp hoặc gián tiếp) → Giới thiệu tác giả, tác phẩm → Nêu đúng trọng tâm lệnh hỏi (hình tượng / số phận – bi kịch / vẻ đẹp tâm hồn / diễn biến tâm trạng của nhân vật).'
      },
      {
        title: '2. Thân đoạn — Nhánh A: Phân tích biểu hiện từ văn bản (~120 chữ)',
        detail: '• Trường hợp 1 (Hình tượng): Bối cảnh xuất hiện → Ngoại hình/nghề nghiệp → Số phận/cuộc đời → Tính cách, phẩm chất.\n• Trường hợp 2 (Số phận/Bi kịch): Bối cảnh → Hoàn cảnh sống → Biến cố xảy ra → Tâm trạng/Hành động bộc lộ bi kịch.\n• Trường hợp 3 (Vẻ đẹp tâm hồn): Bối cảnh → Vẻ đẹp ngoại hình (nếu có) → Vẻ đẹp tâm hồn qua lời nói, cử chỉ, suy nghĩ.\n• Trường hợp 4 (Tâm trạng/Tâm lí): Bối cảnh (vd: mùa đông khắc nghiệt ở "Con dê bốn mắt") → Hoàn cảnh nảy sinh → Diễn biến qua từng sự việc (Dí uất ức → đẩy dê xuống vực → thẫn thờ quay về).'
      },
      {
        title: '3. Thân đoạn — Nhánh B: Đánh giá ý nghĩa & nghệ thuật (~40 chữ)',
        detail: '• Ý nghĩa đối với chủ đề, tư tưởng tác phẩm (vd: bi kịch tình yêu trước áp chế hủ tục cưới xin).\n• Nghệ thuật khắc họa nhân vật (miêu tả tâm lí qua hành động, cử chỉ, lời nói, điểm nhìn trần thuật).'
      },
      {
        title: '4. Kết đoạn & Sáng tạo (0,25đ + 0,25đ sáng tạo)',
        detail: 'Khẳng định nhân vật đại diện cho kiểu người/tầng lớp nào và tôn vinh tấm lòng thấu hiểu, phong cách riêng của nhà văn. Cài 1 nhận định lí luận văn học ngắn để ăn điểm sáng tạo.'
      }
    ],
    openCloseTemplates: [
      {
        label: 'Mở đoạn gián tiếp mẫu (Tâm trạng nhân vật)',
        text: 'Văn học là tấm gương phản chiếu tâm hồn con người, nơi những rung động thầm kín nhất được cất lời. Đến với [Tên tác phẩm] của [Tên tác giả], người đọc không khỏi ấn tượng trước diễn biến tâm trạng đầy phức tạp và chân thực của [Tên nhân vật].'
      },
      {
        label: 'Kết đoạn mẫu chuẩn EMPIRE',
        text: 'Bằng nghệ thuật miêu tả tâm lí tài tình, [Tên tác giả] không chỉ khắc họa thành công hình tượng [Tên nhân vật] đại diện cho [Kiểu nhân vật/tầng lớp] mà còn khẳng định tài năng và tấm lòng thấu hiểu sâu sắc dành cho con người.'
      }
    ],
    tips: 'Đọc thật kỹ lệnh hỏi xem đề hỏi Hình tượng chung hay khoanh vùng Số phận / Vẻ đẹp tâm hồn / Diễn biến tâm lí để tránh kể lể thừa thãi ngoài trọng tâm.'
  },
  {
    id: 'empire-cd4-d2',
    center: 'EMPIRE Team',
    length: '200',
    type: 'NLVH',
    title: 'Dạng 2: Đoạn văn 200 chữ phân tích Chủ đề truyện',
    formulaTag: 'Nhan đề + Nhân vật chính + Giá trị Hiện thực & Nhân đạo',
    sourceDoc: 'EMPIRE Team · Chuyên đề Kĩ năng viết đoạn NLVH (Truyện) – Buổi 1',
    driveUrl: 'https://drive.google.com/drive/folders/1sfswxm3XJYZUi75ewdzm6nETMG2ptNjF?usp=drive_link',
    summary: 'Cấu trúc phân tích chủ đề gắn chặt từ nhan đề đến hoàn cảnh, tính cách nhân vật và hai giá trị cốt lõi (hiện thực – nhân đạo), minh họa qua "Mùa tỏi cô đơn" (Nguyễn Thu Hằng).',
    steps: [
      {
        title: '1. Mở đoạn (~25 chữ)',
        detail: 'Giới thiệu tác giả, tác phẩm và gọi tên chính xác chủ đề trung tâm (vd: nghị lực sống, khát vọng vươn lên và giá trị của sự thấu hiểu qua nhân vật Miên trong "Mùa tỏi cô đơn").'
      },
      {
        title: '2. Giải mã Nhan đề + Nhân vật chính (~100 chữ)',
        detail: '• Phân tích nhan đề giàu sức gợi (nghĩa thực vùng đất/nhọc nhằn lao động + nghĩa ẩn dụ cho thân phận cô độc mà kiên cường).\n• Phân tích nhân vật chính qua 3 trục: Hoàn cảnh sống đầy biến cố → Tính cách nhẫn nại không khuất phục → Tâm hồn giàu tình nghĩa, hướng tới cái đẹp.'
      },
      {
        title: '3. Đánh giá hai tầng giá trị & Nghệ thuật (~45 chữ)',
        detail: '• Giá trị hiện thực (phản ánh đời sống nhọc nhằn, định kiến, bạo lực gia đình).\n• Giá trị nhân đạo (tôn vinh phẩm chất kiên cường, sẻ chia) + nghệ thuật miêu tả hành động, tâm lí, chi tiết ẩn dụ.'
      },
      {
        title: '4. Kết đoạn (~30 chữ)',
        detail: 'Khẳng định tình cảm, tấm lòng của nhà văn và bài học nhân sinh gửi lại cho người đọc.'
      }
    ],
    openCloseTemplates: [
      {
        label: 'Mở đoạn trực tiếp mẫu',
        text: 'Trong tác phẩm “Mùa tỏi cô đơn”, nhà văn Nguyễn Thu Hằng đã khắc họa thành công chủ đề về nghị lực sống, khát vọng vươn lên và giá trị của sự thấu hiểu thông qua hành trình nhẫn nại, kiên cường của nhân vật Miên.'
      },
      {
        label: 'Kết đoạn mẫu',
        text: 'Nguyễn Thu Hằng trong “Mùa tỏi cô đơn” không chỉ làm nổi bật chủ đề về sức sống bền bỉ của con người trước nghịch cảnh mà còn gửi gắm bài học nhân văn sâu sắc về niềm tin, sự tử tế và hi vọng.'
      }
    ],
    tips: 'Không tách rời chủ đề khỏi nhân vật và nhan đề; luôn chỉ rõ từ câu chữ nào trong truyện mà bạn rút ra được thông điệp ấy.'
  },
  {
    id: 'empire-cd4-d3',
    center: 'EMPIRE Team',
    length: '200',
    type: 'NLVH',
    title: 'Dạng 3: Đoạn văn 200 chữ phân tích Đặc sắc nghệ thuật truyện',
    formulaTag: 'Cốt truyện · Điểm nhìn · Tình huống · Nhân vật · Chi tiết · Giọng điệu',
    sourceDoc: 'EMPIRE Team · Chuyên đề Kĩ năng viết đoạn NLVH (Truyện) – Buổi 1',
    driveUrl: 'https://drive.google.com/drive/folders/1sfswxm3XJYZUi75ewdzm6nETMG2ptNjF?usp=drive_link',
    summary: 'Bảng kiểm 6 mũi nhọn kỹ thuật tự sự giúp chọn đúng 3–4 đặc sắc nghệ thuật đắt giá nhất của đoạn trích truyện mà không biến đoạn văn thành bảng liệt kê.',
    steps: [
      {
        title: '1. Mở đoạn (~25 chữ)',
        detail: 'Dẫn dắt về dấu ấn sáng tạo nghệ thuật của nhà văn → Giới thiệu tác phẩm và khẳng định sức hấp dẫn từ các phương diện hình thức nghệ thuật.'
      },
      {
        title: '2. Phân tích 3–4 yếu tố nghệ thuật tiêu biểu nhất (~115 chữ)',
        detail: 'Chọn lọc tinh túy nhất từ 7 phương diện (không dàn trải tất cả): Cốt truyện • Ngôi kể & Điểm nhìn (vd: ngôi thứ ba gắn điểm nhìn nội tâm nhân vật) • Tình huống truyện • Nghệ thuật khắc họa nhân vật (hành động, im lặng, đối lập) • Ngôn ngữ, chi tiết biểu tượng • Giọng điệu trần thuật • Kết truyện mở.'
      },
      {
        title: '3. Đánh giá hiệu quả biểu đạt (~35 chữ)',
        detail: 'Chỉ rõ các thủ pháp ấy cộng hưởng ra sao để làm bật chủ đề tư tưởng của tác phẩm và khẳng định cá tính sáng tạo của nhà văn.'
      },
      {
        title: '4. Kết đoạn (~25 chữ)',
        detail: 'Ghi nhận tài năng nghệ thuật và tấm lòng nhân đạo của tác giả đối với kiếp người.'
      }
    ],
    openCloseTemplates: [
      {
        label: 'Mở đoạn gián tiếp mẫu',
        text: 'Mỗi nhà văn đều có một lối đi của chính mình, có một cách cảm, cách kể mới mẻ. Khi viết về [đề tài/con người] trong [Tên tác phẩm], [Tên tác giả] đã dụng công lựa chọn những đặc sắc nghệ thuật, mang đến cho trang văn sức hấp dẫn riêng.'
      },
      {
        label: 'Kết đoạn mẫu',
        text: '[Tên tác giả] không chỉ khẳng định dấu ấn nghệ thuật riêng biệt mà còn gửi gắm vào [Tên tác phẩm] một tấm lòng nhân đạo bao la đối với những kiếp người nhẫn nại vươn lên giữa bão tố cuộc đời.'
      }
    ],
    tips: 'Tuyệt đối tránh chỉ gọi tên "ngôi kể thứ ba, giọng điệu trầm lắng" suông — mỗi yếu tố nghệ thuật phải đi kèm 1 dẫn chứng cụ thể và 1 câu giải thích hiệu quả thẩm mĩ.'
  },
  {
    id: 'empire-cd4-d4',
    center: 'EMPIRE Team',
    length: '200',
    type: 'NLVH',
    title: 'Dạng 4: Đoạn văn 200 chữ phân tích Tình huống truyện',
    formulaTag: 'Mô tả tình huống → Diễn biến → Tính chất → Giá trị nhân vật & chủ đề',
    sourceDoc: 'EMPIRE Team · Chuyên đề Kĩ năng viết đoạn NLVH (Truyện) – Buổi 2',
    driveUrl: 'https://drive.google.com/drive/folders/1sfswxm3XJYZUi75ewdzm6nETMG2ptNjF?usp=drive_link',
    summary: 'Quy trình phân tích tình huống hành động, tâm trạng hoặc nhận thức (minh họa qua cuộc trò chuyện dưới gốc cây gạo trong "Mùa hoa gạo đỏ" – Đặng Thị Phúc Hải).',
    steps: [
      {
        title: '1. Mở đoạn (~25 chữ)',
        detail: 'Giới thiệu tác giả, tác phẩm và nhận định khái quát về tình huống truyện (tình huống nhận thức / tâm lí / bước ngoặt).'
      },
      {
        title: '2. Phân tích cấu trúc Tình huống truyện (~110 chữ)',
        detail: '• Mô tả bối cảnh: không gian, thời gian, nhân vật (vd: chiều tháng Ba làng Ngái, cuộc gặp giữa Vy sau 10 năm bôn ba và Khải).\n• Diễn biến tình huống: sự việc nảy sinh, đối thoại/hành động và bước chuyển biến nhận thức nơi nhân vật.\n• Gọi tên tính chất tình huống: bất ngờ / éo le / kịch tính / nhận thức.'
      },
      {
        title: '3. Đánh giá tác dụng 2 chiều (~40 chữ)',
        detail: '• Với nhân vật: phơi bày mâu thuẫn nội tâm và khoảnh khắc thức tỉnh.\n• Với chủ đề, tư tưởng: gói thông điệp nhân sinh (vd: can đảm sống đúng bản ngã và chân thật).'
      },
      {
        title: '4. Kết đoạn (~25 chữ)',
        detail: 'Khẳng định bản lĩnh tạo dựng tình huống độc đáo của nhà văn và dư âm thức tỉnh nơi bạn đọc.'
      }
    ],
    openCloseTemplates: [
      {
        label: 'Mở đoạn gián tiếp trích dẫn Nguyễn Minh Châu',
        text: '“Tình huống truyện như một lát cắt trên thân cây cổ thụ mà qua từng đường vân thớ gỗ, ta có thể thấy được trăm năm của một đời thảo mộc” (Nguyễn Minh Châu). Ý nghĩa ấy đã được Đặng Thị Phúc Hải khéo léo gói trọn trong tình huống truyện của “Mùa hoa gạo đỏ”.'
      },
      {
        label: 'Kết đoạn mẫu',
        text: 'Với nghệ thuật tạo dựng tình huống độc đáo, [Tên tác phẩm] đã hoàn thành sứ mệnh khi để lại trong bạn đọc một khoảng lặng thức tỉnh cùng dư âm sâu sắc về bài học nhân sinh.'
      }
    ],
    tips: 'Nhớ phân loại trúng bản chất tình huống (tình huống nhận thức, tình huống hành động hay tình huống tâm trạng) ngay khi phân tích.'
  },
  {
    id: 'empire-cd4-d5',
    center: 'EMPIRE Team',
    length: '200',
    type: 'NLVH',
    title: 'Dạng 5: Đoạn văn 200 chữ phân tích Chi tiết đặc sắc',
    formulaTag: 'Vị trí chi tiết · Phương diện biểu đạt · Nghĩa biểu tượng & giải mã tâm lí',
    sourceDoc: 'EMPIRE Team · Chuyên đề Kĩ năng viết đoạn NLVH (Truyện) – Buổi 2',
    driveUrl: 'https://drive.google.com/drive/folders/1sfswxm3XJYZUi75ewdzm6nETMG2ptNjF?usp=drive_link',
    summary: 'Cách giải mã một chi tiết nghệ thuật đắt giá ("hạt bụi vàng của tác phẩm") từ vị trí xuất hiện đến lớp nghĩa biểu tượng và vai trò bộc lộ chủ đề.',
    steps: [
      {
        title: '1. Mở đoạn (~25 chữ)',
        detail: 'Dẫn dắt về vai trò chi tiết nhỏ mang thần thái tác phẩm → Trích đúng chi tiết đề bài yêu cầu và nêu tác giả, tác phẩm.'
      },
      {
        title: '2. Phân tích chi tiết theo 3 tầng (~110 chữ)',
        detail: '• Vị trí xuất hiện: nằm ở phần nào, đứng trước/sau sự việc gì, xuất hiện bao nhiêu lần.\n• Phương diện nội dung: thuộc bức tranh thiên nhiên, sinh hoạt hay nội tâm nhân vật.\n• Giải mã lớp nghĩa: nghĩa tả thực + nghĩa ẩn dụ/biểu tượng + tác dụng giải mã tâm lí nhân vật.'
      },
      {
        title: '3. Đánh giá vai trò kép (~40 chữ)',
        detail: 'Làm sáng rõ sự việc/tính cách nhân vật và trở thành điểm tựa bộc lộ trực tiếp chủ đề, tư tưởng tác phẩm.'
      },
      {
        title: '4. Kết đoạn (~25 chữ)',
        detail: 'Đánh giá tài năng chưng cất chi tiết của nhà văn và dư âm sâu lắng đọng lại trong tâm trí bạn đọc.'
      }
    ],
    openCloseTemplates: [
      {
        label: 'Mở đoạn gián tiếp mẫu',
        text: 'Một chi tiết nghệ thuật đắt giá trong truyện ngắn luôn mang sức mạnh thu trọn cả thần thái của tác phẩm. Trong [Tên tác phẩm] của [Tên tác giả], chi tiết [Trích chi tiết] đã hiện lên như một nét chấm phá kì diệu.'
      },
      {
        label: 'Kết đoạn mẫu',
        text: 'Sức gợi từ chi tiết vẫn đọng lại nơi tâm trí người đọc như một khoảng lặng ngân vang, thức tỉnh những rung cảm sâu sắc về bài học cuộc sống.'
      }
    ],
    tips: 'Đừng bao giờ tách rời chi tiết khỏi mạch văn trước và sau nó; chính vị trí xuất hiện giúp chi tiết bật lên sức nặng bước ngoặt.'
  },
  {
    id: 'empire-cd4-d6',
    center: 'EMPIRE Team',
    length: '200',
    type: 'NLVH',
    title: 'Dạng 6: Đoạn văn 200 chữ phân tích Yếu tố kì ảo trong truyện',
    formulaTag: 'Lăng kính kì ảo → Giải thiêng hiện thực → Tôn vinh phẩm chất nhân đạo',
    sourceDoc: 'EMPIRE Team · Chuyên đề Kĩ năng viết đoạn NLVH (Truyện) – Buổi 2',
    driveUrl: 'https://drive.google.com/drive/folders/1sfswxm3XJYZUi75ewdzm6nETMG2ptNjF?usp=drive_link',
    summary: 'Phương pháp giải mã yếu tố kì ảo trong cả truyện truyền kì lẫn truyện ngắn hiện đại (minh họa qua "Phẩm tiết" – Nguyễn Huy Thiệp).',
    steps: [
      {
        title: '1. Mở đoạn (~25 chữ)',
        detail: 'Dẫn dắt về bản chất "lăng kính đặc biệt" của yếu tố kì ảo → Giới thiệu tác phẩm và khẳng định vai trò nghệ thuật – tư tưởng.'
      },
      {
        title: '2. Chỉ ra & Phân tích vai trò yếu tố kì ảo (~110 chữ)',
        detail: '• Liệt kê chính xác các chi tiết kì ảo (nhân vật, sự việc, dấu hiệu siêu nhiên — vd: mây ngũ sắc, vết chàm ngón út, không gian mộ cổ lòng hồ).\n• Phân tích 3 chức năng: Mở thế giới vừa thực vừa ảo/giải thiêng lịch sử; Phản ánh hiện thực xã hội & giới hạn quyền lực con người; Tôn vinh vẻ đẹp phẩm tiết, giá trị nhân đạo.'
      },
      {
        title: '3. Đánh giá hiệu quả thẩm mĩ (~40 chữ)',
        detail: 'Tăng sức li kì lôi cuốn; truyền tải triết lí lịch sử – thân phận cái đẹp một cách nhẹ nhàng mà thấm thía; gợi bài học trân trọng cái đẹp.'
      },
      {
        title: '4. Kết đoạn (~25 chữ)',
        detail: 'Khẳng định phong cách độc đáo của tác giả và tấm lòng trân trọng, xót xa trước số phận cái đẹp.'
      }
    ],
    openCloseTemplates: [
      {
        label: 'Mở đoạn gián tiếp mẫu',
        text: 'Yếu tố kì ảo trong văn học không đơn thuần là sự bay bổng của trí tưởng tượng mà chính là “lăng kính đặc biệt” giúp nhà văn phản ánh bản chất của hiện thực và vẻ đẹp tâm hồn con người. Trong “Phẩm tiết” của Nguyễn Huy Thiệp, những yếu tố kì ảo đã trở thành điểm tựa nghệ thuật đắt giá, thể hiện chiều sâu tư tưởng của tác phẩm.'
      },
      {
        label: 'Kết đoạn mẫu',
        text: 'Bằng việc sử dụng linh hoạt yếu tố kì ảo, [Tên tác giả] không chỉ khẳng định tài năng và phong cách văn chương độc đáo mà còn thể hiện một tấm lòng trân trọng, đau xót trước số phận thăng trầm của cái đẹp giữa thời đại nhiều biến động.'
      }
    ],
    tips: 'Trong truyện hiện đại như Nguyễn Huy Thiệp, yếu tố kì ảo không nhằm minh họa cổ tích "ở hiền gặp lành" mà để giải thiêng lịch sử và đối chất quyền lực với cái đẹp.'
  },
  {
    id: 'empire-hsca-nlxh600',
    center: 'EMPIRE Team',
    length: '600',
    type: 'NLXH',
    title: 'Dàn ý Bài luận NLXH 600 chữ chuẩn Rubric 4,0 điểm H-SCA',
    formulaTag: '5 đoạn chuẩn · Ma trận 4 trục · Đoạn Phản biện ăn điểm Sáng tạo',
    sourceDoc: 'EMPIRE Team · Hướng dẫn kỹ năng & Giải đề minh họa HSCA 2025 (GV)',
    driveUrl: 'https://drive.google.com/drive/folders/1FvuUAXCUMXVKAXlQZUyGK_Gsg-HTB2lz?usp=drive_link',
    summary: 'Cấu trúc chuẩn 4,0 điểm cho Câu 2 Tự luận H-SCA (tương ứng bảng kiểm Rubric 11 ý), cân đối 40 phút làm bài và đạt ngưỡng 550–650 chữ.',
    steps: [
      {
        title: '1. Mở bài (0,25đ · ~60–80 chữ)',
        detail: 'Dẫn dắt trực tiếp từ bối cảnh xã hội/thời đại hoặc một nhận định ngắn, nêu trực diện vấn đề nghị luận và lập trường cá nhân.'
      },
      {
        title: '2. Giải thích khái niệm (0,50đ · ~60 chữ)',
        detail: 'Làm rõ nội hàm từ khóa trung tâm trong 2–3 câu gãy gọn, không giải thích từ điển lan man, đặt từ khóa trong bối cảnh người trẻ hôm nay.'
      },
      {
        title: '3. Thân bài — Phân tích, bàn luận & Dẫn chứng (2,00đ · ~280 chữ)',
        detail: 'Chọn 2 luận điểm sắc nhất theo Ma trận 4 trục (Cá nhân – Gia đình – Nhà trường – Xã hội). Mỗi luận điểm gồm: Lý lẽ chặt chẽ (Vì sao quan trọng? Biểu hiện ra sao?) + 1–2 dẫn chứng người thật việc thật tiêu biểu.'
      },
      {
        title: '4. Đoạn Phản biện / Mở rộng góc nhìn (0,50đ · ~100 chữ)',
        detail: 'Lật lại vấn đề ở chiều đối lập để bài viết sâu và tránh một chiều (vd: phân biệt "tự khẳng định thực chất" với "làm màu, phô trương, phủ nhận giá trị cộng đồng").'
      },
      {
        title: '5. Kết bài & Bài học Nhận thức – Hành động (0,50đ · ~70 chữ)',
        detail: 'Khẳng định lại giá trị vấn đề và rút ra bài học cụ thể về Nhận thức – Tư tưởng – Hành động của bản thân và thế hệ trẻ (0,25đ Sáng tạo nằm ở góc nhìn mới mẻ & diễn đạt).'
      }
    ],
    openCloseTemplates: [],
    tips: 'Dành 3–5 phút lập dàn ý ra nháp trước khi gõ ở Tab 3 để bài 600 chữ không bị lặp ý hoặc hụt phần phản biện.'
  },

  // ================= HỌC VĂN CÔ SƯƠNG MAI (6 DÀN Ý) =================
  {
    id: 'sm-chung-nlxh',
    center: 'Học Văn Cô Sương Mai',
    length: '200 & 600',
    type: 'NLXH',
    title: 'Kĩ năng chung viết NLXH: So sánh Đoạn 200 chữ & Bài 600 chữ',
    formulaTag: 'Quy tắc dẫn chứng (01 vs 01–03) · Phản đề · 6 cách Liên hệ bản thân',
    sourceDoc: 'Cô Sương Mai · CĐ1 Buổi 03 – Kĩ năng chung làm NLXH',
    driveUrl: 'https://drive.google.com/file/d/1ihQim5Hjoo1DlUABXLIonwPLvyoVXagH/view?usp=sharing',
    summary: 'Bảng đối chiếu tỷ lệ phân bổ dung lượng giữa Đoạn 200 chữ (±100) và Bài 600 chữ (±200), kèm kỹ thuật chọn bằng chứng thực tế và nâng cấp liên hệ bản thân.',
    steps: [
      {
        title: '1. Khống chế dung lượng & Mở đoạn / Mở bài',
        detail: '• Đoạn 200 chữ (100–300 chữ): Chậm nhất dòng thứ 3 phải xuất hiện VĐNL; ưu tiên viết Diễn dịch hoặc Tổng–Phân–Hợp.\n• Bài 600 chữ (400–800 chữ): Mở bài trực tiếp hoặc gián tiếp gọn từ 4–6 dòng, chốt rõ luận đề.'
      },
      {
        title: '2. Giải thích + Hệ thống luận điểm & Dẫn chứng',
        detail: '• Đoạn 200 chữ: Giải thích ~1 câu → Bình luận kèm ĐÚNG 01 dẫn chứng (3–5 dòng) → Hiện trạng ~1 câu → Giải pháp ~1 câu.\n• Bài 600 chữ: Giải thích ~1 đoạn ngắn → 2–3 luận điểm tách đoạn rõ → 01–03 dẫn chứng (nếu 1 dẫn chứng cần phân tích sâu 10–15 dòng; nếu nhiều hơn mỗi dẫn chứng 5–6 dòng). KHÔNG lấy dẫn chứng hư cấu hay bản thân.'
      },
      {
        title: '3. Kỹ thuật Phản đề (Lật ngược vấn đề)',
        detail: 'Khéo léo chèn ngắn sau khi giải quyết yêu cầu chính để tạo tư duy đa chiều: "Bao dung ≠ dung túng cái xấu"; "Can đảm ≠ liều lĩnh mù quáng"; "Bản sắc cá nhân ≠ vượt ranh giới đạo đức, pháp luật".'
      },
      {
        title: '4. Kết & Nâng cấp Liên hệ bản thân (6 hướng thoát khuôn)',
        detail: 'Tránh sáo rỗng "Là học sinh em sẽ...". Hãy liên hệ qua: (1) Sự thay đổi góc nhìn của chính tôi trước–nay; (2) Góc nhìn người trẻ đang loay hoay tập lớn; (3) Câu hỏi tự vấn cảnh tỉnh; (4) Hành động bé nhỏ cụ thể hằng ngày.'
      }
    ],
    openCloseTemplates: [
      {
        label: 'Mẫu Liên hệ bản thân nâng cấp (Tự vấn & Hành động)',
        text: 'Nhìn lại chính mình, tôi tự hỏi: Liệu mình đã thật sự ý thức về [VĐNL] một cách sâu sắc, hay vẫn còn lảng tránh và coi đó là chuyện chung? Tôi hiểu rằng [VĐNL] là một gam màu không thể thiếu trên hành trình trưởng thành, và tôi sẽ bắt đầu tô đậm gam màu ấy từ những lựa chọn tỉnh táo nhất mỗi ngày.'
      }
    ],
    tips: 'Đọc kỹ câu lệnh đề bài xem trọng tâm hỏi Ý nghĩa / Hậu quả / Giải pháp / Hai mặt để phân bổ số lượng câu cho đúng trọng tâm, tránh viết "dàn bài 5 bước" cứng nhắc.'
  },
  {
    id: 'sm-nlxh-tuoitre',
    center: 'Học Văn Cô Sương Mai',
    length: '600',
    type: 'NLXH',
    title: 'Dàn ý NLXH về Tuổi trẻ: Công thức "Dòng chảy thời đại" & "Phá khuôn"',
    formulaTag: 'Bối cảnh thời đại → Cơ hội/Thách thức → Yêu cầu mới · Tôi & Chúng ta',
    sourceDoc: 'Cô Sương Mai · CĐ2 Buổi 10 – NLXH về vấn đề liên quan đến Tuổi trẻ',
    driveUrl: 'https://drive.google.com/file/d/1JQyCyFg8XP2SF-3waydObjoMhscayLUz/view?usp=sharing',
    summary: 'Cách đào ý sâu sắc cho mọi đề tài Tuổi trẻ (bản lĩnh, vùng an toàn, khát vọng, AI) bằng góc nhìn người trong cuộc thay vì viết khẩu hiệu sáo mòn.',
    steps: [
      {
        title: '1. Mở bài — Gắn vấn đề với chân dung Tuổi trẻ & Thời đại',
        detail: 'Không mở sáo rỗng "Trong thời đại 4.0...". Dùng công thức Dòng chảy thời đại: Đặc điểm thực sự của thời đại (AI, quá tải tin tức, áp lực đồng trang lứa) → Cơ hội & Thách thức → Vì sao tuổi trẻ hôm nay càng cần VĐNL.'
      },
      {
        title: '2. Thân bài — Chuyển trục từ "HỌ" sang "TÔI và CHÚNG TA"',
        detail: 'Đặt chính mình vào tình huống 3 bước: (1) Nếu là tôi, vì sao tôi ngại/cần điều này? → (2) Điều nằm sau tâm lí ấy là gì? → (3) Khái quát thành lí lẽ sắc bén cho cả thế hệ.'
      },
      {
        title: '3. Phản biện theo kỹ thuật "Phá khuôn": "Tuổi trẻ phải…, nhưng…"',
        detail: 'Không biến lời khuyên đẹp thành chân lí tuyệt đối: "Tuổi trẻ cần dũng cảm, nhưng dũng cảm phải đi cùng hiểu biết"; "Tuổi trẻ nên dám thất bại, nhưng không đồng nghĩa lao vào sai lầm mà chẳng rút kinh nghiệm".'
      },
      {
        title: '4. Kết bài — Nâng cấp diễn đạt & Lựa chọn cá nhân',
        detail: 'Dùng hình ảnh ẩn dụ "hành trình – ngã rẽ – bản đồ – la bàn" hoặc cấu trúc đối lập "Không phải… mà là…"; khẳng định tiếng nói trách nhiệm của chính người viết trẻ.'
      }
    ],
    openCloseTemplates: [
      {
        label: 'Mở bài mẫu đề tài Tuổi trẻ (Trích dẫn Cửu Bá Đao)',
        text: 'Nhiều người ví von tuổi trẻ giống như một cơn mưa rào mùa hạ: ồn ào, gấp gáp nhưng cũng dễ nông nổi mắc sai lầm, thế nhưng “dẫu có cảm lạnh vì dầm mưa, tôi vẫn muốn được đắm mình trong cơn mưa ấy một lần nữa” (Cửu Bá Đao). Trong khúc ca rực rỡ ấy, [VĐNL] chính là mảnh ghép giúp người trẻ bước qua những ngã rẽ đầu đời một cách kiêu hãnh.'
      },
      {
        label: 'Kết bài mẫu đề tài Tuổi trẻ (Trích dẫn Xuân Diệu)',
        text: '“Nói làm chi rằng xuân vẫn tuần hoàn / Nếu tuổi trẻ chẳng hai lần thắm lại” — lời nhắc của Xuân Diệu đánh thức trong tôi ý thức trân trọng từng khoảnh khắc thời hoa niên. Đứng trước những ngã rẽ của chính mình, tôi chọn bước đi với [VĐNL] để sau này nhìn lại, tuổi trẻ không chỉ là những ngày đã qua mà là những ngày đã sống trọn vẹn.'
      }
    ],
    tips: 'Thời đại trong bài NLXH không phải cụm từ trang trí: hãy xóa thử cụm "trong thời đại ngày nay" — nếu lí lẽ không đổi nghĩa thì bạn chưa liên hệ thời đại đúng cách.'
  },
  {
    id: 'sm-chung-nlvh',
    center: 'Học Văn Cô Sương Mai',
    length: '200 & 600',
    type: 'NLVH',
    title: 'Kĩ năng chung NLVH: 3 Tầng mở khóa & 4 Tiêu chí ĐÚNG–ĐỦ–SÂU–HAY',
    formulaTag: 'Nhìn thấy → Nhìn thấu · Tầng Nhận biết – Thông hiểu – Vận dụng',
    sourceDoc: 'Cô Sương Mai · CĐ1 Buổi 04 – Kĩ năng chung làm NLVH',
    driveUrl: 'https://drive.google.com/file/d/1eeAqUjr8MmLy5QTDuEVfiNDxikkalnxo/view?usp=sharing',
    summary: 'Phương pháp đọc – giải mã tác phẩm văn học thành bài nghị luận sâu sắc cho cả đoạn 200 chữ và bài 600 chữ, chấm dứt tình trạng "kể lại" hoặc "diễn xuôi" tác phẩm.',
    steps: [
      {
        title: '1. Bắt đúng "tần số" của đề bằng 3 câu hỏi khóa',
        detail: 'Gạch chân 3 thông tin: Viết về cái gì (VĐNL)? Trong phạm vi nào (cả bài / khổ / đoạn trích)? Bằng thao tác chính nào (phân tích / đánh giá / so sánh)?'
      },
      {
        title: '2. Áp dụng 3 tầng "Mở khóa" dữ kiện văn bản',
        detail: '• Nhận biết (cho Bằng chứng): Từ ngữ, hình ảnh, chi tiết đáng chú ý.\n• Thông hiểu (cho Lí lẽ): Giải mã vì sao nhân vật/chi tiết lại như vậy ("Nhìn thấy → Nhìn thấu").\n• Vận dụng (cho Đánh giá): Tư tưởng tác giả gửi gắm & thông điệp cho bạn đọc.'
      },
      {
        title: '3. Phân bổ khung Đoạn 200 chữ vs Bài 600 chữ',
        detail: '• Đoạn 200 chữ: Mở trực tiếp (chậm nhất dòng 3 thấy VĐNL) → Phân tích VĐNL + Đánh giá ND & NT → Kết đoạn khẳng định VĐNL.\n• Bài 600 chữ: Mở bài (1 trong 5 lối dẫn: đề tài / thể loại / văn phong / chức năng / trích dẫn) → Các đoạn thân bài diễn dịch/tổng-phân-hợp theo luận điểm + đoạn đánh giá ND–NT → Kết bài khép giá trị.'
      },
      {
        title: '4. Rà soát theo thang 4 nấc: ĐÚNG → ĐỦ → SÂU → HAY',
        detail: 'ĐÚNG (VĐNL + hình thức) → ĐỦ (đủ luận điểm, lí lẽ + bằng chứng) → SÂU (giải mã nguyên nhân và nghĩa ẩn sau chữ) → HAY (phát hiện tinh tế + giọng văn giàu rung cảm).'
      }
    ],
    openCloseTemplates: [],
    tips: 'Văn chương bắt đầu khi ta "nhìn thấy" một chi tiết; Nghị luận văn học bắt đầu khi ta "nhìn thấu" lí do và ý nghĩa nhân sinh phía sau chi tiết ấy.'
  },
  {
    id: 'sm-nlvh-tho-cabai',
    center: 'Học Văn Cô Sương Mai',
    length: '600',
    type: 'NLVH',
    title: 'Dàn ý NLVH Phân tích / Đánh giá cả bài Thơ (600 chữ)',
    formulaTag: 'Chia – Gom – Đặt tên luận điểm · Công thức Ý – CHỮ – NGHỆ – NGHĨA',
    sourceDoc: 'Cô Sương Mai · CĐ3 Buổi 06 – NLVH Phân tích/Đánh giá cả văn bản thơ',
    driveUrl: 'https://drive.google.com/file/d/1k_REL-BhIwv9UGUC1bZA0v9eTO2sgg34/view?usp=sharing',
    summary: 'Quy trình xử lý trọn vẹn một bài thơ mới ngoài SGK (Zoom Out): cách chia-gom luận điểm và công thức 4 bước "Ý – CHỮ – NGHỆ – NGHĨA" lồng nghệ thuật vào từng luận điểm.',
    steps: [
      {
        title: '1. Mở bài (Bao quát toàn bài thơ)',
        detail: 'Dẫn từ đặc trưng thơ hoặc phong cách tác giả → Giới thiệu bài thơ và giá trị nội dung, nghệ thuật bao trùm toàn thi phẩm (không sa vào 1 chi tiết lẻ).'
      },
      {
        title: '2. Chia – Gom – Đặt tên 2–3 Luận điểm chính',
        detail: 'CHIA các phần theo khổ/nhịp cảm xúc → GOM các phần gần nhau về ý nghĩa → ĐẶT TÊN luận điểm nêu rõ nhận định (khi bí hãy hỏi: Đầu bài cảm gì? Giữa bài đổi ra sao? Cuối bài chạm nhận thức nào?).'
      },
      {
        title: '3. Viết từng đoạn Thân bài theo công thức "Ý – CHỮ – NGHỆ – NGHĨA"',
        detail: '• Ý: Câu chủ đề đầu đoạn nêu nhận định chính.\n• CHỮ: Trích chính xác từ ngữ, hình ảnh, dòng thơ.\n• NGHỆ: Phân tích nhân hóa, ẩn dụ, điệp, cấu trúc thời gian/không gian, giọng điệu.\n• NGHĨA: Chỉ rõ hiệu quả ấy mở ra cảm xúc, tư tưởng gì (lồng NT ngay trong từng luận điểm thay vì dồn hết xuống cuối).'
      },
      {
        title: '4. Đánh giá chung (ND–NT) & Kết bài kết nối bạn đọc',
        detail: 'Tổng kết đặc sắc nghệ thuật + chiều sâu nhân văn (có thể liên hệ ngắn 1 tác phẩm tương đồng) → Kết bài chốt dư âm và thông điệp bạn đọc tự rút ra.'
      }
    ],
    openCloseTemplates: [
      {
        label: 'Mẫu Mở bài NLVH cả bài thơ (Cách 2)',
        text: 'Thơ ca thường bắt đầu từ một rung động rất riêng, nhưng khi được chưng cất bằng ngôn từ nghệ thuật, rung động ấy có thể chạm tới những miền cảm xúc chung của con người. Với [Tên bài thơ], [Tên tác giả] đã gửi vào câu chữ những cảm xúc và suy tư sâu lắng về [chủ đề chính]. Qua [hình tượng trung tâm/nét nghệ thuật nổi bật], thi phẩm tạo nên một thế giới vừa giàu cảm xúc vừa có chiều sâu tư tưởng.'
      },
      {
        label: 'Mẫu Kết bài NLVH cả bài thơ (Cách 2)',
        text: 'Khép lại [Tên bài thơ], những câu chữ có thể đã dừng lại nhưng [cảm xúc/tư tưởng nổi bật] vẫn để lại một dư âm khó quên. Sức sống của thi phẩm khiến người đọc thêm [nhận thức/thái độ ý nghĩa], để thơ ca vượt khỏi trang giấy và tiếp tục ngân vang trong tâm hồn.'
      }
    ],
    tips: 'Tuyệt đối tránh tách rời 3 đoạn diễn xuôi nội dung rồi mới nhét 1 đoạn liệt kê biện pháp tu từ ở cuối ("Cách A"); luôn gắn CHỮ – NGHỆ – NGHĨA song hành trong từng luận điểm.'
  },
  {
    id: 'sm-nlvh-tho-sosanh',
    center: 'Học Văn Cô Sương Mai',
    length: '600',
    type: 'NLVH',
    title: 'Dàn ý NLVH So sánh, đánh giá 2 tác phẩm Thơ (3 Cách dựng bài)',
    formulaTag: 'Cách 1: A → B | Cách 2: Theo tiêu chí | Cách 3: Giống → Khác → Lí giải',
    sourceDoc: 'Cô Sương Mai · CĐ3 Buổi 08 – NLVH So sánh, đánh giá 2 tác phẩm thơ',
    driveUrl: 'https://drive.google.com/file/d/1eyzEc39FoGtuGdivrxkk9xIliZo7P6GJ/view?usp=sharing',
    summary: 'Phân biệt rạch ròi Liên hệ vs So sánh, hướng dẫn chi tiết 3 cấu trúc lập dàn ý bài 600 chữ và thang 4 mức nâng cấp nhận xét so sánh có chiều sâu.',
    steps: [
      {
        title: '1. Mở bài',
        detail: 'Dẫn từ điểm giao thoa (đề tài, hình tượng chung như "chiếc lá", mùa thu) hoặc sự khác biệt giữa 2 phong cách → Giới thiệu 2 tác giả, 2 tác phẩm và phương diện cần so sánh.'
      },
      {
        title: '2. Thân bài — Chọn 1 trong 3 cách dựng luận điểm',
        detail: '• Cách 1 (An toàn · Phân tích từng bài): LĐ1 Phân tích bài A → LĐ2 Phân tích bài B (có câu chuyển kết nối A) → LĐ3 Đặt cạnh chỉ rõ Giống/Khác (ND + NT) & Lí giải.\n• Cách 2 (Sắc bén · Theo tiêu chí): Tiêu chí 1 (Ý nghĩa hình tượng: A ↔ B) → Tiêu chí 2 (Cảm xúc/Tư tưởng: A ↔ B) → Tiêu chí 3 (Nghệ thuật biểu đạt: A ↔ B) → Đánh giá & Lí giải.\n• Cách 3 (Trực diện): LĐ1 Điểm tương đồng (ND+NT) → LĐ2 Điểm khác biệt (ND+NT) → LĐ3 Đánh giá & Lí giải.'
      },
      {
        title: '3. Nâng cấp nhận xét qua 4 mức (tránh so sánh bề nổi)',
        detail: 'Mức 1 (Nhận ra giống) → Mức 2 (Giống ở phương diện nào) → Mức 3 (Phân hóa rạch ròi cái riêng của A vs B) → Mức 4 (Đánh giá giá trị nghệ thuật – nhân sinh của hai lối đi).'
      },
      {
        title: '4. Lí giải nguyên nhân & Kết bài',
        detail: 'Lí giải sự giống/khác từ hoàn cảnh sáng tác, cảm hứng chủ đạo, trải nghiệm sống và phong cách nghệ thuật mỗi nhà thơ; Kết bài khẳng định sức sống riêng của cả hai văn bản.'
      }
    ],
    openCloseTemplates: [
      {
        label: 'Câu chuyển nối mạch Cách 1 (Từ tác phẩm A sang tác phẩm B)',
        text: 'Nếu [Tác giả A] khắc họa [hình tượng/vấn đề] theo sắc thái [chiêm nghiệm, triết lí…], thì đến với [Tác phẩm B], [Tác giả B] lại mở ra một miền cảm xúc khác qua lối biểu đạt [hoài niệm, tha thiết…].'
      }
    ],
    tips: 'Trong đề So sánh, cả A và B đều đứng giữa "sân khấu"; phải khảo sát cân bằng cả hai trên cùng một hệ tiêu chí chứ không để bài thành "phân tích A chính, nhắc B vài dòng".'
  },
  {
    id: 'sm-nlvh-truyen-nhanvat',
    center: 'Học Văn Cô Sương Mai',
    length: '200 & 600',
    type: 'NLVH',
    title: 'Dàn ý NLVH Truyện: Phân tích Nhân vật & Nghệ thuật xây dựng nhân vật',
    formulaTag: '4 bước tiếp cận · Tách rõ Nội dung nhân vật vs Nghệ thuật khắc họa',
    sourceDoc: 'Cô Sương Mai · CĐ4 Buổi 07 – NLVH Phân tích nhân vật trong truyện',
    driveUrl: 'https://drive.google.com/file/d/1l6JQbw9YWOorA2ag8Dw9TwuST_iNoWrW/view?usp=sharing',
    summary: 'Phân biệt chính xác lệnh hỏi Nội dung (tâm lí, phẩm chất, số phận) với lệnh hỏi Nghệ thuật xây dựng nhân vật (ngoại hình, hành động, lời thoại, điểm nhìn, tình huống).',
    steps: [
      {
        title: '1. Trình tự 4 bước đọc & tiếp cận nhân vật',
        detail: 'Đặt nhân vật vào Hoàn cảnh sống → Quan sát Biểu hiện tiêu biểu (làm, nói, nghĩ, cảm thấy gì?) → Khám phá Đặc điểm, số phận, nội tâm → Khái quát Ý nghĩa hình tượng với chủ đề.'
      },
      {
        title: '2. Khung Đoạn 200 chữ',
        detail: '• Mở đoạn: Giới thiệu nhân vật, tác phẩm/tác giả + nhận định trọng tâm.\n• Thân đoạn: Chọn 1–2 biểu hiện tiêu biểu nhất + phân tích dẫn chứng → Khái quát ý nghĩa + nhận xét ngắn nghệ thuật khắc họa.\n• Kết đoạn: Khẳng định VĐNL và thông điệp.'
      },
      {
        title: '3. Khung Bài 600 chữ (Nội dung vs Nghệ thuật)',
        detail: '• Đề Nội dung (vd "Một bữa no"): Đan xen hoàn cảnh → 2–3 luận điểm theo trạng thái/bước ngoặt số phận → Đánh giá ý nghĩa & nghệ thuật.\n• Đề Nghệ thuật (8 nhóm: ngoại hình, hành động, tâm lí, ngôn ngữ/đối thoại, tình huống, trần thuật/điểm nhìn, chi tiết biểu tượng): Lựa 2–3 phương tiện nghệ thuật đắt nhất làm luận điểm, chỉ rõ biểu hiện → lí giải hiệu quả khắc họa nhân vật.'
      },
      {
        title: '4. Tư duy mở rộng: Không vội dán nhãn "tốt / xấu"',
        detail: 'Phân tích nhân vật không phải kể lại cuộc đời hay chia phe tốt–xấu; cần hiểu hoàn cảnh, mâu thuẫn nội tại và cái nhìn nhân hậu hoặc phê phán của nhà văn.'
      }
    ],
    openCloseTemplates: [],
    tips: 'Đọc kỹ câu lệnh: "Phân tích diễn biến tâm lí" (trọng tâm Nội dung) khác hẳn "Phân tích nghệ thuật miêu tả tâm lí" (trọng tâm Phương tiện nghệ thuật nhà văn sử dụng).'
  },

  // ================= PEDA EDU (2 DÀN Ý) =================
  {
    id: 'peda-b06-tho200',
    center: 'PEDA EDU',
    length: '200',
    type: 'NLVH',
    title: 'Đoạn văn 200 chữ NLVH Thơ: Trình bày quan điểm đồng tình / phản biện',
    formulaTag: 'Quy trình 5 bước · Nêu quan điểm rõ → Lí giải + Dẫn chứng → Đánh giá',
    sourceDoc: 'PEDA EDU · Đáp án Bài thực hành 03 – Thơ mới ("Tràng giang" – Huy Cận)',
    driveUrl: 'https://drive.google.com/drive/folders/1Vz8dU6VPTnjhTvVdBJQYX9sN48j1OjsJ?usp=sharing',
    summary: 'Mẫu dàn ý chuyên trị dạng câu hỏi mở NLVH 200 chữ ("Có ý kiến cho rằng… Em có đồng ý không?"), đảm bảo lập trường dứt khoát và lập luận chặt từ thi liệu.',
    steps: [
      {
        title: 'Bước 1–2: Xác định yêu cầu đề & Chốt quan điểm ngay câu mở đoạn',
        detail: 'Đọc rõ kiểu bài (NLVH), dung lượng (200 chữ) và tuyên bố thẳng lập trường ngay câu 1 ("Em đồng ý / không hoàn toàn đồng ý với ý kiến cho rằng…") để người chấm nắm được trục lập luận.'
      },
      {
        title: 'Bước 3A: Hệ thống 2–3 lí lẽ + bằng chứng từ bài thơ',
        detail: '• Giải mã lớp nghĩa bề mặt của bức tranh thiên nhiên/cảnh ngộ (vd: "củi một cành khô", "bèo giạt", "không một chuyến đò ngang").\n• Kết nối tâm trạng chủ thể với bối cảnh tinh thần/thời đại (nỗi buồn bơ vơ trước cảnh mất tự do).\n• Chọn khổ/câu thơ đắt nhất làm điểm rơi cảm xúc (vd: 2 câu cuối "Tràng giang").'
      },
      {
        title: 'Bước 3B: Đánh giá đặc sắc nghệ thuật & Khẳng định quan điểm',
        detail: 'Nhận xét thủ pháp nghệ thuật tiêu biểu (tả cảnh ngụ tình, kết hợp cổ điển – hiện đại, ngôn ngữ hàm súc) rồi chốt lại giá trị kín đáo, sâu lắng của tác phẩm.'
      },
      {
        title: 'Bước 4–5: Viết liền 1 đoạn & Soát dung lượng',
        detail: 'Không xuống dòng, đan xen lí lẽ với trích dẫn ngắn gọn trong ngoặc kép, giữ dung lượng gọn quanh 200 chữ (±100).'
      }
    ],
    openCloseTemplates: [],
    tips: 'Dù đồng ý hay phản biện, lập luận phải bám vào chi tiết văn bản cụ thể thay vì nói cảm tính ngoài tác phẩm.'
  },
  {
    id: 'peda-b08-truyen200',
    center: 'PEDA EDU',
    length: '200',
    type: 'NLVH',
    title: 'Đoạn văn 200 chữ NLVH Truyện: Phân tích vai trò Người kể chuyện',
    formulaTag: 'Ngôi kể & Điểm nhìn → Lớp lời văn → Khai mở nội tâm & Tư tưởng',
    sourceDoc: 'PEDA EDU · Đáp án Bài tập thực hành 04 – Truyện ("Sống mòn" – Nam Cao)',
    driveUrl: 'https://drive.google.com/drive/folders/1Vz8dU6VPTnjhTvVdBJQYX9sN48j1OjsJ?usp=sharing',
    summary: 'Khung 4 ý giải quyết gọn các đề hỏi về vai trò người kể chuyện, điểm nhìn trần thuật hoặc lời nửa trực tiếp trong truyện ngắn.',
    steps: [
      {
        title: '1. Giới thiệu vấn đề nghị luận (~25 chữ)',
        detail: 'Nêu tên tác giả, tác phẩm và khẳng định vai trò then chốt của người kể chuyện trong đoạn trích.'
      },
      {
        title: '2. Chỉ ra biểu hiện cụ thể của Người kể chuyện (~50 chữ)',
        detail: 'Xác định 3 dấu hiệu: Ngôi kể (ngôi thứ ba toàn tri hay ngôi thứ nhất hạn tri), Điểm nhìn đặt vào đâu (bên trong nội tâm nhân vật hay bên ngoài), Sự đan xen lời người kể chuyện – lời nhân vật – lời nửa trực tiếp – độc thoại nội tâm.'
      },
      {
        title: '3. Phân tích Vai trò trọng tâm (~85 chữ)',
        detail: '• Dẫn dắt người đọc tri nhận chân thực hoàn cảnh và nhân vật (trích dẫn trực tiếp/gián tiếp).\n• Khai mở giằng xé nội tâm sâu kín (vd: khát vọng sống xứng đáng vs gánh nặng cơm áo của Thứ trong "Sống mòn").\n• Khơi dậy suy tư nhân sinh nơi bạn đọc.'
      },
      {
        title: '4. Nhận xét / Đánh giá thái độ trần thuật (~40 chữ)',
        detail: 'Làm rõ thái độ người kể chuyện đằng sau giọng kể (đồng cảm, xót thương cho kiếp người và phê phán xã hội phi nhân đạo).'
      }
    ],
    openCloseTemplates: [],
    tips: 'Khi phân tích ngôi kể thứ ba trong văn Nam Cao, luôn chú ý hiện tượng chuyển điểm nhìn vào bên trong và lời nửa trực tiếp (nhập vào suy nghĩ nhân vật mà không cần ngoặc kép).'
  }
];

window.HSCA_SAMPLE_ESSAYS = [
  {
    id: 'sample-sm-ai-200',
    center: 'Học Văn Cô Sương Mai',
    length: '200',
    type: 'NLXH',
    title: 'Viết lách có còn là đặc quyền của con người thời đại AI?',
    wordCount: 300,
    sourceDoc: 'Cô Sương Mai · CĐ1 Buổi 03 – Kĩ năng chung NLXH',
    driveUrl: 'https://drive.google.com/file/d/1ihQim5Hjoo1DlUABXLIonwPLvyoVXagH/view?usp=sharing',
    prompt: 'Trong thời đại công nghệ số, khi trí tuệ nhân tạo (AI) vô cùng phát triển và có khả năng viết. Theo anh/chị, liệu viết lách có còn là “đặc quyền” của con người hay không? Viết đoạn văn nghị luận (khoảng 200 chữ) trình bày suy nghĩ của mình.',
    takeaways: [
      'Mở đoạn đi thẳng vào câu hỏi trọng tâm ngay trong 2 dòng đầu.',
      'Tạo cấu trúc đối sánh chặt chẽ: thừa nhận khả năng tái tổ hợp ngôn từ của AI → khẳng định bản chất "đặc quyền" của con người nằm ở trải nghiệm sống và chiều sâu cảm xúc.',
      'Chốt dẫn chứng tiêu biểu gọn trong 2 dòng (Nguyễn Ngọc Tư, Nguyễn Quang Thiều, Vi Thùy Linh).'
    ],
    paragraphs: [
      'Trong kỷ nguyên số, khi trí tuệ nhân tạo (AI) vươn mình mạnh mẽ, với khả năng tạo ra vô vàn bài viết đa dạng trong thời gian chỉ đếm bằng giây - phút, liệu viết lách có còn là “đặc quyền” của con người? Tôi tin rằng, nếu chỉ xét về hành động tạo ra văn bản bằng con chữ, viết không còn là đặc quyền tuyệt đối của con người. AI có thể tái tổ hợp ngôn từ, mô phỏng văn phong, tạo ra những nội dung có cấu trúc hoàn chỉnh. Tuy nhiên, “đặc quyền” thực sự của con người trong viết lách nằm ở bản chất sáng tạo, ở chiều sâu cảm xúc và những trải nghiệm cá nhân độc đáo. AI, dù thông minh đến mấy, cũng không có ký ức, không biết rung động hay trải qua những cung bậc cảm xúc phong phú. Trong khi, viết lách với con người phản ánh một quá trình sống, đúc kết sự chiêm nghiệm và bày tỏ tâm hồn, nơi người cầm bút thả hồn mình với một dòng chảy con chữ từ trái tim. Nếu tôn vinh AI có thể sáng tác, ta đang phủ nhận sự nỗ lực của nhiều cây bút đương đại với văn phong rõ nét, ấn tượng như Nguyễn Ngọc Tư, Nguyễn Quang Thiều, Vi Thùy Linh,… AI chỉ có thể tổng hợp và bắt chước, chứ không thể “sống”, “cảm” để viết nên những điều lay động lòng người. Hơn thế nữa, viết lách còn là cây cầu kết nối tâm hồn, là cách để ta trò chuyện với chính mình. Vì thế tôi tin rằng, năng lực - thậm chí “quyền lực” của viết lách vẫn mãi là một giá trị tinh thần lớn lao của mỗi con người.'
    ]
  },
  {
    id: 'sample-sm-tute-200',
    center: 'Học Văn Cô Sương Mai',
    length: '200',
    type: 'NLXH',
    title: 'Trong xã hội hiện đại, tử tế đáng giá bao nhiêu?',
    wordCount: 296,
    sourceDoc: 'Cô Sương Mai · CĐ1 Buổi 03 – Kĩ năng chung NLXH',
    driveUrl: 'https://drive.google.com/file/d/1ihQim5Hjoo1DlUABXLIonwPLvyoVXagH/view?usp=sharing',
    prompt: 'Anh/Chị hãy viết đoạn văn nghị luận (khoảng 200 chữ) trả lời câu hỏi này ở góc nhìn của một người trẻ: Trong một xã hội mà rất nhiều điều được đem ra “định giá”, theo anh/chị, tử tế đáng giá bao nhiêu?',
    takeaways: [
      'Cách trả lời câu hỏi tu từ đầy bản lĩnh: "không phải thứ để định giá, mà là thái độ sống đẹp để lan tỏa".',
      'Lập luận tương phản sắc gọn: "Người ta có thể trả tiền cho dịch vụ, nhưng không thể trả tiền để nhận lại sự chân thành".',
      'Dẫn chứng người thật việc thật rõ tên dự án & nhân vật: Dự án "Ngày mai" của TS. Đặng Hoàng Giang.'
    ],
    paragraphs: [
      'Trong một xã hội mà gần như mọi thứ đều có thể đem ra định giá bằng tiền bạc, chức danh, địa vị… - sự tử tế dường như càng trở nên vô giá. Là người trẻ sống giữa vòng xoáy hối hả ấy, tôi cho rằng tử tế không phải là một thứ để định giá, mà là một thái độ sống đẹp để lan toả. Người sống tử tế là người có tấm lòng nhân ái, giàu trắc ẩn, biết tôn trọng bản thân và người khác, luôn mong muốn những điều tốt đẹp cho cộng đồng. Một ánh mắt cảm thông, một câu nói chân thành, hay chỉ là việc nhường chỗ cho người khác đều là những biểu hiện của tử tế, có thể làm dịu đi những ngày mỏi mệt. Tử tế không mua được bằng tiền, nhưng lại khiến con người cảm thấy mình có giá trị, được kết nối, được yêu thương. Khi trao đi và nhận lại, ta thấy mình là một phần của thế giới, không đứng ngoài rìa xã hội, không cô đơn và lẻ loi. Người ta có thể trả tiền cho dịch vụ, nhưng không thể trả tiền để nhận lại sự chân thành. Dự án “Ngày mai” của Tiến sĩ Đặng Hoàng Giang là một sự nỗ lực trao đi yêu thương thật thà như thế, với đường dây nóng miễn phí 24/7 nhận điện thoại từ bệnh nhân trầm cảm, để lắng nghe, xoa dịu, vỗ về, đồng hành. Bởi vậy, tử tế không có giá cụ thể, nhưng lại vô cùng đắt đỏ với những người chỉ chạy theo cuộc đua vật chất hào nhoáng. Đó là ngôn ngữ tuyệt đẹp tạo nên một thế giới ngập tràn tình yêu thương.'
    ]
  },
  {
    id: 'sample-sm-sangthu-200',
    center: 'Học Văn Cô Sương Mai',
    length: '200',
    type: 'NLVH',
    title: 'Phân tích nội dung và nghệ thuật bài thơ "Sang thu" (Hữu Thỉnh) — Bản 200 chữ',
    wordCount: 256,
    sourceDoc: 'Cô Sương Mai · CĐ1 Buổi 04 – Kĩ năng chung NLVH',
    driveUrl: 'https://drive.google.com/file/d/1eeAqUjr8MmLy5QTDuEVfiNDxikkalnxo/view?usp=sharing',
    prompt: 'Viết đoạn văn nghị luận (khoảng 200 chữ) phân tích nội dung, nghệ thuật bài thơ "Sang thu" (Hữu Thỉnh).',
    takeaways: [
      'Gom trọn 3 khổ thơ vào một trục đối sánh khéo léo: khổ đầu là tín hiệu dịu dàng của tạo hóa → hai khổ sau là chiêm nghiệm độ chín của đời người.',
      'Lồng ghép đánh giá thể thơ năm chữ, giọng điệu tâm tình vào ngay phần cuối đoạn mà vẫn gói trong dung lượng 1 đoạn.'
    ],
    paragraphs: [
      'Bài thơ “Sang thu” của Hữu Thỉnh là một bức tranh thơ mộng về khoảnh khắc giao mùa từ hạ sang thu, đồng thời hàm chứa những chiêm nghiệm sâu lắng về cuộc đời. Mở đầu bài thơ là những tín hiệu mơ hồ mà gần gũi: “hương ổi”, “gió se”, “sương chùng chình” - đều là những hình ảnh nhẹ nhàng, gợi cảm giác êm đềm, báo hiệu sự hiện diện dịu dàng của thu. Nếu khổ đầu khắc họa tâm hồn thi nhân nhạy cảm trước từng bước đi khẽ khàng của tạo hóa; thì hai khổ sau là cái nhìn sâu hơn về quy luật thời gian và đời sống: dòng sông “dềnh dàng”, chim trời “vội vã”, đám mây “vắt nửa mình” như ẩn dụ cho sự trầm lắng của con người khi bước vào “độ chín”, khi dần chạm tới bên kia sườn dốc của cuộc đời. Hình ảnh “sấm cũng bớt bất ngờ” ở đây vì thế không chỉ là thanh âm thực tế, mà còn tượng trưng cho những vang động từ biến cố ngoài dự tính đến con người. “Hàng cây đứng tuổi” sẽ vững chãi trước những bão giông, như con người giàu trải nghiệm sẽ không còn run rẩy mỗi khi sấm vang dội trên bầu trời. Nghệ thuật thơ giàu tính tạo hình, kết hợp các biện pháp tu từ phong phú và thể thơ năm chữ vừa bộc bạch xúc cảm, vừa đậm chất tự sự, biến giọng thơ như lời thủ thỉ, tâm tình gần gũi của người cầm bút. Tất cả hòa quyện tạo nên một bản nhạc thu trong trẻo mà đằm sâu, không chỉ là lời ngợi ca thiên nhiên mà còn là bài học nhẹ nhàng về hành trình trưởng thành, sự tĩnh lặng và sự giao hòa giữa con người với thiên nhiên, với cuộc đời.'
    ]
  },
  {
    id: 'sample-peda-tranggiang-200',
    center: 'PEDA EDU',
    length: '200',
    type: 'NLVH',
    title: '"Tràng giang" là bài thơ yêu nước — Trình bày quan điểm (200 chữ)',
    wordCount: 247,
    sourceDoc: 'PEDA EDU · Đáp án Bài thực hành 03 – Thơ mới',
    driveUrl: 'https://drive.google.com/drive/folders/1Vz8dU6VPTnjhTvVdBJQYX9sN48j1OjsJ?usp=sharing',
    prompt: 'Có ý kiến cho rằng, Tràng giang (Huy Cận) là bài thơ yêu nước. Em có đồng ý với quan niệm trên không? Trình bày câu trả lời bằng một đoạn văn khoảng 200 chữ.',
    takeaways: [
      'Nêu thẳng lập trường "Em đồng ý..." ngay câu mở đoạn.',
      'Chứng minh từ hệ thống chi tiết không gian ("củi một cành khô", "không một chuyến đò ngang") đến điểm bùng nổ ở hai câu cuối.',
      'Vận dụng tốt điểm liên hệ cổ điển – hiện đại ("Không khói hoàng hôn cũng nhớ nhà") để lý giải tình yêu quê hương thường trực.'
    ],
    paragraphs: [
      'Em đồng ý với ý kiến cho rằng Tràng giang là một bài thơ thấm đẫm tình yêu nước. Bởi lẽ, đằng sau bức tranh thiên nhiên rộng dài, mênh mang là nỗi buồn sâu kín của một cái tôi yêu quê hương tha thiết. Những hình ảnh như “củi một cành khô”, “bèo giạt về đâu”, “không một chuyến đò ngang”, “không cầu gợi chút niềm thân mật” không chỉ khắc họa không gian vắng lặng, chia lìa mà còn gợi cảm giác bơ vơ, lạc lõng của con người trước thực tại đất nước còn mất tự do. Đến khổ thơ cuối, nỗi nhớ quê hương được dồn nén và bật lên thành cảm xúc mãnh liệt qua hai câu thơ: “Lòng quê dợn dợn vời con nước, / Không khói hoàng hôn cũng nhớ nhà.” Nếu thơ xưa thường mượn làn khói chiều để gợi nỗi nhớ, thì Huy Cận không cần đến tín hiệu ấy, bởi tình yêu quê hương luôn thường trực trong lòng. Đặc biệt, nghệ thuật tả cảnh ngụ tình, sự kết hợp hài hòa giữa vẻ đẹp cổ điển và cảm hứng hiện đại, cùng ngôn ngữ hàm súc, giàu sức gợi đã khiến nỗi buồn riêng hòa vào nỗi niềm dân tộc. Vì thế, Tràng giang không chỉ là khúc ca về thiên nhiên mà còn là tiếng lòng yêu nước kín đáo, sâu lắng của Huy Cận.'
    ]
  },
  {
    id: 'sample-sm-khatvong-600',
    center: 'Học Văn Cô Sương Mai',
    length: '600',
    type: 'NLXH',
    title: 'Tuổi trẻ với việc nuôi dưỡng khát vọng trong hành trình trưởng thành',
    wordCount: 774,
    sourceDoc: 'Cô Sương Mai · CĐ1 Buổi 03 – Kĩ năng chung NLXH',
    driveUrl: 'https://drive.google.com/file/d/1ihQim5Hjoo1DlUABXLIonwPLvyoVXagH/view?usp=sharing',
    prompt: 'Từ kết quả đọc hiểu văn bản trên và những trải nghiệm của bản thân, anh/chị hãy viết bài văn nghị luận (khoảng 600 chữ) về vấn đề: Tuổi trẻ với việc nuôi dưỡng khát vọng trong hành trình trưởng thành.',
    takeaways: [
      'Mở bài mượt từ một câu thơ gợi biểu tượng ("ngôi sao trắng" – Đinh Hoàng Anh) rồi neo lại ở câu kết bài tạo kết cấu đầu cuối tương ứng.',
      'Giải thích rành mạch 3 tầng: "khát vọng", "nuôi dưỡng khát vọng", "hành trình trưởng thành".',
      'Phản đề văn minh: phân biệt giữa nuôi dưỡng khát vọng bền bỉ với cố chấp mù quáng hoặc tham vọng vị kỉ.'
    ],
    paragraphs: [
      'Trong bài thơ “Còn lại gì từ năm mười tám tuổi”, nhà thơ Đinh Hoàng Anh đã viết: “Nơi cuối trời ngôi sao trắng vẫn chờ ta.” Hình ảnh “ngôi sao trắng” ấy giống như một biểu tượng của ước mơ và khát vọng – những điều âm thầm dẫn lối cho con người trên hành trình trưởng thành. Bởi lẽ, tuổi trẻ dù là quãng đời rực rỡ nhất, nhưng cũng là chặng đường đầy thử thách mà ta chỉ có thể băng qua một cách kiêu hãnh với khát vọng được nuôi dưỡng nơi trái tim mình.',
      'Khát vọng là những mong muốn lớn lao, những ước mơ tốt đẹp mà con người luôn hướng tới. Đó có thể là khao khát cống hiến cho xã hội, nguyện vọng chinh phục tri thức, hay đơn giản là hoài bão trở thành phiên bản tốt hơn của chính mình. Nuôi dưỡng khát vọng nghĩa là biết gìn giữ và bồi đắp những ước mơ ấy, để chúng không bị phai nhạt trước khó khăn hay thử thách của cuộc đời. Trong hành trình trưởng thành – nơi mỗi người tự hoàn thiện bản thân, rèn luyện bản lĩnh và trách nhiệm để bước vào đời với tư thế vững vàng, khát vọng chính là ngọn lửa âm thầm nhưng bền bỉ thắp sáng cả con đường phía trước.',
      'Trước hết, khát vọng là động lực giúp con người không ngừng vươn lên. Khi có một ước mơ rõ ràng, con người sẽ có lý do để nỗ lực mỗi ngày. Nó giống như ngôi sao dẫn đường giữa bầu trời đêm, giúp ta biết mình đang đi về đâu giữa muôn vàn ngã rẽ của cuộc đời. Không có khát vọng, tuổi trẻ rất dễ rơi vào trạng thái mơ hồ, sống qua ngày mà không biết mình thực sự muốn gì. Nhưng khi trái tim đã có một mục tiêu để hướng tới, mỗi bước đi dù nhỏ bé cũng trở nên có ý nghĩa rõ ràng.',
      'Bên cạnh đó, khát vọng còn giúp con người trở nên kiên định và mạnh mẽ hơn trước những thử thách của cuộc sống. Con đường trưởng thành chưa bao giờ bằng phẳng; nó luôn có những lần vấp ngã, thất bại hay hoài nghi. Chính khát vọng sẽ trở thành điểm tựa tinh thần để con người đứng dậy sau mỗi lần gục ngã. Đó là câu chuyện của cầu thủ Nguyễn Đình Bắc – niềm tự hào của bóng đá Việt Nam. Từ một cậu bé vóc dáng nhỏ nhắn sinh ra ở vùng quê Nghệ An, Đình Bắc đã kiên trì theo đuổi niềm đam mê sân cỏ, vượt qua nhiều khó khăn trong quá trình tập luyện và thi đấu. Khát vọng được cống hiến cho bóng đá nước nhà đã giúp anh không ngừng nỗ lực, để rồi tỏa sáng trong màu áo đội tuyển quốc gia khi tuổi đời còn rất trẻ. Quả thực, khi khát vọng đủ lớn, con người có thể vượt qua giới hạn của hoàn cảnh để vươn tới những chân trời rực rỡ.',
      'Tuy nhiên, trong thực tế vẫn có không ít người trẻ sống thiếu lý tưởng, dễ dàng hài lòng với những điều nhỏ bé và ngại bước ra khỏi vùng an toàn của mình. Có người đánh mất khát vọng trước những khó khăn đầu tiên, hoặc chạy theo những giá trị vật chất ngắn hạn mà quên đi những mục tiêu bền vững. Vì thế, mỗi người trẻ cần học cách xác định cho mình một ước mơ ý nghĩa, kiên trì nuôi dưỡng nó bằng sự học hỏi và nỗ lực không ngừng. Đồng thời, nuôi dưỡng khát vọng cũng không có nghĩa là cố chấp với mọi lựa chọn; đôi khi, chúng ta cần đủ tỉnh táo để điều chỉnh hướng đi, tìm một con đường phù hợp hơn để tiếp tục theo đuổi những giá trị tốt đẹp. Ta cũng cần phân biệt giữa khát vọng đúng đắn và tham vọng vị kỉ để không sa đà vào những nguyện vọng chỉ vì lợi ích riêng mình.',
      'Tuổi trẻ chỉ thật sự rực rỡ khi trong trái tim mỗi người luôn cháy lên một khát vọng sống. Bởi chính khát vọng sẽ giúp chúng ta bước đi xa hơn, mạnh mẽ hơn và ý nghĩa hơn trên hành trình trưởng thành. Tôi tin rằng, ở cuối chặng đường đời, vẫn luôn có một “ngôi sao trắng” đang chờ mỗi người chạm tới – nếu ta đủ dũng cảm để theo đuổi, gìn giữ và nuôi dưỡng ước mơ mang tên mình.'
    ]
  },
  {
    id: 'sample-sm-ranhgioi-600',
    center: 'Học Văn Cô Sương Mai',
    length: '600',
    type: 'NLXH',
    title: 'Vai trò của ranh giới đối với tuổi trẻ (Đề Sở GD&ĐT Bắc Giang 2025)',
    wordCount: 773,
    sourceDoc: 'Cô Sương Mai · CĐ1 Buổi 03 – Kĩ năng chung NLXH',
    driveUrl: 'https://drive.google.com/file/d/1ihQim5Hjoo1DlUABXLIonwPLvyoVXagH/view?usp=sharing',
    prompt: 'Vượt quá ranh giới của sự tự tin, bạn có thể trở thành kẻ ngạo mạn; vượt quá ranh giới của sự ngay thẳng, bạn có thể trở thành kẻ thô lỗ; vượt quá ranh giới của sự khiêm nhường, bạn có thể trở thành kẻ tự ti. Lấy mệnh đề trên làm ý tưởng, anh (chị) hãy viết bài văn nghị luận (khoảng 600 chữ) bàn về vai trò của ranh giới đối với tuổi trẻ.',
    takeaways: [
      'Kết hợp nhuần nhuyễn hai dẫn chứng đối lập cực đắt: lạm dụng ChatGPT (vượt ranh giới tiêu cực) và Nguyễn Hà Đông – Flappy Bird (vượt ranh giới giới hạn một cách có ý thức).',
      'Có đoạn phản đề sắc bén: "không phải ranh giới nào cũng bất khả xâm phạm", tách bạch giữa ranh giới đạo đức (cần giữ) và rào cản định kiến/nỗi sợ (cần vượt qua).'
    ],
    paragraphs: [
      'Tuổi trẻ giống như một dòng sông đang chuyển mình cuồn cuộn, vừa dạt dào năng lượng, vừa dễ cuốn theo nhiều hướng bất định nếu không có định hình rõ ràng và không bám sát vào cội nguồn dòng nước. Trong hành trình định hình bản thân giữa một thế giới rộng lớn và phức tạp, ranh giới chính là sợi chỉ đỏ – vừa giới hạn, vừa định hướng để con người không lạc lối. Đặc biệt với người trẻ, ranh giới còn là thước đo trưởng thành và là nền tảng đạo đức cho mọi hành động.',
      'Ranh giới, không chỉ là sự phân chia rõ ràng về khu vực địa lý, mà hiểu theo nghĩa bình dị trong đời sống, là đường phân định giữa hai phía: đúng và sai, đủ và thiếu, tích cực và tiêu cực. Ranh giới còn là sự tự kiểm soát nội tâm để giữ được bản lĩnh, không trượt sang thái cực đối nghịch của một phẩm chất tốt đẹp. Khi tự tin đi quá giới hạn, ta trở thành ngạo mạn; khi thẳng thắn không chừng mực, ta hóa thô lỗ; khi khiêm nhường thái quá, ta rơi vào mặc cảm tự ti kìm hãm sự phát triển những tiềm năng. Chính vì vậy, ranh giới tồn tại như một sự cảnh tỉnh, nhắc nhở mỗi người – đặc biệt là người trẻ – luôn giữ mình ở điểm cân bằng giữa các đối cực, từ đó có một hành trình phát triển trọn vẹn nhất.',
      'Tuổi trẻ thường khao khát khẳng định cái tôi, muốn phá bỏ giới hạn cũ để bứt phá. Nhưng càng mạnh mẽ, càng cần ranh giới. Nhờ ranh giới, ta học được cách tiết chế cảm xúc, làm chủ hành vi và điều chỉnh lối sống. Nhờ đó, người trẻ sẽ trưởng thành một cách hài hòa và sâu sắc hơn. Ta không sống để làm hài lòng tất cả, nhưng cũng không nên sống bất chấp chỉ để đạt được một mục đích nào đó. Ranh giới giúp ta định hình bản lĩnh và tránh được những lựa chọn khiến mình phải ân hận về sau.',
      'Trong thực tế, có rất nhiều câu chuyện cho thấy vai trò của ranh giới trong việc bảo vệ giá trị sống. Khi ChatGPT – một sản phẩm trí tuệ nhân tạo đình đám ra đời – nhiều bạn trẻ nhanh chóng tận dụng để học tập, làm việc. Nhưng giữa việc “sử dụng hiệu quả” và “lạm dụng thái quá”, chỉ cách nhau một ranh giới mong manh. Người vượt qua ranh giới này để ỷ lại, sao chép máy móc sẽ tự đánh mất tư duy phản biện – thứ quý giá nhất của người trẻ trong thời đại số. Như vậy, chính ranh giới là tấm gương phản chiếu rõ ràng: ta đang trưởng thành hay đang đi lùi trong bản đồ cuộc đời mình.',
      'Tuy nhiên, không phải ranh giới nào cũng bất khả xâm phạm. Trong một số tình huống, dám bước qua ranh giới – như rào cản của định kiến xã hội hay sự giới hạn của nỗi sợ – cũng là cách để người trẻ bứt phá và làm nên khác biệt. Nguyễn Hà Đông – cha đẻ của trò chơi Flappy Bird nổi tiếng – từng bỏ dở đại học để dấn thân vào con đường lập trình độc lập. Anh đã chạm đến thành công toàn cầu, không phải vì phá bỏ ranh giới bồng bột, mà vì hiểu rõ mình, tin vào lựa chọn của mình và không ngừng học hỏi sau đó. Điều quan trọng là: bạn vượt ranh giới với ý thức sâu sắc về bản thân hay chỉ để thỏa mãn bốc đồng nhất thời trong một khoảnh khắc?',
      'Bởi vậy, ranh giới không nên là rào chắn khiến người trẻ e dè, sợ hãi. Đó là sự giao thoa tinh tế, mỏng manh, giúp chúng ta lắng nghe chính mình và lắng nghe thế giới. Đó là nơi sự trưởng thành bắt đầu. Người trẻ cần học cách xác lập và tôn trọng những ranh giới lành mạnh, đồng thời biết khi nào cần bước qua để tạo ra điều tích cực. Đừng để ranh giới giam cầm, nhưng cũng đừng sống buông thả đến mức không còn giới hạn nào. Với cá nhân tôi, cuộc sống là một bản nhạc, và ranh giới chính là khuông nhạc giữ cho giai điệu không rối loạn. Biết mình đang đứng ở đâu, và cần đi đến đâu – đó mới là bản lĩnh của một người trẻ trưởng thành trong khúc ca riêng của đời mình.'
    ]
  },
  {
    id: 'sample-sm-vuonminh-600',
    center: 'Học Văn Cô Sương Mai',
    length: '600',
    type: 'NLXH',
    title: 'Trách nhiệm của thế hệ trẻ với cộng đồng trong kỷ nguyên vươn mình',
    wordCount: 709,
    sourceDoc: 'Cô Sương Mai · CĐ1 Buổi 03 – Kĩ năng chung NLXH',
    driveUrl: 'https://drive.google.com/file/d/1ihQim5Hjoo1DlUABXLIonwPLvyoVXagH/view?usp=sharing',
    prompt: 'Từ góc nhìn của người trẻ ngày nay, anh/chị hãy viết bài văn nghị luận (khoảng 600 chữ) về trách nhiệm của thế hệ trẻ với cộng đồng trong kỷ nguyên vươn mình của đất nước.',
    takeaways: [
      'Cách chuyển ngữ cực đắt từ "sống tốt cho riêng mình" sang "cùng tốt với mọi người, cùng mơ giấc mộng lớn lao".',
      'Dẫn chứng cặp đôi thực tế gần gũi giới trẻ: Nguyễn Thị Thu Trang (dự án Greenlife) và kỹ sư 9x Nguyễn Văn Nam dạy học miễn phí ở Hà Nam.',
      'Gắn chặt góc nhìn xưng "chúng ta" và hành động nhỏ khả thi hằng ngày.'
    ],
    paragraphs: [
      'Mỗi thời đại đều có những thông điệp quan trọng, ý nghĩa dành cho thế hệ trẻ - đánh dấu bước chuyển mình lớn lao của một dân tộc. Nếu thế kỷ trước là bản hùng ca của máu xương và lòng quả cảm, thì kỷ nguyên hiện nay – theo xác định của Đảng tại Đại hội XIV – chính là “kỷ nguyên vươn mình” của đất nước. Trong hành trình đầy hứa hẹn ấy, thế hệ trẻ – những công dân của thời đại mới – không chỉ là người thừa hưởng mà còn là người kiến tạo. Trách nhiệm của chúng ta với cộng đồng vì thế không chỉ là một khẩu hiệu được hô hào, mà là một lời đáp lại thiết tha và chủ động với vận mệnh chung của đất nước.',
      'Kỷ nguyên vươn mình là giai đoạn đất nước chuyển sang phát triển nhanh và bền vững, đặt ra yêu cầu cao về trí tuệ, bản lĩnh và tinh thần cộng đồng. Trong bối cảnh đó, trách nhiệm của người trẻ với cộng đồng không chỉ dừng lại ở việc “sống tốt” cho riêng mình mà còn là hành động để “cùng tốt” với mọi người, để “cùng mơ” những giấc mộng lớn lao, giàu ý nghĩa hơn. Trách nhiệm ấy bao gồm việc nâng cao nhận thức công dân, tham gia tích cực vào các hoạt động xây dựng xã hội, gìn giữ các giá trị văn hóa, chủ động sáng tạo để tạo ra giá trị mới cho cộng đồng.',
      'Vì sao thế hệ trẻ cần gánh vác vai trò này? Bởi chính chúng ta là nhịp cầu nối liền quá khứ và tương lai, là lực lượng đông đảo và năng động nhất, có điều kiện tiếp cận tri thức toàn cầu nhưng đồng thời cũng là nhóm dễ bị cuốn vào guồng quay cá nhân hóa. Trách nhiệm với cộng đồng giúp người trẻ không lạc mất phương hướng trong thế giới hiện đại, giúp đất nước tận dụng được nguồn lực lớn lao về nhân lực – trí lực để phát triển bền vững. Trách nhiệm ấy không xa vời mà thể hiện ngay từ hành động nhỏ: sống tử tế, không xả rác, không tung tin giả, biết giúp đỡ người yếu thế – cho đến những việc lớn lao hơn như khởi nghiệp vì môi trường, làm tình nguyện, tham gia các hoạt động cộng đồng vì một tương lai rực rỡ hơn, lan tỏa bản sắc dân tộc Việt Nam đến bạn bè quốc tế.',
      'Trong những năm gần đây, nhiều người trẻ Việt Nam đã cho thấy vai trò đầy cảm hứng của mình khi nỗ lực “vươn mình” cùng Tổ quốc. Nguyễn Thị Thu Trang – người sáng lập dự án “Greenlife” (sống xanh) từ năm 16 tuổi – đã giúp hàng ngàn bạn trẻ thay đổi thói quen tiêu dùng và lan tỏa lối sống thân thiện với môi trường. Hay Nguyễn Văn Nam – kỹ sư 9x ở Hà Nam – từ chối công việc lương cao để về quê mở lớp dạy học miễn phí, hỗ trợ trẻ em nghèo có cơ hội chinh phục tri thức, thay đổi cuộc đời, cống hiến cho đời sống. Những hành động ấy lặng lẽ nhưng mạnh mẽ, tạo nên những làn sóng nhỏ nhưng sâu sắc trong lòng xã hội.',
      'Tôi tin rằng: sống có trách nhiệm với cộng đồng không làm mình nhỏ lại giữa cuộc đời bận rộn, mà chính là cách để khẳng định bản sắc của mình trong một thời đại cần những con người “vừa có tâm, vừa có tầm”. Đất nước đang vươn mình, nghĩa là mỗi chúng ta cũng phải biết vươn cao hơn giới hạn của bản thân để góp phần định hình một tương lai xứng đáng cho cộng đồng mà ta thuộc về. Với cá nhân mình, tôi quan niệm mình sẽ nỗ lực từ những điều nhỏ nhất: quan tâm đến người xung quanh, làm tốt công việc của mình, lan tỏa lối sống tích cực. Chúng ta – những người trẻ – không chỉ đi giữa kỷ nguyên vươn mình của đất nước, mà còn đang cùng nhau viết nên những trang sử rực rỡ mới cho quê hương.'
    ]
  },
  {
    id: 'sample-sm-phanbien-600',
    center: 'Học Văn Cô Sương Mai',
    length: '600',
    type: 'NLXH',
    title: 'Tầm quan trọng của tư duy phản biện trong đời sống hiện đại (Sở Thái Bình 2025)',
    wordCount: 783,
    sourceDoc: 'Cô Sương Mai · CĐ1 Buổi 03 – Kĩ năng chung NLXH',
    driveUrl: 'https://drive.google.com/file/d/1ihQim5Hjoo1DlUABXLIonwPLvyoVXagH/view?usp=sharing',
    prompt: 'Trong thời đại bùng nổ mạng xã hội, thông tin thật và giả lẫn lộn, lan truyền với tốc độ chóng mặt. Hãy viết một bài văn nghị luận xã hội (khoảng 600 chữ) trình bày suy nghĩ của anh/chị về tầm quan trọng của tư duy phản biện trong đời sống hiện đại của giới trẻ.',
    takeaways: [
      'Dẫn chứng thời sự chuẩn xác năm 2025: cảnh báo giả mạo học bổng của Bộ GD&ĐT tháng 04/2025 và làn sóng chia sẻ ảnh tạo bởi AI.',
      'Đoạn mở rộng góc nhìn rất thuyết phục: tách biệt tư duy phản biện xây dựng khỏi thói hoài nghi cực đoan, "phản biện để nổi bật".',
      'Trình tự logic mượt mà: Bối cảnh mạng xã hội → Giải thích → Lí lẽ + Bằng chứng → Phản đề → Giải pháp → Kết bài nâng tầm phẩm chất công dân.'
    ],
    paragraphs: [
      'Trong thời đại bùng nổ mạng xã hội - nơi “một giọt mực rơi có thể nhuộm đen cả bình nước trong”, nơi sự thật đôi khi nằm lẫn với những điều thêu dệt giả dối, điều người trẻ cần hơn cả không chỉ là tốc độ cập nhật thông tin mà còn là khả năng phản biện, phân tích, sàng lọc dữ liệu - để không bị cuốn trôi trong dòng chảy ồn ào đầy nhiễu loạn. Chính trong bối cảnh ấy, tư duy phản biện trở thành “la bàn” không thể thiếu - giúp người trẻ giữ được tỉnh táo, bản lĩnh và trách nhiệm trong hành trình làm chủ bản thân giữa kỷ nguyên số.',
      'Tư duy phản biện là khả năng nhìn nhận, phân tích, đánh giá vấn đề một cách khách quan, đa chiều, độc lập - thay vì tiếp nhận thông tin một chiều. Người có tư duy phản biện biết đặt câu hỏi trước mọi điều, họ không gật đầu theo đám đông, cũng không vội phán xét - mà luôn ưu tiên kiểm chứng, lý giải, cân nhắc. Trong một xã hội mà ai cũng có quyền lên tiếng, chỉ một cú “chạm” cũng sẽ lan tỏa một ý kiến có thể tích cực hoặc tiêu cực, điều này sẽ trở thành thói quen suy nghĩ tỉnh táo và lành mạnh – nhất là với người trẻ, những người đang từng bước một dấn thân vào hành trình trưởng thành.',
      'Hiện nay, thông tin không chỉ lan truyền nhanh như ánh chớp mà còn vô cùng hỗn tạp: thật - giả, tích cực - tiêu cực, định hướng - giật gân đan xen. Một phát ngôn chưa kiểm chứng có thể biến thành làn sóng tẩy chay; một clip bị cắt ghép có thể huỷ hoại danh dự của một con người. Nếu không có khả năng phản biện, người trẻ dễ trở thành nạn nhân - hoặc tệ hơn - là thủ phạm tiếp tay cho tin giả, lan truyền bạo lực ngôn từ. Biết tư duy phản biện cũng là biết chịu trách nhiệm với hành vi chia sẻ, bình luận của chính mình.',
      'Tháng 04.2025, Bộ Giáo dục và Đào tạo đã lên bài cảnh báo những thông tin giả mạo về quỹ học bổng hỗ trợ 80% các khóa học tiếng Anh, đồng thời đưa ra khuyến cáo tới các bậc phụ huynh, học sinh cần tiếp nhận thông tin từ các nguồn chính thống. Hay gần đây, bức hình về một chú voi bên cạnh một đàn vịt con, kèm theo câu chuyện về việc cho voi đi máy bay cùng vịt nhận được hàng chục ngàn chia sẻ, hóa ra chỉ là sản phẩm do AI “sáng tác”. Đó chỉ là hai trong số rất nhiều các câu chuyện cho thấy tình trạng tin giả đang hoành hành mạnh mẽ, càng thêm nhấn mạnh vai trò của việc trang bị tư duy phản biện sâu sắc trong thời đại này.',
      'Tuy nhiên, tư duy phản biện không đồng nghĩa với sự hoài nghi cực đoan hay chỉ trích thiếu thiện chí. Biết phản biện là biết đặt câu hỏi, nhưng cũng là biết lắng nghe và tôn trọng quan điểm khác biệt. Trong thời đại “phản biện để nổi bật” hay “đối thoại để hơn thua”, người trẻ cần học cách trao đổi trên tinh thần xây dựng, chứ không chỉ để khẳng định cái tôi. Tư duy phản biện cũng phải đi kèm với nền tảng tri thức vững vàng, nếu không rất dễ trở thành cái cớ để biện hộ cho sự ngạo mạn hay phiến diện.',
      'Để nuôi dưỡng tư duy phản biện, người trẻ cần đọc sâu hơn, nghe nhiều chiều hơn, học cách kiểm chứng nguồn tin và biết trì hoãn phán xét. Mỗi cú nhấp chuột hay một dòng bình luận đều là sự lựa chọn - nên đừng vội vàng. Hãy chậm lại một nhịp để nghĩ, để hiểu, để nhìn - như có ý kiến từng chiêm nghiệm: “Im lặng không phải là thiếu ý kiến, mà là đang chọn cách bày tỏ thông minh nhất”.',
      'Tư duy phản biện không chỉ là kỹ năng - đó còn là phẩm chất sống của một công dân trưởng thành. Trong thế giới hiện đại, nơi cái đúng và cái sai không dễ phân định rạch ròi, người biết phản biện chính là người có cơ hội giữ được bản lĩnh, đạo đức và sự tỉnh táo của mình trước mọi nhiễu loạn của đời sống. Đó không phải là điều nên có - mà là điều bắt buộc phải có - nếu người trẻ muốn sống một cuộc đời có ý thức, có trách nhiệm một cách vững vàng.'
    ]
  },
  {
    id: 'sample-sm-sangthu-600',
    center: 'Học Văn Cô Sương Mai',
    length: '600',
    type: 'NLVH',
    title: 'Phân tích bài thơ "Sang thu" (Hữu Thỉnh) — Bản bài văn 600 chữ',
    wordCount: 774,
    sourceDoc: 'Cô Sương Mai · CĐ1 Buổi 04 – Kĩ năng chung NLVH',
    driveUrl: 'https://drive.google.com/file/d/1eeAqUjr8MmLy5QTDuEVfiNDxikkalnxo/view?usp=sharing',
    prompt: 'Viết bài văn nghị luận (khoảng 600 chữ) phân tích nội dung, nghệ thuật bài thơ "Sang thu" (Hữu Thỉnh).',
    takeaways: [
      'Cách mở bài gắn bước chuyển giao đất trời với "bước chuyển giao" của chính đời người.',
      'Cấu trúc chia đoạn mạch lạc theo 3 khổ thơ + 1 đoạn Đánh giá chung nội dung, nghệ thuật + Kết bài.',
      'Khai thác chiều sâu hai lớp nghĩa: thiên nhiên giao mùa và thế hệ từng đi qua bão giông ("sấm" – "hàng cây đứng tuổi").'
    ],
    paragraphs: [
      'Bài thơ “Sang thu” của Hữu Thỉnh, in trong tập “Từ chiến hào đến thành phố”, là một thi phẩm trữ tình đặc sắc không chỉ bày tỏ thế giới nội tâm phong phú của người cầm bút trước bước chuyển giao của đất trời, mà còn bộc bạch những suy tư sâu lắng khi đối diện với những “bước chuyển giao” trong chính cuộc đời. Nhà thơ đã “mượn” cảnh thiên nhiên dịu dàng, chùng chình, khẽ khàng chào đón thu sang để từ đó ghi dấu trong trái tim độc giả những chiêm nghiệm về hành trình trưởng thành của mỗi con người.',
      'Ngay từ khổ thơ đầu tiên, tác giả đã thể hiện một tâm hồn nhạy cảm và khả năng quan sát tinh tế: “Bỗng nhận ra hương ổi / Phả vào trong gió se / Sương chùng chình qua ngõ / Hình như thu đã về.” Những hình ảnh mang đậm hương vị thôn quê như “hương ổi” hay “sương” không chỉ gợi nhớ đến khung cảnh làng quê Bắc Bộ mà còn là tín hiệu đầu tiên báo hiệu sự chuyển mình của thiên nhiên. Từ “bỗng” và “hình như” thể hiện một trạng thái mơ hồ, mông lung của cảm xúc - khi mùa thu không đến ào ạt, rực rỡ mà nhẹ nhàng, thấm đẫm vào không gian và tâm hồn người thi sĩ. Xúng xính như một áng sương mỏng, ngan ngát như một hương thơm thoáng qua, khe khẽ chỉ như một đợt gió se se mới ghé thăm thành phố, một cách dịu dàng như thế - thu đã bước chân tới tự bao giờ.',
      'Khổ thơ thứ hai mở rộng không gian cảm xúc, đưa người đọc vào những chiêm nghiệm sâu hơn: “Sông được lúc dềnh dàng / Chim bắt đầu vội vã / Có đám mây mùa hạ / Vắt nửa mình sang thu.” Dòng sông “dềnh dàng” - một hình ảnh nhân hóa đầy thú vị - như thể hiện sự chậm rãi, ung dung của thiên nhiên. Đối lập là hình ảnh chim trời “vội vã”, gợi lên nhịp sống vẫn hối hả trôi đi. Ẩn dụ đắt giá nhất nằm ở hình ảnh “đám mây mùa hạ - vắt nửa mình sang thu” - đó là khoảnh khắc giao hòa, nửa mùa nửa thời gian, tượng trưng cho sự chuyển biến của lòng người, của một thời đại đi từ nóng bỏng chiến tranh đến lặng lẽ hòa bình. Đám mây đang luyến lưu cái sôi nổi của hạ, hay đang chuẩn bị đủ tinh thần để bước hẳn sang thu mà chẳng còn vương vấn?',
      'Khổ thơ cuối như một chiêm nghiệm nhẹ nhàng mà sâu sắc: “Vẫn còn bao nhiêu nắng / Đã vơi dần cơn mưa / Sấm cũng bớt bất ngờ / Trên hàng cây đứng tuổi.” Những hiện tượng thiên nhiên giờ đây đã trở nên hiền hòa, chín chắn hơn. “Sấm cũng bớt bất ngờ” - câu thơ không chỉ nói về thời tiết mà còn là biểu tượng cho những biến động trong cuộc sống đã dần qua, con người cũng trở nên trầm lắng và điềm đạm hơn. “Hàng cây đứng tuổi” - hình ảnh đầy ẩn dụ cho thế hệ từng trải, từng đi qua bão giông, nay đứng vững giữa đời, chứng kiến những đổi thay bình dị mà sâu xa, không còn bị ảnh hưởng tiêu cực bởi những điều nằm ngoài dự kiến.',
      'Về nghệ thuật, Hữu Thỉnh sử dụng nhuần nhuyễn những biện pháp tu từ như ẩn dụ, nhân hóa, đối lập, liệt kê, kết hợp với thể thơ năm chữ ngắn gọn, cô đọng, giàu nhạc tính. Ngôn ngữ thơ mộc mạc nhưng gợi nhiều tầng nghĩa, mang đến cho bài thơ một vẻ đẹp trong sáng, đằm sâu. Những hình ảnh giàu tính biểu tượng cũng đã nâng tầm ý thơ, khiến lời thơ đã hết mà tình thơ vẫn còn, lay động tâm trí độc giả về những câu chuyện của chính bản thân mình, về sự chiêm nghiệm sâu lắng trên con đường loay hoay tập lớn.',
      '“Sang thu” không chỉ là một bài thơ khắc họa thiên nhiên mà còn là một bài học nhẹ nhàng về sự trưởng thành - từ thiên nhiên sang con người, từ nóng bỏng sang dịu dàng, từ trẻ trung sang điềm đạm. Giữa thời đại của đổi thay và phát triển, lời thơ Hữu Thỉnh vẫn vang lên như một bản nhạc chậm rãi, giúp con người chiêm nghiệm lại chính mình trong vòng quay không ngừng của cuộc sống.'
    ]
  },
  {
    id: 'sample-sm-thuguime-600',
    center: 'Học Văn Cô Sương Mai',
    length: '600',
    type: 'NLVH',
    title: 'Phân tích đoạn trích "Thư gửi mẹ" (Trần Đăng Khoa)',
    wordCount: 731,
    sourceDoc: 'Cô Sương Mai · CĐ3 Buổi 06 – NLVH Phân tích cả văn bản thơ',
    driveUrl: 'https://drive.google.com/file/d/1k_REL-BhIwv9UGUC1bZA0v9eTO2sgg34/view?usp=sharing',
    prompt: 'Anh/chị hãy viết bài văn (khoảng 600 chữ) phân tích, đánh giá nội dung và nghệ thuật của đoạn trích bài thơ "Thư gửi mẹ" (Trần Đăng Khoa).',
    takeaways: [
      'Nắm trúng 3 lớp tình cảm đối thoại từ chiến tuyến về hậu phương: bình thản chấp nhận hi sinh → xót xa nỗi đau của mẹ ("tờ giấy mỏng manh / nặng hơn ngàn tấn bom") → lời vỗ về hóa thân ("Con không chết đâu").',
      'Liên hệ câu thơ Nguyễn Khoa Điềm ("làm nên Đất Nước muôn đời") đúng chỗ để nâng tầm lí tưởng cả thế hệ.'
    ],
    paragraphs: [
      'Trong những năm tháng chiến tranh khốc liệt, văn học không chỉ là tiếng nói của thời đại mà còn là nơi lưu giữ những rung động sâu thẳm nhất của con người. Trần Đăng Khoa, “thần đồng thơ trẻ” với một chất thơ trong trẻo mà giàu suy tư, đã để lại nhiều tác phẩm giàu giá trị về chân dung con người thời chiến, trong đó “Thư gửi mẹ” là một khúc lặng đầy xúc động. Đoạn trích không chỉ khắc họa tình mẫu tử thiêng liêng mà còn làm nổi bật vẻ đẹp tâm hồn người lính trẻ với lí tưởng sống cao cả vì Tổ quốc.',
      'Trước hết, đoạn thơ đầu khắc họa sự bình thản của người con trước cái chết, không bi lụy mà đón nhận như lẽ tự nhiên. “Con sẽ ngã xuống / Ngã xuống bình thường / Như bao đồng đội của con” – lời thơ nhẹ như một lời tự nhủ, một sự chấp nhận điềm tĩnh. Phải chăng vì ở nơi ranh giới giữa sống và chết mong manh đến khắc nghiệt, cái chết không còn là điều xa lạ? Nhưng điều đáng quý hơn cả là người lính đã đặt sự ra đi của mình trong mối quan hệ với cộng đồng, với một nguyện cầu bình dị mà sâu sắc: “Để mái nhà gianh mẹ được yên ả”. Hình ảnh ấy không chỉ là nơi trú ngụ của một gia đình mà còn là biểu tượng cho những điều bình yên người lính đang bảo vệ. Qua đó, vẻ đẹp của một thế hệ hiện lên sống động: họ sống không chỉ cho riêng mình mà sẵn sàng dâng hiến tuổi trẻ cho đất nước.',
      'Dẫu vậy, ẩn sau sự bình thản ấy vẫn là một nỗi xót xa lặng thầm hướng về mẹ. Người con không run sợ trước cái chết, nhưng lại day dứt khi nghĩ đến nỗi đau mẹ phải gánh chịu. Hình ảnh “Tờ giấy mỏng manh / Nhưng lại nặng hơn ngàn tấn bom” là một biểu tượng ám ảnh: tờ giấy báo tử tuy nhẹ trong tay nhưng lại có thể “đè nặng” cả một đời người. Nó không nổ tung như bom đạn, nhưng âm thầm gieo vào lòng người ở lại một khoảng trống không gì bù đắp nổi. Dường như người con hiểu, thương và lo cho mẹ nhiều hơn cả chính mình.',
      'Chính vì thấu hiểu nỗi đau ấy, đoạn thơ sau đó trở thành lời an ủi đong đầy yêu thương. Người con không nói sâu về sự mất mát, mà chỉ nhẹ nhàng dặn mẹ hãy trở về với những điều quen thuộc: đọc Kiều, ngắm hoàng hôn “dưới bóng cây bảng lảng”, “tựa cửa chờ con”, lắng nghe tiếng trẻ nhỏ ríu rít ngoài hiên… như một cách vỗ về, mong mẹ nguôi ngoai nỗi nhớ. Những lát cắt đời thường ấy hiện lên thật êm dịu, trong khung cảnh mơ ước của cả cộng đồng: chiến tranh đã lùi xa, chỉ còn lại nhịp sống thanh bình. Và trong lời khẳng định “Con không chết đâu”, độc giả được chạm vào một niềm tin lặng lẽ: con vẫn còn đó, trong bóng cây, trong hoàng hôn, trong kí ức của mẹ, trong tiếng cười hồn nhiên của trẻ nhỏ dưới bầu trời không còn tiếng đạn bom. Đó chính là sự hóa thân của người lính vào dáng hình xứ sở. Bởi vậy, trong nỗi buồn vẫn ngân lên một niềm tự hào lặng lẽ – niềm tự hào được hiến dâng cho quê hương.',
      'Đoạn thơ còn gây ấn tượng bởi nghệ thuật biểu đạt tinh tế. Thể thơ tự do với nhịp điệu linh hoạt giúp cảm xúc được trải dài tự nhiên. Ngôn ngữ giản dị, gần gũi mà giàu sức gợi, kết hợp với những hình ảnh đời thường đã tạo nên một không gian vừa hiện thực vừa trữ tình. Qua đó, chân dung của những con người thời ấy được khắc họa thật xúc động: những người dũng cảm bước ra tiền tuyến với một trái tim sẵn sàng nguyện hiến dâng cho quê hương, những người can đảm ở chốn hậu phương – sẵn sàng từ biệt một phần tâm hồn mình gửi vào nơi khói đạn… Tất cả, để “làm nên Đất Nước muôn đời” (Nguyễn Khoa Điềm).',
      'Có thể nói, đoạn trích “Thư gửi mẹ” không chỉ là lời nhắn gửi của một người con mà còn là tiếng nói của thế hệ những con người đã sống và hi sinh không chỉ cho riêng mình. Bài thơ khép lại, nhưng mở ra một cách tồn tại khác của họ trong đời sống, nơi họ đã hóa vào những điều bình dị: một buổi chiều dịu dàng, một hiên nhà lặng gió, một tiếng cười trẻ thơ… Để mỗi chúng ta hôm nay biết sống chậm lại một chút, trân quý hơn những bình yên được đánh đổi bằng biết bao cuộc đời.'
    ]
  },
  {
    id: 'sample-sm-sosanh-la-600',
    center: 'Học Văn Cô Sương Mai',
    length: '600',
    type: 'NLVH',
    title: 'So sánh hình ảnh chiếc lá trong "Kiếp lá" và "Chiếc lá đầu tiên"',
    wordCount: 745,
    sourceDoc: 'Cô Sương Mai · CĐ3 Buổi 08 – NLVH So sánh, đánh giá 2 tác phẩm thơ',
    driveUrl: 'https://drive.google.com/file/d/1eyzEc39FoGtuGdivrxkk9xIliZo7P6GJ/view?usp=sharing',
    prompt: 'Anh/Chị hãy viết bài văn nghị luận (khoảng 600 chữ) so sánh ý nghĩa biểu tượng của hình ảnh chiếc lá trong hai văn bản "Kiếp lá" (Hoàng Đăng Khoa) và "Chiếc lá đầu tiên" (Hoàng Nhuận Cầm).',
    takeaways: [
      'Bài mẫu kinh điển triển khai theo Cách 1: Phân tích "Kiếp lá" (A) → chuyển mạch sang "Chiếc lá đầu tiên" (B) → Đặt cạnh so sánh Giống/Khác (ND + NT) & Lí giải → Kết bài cân xứng.',
      'Từ khóa đắt giá phân biệt 2 biểu tượng: một bên chiêm nghiệm triết lí về sự cống hiến và tái sinh; một bên hoài niệm kí ức thanh xuân tuổi học trò.'
    ],
    paragraphs: [
      'Trong hành trình của thơ ca, có những hình ảnh bé nhỏ nhưng lại mang theo cả chiều sâu suy tưởng về con người và cuộc đời… như giọt sương, bông hoa, hay đơn giản chỉ là một chiếc lá. Từ chiếc lá “hồn nhiên về đất” trong “Kiếp lá” của Hoàng Đăng Khoa đến “Chiếc lá đầu tiên” trong thơ Hoàng Nhuận Cầm, mỗi chiếc lá đều không chỉ là một phần của thiên nhiên mà còn trở thành biểu tượng của dòng thời gian và những điều đẹp đẽ luôn ở lại trong tâm hồn.',
      'Trong đoạn trích “Kiếp lá”, Hoàng Đăng Khoa đã để chiếc lá kể lại một hành trình sống với đủ đầy những ngọt ngào và cay đắng. Chiếc lá hiện lên trong cả hai trạng thái đối lập: có lúc được “ve vuốt yêu thương”, “ấm nồng ngây ngất”, nhưng cũng có khi bị “gió quật bầm dập rệu rã”. Những hình ảnh ấy gợi nhắc đến chính mỗi con người trong cuộc đời: từng được nâng niu giữa những ngày nắng đẹp nhưng cũng có lúc bị giông gió xô nghiêng. Nhưng điều đẹp nhất trong bài thơ không nằm ở những va đập ấy mà nằm ở thái độ sống của chiếc lá. Điệp cấu trúc “lá cứ thế hồn nhiên...” như một lời nhắc nhở dịu dàng về cách con người nên đối diện với cuộc đời: bình thản đón nhận, không oán trách, không bi lụy. Dẫu trải qua bao bầm dập, chiếc lá vẫn giữ cho mình sự thuần khiết nơi tâm hồn. Để rồi sau tất cả, chiếc lá “về đất” để trở thành “hạt mùn tinh túy đỡ chồi lên”. Hình ảnh ấy gợi một triết lí nhân sinh đẹp đẽ: một đời sống ý nghĩa không chỉ là sống cho riêng mình mà còn biết hóa thân, nâng đỡ và góp phần làm nên sự sống cho mai này. Một đời lá khép lại để một mầm xanh khác được bắt đầu – đó cũng chính là quy luật tiếp nối bất tận của cuộc đời.',
      'Nếu “Kiếp lá” mang màu sắc triết lí về hành trình sống thì chiếc lá trong “Chiếc lá đầu tiên” của Hoàng Nhuận Cầm lại nghiêng về hoài niệm thanh xuân dịu dàng mà khắc khoải. Chiếc lá ấy đến cuối bài thơ mới xuất hiện, như kết tinh của toàn bộ miền kí ức tuổi học trò trong trẻo. Trước đó là hàng loạt hình ảnh gợi nhớ: “hoa phượng cháy”, “bàn ghế cũ”, “cây bàng hẹn hò”, “bím tóc trắng ngủ quên”... Tất cả đã tái hiện một không gian nên thơ và đầy xúc cảm. Phép điệp “Những chuyện năm nao, những chuyện năm nào” gợi dòng hồi ức cứ trở đi trở lại trong tâm hồn nhân vật trữ tình. Và rồi câu thơ “Anh nhớ quá, mà chỉ lo ngoảnh lại/ Không thấy trên sân trường chiếc lá buổi đầu tiên” càng khẳng định rằng chiếc lá trở thành biểu tượng của tuổi trẻ đã qua, của những rung động đầu đời, của một thời trong veo không thể tìm lại. Nỗi tiếc nhớ trong thơ Hoàng Nhuận Cầm không dữ dội, bi lụy – mà dịu dàng, sâu lắng, như một cái ngoảnh đầu đầy yêu thương dành cho những năm tháng thanh xuân đẹp nhất của đời người.',
      'Dẫu mang những sắc thái khác nhau, hai “chiếc lá” đều gặp gỡ ở chiều sâu nhân văn đáng suy ngẫm. Hai người cầm bút đều khắc họa chiếc lá để gửi gắm suy tư về con người và thời gian, gợi cho người đọc cảm giác bâng khuâng trước sự hữu hạn của đời sống và vẻ đẹp của những điều đã đi qua trong đời. Tuy nhiên, ở “Kiếp lá”, chiếc lá hướng về ý nghĩa của một đời: trải nghiệm và cống hiến, được gửi gắm với giọng thơ trầm ngâm, giàu triết lý và ngôn từ mang tính biểu tượng cao; còn trong “Chiếc lá đầu tiên”, chiếc lá lại hướng đến những rung động trong veo về một thời đã chỉ còn nép mình trong hồi ức, được bộc bạch qua giọng thơ chân thành cùng ngôn ngữ thật giản dị. Sự khác biệt ấy được tạo nên từ cảm hứng sáng tác riêng của mỗi nhà thơ: Hoàng Đăng Khoa thiên về suy tưởng sâu xa, còn Hoàng Nhuận Cầm nghiêng về cảm xúc hoài niệm.',
      'Quả thật, có những chiếc lá rơi xuống để nuôi dưỡng mầm xanh, cũng có những chiếc lá chỉ cần đi qua một lần cũng đủ khiến con người nhớ mãi cả một thời tuổi trẻ. Qua hai thi phẩm, người đọc không chỉ cảm nhận được vẻ đẹp của thơ ca mà còn học được cách sống sâu sắc hơn với cuộc đời: biết bình thản trước những đổi thay và biết nâng niu những điều đẹp đẽ đã từng khẽ chạm tâm hồn.'
    ]
  }
];

window.HSCA_DRIVE_SAMPLES = [
  {
    id: 'drive-top-essays',
    groupTitle: 'Bài thi thử đạt điểm cao (8,0 – 9,25đ · Cô Sương Mai)',
    groupDesc: 'Ảnh chụp / PDF bài viết tay thực tế đạt điểm cao của học sinh khóa Cô Sương Mai qua 3 đợt thi thử, kèm thư mục đề & hướng dẫn chấm gốc.',
    items: [
      {
        title: 'Thi thử 01 – Bài mẫu 1 (8,5đ)',
        badge: '8,5 điểm · Đọc hiểu',
        url: 'https://drive.google.com/file/d/1KmJ7aSIW2fd_MTZmO9U0B_madLeXvAZ_/view?usp=sharing'
      },
      {
        title: 'Thi thử 01 – Bài mẫu 2 (8,75đ)',
        badge: '8,75 điểm · Câu 2 Làm văn',
        url: 'https://drive.google.com/file/d/147fEoRj2qd4o2ExZvGt4JzBT96VGr-sm/view?usp=sharing'
      },
      {
        title: 'Thi thử 02 – Bài mẫu 1 (9,25đ)',
        badge: '9,25 điểm · Câu 2 Làm văn',
        url: 'https://drive.google.com/file/d/1FhT-EBOoNMUVSJlBtQE-f4_X8mvXmB4y/view?usp=sharing'
      },
      {
        title: 'Thi thử 02 – Bài mẫu 2 (8,75đ)',
        badge: '8,75 điểm · Phần Làm văn',
        url: 'https://drive.google.com/file/d/1VpC7h1B5S53OxEYsKZ9NACwcbxHqoXZg/view?usp=drive_link'
      },
      {
        title: 'Thi thử 03 – Bài mẫu 1 (8,5đ)',
        badge: '8,5 điểm · Đọc hiểu & Câu 1',
        url: 'https://drive.google.com/file/d/1Ikz5kePr-zLFJof69BbUyiCLgFEAOjEb/view?usp=sharing'
      },
      {
        title: 'Thi thử 03 – Bài mẫu 2 (8,5đ)',
        badge: '8,5 điểm · Câu 2 Làm văn',
        url: 'https://drive.google.com/file/d/1CJDSSSneeXkB-_lNts2H22t22x2E4PHA/view?usp=drive_link'
      },
      {
        title: 'Thi thử 03 – Bài mẫu 3 (8,5đ)',
        badge: '8,5 điểm · Phần Đọc hiểu',
        url: 'https://drive.google.com/file/d/1tM0zfecLRT2h8cMzNao8px0tXLNFB29l/view?usp=drive_link'
      },
      {
        title: 'Thi thử 03 – Bài mẫu 4 (8,0đ)',
        badge: '8,0 điểm · Câu 2 Làm văn',
        url: 'https://drive.google.com/file/d/18Gl3jtvjMBA4gnHfWzPmA6dO-qTUsqTs/view?usp=drive_link'
      },
      {
        title: 'Thư mục Đề & Hướng dẫn Thi thử 01–03',
        badge: 'Folder Drive gốc',
        url: 'https://drive.google.com/drive/folders/1rH0MXG31ezLf0rJ6cU-S-8bcSJv0stao'
      }
    ]
  },
  {
    id: 'drive-practice-guides',
    groupTitle: 'Đề luyện & Hướng dẫn chấm chi tiết 01–08 (Cô Sương Mai)',
    groupDesc: 'Bộ 8 đề luyện bám sát cấu trúc đề thi mới kèm đáp án hướng dẫn viết đoạn 200 chữ và bài 600 chữ.',
    items: [
      {
        title: 'Đề luyện 01 – Hướng dẫn giải',
        badge: 'NLXH 200 chữ',
        url: 'https://drive.google.com/file/d/1I37h0SCkfw7SeyEBXnysuSolv-hUaWM3/view?usp=sharing'
      },
      {
        title: 'Đề luyện 02 – Hướng dẫn giải',
        badge: 'NLVH Thơ 600 chữ',
        url: 'https://drive.google.com/file/d/1Fd_o4jXNt1xgxW8GX56Y0XtjW7Tr0g0D/view?usp=sharing'
      },
      {
        title: 'Đề luyện 03 – Hướng dẫn giải',
        badge: 'NLXH 200 & 600 chữ',
        url: 'https://drive.google.com/file/d/1R91gvOuSMRouZZoyeIPTSPrTyzfWqckw/view?usp=sharing'
      },
      {
        title: 'Đề luyện 04 – Hướng dẫn giải',
        badge: 'NLXH 600 & Truyện',
        url: 'https://drive.google.com/file/d/15Ch1D1yz9U5tn2IYS-1GGOjwCcE6CI0F/view?usp=sharing'
      },
      {
        title: 'Đề luyện 05 – Hướng dẫn giải',
        badge: 'NLXH 600 & Thơ',
        url: 'https://drive.google.com/file/d/1S2eyeI5sN6Pqh0fUWkiTn55UbraeJyXP/view?usp=sharing'
      },
      {
        title: 'Đề luyện 06 – Hướng dẫn giải',
        badge: 'NLVH 200 & NLXH 600',
        url: 'https://drive.google.com/file/d/18RNya2pZ8WMH6Qvm-rKQ4ZNyKJipoFeH/view?usp=sharing'
      },
      {
        title: 'Đề luyện 07 – Hướng dẫn giải',
        badge: 'NLXH 200 (Vùng an toàn)',
        url: 'https://drive.google.com/file/d/1fg6kyEAchIjwBGiyR-V7lSOo4jPtEt4p/view?usp=sharing'
      },
      {
        title: 'Đề luyện 08 – Hướng dẫn giải',
        badge: 'NLXH 200 (Nỗ lực bền bỉ)',
        url: 'https://drive.google.com/file/d/1OAk43NFL0-p-ihlXM1eZA-Ii_IOIB60_/view?usp=sharing'
      }
    ]
  },
  {
    id: 'drive-writing-modules',
    groupTitle: 'Chuyên đề Kĩ năng viết & Bộ 4 Sách Ebook (Cô Sương Mai)',
    groupDesc: 'Toàn bộ tài liệu chuyên đề viết NLXH, NLVH Thơ – Truyện và thư mục 4 cuốn Ebook (Văn Tập 1–2, Sổ tay KTTV, Đề tự luyện).',
    items: [
      {
        title: 'Thư mục 4 Sách Ebook Cô Sương Mai',
        badge: 'Folder Ebooks',
        url: 'https://drive.google.com/drive/folders/1NuR_wndkoe1ErJFk4KzOcnpIUhCIDZCr?usp=sharing'
      },
      {
        title: 'Kĩ năng chung viết đoạn văn & bài văn',
        badge: 'Chuyên đề 1',
        url: 'https://drive.google.com/file/d/1kS3JNp7wrIybUPcaoh9-C2w3otgHbLS5/view?usp=sharing'
      },
      {
        title: 'NLXH: Tư tưởng đạo lý',
        badge: 'Chuyên đề 2',
        url: 'https://drive.google.com/file/d/1gTHy84b73XPx_3xpbQsNbP29jwyFd1yi/view?usp=sharing'
      },
      {
        title: 'NLXH: Hiện tượng đời sống',
        badge: 'Chuyên đề 2',
        url: 'https://drive.google.com/file/d/1uy5FAE4pQJp5IsZTCOKwwBlcrQuqF4PM/view?usp=sharing'
      },
      {
        title: 'NLXH: Giải pháp & Cách thức',
        badge: 'Chuyên đề 2',
        url: 'https://drive.google.com/file/d/1bDUsN-2j3zraYKo69i-92LDrZUEP4yUB/view?usp=sharing'
      },
      {
        title: 'NLXH: Hậu quả của vấn đề tiêu cực',
        badge: 'Chuyên đề 2',
        url: 'https://drive.google.com/file/d/14y4ZiPn62epb5r1ilD0-eUSpTgFqgwy_/view?usp=sharing'
      },
      {
        title: 'NLXH Nâng cao: Giải mã chất liệu',
        badge: 'Nâng cao',
        url: 'https://drive.google.com/file/d/1RMW8xt0hc3kkQRNGiB8Yh_6kUbb7O_Xc/view?usp=sharing'
      },
      {
        title: 'NLXH Nâng cao: Đối thoại & Lựa chọn',
        badge: 'Nâng cao',
        url: 'https://drive.google.com/file/d/1BLEv0y1ncqG6SvIXRNznup7wlvpIRfYL/view?usp=sharing'
      },
      {
        title: 'NLVH Thơ: Phân tích một yếu tố',
        badge: 'Chuyên đề Thơ',
        url: 'https://drive.google.com/file/d/1RoKPwwaE5op2r1yMYoNbUDNk7cysWhPp/view?usp=sharing'
      },
      {
        title: 'NLVH Truyện: Phân tích một yếu tố',
        badge: 'Chuyên đề Truyện',
        url: 'https://drive.google.com/file/d/12GVkngoPEb2QIVHJopu2j_8_3qlQ7tBD/view?usp=sharing'
      },
      {
        title: 'NLVH Truyện: So sánh 2 tác phẩm truyện',
        badge: 'Chuyên đề Truyện',
        url: 'https://drive.google.com/file/d/1fjK3InbFsg3ycy0zwjOfio1Yr-64D3az/view?usp=sharing'
      }
    ]
  },
  {
    id: 'drive-empire-peda',
    groupTitle: 'Kho tài liệu EMPIRE Team, PEDA EDU & Bảng tổng hợp',
    groupDesc: 'Liên kết trực tiếp tới thư mục Drive EMPIRE Team, Đề minh họa HSCA 2025, PEDA EDU và Google Sheet lộ trình học tập.',
    items: [
      {
        title: 'EMPIRE CĐ4: Kĩ năng viết đoạn NLVH (Truyện) — 8 PDF',
        badge: 'Folder EMPIRE',
        url: 'https://drive.google.com/drive/folders/1sfswxm3XJYZUi75ewdzm6nETMG2ptNjF?usp=drive_link'
      },
      {
        title: 'EMPIRE: Handout GV Đề minh họa HSCA 2025',
        badge: 'Folder EMPIRE',
        url: 'https://drive.google.com/drive/folders/1FvuUAXCUMXVKAXlQZUyGK_Gsg-HTB2lz?usp=drive_link'
      },
      {
        title: 'Thư mục nguồn tổng hợp H-SCA & PEDA EDU',
        badge: 'Folder Tổng hợp',
        url: 'https://drive.google.com/drive/folders/1Vz8dU6VPTnjhTvVdBJQYX9sN48j1OjsJ?usp=sharing'
      },
      {
        title: 'Google Sheet: Lịch học & Link tài liệu Ngữ văn',
        badge: 'Google Sheet',
        url: 'https://docs.google.com/spreadsheets/d/1SIzVDdG5x12B-BWczggo5f2Ip-ZQ3G5x5Y8VZX1XRss/edit?gid=0#gid=0'
      }
    ]
  }
];
