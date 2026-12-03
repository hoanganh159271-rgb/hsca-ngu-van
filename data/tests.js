// Ngân hàng đề luyện thi Đánh giá năng lực chuyên biệt môn Ngữ văn - ĐH Sư phạm TP.HCM (HSCA - HCMUE)
// Để thêm Đề 02, Đề 03..., chỉ cần thêm một phần tử mới vào mảng window.HSCA_TESTS theo đúng cấu trúc bên dưới.

window.HSCA_TESTS = [
  {
    id: "hsca-2025-minh-hoa",
    code: "Đề 01",
    title: "Đề minh họa ĐGNL Chuyên biệt HSCA 2025 – Phần I: Đọc hiểu (20 câu)",
    subtitle: "Đề thi Đánh giá năng lực chuyên biệt môn Ngữ văn – ĐH Sư phạm TP.HCM (HCMUE)",
    defaultMinutes: 30,
    timeOptions: [25, 30, 45, 0], // 0 = Không giới hạn
    totalQuestions: 20,
    passages: [
      {
        id: "nl1",
        label: "Ngữ liệu 1",
        shortLabel: "Ngữ liệu 1 (Câu 1–5)",
        category: "Văn bản thông tin",
        questionRange: [1, 5],
        instruction: "Thí sinh đọc văn bản và lựa chọn một phương án đúng theo yêu cầu từ câu 1 đến câu 5.",
        title: null,
        blocks: [
          {
            type: "paragraph",
            text: "Bắt nguồn từ cao nguyên Tây Tạng - Thanh Hải và chảy qua sáu quốc gia, sông Mekong vốn có cơ chế tự điều hòa để nuôi dưỡng mọi sinh vật và duy trì các hệ sinh thái trong mùa hạn lẫn mùa mưa. Khi con sông vĩ đại này hoạt động bình thường, nước ngọt sẽ dồi dào vào mùa mưa, chảy từ thượng nguồn ra biển cả, nhưng trước đó không quên ban tặng phù sa bổ dưỡng cho Đồng bằng sông Cửu Long. Trong mùa khô, lượng nước vẫn còn trong các hồ lớn, như Biển Hồ của Campuchia, sẽ chảy từ từ về đồng bằng, tiếp tục cuốn trôi nước biển dù không có giọt mưa nào. Nhưng, ngày càng có nhiều những năm \"khó sống\"! Gần nhất là mùa khô lịch sử năm 2019-2020: bắt đầu sớm hơn so với mùa khô của những năm trước, thời gian hạn mặn kéo dài gấp đôi so với mùa khô năm 2016, theo ghi nhận của Tổng cục Thủy lợi."
          },
          {
            type: "paragraph",
            text: "Biến đổi khí hậu làm cho mưa nắng trở nên bất thường nhưng đồng thời, xâm nhập mặn còn liên quan đến nhiều yếu tố \"nhân tai\". Đơn cử là chuyện nước từ thượng nguồn đổ về, nếu lưu lượng càng giảm, nước mặn sẽ càng tiến sâu vào đất liền. Bức tranh nguyên nhân và hậu quả được tóm lược như hình sau:"
          },
          {
            type: "figure",
            src: "assets/images/hsca-2025-dbscl.svg",
            alt: "Sơ đồ nguyên nhân và hậu quả của sụt lún và xâm nhập mặn tại Đồng bằng sông Cửu Long (Philip S.J. Minderhoud, 2019)",
            caption: "Philip S.J. Minderhoud, Sụt lún đồng bằng: Hiện trạng lún và dự báo tương lai ở vùng Đồng bằng sông Cửu Long, Việt Nam, 2019"
          },
          {
            type: "paragraph",
            text: "Năm 2020, nông dân trồng lúa ở các tỉnh bị xâm nhập mặn đã bị mất ít nhất 30% sản lượng thu hoạch do thiếu nước ngọt. Sau thảm họa này, nhiều nông dân đã chuyển sang mô hình luân canh tôm - lúa. Bên cạnh yếu tố thị trường, nghiên cứu còn chỉ ra rằng: nước mặn trong vuông tôm sau mùa khô không thể bị nước ngọt \"làm sạch\" hoàn toàn. Nó tích lũy qua nhiều năm, thậm chí còn tăng nhanh do lượng mưa suy giảm. Do đó, trớ trêu thay, có thể nói rằng mô hình tôm - lúa đang dẫn đến một số vấn đề môi trường khác, cuối cùng tăng thêm thách thức cho người nông dân."
          },
          {
            type: "paragraph",
            text: "Trong tương lai, nếu xâm nhập mặn trở nên trầm trọng hơn - do mực nước biển dâng cao và hoạt động gây sụt lún mặt đất của con người, độ mặn có thể sẽ vượt quá khả năng chịu đựng của loài tôm chăng? Chúng ta có thể cố gắng hết sức để thích ứng với hạn mặn, nhưng việc giải quyết tận gốc rễ của vấn đề mới giúp ta tránh được các biểu đồ và số liệu tồi tệ hơn."
          }
        ],
        source: "(LÊ MY, Nước mặn ở Đồng bằng sông Cửu Long: xưa, nay và mai, Tuổi trẻ Online, Link: tuoitre.vn)"
      },
      {
        id: "nl2",
        label: "Ngữ liệu 2",
        shortLabel: "Ngữ liệu 2 (Câu 6–12)",
        category: "Văn bản nghị luận xã hội",
        questionRange: [6, 12],
        instruction: "Thí sinh đọc văn bản và lựa chọn một phương án đúng theo yêu cầu từ câu 6 đến câu 12.",
        title: null,
        blocks: [
          {
            type: "paragraph",
            text: "Có ba loại kỹ năng quan trọng trong thế kỷ tới mà nhà trường phải chuẩn bị cho thế hệ trẻ hôm nay: tạo ra giá trị mới; điều hòa căng thẳng và mâu thuẫn; và cuối cùng là làm việc với tinh thần trách nhiệm."
          },
          {
            type: "paragraph",
            text: "Tạo ra giá trị mới đòi hỏi con người tư duy sáng tạo để phát triển những sản phẩm, dịch vụ, nghề nghiệp, phương pháp, mô hình và cả cách sống mới. Để có thể làm việc được với những người có nền tảng kiến thức, văn hóa và quan điểm khác mình, ta cần đầu óc rộng mở, khả năng chấp nhận sự khác biệt, kỹ năng học tập không ngừng và thích nghi với những bối cảnh mới."
          },
          {
            type: "paragraph",
            text: "Trong một thế giới mà sự bất bình đẳng đang đe dọa sự tồn vong của mọi xã hội, khả năng điều hòa những mâu thuẫn và đòi hỏi đa dạng giữa những nhóm có quan điểm và lợi ích khác nhau sẽ trở nên vô cùng quan trọng. Mọi vấn đề hay giải pháp đều hàm chứa cả những khía cạnh được và mất, vì thế rất nhiều quyết định phải dựa trên cơ sở chấp nhận đánh đổi. Hiểu mối tương quan, tác động qua lại giữa những ý tưởng hay logic trái ngược, cân nhắc cả những quan điểm ngắn hạn và dài hạn, sẽ là đòi hỏi của những năm tháng sắp tới để con người không đi đến chỗ diệt vong."
          },
          {
            type: "paragraph",
            text: "Cuối cùng là khả năng chịu trách nhiệm. Xã hội càng phức tạp thì càng khó vận hành nếu chỉ với các quy định của pháp luật, vì không thể quy định hết được những gì mà mỗi cá nhân được phép hay không được phép làm. Giáo dục cần chuẩn bị cho người học tinh thần trách nhiệm, theo nghĩa có khả năng cân nhắc trước hậu quả của mỗi việc mình làm với người khác, có thể dự đoán rủi ro hay lợi ích mà hành động đó mang lại cho xã hội, chứ không chỉ cho bản thân và hành động phù hợp với lợi ích chung của xã hội. Đằng sau cách xử sự có trách nhiệm với xã hội, mỗi chúng ta còn cần nhận thức sâu sắc về sự gắn bó giữa lợi ích và an toàn của cá nhân với xã hội. Sự trưởng thành về mặt đạo đức, trí tuệ và cảm xúc đòi hỏi chúng ta tự vấn mọi hành động của mình dưới lăng kính các chuẩn mực xã hội, giá trị, ý nghĩa và giới hạn. Đó chính là những thứ đã khiến chúng ta trở thành người và phân biệt chúng ta với máy móc hay trí thông minh nhân tạo. Nó là tiền đề để mỗi cá nhân đạt được năng lực tự điều chỉnh, tự kiểm soát và thích nghi. Nó trở nên quan trọng hơn bao giờ hết trong một thế giới mà mức độ tương thuộc ngày càng cao và khả năng tàn phá của con người là ngoài sức tưởng tượng."
          }
        ],
        source: "(PHẠM THỊ LY, Giáo dục và kỹ năng trong nền kinh tế số, Tuổi trẻ Cuối tuần, Link: cuoituan.tuoitre.vn)"
      },
      {
        id: "nl3",
        label: "Ngữ liệu 3",
        shortLabel: "Ngữ liệu 3 (Câu 13–20)",
        category: "Văn bản nghệ thuật - Thơ",
        questionRange: [13, 20],
        instruction: "Thí sinh đọc văn bản và lựa chọn một phương án đúng theo yêu cầu từ câu 13 đến câu 20.",
        title: "VÀO MẶT TRẬN LÚC MÙA VE ĐANG KÊU",
        blocks: [
          {
            type: "stanza",
            lines: [
              "Vào mặt trận lúc mùa ve đang kêu",
              "Dẫu hòn bi lăn hết vòng tuổi nhỏ",
              "Trong những ba lô kia ai dám bảo là không có",
              "Một hai ba giọng hát chú ve kim?"
            ]
          },
          {
            type: "stanza",
            lines: [
              "Vào mặt trận lúc giọng ve đang lên",
              "Hay tiếng gọi - lên đỉnh cao đánh giặc",
              "Đây mùa hạ lòng tôi sung sướng nhất",
              "Bao điểm chốt anh hùng, tôi nổ súng cùng ai."
            ]
          },
          {
            type: "stanza",
            lines: [
              "Vào mặt trận lúc giọng ve rất dài",
              "Như sông suối, như đoàn quân vô tận",
              "Da diết tiếng ve ngân chẳng tắt",
              "Tiếng ve bay theo chân bước trùng trùng."
            ]
          },
          {
            type: "stanza",
            lines: [
              "Vào mặt trận lúc giọng ve đang rung",
              "Chúng tôi sống tháng năm xao động lắm",
              "Truy kích địch có rất nhiều đêm trắng",
              "Nhiều đêm trong, tâm hồn cùng thức bên nhau."
            ]
          },
          {
            type: "stanza",
            lines: [
              "Ra mặt trận lúc giọng ve kêu mau",
              "Là khẩu lệnh khẩn trương vào trận cuối",
              "Những báng súng trong tay đều nóng hổi",
              "Những tim người đập theo tiếng ve kêu..."
            ]
          },
          {
            type: "stanza",
            lines: [
              "Mùa khô ơi mùa khô thân yêu",
              "Dẫu hòn bi lăn hết vòng tuổi nhỏ",
              "Nhưng trong những ba lô kia, ai bảo là không có",
              "Một hai ba giọng hát chú ve kim?"
            ]
          }
        ],
        source: "(HOÀNG NHUẬN CẦM, Vào mặt trận lúc mùa ve đang kêu, in trong Xúc xắc mùa thu, Hò hẹn mãi cuối cùng em cũng đến, NXB Hội Nhà văn, 2015, tr.171-173)"
      }
    ],
    questions: [
      {
        id: 1,
        passageId: "nl1",
        prompt: "Theo nội dung văn bản trên, sông Mekong bắt nguồn từ đâu?",
        options: {
          A: "Thái Lan.",
          B: "Biển Hồ của Campuchia.",
          C: "Cao nguyên Tây Tạng - Thanh Hải.",
          D: "Thượng Lào."
        },
        answer: "C",
        explanation: "Văn bản nêu trực tiếp sông Mekong bắt nguồn từ cao nguyên Tây Tạng - Thanh Hải."
      },
      {
        id: 2,
        passageId: "nl1",
        prompt: "Tác giả đã chỉ ra nguyên nhân thiên tai nào dưới đây là nguyên nhân gây ra hiện tượng xâm nhập mặn ở Đồng bằng sông Cửu Long?",
        options: {
          A: "Biến đổi khí hậu.",
          B: "Nước mặn lấn sâu vào đất liền.",
          C: "Xây thủy điện ở thượng nguồn.",
          D: "Thay đổi mục đích sử dụng đất."
        },
        answer: "A",
        explanation: "Trong văn bản, biến đổi khí hậu được nêu như nguyên nhân thuộc thiên tai; các yếu tố còn lại hoặc là hệ quả, hoặc nghiêng về nhân tai."
      },
      {
        id: 3,
        passageId: "nl1",
        prompt: "Theo văn bản trên, việc chuyển đổi từ mô hình trồng lúa sang mô hình luân canh tôm - lúa ở vùng bị xâm nhập mặn có thể dẫn đến hệ quả gì?",
        options: {
          A: "Tăng sản lượng lúa hằng năm.",
          B: "Tăng cơ hội làm giàu cho nông dân.",
          C: "Đáp ứng yêu cầu phát triển bền vững.",
          D: "Tăng thách thức cho người nông dân."
        },
        answer: "D",
        explanation: "Đoạn văn kết luận mô hình tôm - lúa có thể tạo thêm vấn đề môi trường và tăng thách thức cho người nông dân."
      },
      {
        id: 4,
        passageId: "nl1",
        prompt: "Hình minh họa trong văn bản trên có tác dụng gì?",
        options: {
          A: "Tóm tắt những nội dung chính được trình bày trong văn bản.",
          B: "Tóm tắt những nguyên nhân dẫn đến hiện tượng xâm nhập mặn.",
          C: "Phân tích chi tiết những biểu hiện của hiện tượng xâm nhập mặn.",
          D: "Bổ sung thông tin về hậu quả của hiện tượng xâm nhập mặn."
        },
        answer: "A",
        explanation: "Hình vừa khái quát nguyên nhân vừa thể hiện hệ quả, nên tác dụng bao quát nhất là tóm tắt nội dung chính của văn bản."
      },
      {
        id: 5,
        passageId: "nl1",
        prompt: "Thông điệp chính của văn bản trên là gì?",
        options: {
          A: "Cung cấp thông tin về địa hình của Đồng bằng sông Cửu Long.",
          B: "Thể hiện nỗi lo về sự suy giảm sản lượng lúa do xâm nhập mặn.",
          C: "Đề xuất việc tìm kiếm giải pháp cho hiện tượng xâm nhập mặn.",
          D: "Cảnh báo những nguy cơ dẫn đến hiện tượng biến đổi khí hậu."
        },
        answer: "C",
        explanation: "Câu kết nhấn mạnh cần giải quyết tận gốc vấn đề, hướng người đọc tới việc tìm kiếm giải pháp cho xâm nhập mặn."
      },
      {
        id: 6,
        passageId: "nl2",
        prompt: "Dòng nào dưới đây nêu đúng một trong những biểu hiện của kỹ năng điều hòa căng thẳng và mâu thuẫn trong văn bản trên?",
        options: {
          A: "Có ý tưởng tạo ra những giá trị mới.",
          B: "Có khả năng chấp nhận sự khác biệt.",
          C: "Biết nhận ra và khắc phục sai lầm.",
          D: "Có khả năng chịu trách nhiệm."
        },
        answer: "B",
        explanation: "Điều hòa căng thẳng và mâu thuẫn gắn với sự rộng mở, chấp nhận khác biệt và cân nhắc các quan điểm khác nhau."
      },
      {
        id: 7,
        passageId: "nl2",
        prompt: "Theo văn bản trên, điều kiện chính để tạo ra giá trị mới là gì?",
        options: {
          A: "Phải chăm chỉ lao động và học tập.",
          B: "Phải thích nghi được với hoàn cảnh.",
          C: "Phải có tư duy sáng tạo.",
          D: "Phải có quan điểm nhất quán."
        },
        answer: "C",
        explanation: "Văn bản viết rõ: tạo ra giá trị mới đòi hỏi con người tư duy sáng tạo."
      },
      {
        id: 8,
        passageId: "nl2",
        prompt: "Luận đề của văn bản trên là gì?",
        options: {
          A: "Những thách thức của giáo dục trong thời đại mới.",
          B: "Những lưu ý về cách giáo dục học sinh trong thế kỷ mới.",
          C: "Những nguyện vọng của học sinh trong thời gian tới.",
          D: "Những kỹ năng cần trang bị cho học sinh trong thế kỷ mới."
        },
        answer: "D",
        explanation: "Ngay mở đầu, văn bản nêu ba loại kỹ năng quan trọng nhà trường cần chuẩn bị cho thế hệ trẻ."
      },
      {
        id: 9,
        passageId: "nl2",
        prompt: "Dòng nào dưới đây nêu đúng cách sắp xếp, trình bày luận đề và các luận điểm trong văn bản?",
        options: {
          A: "Nêu luận đề, sau đó triển khai thành các luận điểm cụ thể.",
          B: "Từ các luận điểm cụ thể, khái quát, tổng hợp thành luận đề.",
          C: "Từ luận đề triển khai thành các luận điểm, sau đó tổng hợp, mở rộng các luận điểm.",
          D: "Các luận điểm được trình bày tương đối độc lập và hướng đến luận đề ẩn."
        },
        answer: "A",
        explanation: "Văn bản nêu luận đề ở đoạn đầu rồi lần lượt triển khai ba luận điểm tương ứng với ba kỹ năng."
      },
      {
        id: 10,
        passageId: "nl2",
        prompt: "Theo văn bản trên, vì sao nhà trường phải trang bị cho thế hệ trẻ kỹ năng điều hòa căng thẳng và mâu thuẫn?",
        options: {
          A: "Thế giới đang phát triển theo xu hướng toàn cầu hóa.",
          B: "Nhà trường hiện nay chưa chú trọng trang bị kỹ năng mềm.",
          C: "Con người hiện đại thiếu khả năng chịu trách nhiệm.",
          D: "Thế giới hiện đại vừa có sự mâu thuẫn vừa tương thuộc lẫn nhau."
        },
        answer: "D",
        explanation: "Đoạn văn nhấn mạnh bất bình đẳng, xung đột lợi ích, sự đánh đổi và mức độ tương thuộc ngày càng cao."
      },
      {
        id: 11,
        passageId: "nl2",
        prompt: "Dòng nào dưới đây KHÔNG thể hiện hàm ý của câu: \"Xã hội càng phức tạp thì càng khó vận hành nếu chỉ với các quy định của pháp luật, vì không thể quy định hết được những gì mà mỗi cá nhân được phép hay không được phép làm\"?",
        options: {
          A: "Mỗi cá nhân phải có ý thức tìm hiểu, nghiên cứu pháp luật.",
          B: "Mỗi cá nhân đều phải sống theo hiến pháp và pháp luật.",
          C: "Mỗi cá nhân phải ý thức được trách nhiệm trước mỗi việc làm.",
          D: "Mỗi cá nhân phải dự đoán được ảnh hưởng của việc mình làm."
        },
        answer: "A",
        explanation: "Câu văn nhấn mạnh giới hạn của quy định pháp luật và nhu cầu tự chịu trách nhiệm, không trực tiếp hướng tới việc nghiên cứu pháp luật."
      },
      {
        id: 12,
        passageId: "nl2",
        prompt: "Dòng nào dưới đây thể hiện mục đích viết của văn bản trên?",
        options: {
          A: "Làm rõ mối quan hệ giữa các kỹ năng quan trọng của thế kỷ mới.",
          B: "Đề xuất một triết lý giáo dục cho nhà trường trong thế kỷ mới.",
          C: "Cảnh báo về sự xung đột giữa các ý tưởng, giữa các nền văn hóa.",
          D: "Đề xuất biện pháp giải quyết các vấn đề cấp bách trong xã hội."
        },
        answer: "B",
        explanation: "Toàn văn hướng đến quan niệm giáo dục cần chuẩn bị cho học sinh các năng lực cốt lõi của thế kỷ mới."
      },
      {
        id: 13,
        passageId: "nl3",
        prompt: "Chủ thể trữ tình của bài thơ là ai?",
        options: {
          A: "Người lính trẻ.",
          B: "Đồng đội của người lính.",
          C: "Hòn bi lăn.",
          D: "Chú ve kim."
        },
        answer: "A",
        explanation: "Các đại từ và hình ảnh \"chúng tôi\", \"tôi\", \"vào mặt trận\" cho thấy tiếng nói trữ tình thuộc về người lính trẻ."
      },
      {
        id: 14,
        passageId: "nl3",
        prompt: "Cụm từ nào dưới đây được lặp lại nhiều nhất trong bài thơ?",
        options: {
          A: "Điểm chốt anh hùng.",
          B: "Báng súng.",
          C: "Giọng ve.",
          D: "Ba lô."
        },
        answer: "C",
        explanation: "Cụm từ \"giọng ve\" được nhắc lại nhiều lần và trở thành trục cảm xúc của bài thơ."
      },
      {
        id: 15,
        passageId: "nl3",
        prompt: "Hiện tượng phá vỡ quy tắc ngôn ngữ thông thường nào được sử dụng trong dòng thơ \"Da diết tiếng ve ngân chẳng tắt\"?",
        options: {
          A: "Sử dụng hình thức đảo ngữ.",
          B: "Tạo kết hợp từ trái logic.",
          C: "Cung cấp nét nghĩa mới cho từ.",
          D: "Bổ sung chức năng mới cho dấu câu."
        },
        answer: "A",
        explanation: "Trật tự thông thường có thể là \"tiếng ve ngân da diết\"; dòng thơ đảo vị trí tính từ để nhấn mạnh sắc thái cảm xúc."
      },
      {
        id: 16,
        passageId: "nl3",
        prompt: "Cụm từ \"tháng năm xao động\" trong dòng thơ \"Chúng tôi sống tháng năm xao động lắm\" có ý nghĩa gì?",
        options: {
          A: "Chỉ khoảng thời gian tuổi thơ trong ký ức của chủ thể trữ tình.",
          B: "Chỉ khoảng thời gian đầy biến động của lịch sử đất nước.",
          C: "Chỉ khoảng thời gian tươi đẹp, nhiều hoài bão của tuổi trẻ.",
          D: "Chỉ khoảng thời gian đáng nhớ nhất trên con đường hành quân."
        },
        answer: "B",
        explanation: "Cụm từ đặt trong bối cảnh mặt trận, truy kích địch, nhiều đêm trắng nên gợi thời đoạn lịch sử nhiều biến động."
      },
      {
        id: 17,
        passageId: "nl3",
        prompt: "Hình ảnh \"hòn bi lăn\" trong bài thơ có ý nghĩa gì?",
        options: {
          A: "Kỷ niệm tuổi thơ của người lính.",
          B: "Ký ức chiến tranh của người lính.",
          C: "Ước mơ thanh bình của người lính.",
          D: "Ý chí quyết tâm của người lính."
        },
        answer: "A",
        explanation: "Hòn bi là trò chơi tuổi nhỏ, gợi phần ký ức trẻ thơ vẫn còn trong tâm hồn người lính."
      },
      {
        id: 18,
        passageId: "nl3",
        prompt: "Tác dụng của câu hỏi tu từ trong những dòng thơ dưới đây là gì?",
        quote: [
          "Nhưng trong những ba lô kia, ai bảo là không có",
          "Một hai ba giọng hát chú ve kim?"
        ],
        options: {
          A: "Thể hiện sự tiếc nuối kỷ niệm tuổi thơ.",
          B: "Thể hiện sự gắn bó với đồng đội.",
          C: "Thể hiện sự trân trọng kỷ niệm tuổi thơ.",
          D: "Thể hiện sự hồi tưởng về ký ức đời lính."
        },
        answer: "C",
        explanation: "Câu hỏi tu từ khẳng định kỷ niệm tuổi thơ vẫn hiện diện và được trân trọng trong hành trang người lính."
      },
      {
        id: 19,
        passageId: "nl3",
        prompt: "Vai trò của chi tiết \"giọng ve\" trong việc thể hiện mạch cảm xúc của bài thơ là gì?",
        options: {
          A: "Là duyên cớ khơi gợi mạch cảm xúc của bài thơ.",
          B: "Tạo bước ngoặt trong mạch cảm xúc của bài thơ.",
          C: "Tạo sự thống nhất cho mạch cảm xúc của bài thơ.",
          D: "Tạo sự mơ hồ cho mạch cảm xúc của bài thơ."
        },
        answer: "C",
        explanation: "\"Giọng ve\" lặp lại xuyên suốt, nối ký ức tuổi thơ với trải nghiệm chiến trường, tạo sự thống nhất cho mạch cảm xúc."
      },
      {
        id: 20,
        passageId: "nl3",
        prompt: "Chủ đề chính của bài thơ là gì?",
        options: {
          A: "Sự gắn bó của người lính với quê hương.",
          B: "Vẻ đẹp tâm hồn của người lính.",
          C: "Ký ức tuổi thơ thanh bình của người lính.",
          D: "Tinh thần dũng cảm của người lính."
        },
        answer: "B",
        explanation: "Bài thơ làm nổi bật tâm hồn người lính trẻ: giàu ký ức tuổi thơ, say mê chiến đấu, trong trẻo và thiết tha."
      }
    ],
    essays: [
      {
        id: "essay-1",
        label: "Câu 1",
        typeLabel: "Nghị luận văn học",
        targetRange: [200, 250],
        prompt: "Viết đoạn văn (khoảng 200 - 250 chữ) phân tích những trạng thái cảm xúc của chủ thể trữ tình trong bài thơ Vào mặt trận lúc mùa ve đang kêu (Hoàng Nhuận Cầm).",
        guidelines: [
          "Xác định trọng tâm: phân tích các trạng thái cảm xúc của chủ thể trữ tình trong bài thơ.",
          "Làm rõ niềm háo hức, tự hào khi vào mặt trận; cảm giác sung sướng trước mùa hạ chiến đấu và các điểm chốt anh hùng.",
          "Chỉ ra sự xao động, căng thẳng của đời lính qua những đêm truy kích, những bước chân trùng trùng và khẩu lệnh khẩn trương.",
          "Nhấn mạnh phần tâm hồn trong trẻo, giàu ký ức tuổi thơ qua hình ảnh hòn bi, chú ve kim và câu hỏi tu từ.",
          "Khái quát nghệ thuật: điệp cấu trúc, hình ảnh giọng ve, nhịp thơ linh hoạt, giọng điệu trẻ trung mà tha thiết."
        ],
        rubric: [
          "Xác định vấn đề nghị luận (1.0 điểm): Xác định đúng, trúng vấn đề nghị luận ngay từ đầu đoạn.",
          "Cấu trúc (1.0 điểm): Đảm bảo đúng hình thức đoạn văn; có sự kết hợp mạch lạc giữa câu chủ đề và các câu triển khai.",
          "Ý kiến/quan điểm (2.5 điểm): Quan điểm rõ ràng, trực diện, thể hiện được tư duy độc lập và chiều sâu của người viết.",
          "Lí lẽ (2.0 điểm): Lập luận chặt chẽ, sắc sảo, có tính thuyết phục cao, giải quyết triệt để vấn đề.",
          "Bằng chứng (1.0 điểm): Dẫn chứng tiêu biểu, xác thực, mới mẻ và được phân tích kỹ để làm sáng tỏ lí lẽ.",
          "Diễn đạt (2.0 điểm): Ngôn ngữ trong sáng, hành văn lưu loát, không mắc lỗi dùng từ, đặt câu.",
          "Sáng tạo và chính tả (0.5 điểm): Có cách nhìn mới, giọng điệu riêng; đảm bảo quy tắc chính tả, ngữ pháp."
        ]
      },
      {
        id: "essay-2",
        label: "Câu 2",
        typeLabel: "Nghị luận xã hội",
        targetRange: [550, 650],
        prompt: "Viết bài luận (khoảng 600 chữ) bày tỏ ý kiến của anh/ chị về việc tự khẳng định bản thân của giới trẻ hiện nay.",
        guidelines: [
          "Giải thích: tự khẳng định bản thân là ý thức nhận diện giá trị riêng, dám theo đuổi mục tiêu và tạo dấu ấn bằng năng lực, nhân cách, trách nhiệm.",
          "Khẳng định ý nghĩa tích cực: giúp người trẻ chủ động học tập, rèn kỹ năng, vượt qua mặc cảm, đóng góp cho cộng đồng.",
          "Phân tích biểu hiện đúng đắn: biết đặt mục tiêu, kiên trì hành động, tôn trọng khác biệt, cạnh tranh lành mạnh, chịu trách nhiệm với lựa chọn của mình.",
          "Phê phán biểu hiện lệch lạc: tự đề cao quá mức, chạy theo hình ảnh bề nổi, bất chấp chuẩn mực để được chú ý.",
          "Bài học: tự khẳng định phải đi cùng tự hiểu mình, học hỏi liên tục, khiêm tốn, kỷ luật và ý thức phụng sự xã hội."
        ],
        rubric: [
          "Vấn đề nghị luận (1.0 điểm): Xác định đúng vấn đề, dẫn dắt lôi cuốn ở mở bài và tổng kết sâu sắc ở kết bài.",
          "Cấu trúc bài văn (1.0 điểm): Đầy đủ 3 phần: mở bài, thân bài, kết bài; bố cục cân đối.",
          "Luận điểm - chất lượng (1.0 điểm): Hệ thống luận điểm đúng, đủ, có sự tìm tòi và chiều sâu tư duy.",
          "Luận điểm - sắp xếp (1.0 điểm): Các luận điểm được sắp xếp theo logic hợp lý, có sự kế thừa và phát triển ý.",
          "Lí lẽ (1.0 điểm): Lí lẽ sắc bén, đa chiều, có sự phản biện để bảo vệ quan điểm.",
          "Bằng chứng (1.0 điểm): Dẫn chứng phong phú, có tính thời sự hoặc điển hình, được lồng ghép tự nhiên.",
          "Thao tác lập luận (1.0 điểm): Vận dụng nhuần nhuyễn các thao tác: giải thích, phân tích, chứng minh, bác bỏ, so sánh.",
          "Chính tả và dùng từ (1.0 điểm): Sử dụng từ ngữ đắt, giàu hình ảnh/biểu cảm; không lỗi chính tả.",
          "Viết câu và liên kết (1.0 điểm): Câu văn linh hoạt; liên kết đoạn chặt chẽ bằng từ nối.",
          "Sáng tạo (1.0 điểm): Có suy nghĩ kiến giải riêng, sâu sắc nhưng không trái với chuẩn mực đạo đức/pháp luật."
        ]
      }
    ]
  }
];