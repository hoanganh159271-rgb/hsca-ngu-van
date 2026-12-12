(function () {
  'use strict';

  const letters = ['A', 'B', 'C', 'D'];
  const genres = {
    information: 'Văn bản thông tin',
    argument: 'Văn bản nghị luận xã hội',
    poetry: 'Văn bản nghệ thuật - Thơ',
    prose: 'Văn bản nghệ thuật - Truyện',
    drama: 'Văn bản nghệ thuật - Kịch'
  };
  const source = '(Ngữ liệu tự biên soạn cho đề mô phỏng H-SCA.)';
  const rubricC1 = [
    'Hình thức đoạn (0,25 điểm). Viết thành một đoạn thống nhất, dung lượng phù hợp.',
    'Đúng vấn đề (0,25 điểm). Nêu đúng đối tượng và trọng tâm ngay từ đầu đoạn.',
    'Triển khai (1,00 điểm). Lựa chọn, phân tích dẫn chứng và liên kết các nhận định thành một lập luận.',
    'Chính tả và diễn đạt (0,25 điểm). Dùng từ, đặt câu, liên kết rõ ràng.',
    'Sáng tạo (0,25 điểm). Có nhận định riêng được làm rõ bằng lập luận hoặc dẫn chứng.'
  ];
  const rubricC2 = [
    'Bố cục bài văn (0,25 điểm). Mở bài, thân bài và kết bài cân đối.',
    'Xác định đúng luận đề (0,50 điểm). Giới hạn đúng đối tượng và yêu cầu bàn luận.',
    'Luận điểm và dẫn chứng (2,00 điểm). Triển khai ý chặt chẽ, phân tích dẫn chứng cụ thể và xác thực.',
    'Lập luận và phản biện (0,50 điểm). Lí giải thuyết phục, xem xét điều kiện hoặc giới hạn của quan điểm.',
    'Chính tả và diễn đạt (0,25 điểm). Liên kết đoạn và dùng từ chính xác.',
    'Sáng tạo (0,50 điểm). Có cách nhìn hoặc cách tổ chức bài riêng có cơ sở.'
  ];

  function question(prompt, answer, options, explanation, distractors) {
    return {
      prompt,
      options: Object.fromEntries(letters.map((letter, index) => [letter, options[index]])),
      answer,
      explanation,
      distractorNote: distractors.join(' ')
    };
  }

  function mock(code, title, sections, essays) {
    const id = 'hsca-mo-phong-' + code;
    const questions = [];
    const passages = sections.map((section, index) => {
      const passageId = 'nl' + (index + 1);
      const first = questions.length + 1;
      for (const item of section.questions) {
        questions.push({ id: questions.length + 1, passageId, ...item });
      }
      const last = questions.length;
      const label = 'Ngữ liệu ' + (index + 1);
      return {
        id: passageId,
        label,
        shortLabel: label + ' (Câu ' + first + '–' + last + ')',
        category: genres[section.genre],
        questionRange: [first, last],
        instruction: 'Đọc văn bản và chọn một phương án đúng cho mỗi câu từ ' + first + ' đến ' + last + '.',
        title: section.title,
        blocks: section.text.map((part) => section.genre === 'poetry' ?
          { type: 'stanza', lines: part } : { type: 'paragraph', text: part }).concat(section.figure || []),
        references: section.references || [],
        source: section.source || source
      };
    });
    return {
      id,
      code: 'Đề ' + code,
      title,
      subtitle: 'Đề mô phỏng H-SCA tự biên soạn · 20 câu Đọc hiểu và 2 câu Tự luận · 90 phút',
      defaultMinutes: 30,
      defaultMode: 'full90',
      timeOptions: [25, 30, 45, 0],
      totalQuestions: questions.length,
      passages,
      questions,
      essays: essays.map((essay, index) => ({
        id: id + '-essay-' + (index + 1),
        label: 'Câu ' + (index + 1),
        typeLabel: index === 0 ? 'Nghị luận văn học' : 'Nghị luận xã hội',
        targetRange: index === 0 ? [200, 250] : [550, 650],
        rubric: index === 0 ? rubricC1 : rubricC2,
        ...essay
      }))
    };
  }

  const library = {
    genre: 'information',
    title: 'Hai cách dẫn đường trong thư viện',
    source: '(Ngữ liệu tự biên soạn. Địa điểm, người tham gia và số liệu đều giả định để luyện đọc.)',
    text: [
      'Khi chuyển về khu nhà mới, thư viện Bãi Bàng nhận thấy nhiều học sinh tìm đúng tầng nhưng đứng rất lâu trước dãy kệ. Trước đó, thư viện gọi các kệ theo nhóm sách như “Khoa học tự nhiên” và “Lịch sử địa phương”. Với học sinh đến lần đầu, một cuốn sách về vườn cây ven sông có thể thuộc cả hai nhóm. Người trực thư viện muốn biết cách chỉ đường theo vị trí có giúp các em tìm được sách thuận lợi hơn không.',
      'Nhóm thử nghiệm giữ nguyên vị trí sách, thời gian mở cửa và số người trực. Bảng A chỉ ghi tên nhóm sách. Bảng B bổ sung mã kệ ngay sau tên nhóm và gắn mũi tên tới từng dãy. Mỗi lần thử có 30 học sinh lần đầu tới thư viện. Các em đều có phiếu ghi đầu sách và mã kệ. Ở lần thứ hai, hai nhóm đổi cách sử dụng bảng và tìm một cuốn khác có vị trí tương đương.',
      'Lần thứ nhất, 18 trên 30 học sinh dùng bảng A tìm được sách trong ba phút. Với bảng B, con số là 24 trên 30. Lần thứ hai, sau khi đổi bảng, bảng A có 17 trên 30 học sinh tìm được sách trong ba phút, còn bảng B có 23 trên 30. Hai lần đều chênh sáu học sinh. Tuy vậy, nhóm thiết kế lưu ý rằng lần thứ hai, các em đã biết cách vào phòng đọc và chỗ lấy phiếu.',
      'Trong ghi chú cuối buổi, một số em dùng bảng B nói rằng các em nhìn mã kệ trước, rồi mới đọc tên nhóm để kiểm tra. Một vài em vẫn đi nhầm vì mũi tên ở lối rẽ cao hơn tầm mắt. Nhóm thiết kế hạ thấp biển ở lối rẽ, giữ tên nhóm trên bảng và dự kiến thử thêm với học sinh đã quen thư viện. Kết quả hiện có chỉ phản ánh nhiệm vụ tìm một đầu sách đã biết, trong hai lần thử ngắn ở cùng một thư viện.'
    ],
    questions: [
      question('Điều gì khiến thư viện muốn thử cách chỉ đường mới?', 'B', [
        'Học sinh khó xác định tầng cần đến vì tầng nào cũng có biển tên giống nhau.',
        'Nhiều học sinh tới đúng tầng nhưng mất thời gian xác định kệ cần tìm.',
        'Thư viện thiếu đầu sách về khoa học tự nhiên và lịch sử địa phương.',
        'Thời gian mở cửa ngắn khiến học sinh không hoàn thành nhiệm vụ.'
      ], 'Đoạn đầu nêu tình huống người học đã tìm đúng tầng nhưng còn đứng lâu ở dãy kệ, dẫn tới thử nghiệm biển chỉ dẫn.', [
        'A: Văn bản nói các em đã tới đúng tầng.', 'C: Ví dụ cuốn sách chỉ cho thấy nhóm phân loại có thể chồng lấn.', 'D: Thời gian mở cửa là điều kiện được giữ nguyên.'
      ]),
      question('Khác biệt trực tiếp giữa bảng A và bảng B là gì?', 'D', [
        'Bảng B bỏ tên nhóm sách và giữ duy nhất thông tin bằng số.',
        'Bảng B thay phiếu tìm sách bằng các thẻ ghi tên học sinh.',
        'Bảng B đặt lại vị trí các đầu sách theo mức độ phổ biến.',
        'Bảng B giữ tên nhóm sách và thêm mã kệ cùng mũi tên.'
      ], 'Đoạn hai mô tả bảng B thêm hai dấu hiệu định vị vào bảng tên nhóm hiện có, gồm mã kệ và mũi tên.', [
        'A: Tên nhóm được giữ trên bảng B.', 'B: Cả hai cách cùng sử dụng phiếu ghi đầu sách và mã kệ.', 'C: Vị trí sách được giữ nguyên.'
      ]),
      question('Trong lần thứ hai, tỉ lệ tìm được sách trong ba phút của bảng B cao hơn bảng A bao nhiêu điểm phần trăm?', 'C', [
        '6 điểm phần trăm.', '17 điểm phần trăm.', '20 điểm phần trăm.', '23 điểm phần trăm.'
      ], 'Hai nhóm đều có 30 người. Chênh lệch là (23 − 17)/30 = 0,20, tương đương 20 điểm phần trăm.', [
        'A: Sáu là chênh lệch số người.', 'B: Mười bảy là số người tìm được sách khi dùng bảng A.', 'D: Hai mươi ba là số người tìm được sách khi dùng bảng B.'
      ]),
      question('Chi tiết các em đã biết cách vào phòng đọc ở lần thứ hai giúp người đọc hiểu điều gì?', 'A', [
        'Thời điểm thử có thể ảnh hưởng kết quả vì người tham gia đã quen một phần quy trình.',
        'Bảng B đã được sửa mũi tên trước lần thử thứ hai.',
        'Chỉ người đã quen thư viện từ trước mới đủ điều kiện tham gia.',
        'Lần thứ hai sử dụng cùng đầu sách nên các em nhớ chính xác kệ cần tìm.'
      ], 'Việc quen lối vào và chỗ lấy phiếu là một thay đổi giữa hai lần, nên kết quả qua các lượt cần được đọc trong bối cảnh đó.', [
        'B: Hạ biển là điều chỉnh từ ghi chú cuối buổi.', 'C: Đoạn hai ghi các em xuất phát từ nhóm tới lần đầu.', 'D: Lần sau các em tìm một cuốn khác có vị trí tương đương.'
      ]),
      question('Bằng chứng nào trực tiếp dẫn đến quyết định hạ thấp biển chỉ dẫn?', 'B', [
        'Số học sinh tìm được sách khi dùng bảng B tăng qua hai lần.',
        'Một vài em báo đã rẽ nhầm vì mũi tên đặt cao hơn tầm mắt.',
        'Tên nhóm sách được in cạnh mã kệ trong lần thứ nhất.',
        'Hai nhóm đổi bảng sau khi tìm đầu sách đầu tiên.'
      ], 'Đoạn cuối chỉ ra một khó khăn cụ thể về vị trí biển. Hạ biển xử lí đúng việc các em khó nhìn thấy mũi tên tại chỗ cần rẽ.', [
        'A: Số người dùng bảng B giảm từ 24 xuống 23.', 'C: Thông tin tên nhóm không giải thích được độ cao cần sửa.', 'D: Đổi bảng thuộc thiết kế thử nghiệm, không phải phản hồi về tầm nhìn.'
      ]),
      question('Nhận định nào nằm trong giới hạn của kết quả đã nêu?', 'D', [
        'Biển có mã kệ làm tăng số học sinh đọc sách mỗi tuần ở mọi thư viện.',
        'Tên nhóm sách đã trở nên dư thừa trong mọi nhiệm vụ tìm kiếm.',
        'Biển mới phù hợp hơn với học sinh đã rất quen thư viện.',
        'Trong hai lượt thử, nhóm dùng bảng B có nhiều người tìm được đầu sách trong ba phút hơn.'
      ], 'Cả hai lượt đều cho thấy bảng B có thêm sáu trường hợp hoàn thành nhiệm vụ đúng thời hạn tại thư viện đang thử.', [
        'A: Văn bản không đo tần suất đọc sách hay thử ở thư viện khác.', 'B: Phản hồi cho thấy tên nhóm còn giúp kiểm tra khi tìm.', 'C: Thử nghiệm với người dùng đã quen là dự kiến.'
      ])
    ]
  };

  const discussion = {
    genre: 'argument',
    title: 'Một chỗ trống trong cuộc họp',
    text: [
      'Trong một buổi họp nhóm, câu “Còn ai có ý kiến không?” thường vang lên khi mọi thứ tưởng như đã xong. Ta đợi vài giây, thấy im lặng và ghi vào biên bản rằng cả nhóm đồng ý. Nhưng có người im lặng vì đồng ý, có người vì chưa hiểu, có người vừa nghĩ ra điều cần nói khi cuộc họp đã chuyển sang việc khác. Nếu coi tất cả im lặng là đồng thuận, ta đánh mất những câu hỏi có thể cứu cả nhóm khỏi một lựa chọn vội.',
      'Có thể dành một phút để từng người viết ra điều còn băn khoăn, đọc lại đề xuất rồi mới chốt. Trong lớp tôi, từng có nhóm định phỏng vấn người đi chợ vào buổi trưa. Chưa ai phản đối. Khi cả nhóm có một phút viết, một bạn hỏi liệu giờ đó còn đủ người để phỏng vấn không. Câu hỏi dẫn tới một việc nhỏ hơn tranh luận, đó là ra chợ quan sát vào hai khung giờ. Nhóm sau đó đổi buổi phỏng vấn.',
      'Dĩ nhiên, kéo dài mọi cuộc họp chỉ để chắc chắn ai cũng lên tiếng là một cách làm tốn thời gian. Có thắc mắc cần giải quyết ngay vì nó thay đổi quyết định, cũng có thắc mắc có thể ghi lại để tìm hiểu sau. Điều người điều phối phải làm là hỏi “Nếu băn khoăn này đúng thì phương án hiện tại có cần thay đổi không?”. Một câu trả lời có thể giúp nhóm quyết định nên dừng ở đâu.',
      'Bởi vậy, phút im lặng có chủ đích không phải một cách trì hoãn việc chốt ý. Nó biến sự im lặng chưa được hiểu thành cơ hội kiểm tra điều nhóm đang bỏ sót. Một cuộc họp hiệu quả có thể kết thúc đúng giờ, nhưng khi ấy người điều phối biết mình đang chốt điều gì và còn câu hỏi nào cần trả lời.'
    ],
    questions: [
      question('Luận đề trung tâm của văn bản là gì?', 'C', [
        'Mọi thắc mắc phải được giải quyết trước khi cuộc họp kết thúc.',
        'Biên bản nên ghi nguyên văn ý kiến của từng thành viên.',
        'Cần tạo khoảng dừng có chủ đích để kiểm tra băn khoăn trước khi chốt quyết định nhóm.',
        'Một cuộc họp chỉ được xem là hiệu quả nếu đổi được phương án ban đầu.'
      ], 'Phần mở đầu đặt vấn đề hiểu lầm im lặng, các phần sau giải thích cách dành một khoảng dừng và biết dừng thảo luận đúng lúc.', [
        'A: Tác giả cho phép ghi lại một số câu hỏi để xét sau.', 'B: Biên bản dùng để minh họa cách suy luận vội về đồng thuận.', 'D: Thay đổi phương án chỉ là kết quả của một ví dụ.'
      ]),
      question('Câu chuyện phỏng vấn ở chợ thực hiện chức năng gì trong lập luận?', 'A', [
        'Minh họa một câu hỏi xuất hiện sau khoảng dừng có thể dẫn tới cách kiểm tra và sửa quyết định.',
        'Đưa ra quy luật phổ quát về số người đi chợ vào buổi trưa.',
        'Chứng minh nhà trường cần tổ chức nhiều buổi họp và ra chợ hơn.',
        'Bác bỏ hoàn toàn phương pháp lấy ý kiến trực tiếp trong cuộc họp.'
      ], 'Chuỗi viết băn khoăn, quan sát hai khung giờ rồi đổi buổi phỏng vấn cho thấy khoảng dừng có thể làm lộ một giả định cần kiểm tra.', [
        'B: Chợ là tình huống minh họa, không có khảo sát phổ quát.', 'C: Văn bản không hề đặt mục tiêu tăng số buổi họp.', 'D: Tác giả đề xuất bổ sung thời gian suy nghĩ trước khi trao đổi.'
      ]),
      question('Quan hệ lập luận giữa đoạn hai và đoạn ba là gì?', 'D', [
        'Đoạn ba lặp lại ví dụ ở đoạn hai bằng vài chi tiết khác.',
        'Đoạn ba chuyển hẳn từ chuyện họp nhóm sang cách thu thập dữ liệu.',
        'Đoạn ba nêu một nguyên nhân làm cho câu chuyện ở đoạn hai xảy ra.',
        'Đoạn hai đề xuất cách làm, đoạn ba giới hạn cách áp dụng để tránh kéo dài cuộc họp.'
      ], 'Đoạn hai đề xuất một phút ghi băn khoăn. Đoạn ba chỉ ra rằng không phải ý kiến nào cũng cần xử lí ngay và đưa ra tiêu chí chọn ý kiến.', [
        'A: Đoạn ba nhận diện giới hạn mới và nêu cách xử lí.', 'B: Trọng tâm vẫn là điều phối để chốt ý.', 'C: Đoạn ba xét một phản đối có thể có đối với đề xuất.'
      ]),
      question('Câu hỏi “Nếu băn khoăn này đúng thì phương án hiện tại có cần thay đổi không?” dùng để làm gì?', 'B', [
        'Xác định người nêu băn khoăn có am hiểu hơn cả nhóm hay không.',
        'Ước lượng mức liên quan của băn khoăn đối với quyết định sắp chốt.',
        'Đánh giá một người nói hay hay dở trong cuộc họp.',
        'Buộc nhóm phải chọn ngay một phương án khác.'
      ], 'Tác giả gợi ý xét tác động của băn khoăn lên phương án để phân biệt việc cần xử lí ngay với câu hỏi có thể lưu lại.', [
        'A: Câu hỏi hướng tới ảnh hưởng của vấn đề, không đánh giá người nêu.', 'C: Cách diễn đạt của thành viên không phải đối tượng xem xét.', 'D: Phương án chỉ có thể cần đổi sau khi xem xét, không bị buộc đổi.'
      ]),
      question('Vì sao tác giả dùng cụm từ “im lặng chưa được hiểu”?', 'D', [
        'Để khẳng định rằng im lặng luôn biểu thị sự thiếu quan tâm.',
        'Để cho thấy ý kiến chưa nói ra không có giá trị đối với cả nhóm.',
        'Để nói rằng chỉ người điều phối mới có quyền im lặng.',
        'Để nhắc rằng một biểu hiện giống nhau có thể xuất phát từ nhiều nguyên nhân.'
      ], 'Đoạn một chỉ ra ba nguyên nhân có thể cùng biểu hiện thành im lặng, vì vậy chưa thể suy ra thái độ của mọi người từ tín hiệu đó.', [
        'A: Đồng ý và cần thêm thời gian không đồng nghĩa với thiếu quan tâm.', 'B: Ví dụ ở đoạn hai cho thấy vấn đề chưa nói có giá trị.', 'C: Văn bản không giới hạn quyền phát biểu hay im lặng theo vai trò.'
      ]),
      question('Cách tổ chức lập luận nào mô tả đúng nhất toàn văn bản?', 'A', [
        'Nêu vấn đề, đề xuất kèm ví dụ, xét giới hạn, rồi khẳng định lại giá trị của giải pháp.',
        'Liệt kê các cuộc họp theo trình tự thời gian rồi thống kê kết quả.',
        'Đối chiếu hai bản nội quy họp nhóm rồi chọn bản ít điều khoản hơn.',
        'Nêu kết luận bằng số liệu rồi diễn giải từng phép tính.'
      ], 'Bốn đoạn lần lượt nêu vấn đề đồng thuận, giải pháp có ví dụ, giới hạn cần lưu ý và kết luận về khoảng dừng có chủ đích.', [
        'B: Chỉ có một ví dụ ngắn, không có chuỗi biên bản họp.', 'C: Không có hai bản nội quy để so sánh.', 'D: Văn bản không sử dụng số liệu thống kê hay phép tính.'
      ]),
      question('Tình huống nào vận dụng đúng nhất lập luận của tác giả?', 'C', [
        'Khi bạn bè không lên tiếng, lớp trưởng ghi ngay rằng cả lớp đồng ý.',
        'Nhóm hoãn chốt lịch để bàn xong mọi chi tiết nhỏ của buổi sinh hoạt.',
        'Nhóm dừng một phút để ghi ý kiến, kiểm tra chỗ giờ hẹn có thể xung đột và lưu việc trang trí để bàn sau.',
        'Người chủ trì yêu cầu mỗi người nói dài bằng nhau dù không có băn khoăn.'
      ], 'Phương án đúng thể hiện cả khoảng dừng lẫn tiêu chí phân loại ý kiến dựa vào ảnh hưởng của nó đối với quyết định đang chốt.', [
        'A: Lặp lại nhầm lẫn giữa im lặng và đồng thuận.', 'B: Trái với lưu ý tránh kéo dài vì những việc xử lí được sau.', 'D: Tác giả muốn tạo cơ hội bộc lộ băn khoăn thay vì bắt buộc thời lượng phát biểu.'
      ])
    ]
  };

  const busPoem = {
    genre: 'poetry',
    title: 'Đèn ở trạm cuối',
    text: [
      ['Xe qua ba ngã tư đã tắt nắng', 'tấm vé nhàu nằm ấm trong tay tôi.', 'Thành phố rút sau lưng từng ô cửa', 'tôi chỉ mong trạm cuối đến cho rồi.'],
      ['Ngoài bến, người quét đường gom lá', 'để lại một khoảng khô dưới mái tôn.', 'Một em bé đặt đôi giày vừa tháo', 'sát chân ghế, nhường bên kia cho người.'],
      ['Ai thắp ngọn đèn cho một bến gần như vắng?', 'Bác tài vẫn chờ người chạy phía xa.', 'Đèn xe rọi một quãng đường vừa đủ', 'để bàn tay kia kịp vịn thành xe.'],
      ['Đến lượt tôi xuống, mưa còn thành sợi,', 'em bé đã ngủ nghiêng đầu bên mẹ.', 'Tôi kéo nhẹ đôi giày vào gầm ghế', 'cho lối đi còn đủ một bàn chân.'],
      ['Tấm vé nhàu theo tôi qua ngõ tối.', 'Mở lòng tay, tôi chợt nhớ ngọn đèn:', 'có những lúc về nhà là đi chậm', 'để một người cũng kịp bước cùng mình.']
    ],
    questions: [
      question('Ở khổ đầu, mong muốn nào của nhân vật trữ tình được nói trực tiếp?', 'B', [
        'Mong trời ngừng mưa khi xe rời thành phố.',
        'Mong nhanh tới trạm cuối để kết thúc chuyến đi.',
        'Mong tìm lại tấm vé bị đánh mất trên xe.',
        'Mong được đứng dưới mái tôn cùng người quét đường.'
      ], 'Dòng cuối khổ một nêu thẳng mong muốn trạm cuối “đến cho rồi”, thể hiện sự nôn nóng của nhân vật trữ tình.', [
        'A: Khổ đầu nêu trời tắt nắng, chưa nói mong mưa tạnh.', 'C: Vé đang nằm trong tay.', 'D: Người quét đường xuất hiện ở khổ sau.'
      ]),
      question('Hành động đặt đôi giày sát chân ghế làm nổi bật điều gì?', 'B', [
        'Thói quen thích giữ đồ của em bé.', 'Sự để ý tới khoảng chỗ người khác có thể cần.',
        'Sự bất an khiến em bé muốn xuống xe ngay.', 'Việc đôi giày quá lớn nên em bé không thể mang.'
      ], 'Cụm “nhường bên kia cho người” nói rõ cách đặt giày nhằm dành chỗ, qua đó cho thấy sự chú ý tới người khác.', [
        'A: Chi tiết này nhấn vào nhường chỗ, không nói em sợ mất đồ.', 'C: Văn bản không có dấu hiệu nôn nóng ở em bé.', 'D: Bài thơ không nêu kích cỡ giày.'
      ]),
      question('Từ “vừa đủ” trong hình ảnh đèn xe được làm rõ trực tiếp bởi chi tiết nào?', 'A', [
        'Người chạy phía xa có thể kịp vịn tay vào thành xe.',
        'Thành phố đã đi qua ba ngã tư và khuất sau lưng.',
        'Người quét đường tìm được một khoảng khô dưới mái tôn.',
        'Nhân vật trữ tình giữ được tấm vé trong lòng tay.'
      ], 'Dòng sau hình ảnh đèn xe nêu ngay mục đích của quãng sáng “vừa đủ”, để người chạy muộn nhận ra lối tới xe và kịp vịn tay.', [
        'B: Đây là không gian khi xe đang đi.', 'C: Khoảng khô thuộc khổ trước với hành động khác.', 'D: Tấm vé là chi tiết theo nhân vật trữ tình, không xác định tác dụng vùng sáng.'
      ]),
      question('Câu hỏi “Ai thắp ngọn đèn cho một bến gần như vắng?” chủ yếu tạo hiệu quả gì?', 'A', [
        'Bộc lộ ngạc nhiên trước một sự chăm chút nhỏ và hướng chú ý tới người còn ở phía xa.',
        'Bộc lộ sự phiền lòng vì phải đợi ở một nơi tối tăm.',
        'Giải thích cơ chế bật đèn ở các trạm xe buýt về đêm.',
        'Tạo câu đố yêu cầu người đọc đoán nghề của người thắp đèn.'
      ], 'Câu hỏi đứng trước cảnh bác tài đợi một người chạy muộn. Ngọn đèn ở bến vắng vì vậy gợi sự quan tâm, kể cả khi ít người nhìn thấy.', [
        'B: Khổ thơ không hướng tới trách móc cảnh đợi.', 'C: Không có thông tin kĩ thuật về đèn.', 'D: Câu hỏi có tác dụng biểu cảm hơn là tìm một danh tính.'
      ]),
      question('Hành động của nhân vật trữ tình ở khổ bốn gắn với trải nghiệm trước đó như thế nào?', 'C', [
        'Đó là cách nhân vật tránh nói chuyện với bác tài.',
        'Nhân vật bắt chước việc gom lá để làm sạch sàn xe.',
        'Nhân vật tiếp nối cử chỉ nhường chỗ bằng cách chừa một khoảng lối đi.',
        'Nhân vật đưa đôi giày về nhà như một kỉ vật.'
      ], 'Việc dời giày vào gầm ghế để chừa lối đi nối tiếp cử chỉ em bé đã làm, cho thấy nhân vật biến điều quan sát được thành hành động.', [
        'A: Bài thơ không cho thấy mâu thuẫn hay né tránh bác tài.', 'B: Nhân vật dời đôi giày, không dọn lá.', 'D: Đôi giày được để lại dưới ghế.'
      ]),
      question('Sự lặp lại của hình ảnh “tấm vé nhàu” có chức năng nổi bật nào?', 'C', [
        'Cho biết nhân vật phải dùng nhiều vé để đổi xe liên tục.',
        'Chứng minh tấm vé nhàu khiến nhân vật đến muộn.',
        'Nối mở đầu với kết thúc để làm rõ sự thay đổi trong suy nghĩ của nhân vật.',
        'Đánh dấu hai địa điểm nơi nhân vật tình cờ gặp cùng một em bé.'
      ], 'Ở đầu bài, người giữ vé chỉ mong đến nhanh. Cuối bài, vẫn tấm vé ấy đi cùng nhân vật đã hiểu ý nghĩa của việc chậm lại để đợi người khác.', [
        'A: Văn bản theo một chuyến xe.', 'B: Tấm vé không tạo ra trở ngại về thời gian.', 'D: Câu thơ cuối về tấm vé không có lần gặp mới với em bé.'
      ]),
      question('Cách hiểu nào sát nhất với hai dòng cuối?', 'D', [
        'Thoát khỏi nhịp sống thành phố là điều kiện duy nhất để hiểu người khác.',
        'Ai về nhà cũng phải đi thật chậm để lưu giữ mọi chi tiết trên đường.',
        'Người biết quan tâm phải luôn để người khác đi trước mình.',
        'Một người có thể chậm hơn đôi chút để người khác cũng có cơ hội đi cùng.'
      ], '“Có những lúc” giới hạn lời chiêm nghiệm vào các tình huống thích hợp. Đi chậm biểu hiện việc biết chờ và mở chỗ cho người khác.', [
        'A: Trải nghiệm hiểu người khác diễn ra ngay trên một chuyến xe trong thành phố.', 'B: Biến một cách ứng xử có điều kiện thành quy tắc cho mọi người.', 'C: Bài thơ nói chuyện kịp bước cùng, không phải luôn nhường đi trước.'
      ])
    ]
  };

  const exam04 = mock('04', 'Đề mô phỏng H-SCA · Đèn ở trạm cuối', [library, discussion, busPoem], [
    {
      prompt: 'Viết một đoạn văn khoảng 200–250 chữ phân tích sự thay đổi trong suy nghĩ và hành động của nhân vật trữ tình trong bài thơ Đèn ở trạm cuối (ngữ liệu 3).',
      referenceText: busPoem.text.map((stanza) => stanza.join('\n')).join('\n\n'),
      guidelines: [
        'Chỉ ra sự nôn nóng ở khổ đầu và nhận thức về việc chờ người khác ở cuối bài.',
        'Giải thích quan hệ giữa việc nhìn thấy những cử chỉ nhường chỗ và hành động dời giày.',
        'Dùng hình ảnh tấm vé nhàu hoặc ngọn đèn để nối dẫn chứng với nhận định.'
      ]
    },
    {
      prompt: 'Viết bài văn khoảng 600 chữ bàn về cách một người trẻ có thể bất đồng mà vẫn giữ được khả năng hợp tác với người khác.',
      guidelines: [
        'Phân biệt bất đồng về một lựa chọn với sự công kích người đưa ra lựa chọn đó.',
        'Lí giải cách hỏi lại, chỉ ra dẫn chứng hoặc đề xuất thử nghiệm nhỏ giúp nhóm tiếp tục hợp tác.',
        'Xem xét tình huống cần nói rõ giới hạn của việc thỏa hiệp và dùng ví dụ đã kiểm chứng hoặc tình huống giả định được ghi rõ.'
      ]
    }
  ]);

  const soundArchive = {
    genre: 'information',
    title: 'Mỗi âm thanh cần một địa chỉ',
    source: '(Ngữ liệu tự biên soạn. Dự án và toàn bộ số liệu được giả định để luyện đọc.)',
    text: [
      'Câu lạc bộ trường Lam Vân làm một bản đồ âm thanh của sân trường. Người xem chọn một điểm trên bản đồ để nghe tiếng sân bóng, tiếng lá hoặc tiếng kéo ghế ở nơi đó. Tuần đầu, nhiều đoạn ghi nghe khá rõ nhưng người xem không biết đoạn được thu vào giờ ra chơi hay cuối buổi. Câu lạc bộ điều chỉnh quy trình vì mục đích của bản đồ là giúp người xem nghe lại một nơi trong một hoàn cảnh cụ thể.',
      'Từ tuần thứ hai, mỗi đoạn cần có một phiếu gồm ba mục bắt buộc: vị trí, thời điểm và mô tả hoạt động đang diễn ra. Ví dụ, câu “cổng phía tây, 16 giờ 40, lúc học sinh dắt xe ra” cho người nghe biết vì sao tiếng kim loại và tiếng bước chân xuất hiện cùng nhau. Những đoạn nghe rõ nhưng thiếu mục bắt buộc được giữ ở thư mục chờ. Người thu âm bổ sung thông tin trước khi đoạn ghi được đặt lên bản đồ.',
      'Trong lượt khảo sát cuối, nhóm khu cây bàng thu 20 đoạn, trong đó 12 đoạn vừa nghe rõ vừa đủ phiếu. Nhóm hành lang thu 15 đoạn và có 11 đoạn đạt cả hai điều kiện. Số đoạn dùng được của nhóm khu cây bàng cao hơn một đoạn, nhưng tỷ lệ đạt của nhóm hành lang cao hơn. Một nhóm có thể thu nhiều để thử được nhiều vị trí, còn nhóm kia chú trọng ghi phiếu ngay sau khi thu.',
      'Trước khi công bố, các bạn nghe lại những đoạn gần phòng trực. Nếu có lời nói mà người nghe có thể nhận ra một cá nhân, nhóm bỏ đoạn có lời nói hoặc xin phép trước khi đăng. Đoạn ghi cũng được giữ một bản gốc. Nếu cần cắt ngắn để người xem dễ nghe, nhóm ghi rõ đoạn phát công khai là bản rút gọn. Nhờ đó người sử dụng biết phần nghe được chỉ là một phần của bản thu.'
    ],
    questions: [
      question('Vì sao câu lạc bộ phải điều chỉnh quy trình sau tuần đầu?', 'C', [
        'Người xem không tìm được nút mở bản đồ trên thiết bị.',
        'Mọi bản thu đầu tiên đều bị lẫn tiếng nói nhận ra được.',
        'Có đoạn nghe rõ nhưng thiếu hoàn cảnh thu nên người xem khó hiểu chúng.',
        'Câu lạc bộ chưa quyết định vị trí sân bóng trên bản đồ.'
      ], 'Đoạn một đối lập việc nghe khá rõ với việc không biết lúc nào âm thanh xuất hiện. Bản thu cần được gắn với một hoàn cảnh xác định.', [
        'A: Trục trặc là thiếu thông tin, không phải thiếu nút mở.', 'B: Nguy cơ nhận diện giọng nói được xử lí trước khi đăng, không nêu với mọi bản thu.', 'D: Các điểm trên bản đồ đã được xác định.'
      ]),
      question('Bản thu nghe rõ ở cổng phía tây có phiếu ghi vị trí và giờ thu, nhưng phiếu chưa mô tả hoạt động. Theo quy trình, nên xử lí thế nào?', 'A', [
        'Giữ ở thư mục chờ để bổ sung mục còn thiếu trước khi đăng.',
        'Đăng ngay vì phiếu đã ghi hai trong ba mục.',
        'Chuyển sang thư mục bảo mật vì mọi âm thanh ở cổng đều nhận diện được người.',
        'Xóa cả bản gốc và bản sao vì bổ sung thông tin là không được phép.'
      ], 'Mô tả hoạt động là một trong ba mục bắt buộc. Đoạn hai chỉ dẫn giữ đoạn thiếu phiếu ở thư mục chờ cho tới khi bổ sung.', [
        'B: Hai mục chưa đáp ứng đủ yêu cầu.', 'C: Vị trí cổng chưa cho thấy có thể nhận ra ai từ lời nói.', 'D: Quy trình cho phép bổ sung thông tin còn thiếu.'
      ]),
      question('Nhận định nào đúng về số liệu của hai nhóm?', 'D', [
        'Nhóm hành lang có cả số lượng và tỷ lệ đoạn đạt cao hơn.',
        'Hai nhóm có cùng tỷ lệ đạt vì số đoạn đạt chỉ chênh nhau một.',
        'Nhóm khu cây bàng có tỷ lệ đạt cao hơn vì thu được nhiều đoạn hơn.',
        'Nhóm khu cây bàng có nhiều đoạn đạt hơn, còn nhóm hành lang có tỷ lệ đạt cao hơn.'
      ], 'Mười hai đoạn đạt nhiều hơn mười một. Tuy nhiên 12/20 là 60%, thấp hơn 11/15, xấp xỉ 73,3%. Số lượng và tỷ lệ trả lời hai câu hỏi khác nhau.', [
        'A: Nhóm hành lang chỉ có 11 đoạn đạt, ít hơn 12.', 'B: Cần so với tổng đoạn của từng nhóm.', 'C: Tổng đoạn thu nhiều không bảo đảm tỷ lệ đạt cao.'
      ]),
      question('Nhãn “bản rút gọn” cho người xem biết điều gì?', 'B', [
        'Người thu âm chưa xin phép bất kì người nào xuất hiện trong đoạn.',
        'Phần đang nghe chỉ là một phần của bản thu được giữ lại.',
        'Âm thanh đã được ghi lại ở một vị trí khác để dễ nghe hơn.',
        'Toàn bộ nội dung của bản gốc đã được phát trên bản đồ.'
      ], 'Đoạn cuối nói nhóm có thể cắt ngắn phần phát công khai và giữ bản gốc. Nhãn giúp người nghe nhận biết giới hạn của phần được phát.', [
        'A: Xin phép là biện pháp riêng khi có thể nhận ra cá nhân.', 'C: Rút gọn liên quan độ dài, không thay đổi vị trí thu.', 'D: Nhãn chỉ ra điều ngược lại.'
      ]),
      question('Nhan đề “Mỗi âm thanh cần một địa chỉ” bao quát nội dung bằng cách nào?', 'A', [
        'Dùng “địa chỉ” để gợi bộ thông tin giúp đặt âm thanh vào vị trí và hoàn cảnh của nó.',
        'Cho biết mỗi người thu phải cung cấp địa chỉ nhà riêng để lưu âm thanh.',
        'Nói rằng chỉ vị trí trên bản đồ quan trọng, có thể bỏ thời điểm và hoạt động.',
        'Giải thích âm thanh được truyền qua địa chỉ mạng của trường.'
      ], 'Theo cả quy trình, thông tin cần ghi vượt ra ngoài một điểm địa lí. “Địa chỉ” gợi các tọa độ của hoàn cảnh, gồm nơi, lúc và hoạt động.', [
        'B: Phiếu không yêu cầu thông tin nhà ở.', 'C: Thiếu một trong ba mục thì bản thu phải chờ.', 'D: Văn bản không mô tả địa chỉ hay cách truyền dữ liệu trên mạng.'
      ])
    ]
  };

  const digitalMap = {
    genre: 'argument',
    title: 'Con đường ngắn nhất của ai?',
    text: [
      'Sáng khai giảng, tôi gửi cho một người bạn tuyến đi bộ ngắn nhất từ cổng tới phòng họp. Đến lượt bạn gửi lại ảnh chụp mấy bậc thang ở giữa đường, tôi mới nhớ bạn đang chống nạng. Màn hình đã trả lời rất nhanh câu hỏi của tôi. Điều sai nằm ở chỗ tôi hỏi về quãng đường ngắn nhất mà chưa hỏi người đi cần một con đường như thế nào.',
      'Ta thường đánh giá một công cụ theo tốc độ và kết quả nó đưa ra, trong khi câu hỏi đặt cho công cụ có thể quan trọng không kém. Một tuyến đường ít mét nhất có ích với người đang vội. Một tuyến có mái che lại hữu ích với người phải mang sách khi trời mưa. Nếu chỉ ghi chữ “tốt nhất” mà bỏ qua đối tượng và hoàn cảnh, ta dễ lấy nhu cầu của mình làm tiêu chuẩn của mọi người.',
      'Có thể phản đối rằng bản đồ số bây giờ cho phép chọn đường tránh bậc thang, đường ít dốc hoặc đường thuận tiện cho xe lăn. Những tùy chọn đó đáng dùng. Tuy nhiên, một lối có dốc thoải trên bản đồ vẫn có thể đang bị sửa. Ngay cả một công cụ có nhiều tiêu chí cũng cần nhận thông tin từ người thật và tình trạng hiện tại. Chọn bộ lọc là một bước, kiểm tra điều kiện đi được là bước tiếp theo.',
      'Khi làm bảng chỉ đường cho buổi họp sau, tôi ghi hai lối từ cổng, đánh dấu đoạn có mái che và đi thử đoạn dốc trước khi nhắn cho bạn. Bản đồ số vẫn giúp tôi tính đường nhanh. Lần này, kết quả trên màn hình phục vụ một câu hỏi rõ hơn: người sẽ đi con đường ấy cần điều kiện gì để đến nơi?'
    ],
    questions: [
      question('Theo đoạn đầu, điều gì sai trong lựa chọn ban đầu của người kể?', 'B', [
        'Người kể gửi tuyến đường quá muộn cho bạn.',
        'Người kể chọn tiêu chí ngắn nhất trước khi xét điều kiện di chuyển của bạn.',
        'Bản đồ đã tính sai số mét từ cổng đến phòng họp.',
        'Người bạn đã đi nhầm từ cổng sang một khu nhà khác.'
      ], 'Người kể tự xác định “điều sai” là đặt câu hỏi chỉ dựa vào độ ngắn, trong khi người đi đang chống nạng và gặp bậc thang.', [
        'A: Đoạn đầu không cho thấy việc gửi muộn.', 'C: Văn bản không nói độ dài bị tính sai.', 'D: Ảnh chụp là bậc thang trên tuyến đã gửi.'
      ]),
      question('Vì sao tác giả đối chiếu người đang vội với người mang sách khi trời mưa?', 'D', [
        'Để xếp thứ bậc ai có nhu cầu đi lại quan trọng hơn.',
        'Để chỉ ra rằng bản đồ số chưa đo được khoảng cách.',
        'Để khẳng định cứ trời mưa thì phải chọn tuyến dài nhất.',
        'Để cho thấy tiêu chí lựa chọn có thể thay đổi theo người đi và hoàn cảnh.'
      ], 'Hai tình huống cùng liên quan việc chọn đường nhưng ưu tiên khác nhau: khoảng cách cho người vội và mái che cho người mang sách gặp mưa.', [
        'A: Ví dụ không đánh giá giá trị của người đi.', 'B: Ví dụ dùng chính khả năng biết tuyến ít mét.', 'C: Mái che mới là điều cần xét trong tình huống đó.'
      ]),
      question('Đoạn ba ứng xử ra sao với ý kiến cho rằng bản đồ đã có các bộ lọc phù hợp?', 'C', [
        'Bỏ qua ý kiến và tiếp tục kể chuyện khai giảng.',
        'Phủ nhận rằng các bộ lọc mang lại bất kì lợi ích nào.',
        'Thừa nhận lợi ích của bộ lọc rồi chỉ ra việc kiểm tra thực địa vẫn cần thiết.',
        'Chuyển hẳn sang khuyên người đi chỉ hỏi người qua đường.'
      ], 'Câu “Những tùy chọn đó đáng dùng” thừa nhận điểm đúng. Ví dụ lối dốc có thể bị sửa nêu giới hạn mà bộ lọc chưa giải quyết.', [
        'A: Đoạn ba trực tiếp nêu và đáp ý kiến.', 'B: Mâu thuẫn với lời thừa nhận ở đầu đoạn.', 'D: Tác giả vẫn nêu “chọn bộ lọc” là một bước.'
      ]),
      question('Trong lập luận, chi tiết “một lối có dốc thoải trên bản đồ vẫn có thể đang bị sửa” minh họa điều gì?', 'C', [
        'Độ dốc chỉ quan trọng vào ngày khai giảng.',
        'Thông tin đã kiểm tra tại chỗ luôn kém chính xác hơn bản đồ.',
        'Dữ liệu sẵn có có thể chưa phản ánh tình trạng mới nhất của đường đi.',
        'Mọi lối dốc đã đánh dấu trên bản đồ đều không dùng được.'
      ], 'Ví dụ làm rõ khác biệt giữa đặc điểm chung ghi trên bản đồ và tình trạng tức thời có thể cản trở một chuyến đi cụ thể.', [
        'A: Không có mốc khai giảng trong ví dụ này.', 'B: Tác giả cần kiểm tra tại chỗ vì bản đồ có thể thiếu thông tin mới.', 'D: “Có thể” cho thấy trường hợp có điều kiện, không phải mọi lối.'
      ]),
      question('Đoạn cuối có vai trò gì đối với chi tiết gửi tuyến đường ở đoạn mở?', 'D', [
        'Xác nhận lần gửi đầu đã đáp ứng trọn vẹn nhu cầu của người bạn.',
        'Cho thấy người kể đã chuyển sang mục tiêu hướng dẫn cách tạo bản đồ số.',
        'Đưa ra số liệu để so sánh tốc độ tính đường của hai ứng dụng.',
        'Cho thấy cách giải quyết đã thay đổi khi người kể đặt lại câu hỏi và kiểm tra thêm điều kiện.'
      ], 'Hai việc cùng là chỉ đường cho bạn, nhưng lần sau người kể ghi nhiều lối, để ý mái che và đi thử đoạn dốc trước khi nhắn.', [
        'A: Đoạn đầu phát hiện bậc thang trên đường bạn cần đi.', 'B: Đoạn cuối kể cách lựa chọn thông tin để chỉ đường.', 'C: Không có so sánh ứng dụng hay số liệu tốc độ.'
      ]),
      question('Bài viết chủ yếu muốn người đọc thay đổi thói quen nào?', 'A', [
        'Xác định người dùng, mục tiêu và hoàn cảnh trước khi dùng kết quả do công cụ đề xuất.',
        'Tắt công cụ chỉ đường bất cứ khi nào cần chọn đường cho người khác.',
        'Chọn ứng dụng nào có nhiều bộ lọc nhất và làm theo phương án đứng đầu.',
        'Đánh giá mọi lối đi chỉ bằng tiêu chí khoảng cách để dễ so sánh.'
      ], 'Từ đầu đến cuối, vấn đề là đặt câu hỏi phù hợp và kiểm tra điều kiện, để kết quả từ công cụ giúp đúng người trong tình huống cụ thể.', [
        'B: Tác giả vẫn dùng bản đồ số.', 'C: Có bộ lọc vẫn phải kiểm tra xem lối có đi được không.', 'D: Chọn một tiêu chí cho mọi trường hợp chính là hạn chế được phân tích.'
      ]),
      question('Tình huống nào vận dụng đúng lập luận trong bài?', 'B', [
        'Chọn quán gần nhất cho cả lớp rồi yêu cầu mọi người tự tìm món phù hợp.',
        'Hỏi nhóm về chế độ ăn, dùng bản đồ tìm quán trong tầm đi bộ và kiểm tra thực đơn trước khi hẹn.',
        'Dùng lượt đánh giá cao nhất để chọn quán và coi đó là lựa chọn tốt nhất cho tất cả.',
        'Bỏ mọi nguồn thông tin số vì dữ liệu công khai có thể cũ.'
      ], 'Phương án B chuyển đúng cả ba bước sang việc khác: xét người dùng, dùng công cụ thu hẹp lựa chọn và xác minh điều kiện có thể làm đổi quyết định.', [
        'A: Dùng khoảng cách trước khi hiểu nhu cầu nhóm.', 'C: Điểm đánh giá chung không thay thế hoàn cảnh riêng của cả nhóm.', 'D: Bài viết đề xuất kiểm tra bổ sung khi dùng công cụ.'
      ])
    ]
  };

  const bellStory = {
    genre: 'prose',
    title: 'Sợi dây chuông màu xanh',
    text: [
      'Nhà tôi có một quầy sửa khóa ở đầu ngõ. Mẹ căng một sợi dây chuông màu xanh từ cánh cửa tới góc bàn, nơi bà thường ngồi mài chìa. Khách đẩy cửa thì chuông reo. Tôi ngủ trưa sau vách gỗ, lần nào nghe keng cũng thấy như có ai nhấc mình khỏi giấc ngủ. Hôm mẹ đi giao ổ khóa, tôi tháo dây, cuộn lại và đẩy sâu vào ngăn kéo.',
      'Thông ở nhà đối diện đẩy cửa vào lúc ấy. Em đặt một chùm chìa trên mép bàn rồi đứng đợi. Tôi nhìn thấy em từ chiếc ghế có tựa cao. Thông cố ghé sát hơn để nhìn vào phía trong, nhưng cái cặp cũ của em mắc ở tay nắm cửa. Tôi gỡ cặp giúp và nói rằng mẹ chưa về. Em quay ra, bỏ quên chùm chìa.',
      'Ngoài cửa, ánh nắng nghiêng tới vạch sơn trắng nơi mẹ hay đặt ghế cho khách. Từ chỗ ngồi mài chìa, người ta chỉ thấy được vạch sơn, còn cánh cửa khuất sau tủ. Tôi thử ngồi xuống đó. Một chiếc xe đạp vừa lăn qua đầu ngõ và tôi không hề trông thấy nó, chỉ nghe tiếng nan hoa chạm vào tấm chắn bùn. Trước đây tôi vẫn tưởng mẹ luôn biết có người tới vì bà ngẩng lên rất nhanh.',
      'Mẹ về, tôi mang chùm chìa sang nhà Thông rồi trở lại buộc dây chuông. Thắt nút cũ kêu rất to nên tôi tháo ra, buộc một nút khác và kê miếng vải vào thành chuông. Tôi nhờ mẹ thử đẩy cửa. Tiếng keng ngắn hơn, nhưng từ góc bàn vẫn nghe được. Mẹ không hỏi vì sao nút dây đổi chỗ. Bà dời chiếc ghế phía sau vách ra một chút để tôi nằm mà tay không vướng vào mép tủ.',
      'Chiều hôm sau, Thông tới lấy chiếc chìa mẹ mới mài. Tiếng chuông chen vào giấc ngủ, chỉ một tiếng rất mảnh. Tôi nhắm mắt thêm một lúc. Ở góc bàn bên kia, mẹ đã nói: “Thông đấy à, vào ngồi đây.” Tôi nghe tiếng cặp đặt xuống cạnh ghế.'
    ],
    questions: [
      question('Khi mẹ đi giao ổ khóa, người kể đã làm gì với sợi dây chuông?', 'D', [
        'Căng thêm một đoạn sang nhà Thông.', 'Kê ngay một miếng vải vào thành chuông.',
        'Dời chiếc ghế ra xa khỏi vách gỗ.', 'Tháo dây, cuộn lại và cất vào ngăn kéo.'
      ], 'Cuối đoạn mở đầu nêu rõ ba động tác theo trình tự, giải thích vì sao cửa mở mà chuông không báo khi Thông tới.', [
        'A: Dây ban đầu chỉ nối cửa với góc bàn.', 'B: Miếng vải được dùng khi lắp dây trở lại.', 'C: Người dời ghế sau đó là mẹ.'
      ]),
      question('Chi tiết Thông bỏ quên chùm chìa có vai trò gì trong diễn biến truyện?', 'A', [
        'Tạo lí do để người kể gặp lại Thông và trả đồ trước khi lắp lại dây chuông.',
        'Cho thấy Thông định vứt bỏ chùm chìa từ trước khi vào quầy.',
        'Giải thích vì sao mẹ phải đi giao ổ khóa vào buổi trưa hôm ấy.',
        'Báo trước rằng người kể sẽ tháo luôn tay nắm phía ngoài cửa.'
      ], 'Chi tiết chùm chìa bỏ quên dẫn tới hành động sang nhà Thông trả lại đồ. Sau đó người kể mới trở về điều chỉnh chiếc chuông.', [
        'B: Văn bản dùng “bỏ quên”, không nói Thông chủ động bỏ.', 'C: Mẹ rời nhà trước khi Thông tới.', 'D: Không có hành động tháo tay nắm cửa.'
      ]),
      question('Từ góc bàn của mẹ, vì sao tiếng xe đạp có ý nghĩa với người kể?', 'C', [
        'Nó báo rằng mẹ vừa về tới chỉ với một chiếc khóa mới.',
        'Nó là âm thanh lớn nhất khiến nhân vật quyết trốn khỏi nhà.',
        'Nó giúp nhân vật tự nhận ra có những chuyển động mình nghe được mà không nhìn thấy từ chỗ mẹ ngồi.',
        'Nó chứng minh con đường trước quầy có nhiều xe đạp hơn xe máy.'
      ], 'Từ góc mài chìa, nhân vật không thấy xe đi qua nhưng vẫn nghe tiếng động. Trải nghiệm giúp hiểu giá trị của chiếc chuông với người ngồi khuất cửa.', [
        'A: Chiếc xe không được xác định là của mẹ.', 'B: Chi tiết khám phá tầm nhìn, không dẫn đến bỏ nhà.', 'D: Văn bản không đưa ra số lượng các loại phương tiện.'
      ]),
      question('Giọng kể ngôi thứ nhất giúp người đọc theo dõi điều gì rõ nhất?', 'B', [
        'Mọi suy nghĩ riêng của mẹ và Thông trong các lần đến quầy.',
        'Sự thay đổi trong cách người kể hiểu các âm thanh và công việc của mẹ.',
        'Lịch mở cửa của nhiều cửa hàng trong cả khu phố.',
        'Nguồn gốc sợi dây màu xanh từ trước khi nhà có quầy.'
      ], 'Người kể cho biết ban đầu mình khó chịu, sau đó tự thử ngồi ở góc bàn rồi điều chỉnh tiếng chuông. Ngôi kể theo sát sự thay đổi nhận thức này.', [
        'A: Suy nghĩ của nhân vật khác chỉ có thể suy ra từ hành động.', 'C: Tầm kể tập trung vào quầy sửa khóa của gia đình.', 'D: Truyện không kể quá khứ của sợi dây trước lúc dùng ở quầy.'
      ]),
      question('Vì sao chi tiết kê miếng vải vào thành chuông có ý nghĩa?', 'D', [
        'Đó là dấu hiệu người kể muốn giữ quầy đóng cửa vào buổi chiều.',
        'Miếng vải thay sợi dây xanh để mẹ không nhận ra việc sửa chuông.',
        'Hành động cho thấy người kể đã thôi quan tâm đến cả tiếng chuông lẫn giấc ngủ của mình.',
        'Người kể tìm cách giữ tín hiệu cho mẹ và giảm ảnh hưởng của âm thanh lên giấc ngủ.'
      ], 'Sau khi kê vải, tiếng chuông ngắn hơn nhưng góc bàn vẫn nghe được. Nhân vật điều chỉnh chức năng báo hiệu để phù hợp với cả hai người.', [
        'A: Mẹ vẫn đón khách ở đoạn cuối.', 'B: Truyện nói buộc lại dây và kê thêm vải.', 'C: Thay đổi âm lượng cho thấy người kể cân nhắc cả hai nhu cầu.'
      ]),
      question('Hành động dời chiếc ghế của mẹ có thể được hiểu hợp lí nhất theo cách nào?', 'C', [
        'Mẹ muốn chuyển hẳn quầy sửa khóa sang gian phía sau.',
        'Mẹ trách người kể đã nhiều lần làm khách phải chờ.',
        'Mẹ cũng có một điều chỉnh nhỏ giúp người kể thoải mái hơn.',
        'Mẹ cố ý tăng tiếng chuông để người kể không ngủ trưa nữa.'
      ], 'Văn bản giải thích việc dời ghế giúp người kể nằm mà không vướng tay. Một điều chỉnh nhỏ của mẹ song song với việc người kể điều chỉnh chuông.', [
        'A: Mẹ vẫn ngồi mài chìa ở góc bàn cũ.', 'B: Văn bản không có lời trách và mẹ không hỏi về nút dây.', 'D: Dời ghế không nhằm tăng tiếng chuông.'
      ]),
      question('Tiếng chuông ở đầu và cuối truyện cho thấy sự thay đổi nào?', 'A', [
        'Từ cảm giác bị quấy rầy tới chỗ người kể nhận ra âm thanh nhỏ ấy giúp mẹ đón người đến.',
        'Từ một âm thanh quen thuộc thành một tiếng động bí ẩn không rõ nguồn gốc.',
        'Từ dấu hiệu đón khách thành lý do khiến mẹ bỏ nghề sửa khóa.',
        'Từ tiếng động nhỏ tới tiếng vang lớn làm người kể không còn ngủ được.'
      ], 'Đầu truyện tiếng chuông chỉ được cảm nhận qua giấc ngủ bị ngắt. Cuối truyện, tiếng chuông mảnh đi cùng lời mẹ chào đúng người khách.', [
        'B: Nguồn âm được xác định rõ là chuông cửa.', 'C: Mẹ vẫn nhận khách và giao chìa ở đoạn cuối.', 'D: Tiếng chuông được điều chỉnh ngắn hơn và người kể vẫn có thể nhắm mắt.'
      ]),
      question('Cách đọc nào sát nhất với ý nghĩa của sợi dây chuông trong toàn truyện?', 'B', [
        'Một kỉ vật quý cần giữ nguyên mọi chi tiết để tôn trọng quá khứ.',
        'Một chi tiết gợi sự thấu hiểu được hình thành khi nhân vật thử nhìn từ vị trí của người khác.',
        'Bằng chứng cho thấy đồ vật cũ cần được thay ngay bằng thiết bị mới.',
        'Dấu hiệu cho thấy sự quan tâm trong gia đình phải được thể hiện bằng lời giải thích trực tiếp.'
      ], 'Nhân vật đổi cách xử lí sợi dây sau khi thử ngồi chỗ mẹ. Hai điều chỉnh của mẹ và con cho thấy việc nhìn từ vị trí của nhau có thể dẫn tới cách ứng xử phù hợp.', [
        'A: Nhân vật đổi nút buộc để điều chỉnh âm thanh.', 'C: Hai người vẫn sử dụng chiếc chuông đang có.', 'D: Mẹ không hỏi về nút dây và các cử chỉ đã tự nói lên sự quan tâm.'
      ])
    ]
  };

  const exam05 = mock('05', 'Đề mô phỏng H-SCA · Sợi dây chuông màu xanh', [soundArchive, digitalMap, bellStory], [
    {
      typeLabel: 'Nghị luận xã hội',
      prompt: 'Viết một đoạn văn khoảng 200–250 chữ trình bày suy nghĩ về trách nhiệm nói rõ điều mình chưa kiểm chứng khi chia sẻ thông tin cho bạn bè.',
      guidelines: [
        'Nêu ngay trách nhiệm của người chia sẻ và phân biệt thông tin đã xác minh với điều đang suy đoán.',
        'Lí giải một hệ quả cụ thể khi người nhận không được biết mức độ chắc chắn của thông tin.',
        'Đề xuất một việc khả thi như kiểm tra nguồn gốc, nói rõ phần chưa chắc hoặc chủ động đính chính.'
      ]
    },
    {
      typeLabel: 'Nghị luận văn học',
      prompt: 'Viết bài văn khoảng 600 chữ phân tích cách truyện Sợi dây chuông màu xanh (ngữ liệu 3) dùng điểm nhìn và chi tiết âm thanh để thể hiện sự thay đổi trong cách người kể nhìn công việc của mẹ.',
      referenceText: bellStory.text.join('\n\n'),
      guidelines: [
        'Theo dõi sự thay đổi từ trải nghiệm giấc ngủ bị ngắt đến lúc người kể thử ngồi ở góc bàn của mẹ.',
        'Phân tích vai trò của cánh cửa khuất, chiếc xe đạp nghe mà không thấy và sự khác nhau giữa tiếng chuông ở đầu và cuối.',
        'Giải thích vì sao việc điều chỉnh chiếc chuông và cử chỉ dời ghế của mẹ góp phần thể hiện sự quan tâm lẫn nhau.'
      ]
    }
  ]);

  const practice = (window.HSCA_EXTRA_EXAMS || []).map(spec =>
    mock(spec.code, 'Đề mô phỏng H-SCA · ' + spec.title, spec.sections, spec.essays));
  window.HSCA_TESTS.push(exam04, exam05, ...practice);

  // Cùng một đề có thể luyện viết độc lập hoặc sửa bản đã nộp, mỗi bản có khóa riêng.
  for (const test of [exam04, exam05, ...practice]) {
    const scenario = /xã hội/i.test(test.essays[0].typeLabel) ? 'scenarioB' : 'scenarioA';
    const slots = window.HSCA_ESSAY_SCENARIOS[scenario].slots;
    test.essays.forEach((essay, index) => {
      slots[index ? 'c2' : 'c1'].prompts.push({
        ...essay, label: test.code + ' · ' + test.passages[2].title,
        source: test.code + ' · Đề luyện tự biên soạn'
      });
    });
  }
})();
