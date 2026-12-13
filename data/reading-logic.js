// Ngữ liệu và bốn câu có "comparison" được chép theo bản trích và phiếu đáp án.
// Các câu còn lại do trang biên soạn để luyện trên cùng ngữ liệu.
(function () {
  'use strict';

  const passages = {
    nl: {
      id: 'nl', moduleId: 'cd2-nghi-luan', category: 'Văn bản nghị luận xã hội',
      genre: 'Nghị luận xã hội', title: 'Thần tượng lệch lạc',
      credit: 'Theo Hoàng Lân, Hànộimới · Trích',
      source: ['Bài báo đầy đủ trên Báo Mới', 'https://baomoi.com/than-tuong-lech-lac-hoi-chuong-bao-dong-trong-gioi-tre-c30243943.epi'],
      paragraphs: [
        'Nhiều người đặt câu hỏi, tại sao trong xã hội văn minh, đủ đầy nhưng bạo lực học đường ngày một tăng với tính chất nghiêm trọng? Tại sao nhiều học sinh tỏ ra thờ ơ, vô cảm trước sự mất mát của người thân, bạn bè nhưng lại có thể khóc ngất khi xem thần tượng biểu diễn? Tại sao thanh niên dễ nổi cáu, nóng giận, dẫn đến hành động phạm pháp? Có lẽ, khi cái xấu được cộng đồng a dua, cổ xúy thì những điều xấu ấy sẽ ngấm dần vào hành vi và nhận thức.',
        'Theo Tiến sĩ Vũ Thu Hương, chuyên gia tâm lý giáo dục, các “giang hồ” mạng truyền cảm hứng cho giới trẻ chẳng khác nào sự nguy hại của trò chơi “Cá voi xanh”, “Thử thách momo” mà phụ huynh lo lắng bấy lâu. “Hiện tượng này đặc biệt nguy hiểm, bởi việc học sinh thần tượng những "giang hồ" mạng có thể là một trong những nguyên nhân khiến bạo lực học đường gia tăng. Những hành vi vi phạm pháp luật được cổ vũ như hành động anh hùng sẽ góp phần làm tăng các vụ án nghiêm trọng về cả mức độ lẫn số lượng”, Tiến sĩ Vũ Thu Hương phân tích.',
        'Thời đại công nghệ số mở ra cho con người nhiều tiện ích nhưng không ít thách thức. Chỉ cần một cái “chạm tay” vào màn hình smartphone, một click bấm trên tivi thời kết nối internet thì cả thế giới thông tin với đủ loại hình tốt – xấu bày ra trước mắt. Rủi ro, tiềm ẩn từ những thông tin độc hại chưa được kiểm duyệt sẽ là thách thức không nhỏ với bậc phụ huynh.',
        '[…] Tâm lý lứa tuổi với sở thích vượt khỏi sự hiểu biết của phụ huynh cùng những ảnh hưởng của đám đông bạn bè khiến cho “văn hóa thần tượng” của giới trẻ ngày càng khó nắm bắt, khó kiểm soát. Nhiều xu hướng thần tượng lệch lạc hiện diện rõ hơn. Hành động của giới trẻ với cộng đồng cũng có nhiều biểu hiện không giống với thế hệ trước.',
        'Trả lời trên báo chí, Tiến sĩ Phạm Mạnh Hà, Đại học Giáo dục (Đại học Quốc gia Hà Nội) nhận định: “Thế hệ Z” (được hiểu là thế hệ những người sinh sau năm 2000) sinh ra cùng thời với mạng xã hội, có đủ kỹ năng để tiếp cận thế giới mạng, tiếp nhận thông tin từ bên ngoài. Điều này khiến cho thế hệ này độc lập hơn, tự tin thể hiện bản thân và cũng bày tỏ cái “tôi” lớn hơn. Sự thiếu hụt hiểu biết về thế hệ con em trong xã hội hiện đại khiến phụ huynh khó nắm bắt được diễn biến tâm lý, sở thích của con em mình”.',
        'Xu hướng thần tượng đến mê muội, cảm tính đang trở thành mối lo ngại về những hành vi lệch chuẩn của một bộ phận thanh niên. Để ngăn chặn xu hướng này, không chỉ trông cậy sự vào cuộc, quản lý của cơ quan chức năng mà hơn hết là sự chung tay của gia đình, nhà trường trong tuyên truyền, nâng cao khả năng thẩm mỹ và nhân cách, đạo đức đối với giới trẻ.'
      ]
    },
    tho: {
      id: 'tho', moduleId: 'cd1-tho', category: 'Văn bản nghệ thuật - Thơ',
      genre: 'Thơ', title: 'Chiều sông Thương', credit: 'Hữu Thỉnh · Trích',
      source: ['Đối chiếu toàn bài trên Thi Viện', 'https://www.thivien.net/H%E1%BB%AFu-Th%E1%BB%89nh/Chi%E1%BB%81u-s%C3%B4ng-Th%C6%B0%C6%A1ng/poem-LnfEf1a902d5m0kAE2EaAg'],
      paragraphs: [
        'Đi suốt cả ngày thu\nvẫn chưa về tới ngõ\ndùng dằng hoa quan họ\nnở tím bên sông Thương',
        'nước vẫn nước đôi dòng\nchiều vẫn chiều lưỡi hái\nnhững gì sông muốn nói\ncánh buồm đang hát lên',
        '[…] cho sắc mặt mùa màng\nđất quê mình thịnh vượng\nnhững gì ta gửi gắm\nsắp vàng hoe bốn bên',
        'hạt phù sa rất quen\nsao mà như cổ tích\nmấy cô coi máy nước\nmắt dài như dao cau',
        'ôi con sông màu nâu\nôi con sông màu biếc\ndâng cho mùa sắp gặt\nbồi cho mùa phôi thai',
        'nắng thu đang trải đầy\nđã trăng non múi bưởi\nbên cầu con nghé đợi\ncả chiều thu sang sông.'
      ]
    }
  };

  const cases = [
    {
      id: 12, passageId: 'nl', level: 'TH', skill: 'Mạch lập luận',
      prompt: 'Dòng nào dưới đây nêu đúng cách sắp xếp, trình bày luận đề và các luận điểm trong văn bản?',
      options: {
        A: 'Nêu luận đề, sau đó triển khai thành các luận điểm cụ thể kèm dẫn chứng.',
        B: 'Từ các luận điểm cụ thể, khái quát, tổng hợp thành luận đề.',
        C: 'Triển khai luận điểm bằng liệt kê các hiện tượng rồi mới nêu luận đề.',
        D: 'Không nêu trực tiếp luận đề, chỉ liệt kê hiện tượng và cảnh báo hệ quả.'
      },
      answer: 'A', comparison: 'B',
      evidence: ['Có lẽ, khi cái xấu được cộng đồng a dua, cổ xúy thì những điều xấu ấy sẽ ngấm dần vào hành vi và nhận thức.', 'có thể là một trong những nguyên nhân', 'Để ngăn chặn xu hướng này'],
      why: 'Ba câu hỏi đầu đưa ra từng hiện tượng. Đoạn kết lại gọi đích danh chuyện thần tượng mê muội. Nếu chỉ nhìn hai đầu, bài trông giống một lập luận quy nạp.',
      pivot: 'Đoạn cuối nói rõ nhất. Nhưng có phải đến đó tác giả mới nêu quan điểm?',
      explanation: 'Ngay cuối đoạn 1, “Có lẽ…” đã đưa ra một nhận định chung về tác hại của việc cổ xúy cái xấu. Đoạn 2 cụ thể hóa bằng trường hợp thần tượng “giang hồ” mạng. Các đoạn 3–5 phân tích môi trường số, bạn bè và khoảng cách với cha mẹ. Đoạn 6 nhắc lại nguy cơ rồi đề xuất cách ngăn chặn. Đó là căn cứ để đề chọn A.',
      limit: 'A là cách khái quát của đề. Nếu hiểu luận đề hẹp là sự cần thiết phải định hướng việc thần tượng, ý này đến cuối mới thật rõ. B có cơ sở theo cách đọc ấy. Đoạn trích có lược bớt và A chưa tả hết phần kết.',
      distractors: {
        B: 'B giải thích được câu tổng kết, nhưng bỏ sót nhận định khái quát đã dẫn dắt phần phân tích từ cuối đoạn 1.',
        C: 'Ba câu hỏi dẫn vào vấn đề. Các đoạn sau còn phân tích nguyên nhân và dẫn lời chuyên gia, vượt xa việc liệt kê.',
        D: 'Chữ “chỉ” quá hẹp. Câu cuối nêu cả việc gia đình, nhà trường cần làm.'
      },
      check: ['Thử che đoạn cuối. Phần còn lại đã có một ý chung để các ví dụ cùng làm sáng tỏ chưa?', 'Có. Câu “Có lẽ…” vẫn nối được chuyện cổ xúy với nguy cơ lệch chuẩn. Khi đoạn đầu chỉ kể từng việc và đến cuối mới rút ra nhận định bao quát, B sẽ mạnh hơn.']
    },
    {
      id: 13, passageId: 'tho', level: 'NB', skill: 'Chủ thể trữ tình',
      prompt: 'Chủ thể trữ tình trong bài thơ là ai?',
      options: {
        A: 'Người nông dân đang làm đồng.',
        B: 'Người con xa quê.',
        C: 'Chủ thể trữ tình ẩn.',
        D: 'Cô gái coi máy nước.'
      },
      answer: 'C', comparison: 'B',
      evidence: ['vẫn chưa về tới ngõ', 'đất quê mình thịnh vượng', 'những gì ta gửi gắm', 'ôi con sông màu nâu'],
      why: '“Về tới ngõ” gợi một người đang trở về, còn “quê mình” gợi sự gắn bó. Ghép hai chi tiết ấy, ta dễ hình dung một người con xa quê nay trở lại.',
      pivot: 'Một người vẫn sống ở làng, đi cả ngày rồi về nhà, có thể nói cả hai câu ấy không?',
      explanation: 'Có. “Về” cho biết hướng đi, còn “xa quê” là hoàn cảnh sống mà bài thơ chưa xác nhận. Đề chọn C có lẽ vì ở phần mở đầu, người nhìn cảnh không tự giới thiệu, cảm xúc hiện qua cảnh vật và tiếng “ôi”.',
      limit: 'Câu này chưa chặt. B nêu danh tính, C lại nêu cách xuất hiện. “Những gì ta gửi gắm” có đại từ “ta”, có thể bao gồm cả cộng đồng. Vì vậy, khó gọi chủ thể ẩn hoàn toàn. Nếu tự luận, có thể viết “Tiếng nói trữ tình gắn bó với quê hương, có lúc xưng ta, bộc lộ niềm yêu mến sông Thương”.',
      distractors: {
        A: 'Người nói quan tâm mùa gặt. Chưa có chi tiết cho thấy chính người ấy đang làm đồng.',
        B: 'Gắn bó với quê và đang trở về đều có căn cứ. Chi tiết còn thiếu là từng sống xa quê.',
        D: '“Mấy cô” được người nói ngắm nhìn và miêu tả. Chưa có lời nào cho thấy một cô đang kể.'
      },
      check: ['Nếu có thêm ý “sau bao năm xa làng, nay tôi trở về” thì phương án nào được củng cố?', 'B. Chi tiết giả định xác nhận việc sống xa quê. Khi xác định chủ thể, hãy tách người đang nhìn, người được nhìn và hoàn cảnh người nhìn tự kể.']
    },
    {
      id: 14, passageId: 'tho', level: 'TH', skill: 'Nghĩa của từ lặp',
      prompt: 'Hai câu thơ “nước vẫn nước đôi dòng / chiều vẫn chiều lưỡi hái” có ý nghĩa gì?',
      options: {
        A: 'Cuộc sống êm đềm nơi thôn quê.',
        B: 'Dòng sông bị chia cắt địa lý.',
        C: 'Sự chảy trôi tuần hoàn của thời gian.',
        D: 'Những đổi thay dữ dội của thiên nhiên.'
      },
      answer: 'A', comparison: 'C',
      evidence: ['nước vẫn nước đôi dòng', 'chiều vẫn chiều lưỡi hái', 'hạt phù sa rất quen'],
      why: '“Nước” dễ gợi dòng chảy, “chiều” thuộc về thời gian. Kết cấu hai dòng lặp lại khiến ý “tuần hoàn” nghe hợp lý.',
      pivot: 'Hai dòng lặp cách nói. Cảnh trong hai dòng có trải qua một vòng rồi quay lại không?',
      explanation: 'Thử thay “vẫn” bằng “vẫn như xưa”. Dòng nước và dáng chiều quen thuộc cùng hiện lên trong một buổi chiều. Nhịp song song, đều đặn cùng hình ảnh lưỡi hái gợi nhịp sống đồng quê yên ả. Trong bốn lựa chọn, A gần nhất.',
      limit: 'Nghĩa sát nhất là cảnh quê vẫn thân quen, ít đổi thay. A mở rộng từ cảnh sang nhịp sống. C cần thêm dấu hiệu về một chu kì. Ngay cả khi cảm thấy thời gian trôi, ta vẫn chưa chứng minh được chữ “tuần hoàn”.',
      distractors: {
        B: '“Đôi dòng” mô tả nét của nước sông. Từ đó suy ra sự chia cắt địa lý là đi quá xa.',
        C: 'Từ “vẫn” nghiêng về sự tiếp diễn. Hai câu chưa cho thấy một vòng thời gian lặp lại.',
        D: 'Ý biến động mạnh trái với sắc thái ổn định của hai lần “vẫn”.'
      },
      check: ['So hai ví dụ “chiều nay bến vẫn yên” và “hết đông sang xuân, rồi đông lại về”. Ví dụ nào có chu kì?', 'Ví dụ thứ hai có sự chuyển mùa và trở lại điểm đầu. Ví dụ thứ nhất chỉ xác nhận một trạng thái còn tiếp tục. Đây là phép thử cho chữ “tuần hoàn”.']
    },
    {
      id: 18, passageId: 'tho', level: 'TH', skill: 'Liên tưởng hình ảnh',
      prompt: 'Hình ảnh “trăng non múi bưởi” mang đến cảm nhận gì cho người đọc?',
      options: {
        A: 'Mùi vị ngọt ngào của ngày mùa.',
        B: 'Sự hoài niệm về tuổi thơ.',
        C: 'Sự kết hợp hài hòa giữa thiên nhiên và con người.',
        D: 'Vẻ nhẹ nhàng, êm ả của cảnh thu nơi đồng quê.'
      },
      answer: 'D', comparison: 'A',
      evidence: ['nắng thu đang trải đầy', 'đã trăng non múi bưởi', 'bên cầu con nghé đợi', 'cả chiều thu sang sông.'],
      why: 'Múi bưởi gợi vị ngọt. Những khổ trước có mùa gặt nên ta dễ nối “bưởi” với “vị ngọt ngày mùa”. Liên tưởng ấy khá tự nhiên.',
      pivot: 'Đặt trăng non cạnh múi bưởi. Nét nào của múi bưởi có thể nhìn thấy ngay trên vầng trăng?',
      explanation: 'Cả hai cùng có dáng cong mảnh. Khổ thơ dẫn mắt từ nắng thu đến vầng trăng mới nhú rồi dừng ở con nghé đợi bên cầu. Đường cong dịu và dáng đợi yên làm cảnh chiều thu êm ả. D giải thích được cả hình ảnh lẫn những dòng bao quanh.',
      limit: 'Thơ có thể gợi nhiều giác quan. Ở đây, cách đọc theo vị ngọt cần thêm một tín hiệu chuyển từ nhìn sang nếm. Chỉ riêng tên một loại quả chưa đủ.',
      distractors: {
        A: 'Lấy vị của quả gán cho trăng rồi gắn với ngày mùa là thêm hai bước. Dáng cong có thể đối chiếu trực tiếp hơn.',
        B: 'Bưởi có thể gợi kỉ niệm riêng, nhưng khổ thơ chưa có dấu hiệu hồi tưởng về thời thơ ấu.',
        C: 'Sự gắn bó giữa người và cảnh có ở toàn bài. Riêng hình ảnh đang hỏi nối vầng trăng với múi bưởi, chưa làm nổi bật quan hệ người và thiên nhiên.'
      },
      check: ['Cũng trong bài, “mắt dài như dao cau” có buộc ta nghĩ đến sự nguy hiểm không?', 'Không. Chữ “dài” đã gợi nét hình dáng để so sánh. Tương tự, ở “trăng non múi bưởi”, hãy chọn nét chung phù hợp với cảnh rồi mới suy ra cảm xúc.']
    }
  ];

  const extra = [
    {
      id: 6, passageId: 'nl', level: 'TH', skill: 'Đọc câu hỏi tu từ',
      prompt: 'Khi đặt sự vô cảm trước mất mát bên cạnh việc khóc vì thần tượng, người viết muốn người đọc chú ý điều gì?',
      options: {
        A: 'Khả năng tự kiềm chế của học sinh trước nỗi đau.',
        B: 'Sự chênh lệch đáng suy nghĩ trong cách bộc lộ tình cảm.',
        C: 'Nguyên nhân khiến một buổi biểu diễn trở nên hấp dẫn.',
        D: 'Mức độ phổ biến của hai cách ứng xử trong trường học.'
      },
      answer: 'B', evidence: ['thờ ơ, vô cảm', 'nhưng lại có thể khóc ngất'],
      explanation: '“Nhưng lại” đặt hai phản ứng trái ngược cạnh nhau. Câu hỏi hướng ta vào nghịch lí ấy trước khi tác giả thử lí giải nguyên nhân.',
      distractors: {
        A: '“Vô cảm” diễn tả sự thiếu đồng cảm. Tự kiềm chế đòi hỏi có cảm xúc rồi nén lại.',
        C: 'Buổi biểu diễn chỉ là một vế trong phép đối chiếu.',
        D: 'Tác giả nêu hiện tượng nhưng chưa đo tần suất của từng phản ứng.'
      }
    },
    {
      id: 7, passageId: 'nl', level: 'TH', skill: 'Mức độ khẳng định',
      prompt: 'Cách diễn đạt nào giữ đúng mức độ chắc chắn trong ý kiến của Tiến sĩ Vũ Thu Hương?',
      options: {
        A: 'Bạo lực học đường tăng lên khiến học sinh tìm đến thần tượng lệch lạc.',
        B: 'Việc tôn sùng hành vi sai trái là nguyên nhân chính của bạo lực học đường.',
        C: 'Việc ngưỡng mộ nhân vật trên mạng tất yếu khiến học sinh hành xử bạo lực.',
        D: 'Tôn sùng “giang hồ” mạng có khả năng góp phần làm bạo lực học đường tăng.'
      },
      answer: 'D', evidence: ['có thể là một trong những nguyên nhân khiến bạo lực học đường gia tăng'],
      explanation: '“Có thể” giới hạn độ chắc chắn, “một trong” giới hạn vai trò. D giữ cả hai qua “có khả năng” và “góp phần”.',
      distractors: {
        A: 'A đảo chiều nguyên nhân và hệ quả.',
        B: 'Chữ “chính” tự xếp hạng nguyên nhân.',
        C: '“Tất yếu” biến khả năng thành điều chắc chắn. “Nhân vật trên mạng” cũng rộng hơn đối tượng được bàn.'
      }
    },
    {
      id: 8, passageId: 'nl', level: 'TH', skill: 'Khoanh phạm vi',
      prompt: 'Riêng ở đoạn 3, chi tiết “chạm tay” và “click bấm” làm nổi bật thách thức nào?',
      options: {
        A: 'Trẻ dễ tiếp xúc với cả nội dung chưa kiểm duyệt khi truy cập quá thuận tiện.',
        B: 'Cha mẹ chưa nắm được ảnh hưởng của bạn cùng lớp đến sở thích của con.',
        C: 'Trẻ khó sử dụng thành thạo cả điện thoại lẫn tivi.',
        D: 'Sự tự tin của con khiến cha mẹ không thể trò chuyện cùng con.'
      },
      answer: 'A', evidence: ['một cái “chạm tay”', 'đủ loại hình tốt – xấu', 'thông tin độc hại chưa được kiểm duyệt'],
      explanation: 'Thao tác rất đơn giản dẫn ngay tới nguồn tin tốt lẫn xấu. Câu cuối đoạn nêu rủi ro xuất phát từ nội dung chưa được kiểm duyệt.',
      distractors: {
        B: 'Ảnh hưởng của bạn bè ở đoạn 4. Giới hạn “riêng ở đoạn 3” loại B.',
        C: 'Thao tác được tả là dễ, không có dấu hiệu vụng về.',
        D: 'Đoạn 5 nói đến sự tự tin nhưng không khẳng định cha mẹ mất hẳn khả năng trò chuyện.'
      }
    },
    {
      id: 9, passageId: 'nl', level: 'TH', skill: 'Phân biệt lo ngại và giải pháp',
      prompt: 'Nhận định nào nêu trúng điều tác giả lo ngại ở đầu đoạn kết?',
      options: {
        A: 'Gia đình và nhà trường chưa tổ chức đủ hoạt động thẩm mỹ.',
        B: 'Việc bày tỏ cá tính của thế hệ trẻ tự nó đã là hành vi lệch chuẩn.',
        C: 'Một số bạn trẻ có nguy cơ ứng xử lệch chuẩn khi hâm mộ mù quáng.',
        D: 'Việc có một hình mẫu để ngưỡng mộ khiến người trẻ trở nên cực đoan.'
      },
      answer: 'C', evidence: ['thần tượng đến mê muội, cảm tính', 'hành vi lệch chuẩn của một bộ phận thanh niên'],
      explanation: '“Đến mê muội” giới hạn kiểu hâm mộ. “Một bộ phận” giới hạn nhóm người. C giữ đúng cả hai và diễn đạt điều đáng lo như một nguy cơ.',
      distractors: {
        A: 'Đề xuất cùng giáo dục không chứng minh rằng hoạt động hiện có quá ít.',
        B: 'Thể hiện cái tôi là một đặc điểm được mô tả ở đoạn trước.',
        D: 'D mở rộng sang mọi sự ngưỡng mộ và quả quyết về hệ quả.'
      }
    },
    {
      id: 10, passageId: 'nl', level: 'NB', skill: 'Xác định từ quy chiếu',
      prompt: 'Trong lời Tiến sĩ Phạm Mạnh Hà, “Điều này” dẫn trở lại ý nào ở câu ngay trước?',
      options: {
        A: 'Các bậc phụ huynh chưa kịp hiểu sở thích của con.',
        B: 'Người trẻ lớn lên cùng mạng xã hội và có kĩ năng tiếp cận thông tin bên ngoài.',
        C: 'Người trẻ tự tin thể hiện bản thân và đề cao cái tôi.',
        D: 'Tâm lí tuổi học trò chịu tác động mạnh từ bạn bè.'
      },
      answer: 'B', evidence: ['sinh ra cùng thời với mạng xã hội, có đủ kỹ năng để tiếp cận thế giới mạng, tiếp nhận thông tin từ bên ngoài', 'Điều này khiến'],
      explanation: 'Thay “Điều này” bằng ý B rồi đọc đến động từ “khiến”. Câu vẫn có một nguyên nhân và một kết quả tách bạch.',
      distractors: {
        A: 'Đó là nhận xét tiếp theo về cha mẹ.',
        C: 'C đứng sau “khiến”. Chọn C sẽ dùng kết quả để giải thích chính nó.',
        D: 'Đây là thông tin ở đoạn 4, trước lời vị chuyên gia được hỏi.'
      }
    },
    {
      id: 11, passageId: 'nl', level: 'TH', skill: 'Nguyên nhân trực tiếp',
      prompt: 'Nếu phải gạch một cụm làm căn cứ cho việc cha mẹ khó hiểu con theo Tiến sĩ Phạm Mạnh Hà, nên chọn ý nào?',
      options: {
        A: 'Cha mẹ chưa hiểu đầy đủ về thế hệ con mình.',
        B: 'Thanh thiếu niên muốn tỏ ra khác các thế hệ trước.',
        C: 'Bạn bè tác động tới trào lưu hâm mộ của người trẻ.',
        D: 'Thông tin trên mạng có cả mặt tốt lẫn mặt xấu.'
      },
      answer: 'A', evidence: ['Sự thiếu hụt hiểu biết về thế hệ con em trong xã hội hiện đại khiến phụ huynh khó nắm bắt'],
      explanation: 'Trong cấu trúc “X khiến Y”, tìm đúng Y là việc cha mẹ khó nắm bắt tâm lí của con. Cụm X đứng ngay trước “khiến” chính là A.',
      distractors: {
        B: 'Khác thế hệ trước chưa chứng tỏ cố tình muốn khác.',
        C: 'C giải thích việc khó kiểm soát trào lưu ở đoạn 4. Đề hỏi riêng lời chuyên gia ở đoạn 5.',
        D: 'D nêu bối cảnh công nghệ ở đoạn 3.'
      }
    },
    {
      id: 15, passageId: 'tho', level: 'NB', skill: 'Dấu hiệu tu từ',
      prompt: 'Ở “hạt phù sa rất quen / sao mà như cổ tích”, cách đọc nào giải thích được cả “rất quen” lẫn “như cổ tích”?',
      options: {
        A: 'Lời kể chuyển từ hiện tại về một thời xa xưa.',
        B: 'Hạt phù sa được trao khả năng trò chuyện với con người.',
        C: 'Phép so sánh gợi vẻ kì diệu trong một điều bình dị.',
        D: 'Hai hình ảnh đối lập bác bỏ cảm giác thân thuộc ban đầu.'
      },
      answer: 'C', evidence: ['hạt phù sa rất quen', 'sao mà như cổ tích'],
      explanation: '“Như” nối hạt phù sa với thế giới cổ tích. Tiếng ngạc nhiên “sao mà” cho thấy người nói tìm thấy điều kì diệu trong chính cái quen.',
      distractors: {
        A: '“Cổ tích” được dùng để so sánh, chưa có sự kiện hồi tưởng.',
        B: 'Chính dòng sông ở khổ trước mới “muốn nói”.',
        D: 'Vẻ kì diệu và sự quen thuộc cùng tồn tại.'
      }
    },
    {
      id: 16, passageId: 'tho', level: 'TH', skill: 'Nét chung của hình ảnh',
      prompt: 'Trong “mắt dài như dao cau”, chi tiết nào được chính lời thơ chỉ ra làm điểm so sánh?',
      options: {
        A: 'Vẻ lạnh lùng của người cầm dao.',
        B: 'Độ sắc có thể làm người khác bị thương.',
        C: 'Ánh kim phản chiếu trên mặt nước.',
        D: 'Đường nét dài của đôi mắt được gợi bằng dáng dao cau.'
      },
      answer: 'D', evidence: ['mấy cô coi máy nước', 'mắt dài như dao cau'],
      explanation: 'Chữ “dài” nằm ngay trước “như”, cho biết nét hình dáng được chọn. Chỉ chuyển nét phù hợp ấy từ dao cau sang mắt người.',
      distractors: {
        A: 'Chưa có người cầm dao hay hành vi lạnh lùng nào trong cảnh.',
        B: 'Đây là công dụng có thể liên tưởng ở con dao, quá xa nét tả đôi mắt.',
        C: 'C tự thêm ánh kim và sự phản chiếu.'
      }
    },
    {
      id: 17, passageId: 'tho', level: 'TH', skill: 'Đọc hai dòng liền nhau',
      prompt: 'Đọc liền “nắng thu đang trải đầy / đã trăng non múi bưởi”. Cặp từ “đang” và “đã” gợi cảm giác nào rõ nhất?',
      options: {
        A: 'Nắng đã tắt hẳn từ lâu trước lúc trăng lên.',
        B: 'Nắng vẫn trải ra mà trăng non đã kịp hiện lên trong mắt người ngắm.',
        C: 'Cảnh nắng và cảnh trăng thuộc về hai mùa thu khác nhau.',
        D: 'Vầng trăng lặp lại hành trình qua nhiều đêm liên tiếp.'
      },
      answer: 'B', evidence: ['nắng thu đang trải đầy', 'đã trăng non múi bưởi'],
      explanation: '“Đang” giữ lại ánh nắng trong khoảnh khắc hiện tại. “Đã” gợi chút bất ngờ khi trăng non xuất hiện. Hai nét cảnh gần nhau làm rõ bước chuyển của chiều thu.',
      distractors: {
        A: '“Tắt hẳn từ lâu” trái với “đang trải đầy”.',
        C: 'Không có mốc chia hai mùa.',
        D: 'Hai dòng gợi một thời khắc chuyển tiếp, chưa có vòng lặp qua nhiều đêm.'
      }
    },
    {
      id: 19, passageId: 'tho', level: 'NB', skill: 'Không gian nghệ thuật',
      prompt: 'Nhóm chi tiết nào cùng có mặt trong đoạn trích và giúp nhận ra một vùng quê ven sông?',
      options: {
        A: 'Sông Thương, cánh buồm, mùa gặt, con nghé bên cầu.',
        B: 'Sông Thương, bến phà, hàng tre, tiếng sáo diều.',
        C: 'Hoa quan họ, sân đình, người hát đối, phiên chợ.',
        D: 'Trăng non, vườn bưởi, cánh cò, con đò ngang.'
      },
      answer: 'A', evidence: ['nở tím bên sông Thương', 'cánh buồm đang hát lên', 'dâng cho mùa sắp gặt', 'bên cầu con nghé đợi'],
      explanation: 'Có thể chỉ từng chi tiết A trong bài. Tên sông và cánh buồm gợi dòng nước. Mùa gặt và con nghé đưa người đọc về không gian làng quê.',
      distractors: {
        B: 'Bến phà, hàng tre, sáo diều đều là những hình ảnh quen của làng quê nhưng không có trong đoạn.',
        C: '“Quan họ” chưa đủ để dựng lên cả cảnh hát đối và phiên chợ.',
        D: '“Múi bưởi” tả dáng trăng. Đoạn thơ chưa tả một vườn bưởi thực.'
      }
    },
    {
      id: 20, passageId: 'tho', level: 'TH', skill: 'Khái quát toàn bài',
      prompt: 'Cách đọc nào bao quát được cả bức tranh chiều thu, niềm vui mùa màng và tiếng gọi “ôi con sông”?',
      options: {
        A: 'Nỗi ân hận của người về quê quá muộn.',
        B: 'Niềm vui riêng trước vẻ đẹp của những cô gái lao động.',
        C: 'Lời giải thích quá trình phù sa bồi đắp đồng ruộng.',
        D: 'Tình yêu quê hương qua vẻ đẹp sông Thương và sức sống của vùng quê trong chiều thu.'
      },
      answer: 'D', evidence: ['đất quê mình thịnh vượng', 'ôi con sông màu biếc', 'cả chiều thu sang sông.'],
      explanation: 'D bao quát được cảnh sông, sức sống mùa màng và tiếng lòng của người nói. Với câu chủ đề, hãy thử phương án trên cả đoạn đầu, giữa và cuối.',
      distractors: {
        A: '“Chưa về tới ngõ” diễn tả hành trình và sự lưu luyến, chưa đủ để kết luận ân hận.',
        B: 'Hai dòng tả các cô gái chỉ là một chi tiết trong bức tranh lớn.',
        C: 'Phù sa xuất hiện trong cảm giác kì diệu, thân quen. C bỏ mất tiếng nói cảm xúc.'
      }
    }
  ];

  window.HSCA_READING_LOGIC = {
    passages, cases, extra,
    references: [
      ['Đề luyện đối chiếu · SPHCM Văn đề 4', 'https://www.scribd.com/document/936441803/SPHCM-V%C4%82N-%C4%90%E1%BB%80-4'],
      ['Cách xác định chủ thể trữ tình', 'https://loigiaihay.com/cach-xac-dinh-chu-the-tru-tinh-trong-tho-li-thuyet-va-bai-tap-a188199.html']
    ]
  };
})();
