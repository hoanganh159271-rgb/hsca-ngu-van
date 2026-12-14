// Hoạt động tự luyện biên soạn cho web. Thời gian là gợi ý phân bổ, không phải độ dài video.
(function () {
  'use strict';
  const guides={};
  function add(n,watch,work,task,steps,...questions){
    const id='B'+String(n).padStart(2,'0');
    guides[id]={id,watch,work,task,steps,questions:questions.map(([ask,answer,x,y,z,why])=>({ask,choices:[answer,x,y,z],why}))};
  }
  add(0,'e43','e43','Mở đề minh họa',[
    [10,'Che đáp án và làm lại câu 9, 12, 16, 17, 18.'],[20,'Đánh dấu từ khóa của đề và dòng làm căn cứ cho từng lựa chọn.'],[20,'Xem phần chữa của năm câu. Viết lí do phương án gần đúng vẫn sai.'],[10,'Rút ra ba quy tắc để kiểm tra trước khi đổi ý.']
  ],['Đáp án cũ có hai chi tiết ủng hộ. Đáp án mới nghe sâu sắc hơn. Cần kiểm tra gì trước khi đổi?',
    'Từ nào trong đề hoặc văn bản khiến cách hiểu cũ kém phù hợp hơn?','Đáp án nào dùng nhiều thuật ngữ hơn?','Đáp án nào giống bài mẫu đã học hơn?',
    'Có bao nhiêu chữ trong đáp án mới trùng với một câu ở đoạn cuối?',
    'Đổi khi phát hiện căn cứ mới hoặc nhận ra mình đã đọc sai yêu cầu. Một liên tưởng thú vị chưa tự nó bác bỏ được phương án cũ.'],
  ['Câu hỏi yêu cầu tìm chi tiết “theo đoạn 2”. Hai phương án đều đúng với toàn bài. Chọn cách nào?',
    'Kiểm tra phương án nào được đoạn 2 trực tiếp xác nhận.','Ưu tiên ý khái quát nhất của đoạn kết.','Chọn ý xuất hiện nhiều lần nhất trong bài.',
    'Chọn ý đúng với chủ đề chung dù nó chỉ được tác giả nêu ở đoạn mở.',
    'Cụm “theo đoạn 2” giới hạn nơi tìm chứng cứ. Chỉ mở rộng khi phải xác định một từ ngữ đang trỏ đến điều gì.']);

  add(1,'e27','e27','Luyện 23 câu',[
    [10,'Không nhìn vở, liệt kê các dạng câu hỏi thơ còn nhớ.'],[25,'Xem phần cấu tứ và biểu tượng. Ghi lại cách nối khổ đầu với khổ cuối.'],[45,'Chọn sáu câu thuộc sáu dạng trong phiếu EMPIRE, ghi phạm vi đọc trước khi trả lời.'],[10,'Dùng bảng 20 dạng trong chuyên đề để kiểm tra những dạng còn thiếu.']
  ],['Câu hỏi yêu cầu chỉ ra cấu tứ. Dấu hiệu nào đáng kiểm tra nhất?',
    'Mạch liên tưởng đi từ chiếc lá đầu bài tới khu rừng ở đoạn kết.','Vần chân xuất hiện ở các dòng chẵn.','Tính từ chỉ màu sắc ở một câu.',
    'Hai câu kề nhau đều dùng chung một biện pháp tu từ.',
    'Cấu tứ liên quan đến cách tổ chức toàn bài. Phải giải thích được vì sao hình ảnh sau nối tiếp hay làm thay đổi hình ảnh trước.'],
  ['Một chiếc chìa khóa xuất hiện một lần khi nhân vật mở cửa. Điều gì củng cố cách đọc nó như biểu tượng của sự tin cậy?',
    'Khổ sau gắn việc trao chìa khóa với lời gửi gắm bí mật.','Chìa khóa có hình dáng được tả rất kĩ.','Người đọc từng có một chiếc tương tự.',
    'Hình ảnh chiếc chìa khóa xuất hiện trong nhan đề một tác phẩm khác.',
    'Chi tiết trao gửi tạo thêm tầng nghĩa gắn với tin cậy. Miêu tả rõ hình dáng chỉ cho biết đồ vật được chú ý.']);

  add(2,'e28','e28','Làm đề 1A, 1B, 2',[
    [10,'Ghi hai cột cho hình ảnh thơ, một cột tả thực và một cột liên tưởng.'],[45,'Làm phần đọc hiểu 1A, 1B và 2. Chuyển đề bằng danh sách đầu phiếu.'],[25,'Xem bài chữa. So sánh hai yêu cầu khác nhau trên cùng bài thơ ở 1A và 1B.'],[10,'Chốt chi tiết nào đã cho phép mình suy ra một lớp nghĩa mới.']
  ],['Trong “trăng non múi bưởi”, nếu đề chỉ hỏi nét tương đồng trực tiếp, căn cứ gần nhất là gì?',
    'Hình dáng cong, thon của vầng trăng non và múi bưởi.','Vị ngọt của trái cây ngày mùa.','Kí ức tuổi thơ của người ngắm trăng.',
    'Cảm giác gần gũi do bưởi gắn với đời sống thôn quê.',
    'Từ “trăng non” xác định đối tượng nhìn thấy. Hình dáng nối được cả hai vế. Muốn nói đến vị ngọt phải có thêm dấu hiệu về vị giác.'],
  ['Vẫn hình ảnh ấy, nếu đề hỏi cảm nhận về cảnh thu, vì sao cần đọc thêm “nắng thu đang trải đầy” và “con nghé đợi”?',
    'Nhịp chuyển từ nắng sang trăng và dáng đợi làm rõ vẻ êm dịu của cảnh.','Vì bản thân quả bưởi đã có nghĩa là thanh bình.','Để dùng chủ đề quê hương trả lời mọi câu hỏi về hình ảnh.',
    'Vì chi tiết “múi bưởi” đã đủ cho phép liên tưởng đến hương vị ngọt ngào của vụ thu hoạch.',
    'Vẻ dịu êm là ấn tượng về cảnh có trăng non trong mạch thơ. Hình ảnh cho nét cong mềm, những câu kề bên cung cấp ánh sáng và nhịp điệu chậm.']);

  add(3,'e29','e29','Làm đề 3, 4, 5',[
    [10,'Nhắc lại khi nào cần đọc một dòng, một khổ hay cả bài.'],[60,'Làm đọc hiểu đề 3, 4 và 5. Với mỗi câu hỏi tu từ, thử viết thành câu trần thuật.'],[35,'Xem phần chữa về Đất và Biển. Tìm thêm một chi tiết kiểm chứng từng cách hiểu.'],[15,'Làm lại các câu đã đổi và ghi một căn cứ quyết định.']
  ],['“Ai mà quên được bến đò xưa?” đặt sau một loạt hồi ức. Cách diễn đạt lại sát nhất là gì?',
    'Bến đò xưa thật khó quên.','Người viết đang tìm tên một người đã quên.','Người viết muốn biết bến nằm ở đâu.',
    'Người nói muốn trách một người cụ thể vừa quên lời hẹn ở bến đò.',
    '“Ai mà… được” cùng mạch hồi tưởng thiên về khẳng định nỗi nhớ. Thử chuyển câu hỏi thành lời khẳng định để kiểm tra.'],
  ['Bài thơ gọi biển là “mẹ” ở đoạn cuối. Căn cứ nào giúp hiểu rõ nhất cách gọi này?',
    'Các khổ trước gắn biển với việc chở che và nuôi sống xóm làng.','Biển có nhiều sóng và thường hiện ra lúc chiều.','Người viết chắc chắn lớn lên xa mẹ.',
    'Bài thơ miêu tả vẻ đẹp rộng lớn, nhiều sắc màu của mặt biển.',
    'Nét nuôi dưỡng, chở che nối hình ảnh biển với mẹ. Giả định về tiểu sử cần dữ kiện riêng.']);

  add(4,'e37','p24','Làm TH09',[
    [5,'Đọc đoạn mở TH09 và tự viết một câu nêu quan điểm của tác giả.'],[25,'Xem phần lập luận. Vẽ mũi tên từ bằng chứng qua lí lẽ tới luận điểm.'],[45,'Làm năm câu TH09 rồi viết đoạn 200 chữ. Mỗi câu ghi một căn cứ ở trang 2 hoặc 3.'],[15,'Đối chiếu bản chữa. Vẽ lại sơ đồ trong hai phút, sau đó sửa ý còn thiếu.']
  ],['“Thư viện nên mở muộn hơn. Tuần trước có 42 bạn đến sau giờ đóng cửa.” Câu thứ hai giữ vai trò chính nào?',
    'Đưa dữ kiện để hỗ trợ đề xuất ở câu đầu.','Đưa ra thêm một đề xuất độc lập.','Giải thích nguyên nhân khiến học sinh về muộn.',
    'Đưa ra kết luận rằng thư viện sẽ đổi lịch ngay trong tuần tới.',
    '42 bạn đến sau giờ đóng cửa cho thấy một nhu cầu. Câu này chưa giải thích vì sao các bạn đến muộn và cũng chưa chứng minh mọi học sinh đều có nhu cầu ấy.'],
  ['Văn bản mở bằng ba câu hỏi, sau đó nhận định việc cổ xúy cái xấu có thể ảnh hưởng hành vi. Các đoạn sau dẫn ý kiến chuyên gia. Vì sao không vội chọn quy nạp?',
    'Nhận định định hướng lập luận đã xuất hiện ở cuối đoạn mở.','Vì cứ có câu hỏi đầu bài thì văn bản là diễn dịch.','Vì dẫn chuyên gia luôn đứng sau câu kết luận.',
    'Vì đoạn kết nhắc lại nhận định nên có thể bỏ qua vị trí nó xuất hiện lần đầu.',
    'Bỏ phần dẫn nhập và tìm nhận định đầu tiên mà các đoạn sau làm rõ. Nếu nó đã có ở đầu, đoạn cuối nêu giải pháp chưa đủ chứng minh luận đề chỉ xuất hiện ở cuối.']);

  add(5,'e38','e38','Luyện nghị luận',[
    [10,'Tự phân biệt bài viết nói về gì và bài muốn người đọc làm gì.'],[40,'Làm phiếu nghị luận EMPIRE. Đánh dấu câu hỏi về mục đích và chức năng từng đoạn.'],[25,'Xem bài chữa rồi đối chiếu câu đầu, các lí lẽ và lời kêu gọi ở cuối.'],[15,'Quay lại câu 9 và 12. Viết một lí do loại phương án dễ nhầm cho mỗi câu.']
  ],['Bài viết nêu rủi ro rồi kêu gọi gia đình và nhà trường cùng hướng dẫn trẻ. Cách nêu mục đích nào bao quát hơn?',
    'Cảnh báo rủi ro và thuyết phục người lớn cùng hành động.','Liệt kê những biểu hiện đáng lo của người trẻ.','Giải thích riêng khái niệm thế hệ Z.',
    'Chứng minh rằng mọi hành vi tiêu cực ở người trẻ đều bắt nguồn từ một nguyên nhân.',
    '“Mục đích” hỏi tác động mà tác giả muốn tạo ra. Liệt kê và giải thích là hai việc cục bộ giúp thực hiện mục đích ấy.'],
  ['Tác giả viết “có thể là một trong những nguyên nhân”. Phương án nào giữ đúng mức độ khẳng định?',
    'Hiện tượng ấy có khả năng góp phần làm vấn đề tăng lên.','Hiện tượng ấy là nguyên nhân quyết định.','Chưa hề có mối liên hệ nào.',
    'Hiện tượng ấy đã được xác định là nguyên nhân có tác động lớn nhất.',
    '“Có thể” biểu thị khả năng. “Một trong” để ngỏ các yếu tố khác. Cả khẳng định duy nhất lẫn phủ nhận đều thêm ý.']);

  add(6,'e34','e35','Luyện thông tin',[
    [10,'Đọc nhan đề, đề mục, chú thích. Khoanh đơn vị và mốc thời gian.'],[20,'Xem bài giảng về trật tự thông tin. Xác định mục cần tìm trước khi đọc kĩ.'],[60,'Làm phiếu thông tin. Dành riêng sáu phút cho năm câu tìm dữ liệu, sau đó làm phần giải thích.'],[30,'Đối chiếu nguồn, kiểm tra lại từng đơn vị và làm phần tự kiểm tra.']
  ],['Bảng ghi tỉ lệ tăng từ 20% lên 25%. Mức tăng tính bằng điểm phần trăm là bao nhiêu?',
    '5 điểm phần trăm.','25 điểm phần trăm.','1,25 điểm phần trăm.',
    '0,05 điểm phần trăm.',
    'Hiệu hai tỉ lệ là 25 − 20 = 5 điểm phần trăm. Con số 25% là mức tăng tương đối nếu lấy 5 chia cho mức ban đầu 20.'],
  ['Hai đường trên đồ thị cùng tăng trong ba năm. Chỉ dựa vào hình, kết luận nào có căn cứ?',
    'Hai đại lượng cùng xu hướng trong khoảng quan sát.','Đại lượng thứ nhất khiến đại lượng thứ hai tăng.','Cả hai chắc chắn sẽ tăng vào năm tới.',
    'Hai đại lượng tăng với cùng tốc độ qua từng năm.',
    'Hình cung cấp diễn biến ở thời gian đã vẽ. Cần thêm dữ kiện để kết luận về nguyên nhân hoặc dự báo.']);

  add(7,'p39','p37','Luyện 28 câu',[
    [5,'Nhắc lại sự tương đồng và quan hệ gần gũi bằng hai ví dụ.'],[25,'Xem phần 3 và đối chiếu hai ví dụ ở mục Mốc bài giảng. Lập bảng ẩn dụ, hoán dụ và chuyển đổi cảm giác.'],[45,'Làm 25 câu chọn đáp án và ba câu đúng sai. Dừng cuộn PDF trước lời giải.'],[15,'Lọc câu đã đổi. Gọi tên biện pháp và nêu tác dụng với chính câu thơ.']
  ],['“Cả khán đài đứng dậy vỗ tay.” Quan hệ giữa “khán đài” và đối tượng được nói đến là gì?',
    'Nơi chốn gọi người ở đó, tạo hoán dụ.','Hai vật giống hình dáng, tạo ẩn dụ.','Đồ vật tự có khả năng suy nghĩ, tạo nhân hóa.',
    'Bộ phận được lấy để chỉ toàn bộ công trình kiến trúc.',
    'Hành động đứng dậy có thể quy về khán giả thật. Tên nơi chứa được dùng thay cho những người có mặt ở đó.'],
  ['“Tiếng chuông mỏng lướt qua hiên.” Từ nào trực tiếp cho thấy sự chuyển đổi cảm giác?',
    '“Mỏng” gợi độ dày để tả âm thanh.','“Hiên” chỉ một phần ngôi nhà.','“Chuông” là vật tạo ra âm thanh.',
    '“Lướt” gợi hướng di chuyển nên tự nó đã cho biết âm thanh có độ dày.',
    'Xác định trước đối tượng là tiếng nghe được. Từ chỉ một đặc tính thường cảm bằng mắt hay tay làm tiếng chuông trở nên nhẹ và thanh.']);

  add(8,'p30','p30','Luyện về từ',[
    [10,'Tách một từ Hán Việt thành từng yếu tố và thử đặt câu.'],[25,'Xem phần về từ ở buổi 24–25 rồi chuyển sang lỗi câu ở buổi 26–27.'],[40,'Làm mười câu về từ và mười câu về câu. Giải thích một cách dùng phá lệ có chủ ý.'],[15,'Sửa ba câu sai và so sánh nghĩa trước và sau khi sửa.']
  ],['Điền vào chỗ trống trong “Ban tổ chức … kết quả trên bảng tin để mọi người cùng biết.”',
    'công bố','công nhận','công chứng',
    'phê duyệt',
    '“Để mọi người cùng biết” hướng tới việc đưa thông tin ra công khai. Công nhận thiên về xác nhận giá trị, công chứng thuộc một ngữ cảnh khác.'],
  ['“Qua những trang nhật kí cho thấy nghị lực của cô bé.” Phương án nào sửa trực tiếp lỗi thiếu chủ ngữ?',
    'Bỏ “Qua” để “những trang nhật kí” làm chủ ngữ.','Thêm dấu phẩy sau “nhật kí”.','Thêm “rất lớn” ở cuối câu.',
    'Thay “cho thấy” bằng “đã cho thấy” để bổ sung mốc thời gian.',
    '“Qua” biến cụm danh từ thành phần phụ chỉ phương tiện. Dấu phẩy không tạo thêm chủ thể cho “cho thấy”.']);

  add(9,'p35','p35','Luyện văn bản',[
    [15,'Tìm từ nối và từ thay thế trong hai đoạn bất kì.'],[25,'Xem phần liên kết văn bản. So sánh lời người kể và từ ngữ bộc lộ thái độ nhân vật.'],[55,'Làm phiếu văn bản. Thử đổi một đoạn lời nửa trực tiếp sang độc thoại.'],[25,'Chữa theo nhóm lỗi liên kết, dấu hiệu giọng nói và quan hệ ý.']
  ],['“Mai nhìn cổng trường. Sao hôm nay nó xa thế nhỉ? Cô rảo bước.” Dấu hiệu nào gợi lời nửa trực tiếp?',
    'Câu hỏi mang giọng nghĩ của Mai trong mạch kể ngôi ba.','Đại từ “cô” chứng minh người kể là Mai.','Tất cả các câu hỏi trong truyện đều là lời đối thoại.',
    'Từ “hôm nay” cho thấy người kể đã đổi hẳn sang ngôi thứ nhất.',
    'Từ “hôm nay”, “thế nhỉ” mang sắc thái chủ quan của Mai. Người kể vẫn gọi nhân vật bằng tên và ngôi ba, không dùng lời dẫn trực tiếp.'],
  ['“Lan trả sách cho Hà. Cô ấy cảm ơn.” Cách nào làm rõ Hà là người cảm ơn?',
    'Thay “Cô ấy” bằng “Hà”.','Thêm “sau đó” vào đầu câu hai.','Dùng dấu phẩy nối hai câu.',
    'Đảo thành “Sau khi Lan trả sách cho Hà, cô ấy cảm ơn”.',
    'Có hai người có thể được gọi là “cô ấy”. Quan hệ thời gian hay đổi dấu câu đều chưa loại được sự mơ hồ về người nói.']);

  add(10,'p13','p13','Luyện truyện',[
    [10,'Viết riêng hai câu hỏi “Ai kể?” và “Ai thấy?”.'],[20,'Xem phần ngôi kể và điểm nhìn. Khoanh từ chỉ cảm giác hoặc suy nghĩ.'],[45,'Làm mười câu đầu phiếu Truyện, rồi viết một đoạn ngắn theo TH04.'],[15,'Đổi điểm nhìn của một cảnh. Liệt kê thông tin được thêm hoặc mất.']
  ],['“Tú nhìn theo chiếc xe. Cậu sợ mẹ đã quên mình.” Ai đang mang nỗi sợ và truyện kể ở ngôi nào?',
    'Tú mang nỗi sợ, người kể dùng ngôi ba.','Tú xưng tôi nên truyện ở ngôi một.','Mẹ mang nỗi sợ vì mẹ được nhắc ở cuối câu.',
    'Tú mang nỗi sợ nên Tú cũng chính là người kể chuyện.',
    '“Tú”, “cậu” cho biết ngôi kể. “Cậu sợ” cho biết người mà nội tâm đang được soi vào. Hai câu hỏi cần hai căn cứ.'],
  ['Đoạn đầu chỉ cho biết điều Tú thấy. Đoạn sau kể suy nghĩ riêng của mẹ trong xe. Điều gì đã thay đổi rõ nhất?',
    'Điểm nhìn chuyển từ Tú sang mẹ.','Ngôi kể nhất thiết đổi sang ngôi thứ nhất.','Thời gian chuyển về quá khứ.',
    'Có thêm một người kể chuyện mới đứng riêng ngoài câu chuyện.',
    'Phạm vi thông tin đã chuyển sang ý nghĩ của người khác. Nếu cách xưng gọi ngôi ba vẫn giữ nguyên, chưa thể nói ngôi kể đã đổi.']);

  add(11,'p15','p15','Làm TH05',[
    [10,'Nhắc lại hai cách xác định điểm nhìn.'],[40,'Làm năm câu TH05, sau đó mở TH06 ở buổi 10 của PEDA.'],[25,'Xem chữa và so cách khắc họa nhân vật qua hành động, lời nói, nội tâm.'],[15,'Viết lại một nhận xét với chi tiết và lời giải thích đi kèm.']
  ],['Một cuộc đấu được ví với hai con sóng lớn xô vào nhau. Muốn giải thích tác dụng, cần nối hai vế bằng nét nào?',
    'Sức mạnh và thế va chạm dữ dội.','Nơi sinh sống của hai nhân vật gần biển.','Thời tiết trước trận đấu đang xấu đi.',
    'Thế đối đầu chứng tỏ hai nhân vật ngang tài về mọi mặt.',
    'Nét chung phải hiện diện ở cả hành động và hình ảnh so sánh. Địa lí hay thời tiết đều cần thông tin mới.'],
  ['Cảnh đầu nhân vật giấu chiếc khăn. Cảnh cuối nhân vật trao chính chiếc khăn ấy. Hướng phân tích nào tận dụng được cả hai lần xuất hiện?',
    'So sánh động cơ và thay đổi trong cách đối xử với người nhận.','Chỉ miêu tả màu sắc chiếc khăn ở đoạn cuối.','Suy ra nhân vật rất giàu vì có quà tặng.',
    'Khẳng định ngay rằng chiếc khăn tượng trưng cho sự tha thứ.',
    'Sự thay đổi từ giấu sang trao cho phép đặt câu hỏi về diễn biến quan hệ. Sau đó cần tìm căn cứ giải thích động cơ trong truyện.']);

  add(12,'p23','p23','Làm TH08',[
    [15,'Đọc lời thoại, tách lời nhân vật và chỉ dẫn sân khấu.'],[30,'Xem phần xung đột kịch. Ghi điều mỗi bên muốn và trở ngại.'],[55,'Làm TH08, gắn từng nhận xét tính cách với một hành động hoặc lượt lời.'],[20,'Chữa hai câu còn thiếu căn cứ và đọc lại cảnh theo vai.']
  ],['Một người muốn công bố sai sót, người kia muốn giấu để giữ uy tín. Xung đột chính ở đây là gì?',
    'Minh bạch sự việc đối đầu với ý muốn che giấu.','Hai người có giọng nói khác nhau.','Hai người đứng ở hai phía sân khấu.',
    'Sự khác biệt về vốn từ và cách xưng hô khi hai nhân vật tranh luận.',
    'Xung đột nằm ở mục đích không thể cùng thực hiện trong tình huống ấy. Vị trí hay âm lượng chỉ có thể hỗ trợ biểu hiện nó.'],
  ['Chỉ dẫn ghi “quay xuống khán giả, nói nhỏ để người bên cạnh không nghe”. Cách gọi phù hợp nhất?',
    'Bàng thoại.','Đối thoại trực tiếp với nhân vật bên cạnh.','Lời trần thuật của người kể chuyện.',
    'Một độc thoại nội tâm chỉ diễn ra trong ý nghĩ nhân vật.',
    'Dấu hiệu là người tiếp nhận. Lời nói hướng tới khán giả và theo quy ước không để nhân vật cùng cảnh nghe thấy.']);

  add(13,'e40','e40','Phân tích kí',[
    [10,'Ghi một dữ kiện và một cảm xúc trong cùng đoạn kí.'],[25,'Xem phần về cái tôi trần thuật. Tìm những từ bộc lộ đánh giá.'],[40,'Làm phiếu phân tích đoạn kí. So sánh trình tự sự việc với mạch liên tưởng.'],[15,'Tự giải thích chi tiết nào tạo độ tin cậy, chi tiết nào tạo chất trữ tình.']
  ],['“Sáu giờ, tàu cập bến. Trong tôi, cả bến sông như trẻ lại.” Chi tiết nào thiên về cảm nhận chủ quan?',
    '“Cả bến sông như trẻ lại”.','“Sáu giờ”.','“Tàu cập bến”.',
    'Cả câu ghi thời điểm và con tàu vì người kể trực tiếp chứng kiến.',
    '“Trong tôi” và cách so sánh “như trẻ lại” cho thấy lăng kính cá nhân. Giờ và sự kiện là những điều có thể kiểm tra độc lập.'],
  ['Đoạn kí từ mái ngói chuyển sang tiếng ru rồi trở về mái ngói vì cùng gợi nhớ mẹ. Mạch nào nổi bật?',
    'Liên tưởng theo cảm xúc nhớ mẹ.','Biên niên theo các năm liên tiếp.','Trình tự các bước thực hiện một công việc.',
    'Di chuyển theo một hành trình địa lí có các địa điểm được xác định.',
    'Các chi tiết nối nhau bằng điểm chung là cảm xúc. Không có mốc năm hay thao tác nào làm trục tổ chức ở đây.']);

  add(14,'e41','e41','Luyện đọc kí',[
    [10,'Xác định ngôi kể và thời điểm ghi chép.'],[45,'Trả lời phiếu Kí của EMPIRE. Tách phần trích dẫn khỏi phần lí giải.'],[20,'Xem bài chữa và đối chiếu với yêu cầu viết TH07.'],[15,'Sửa câu trả lời còn khẳng định quá mức về tính xác thực.']
  ],['Một trang nhật kí đề ngày rõ ràng. Điều gì có thể kết luận từ riêng dấu hiệu ấy?',
    'Có mốc thời gian gắn với lời ghi chép.','Mọi nhận xét trong đó đều khách quan.','Từng câu thoại đều được ghi nguyên văn.',
    'Ngày ghi nhật kí luôn trùng ngày mọi sự việc được kể diễn ra.',
    'Ngày tháng định vị lời ghi chép. Mức chính xác của hồi ức và đánh giá của người viết phải xét bằng các căn cứ khác.'],
  ['Khi đề hỏi sự phối hợp giữa kể việc và bộc lộ cảm xúc, dàn ý nào đáp ứng đủ nhất?',
    'Nêu sự việc, dẫn lời bình, giải thích lời bình khiến sự việc có ý nghĩa gì.','Kể lại đầy đủ sự việc theo thứ tự.','Chỉ liệt kê các tính từ thể hiện cảm xúc.',
    'Xếp từng câu vào hai cột kể và cảm rồi chỉ so số lượng mỗi loại.',
    'Từ “phối hợp” yêu cầu làm rõ quan hệ giữa hai lớp. Chỉ tìm ra mỗi lớp riêng lẻ thì vẫn còn thiếu hiệu quả khi đặt cạnh nhau.']);

  add(15,'p28','p27','Ôn ba tác gia',[
    [15,'Tự nhớ một tác phẩm và một nét nổi bật của mỗi tác gia.'],[30,'Xem các đoạn cần ôn ở ba buổi 21–23. Tìm chi tiết chứng minh từng nét.'],[50,'Lần lượt chọn ba phiếu tác gia, làm câu dễ nhầm trước.'],[25,'Chọn 20 câu tổng hợp để tự kiểm tra và so với mục tiêu 17 câu đúng.']
  ],['Khi nhận diện phong cách ở một đoạn thơ lạ, căn cứ nào nên đưa vào câu trả lời trước?',
    'Nét ngôn ngữ, giọng điệu hoặc cách tổ chức hình ảnh có ngay trong đoạn.','Một giai thoại nổi tiếng về tác giả.','Một nhận xét đúng về thời đại nhưng không liên hệ đoạn thơ.',
    'Một danh hiệu nổi bật có thể dùng chung cho mọi tác phẩm của tác giả.',
    'Tri thức tác gia giúp đặt giả thuyết. Chi tiết của ngữ liệu mới cho biết giả thuyết ấy có phù hợp với đoạn đang hỏi hay không.'],
  ['Một bài thơ có giọng trào lộng. Từ một văn bản này, nhận định nào chặt chẽ hơn?',
    'Đoạn thơ này có giọng trào lộng, cần đối chiếu thêm để nói về cả phong cách.','Tác giả chỉ viết bằng giọng trào lộng.','Mọi bài cùng thời đều trào lộng.',
    'Giọng trào lộng là đặc trưng duy nhất của toàn bộ giai đoạn sáng tác này.',
    'Giới hạn của mẫu đọc là một văn bản. Những từ “chỉ” và “mọi” mở phạm vi kết luận rộng hơn chứng cứ.']);

  add(16,'e43','B16','Viết ba lớp',[
    [10,'Chọn một chi tiết và tự nêu ý nghĩa ban đầu.'],[20,'Xem hướng dẫn viết trong đề mẫu. Tách dẫn chứng, thủ pháp và tác dụng.'],[40,'Điền ba ô rồi ghép thành đoạn 200 chữ trong phiếu viết.'],[20,'Gạch chân câu nối nghệ thuật với ý nghĩa, sửa câu đang kể lại.']
  ],['Đã viết “Tác giả lặp ba lần từ đợi”. Câu nào đưa nhận xét sang bước phân tích?',
    'Mỗi lần lặp kéo dài nhịp câu, khiến sự mong ngóng như chưa có điểm dừng.','Đây là phép điệp từ rất đặc sắc.','Bài thơ được viết bằng ngôn từ giàu hình ảnh.',
    'Từ “đợi” xuất hiện ba lần, nhiều hơn hẳn các động từ khác trong đoạn.',
    'Chi tiết lặp dẫn tới nhịp đọc, rồi từ nhịp đọc suy ra cảm giác chờ đợi. Hai lựa chọn kia vẫn thiếu mắt xích ấy.'],
  ['Đề hỏi hiệu quả của hình ảnh ngọn đèn. Câu mở đoạn nào đặt đúng trọng tâm?',
    'Ngọn đèn nhỏ trong đêm gợi sự bền bỉ của người chờ con.','Tác giả từng sống ở nhiều miền quê.','Ánh sáng là đề tài quen thuộc trong mọi nền văn học.',
    'Tác phẩm có kết cấu đặc biệt và giọng điệu mang đậm phong cách riêng.',
    'Câu mở cần đưa ra nhận định về chính hình ảnh để các câu sau có việc chứng minh. Tiểu sử và nhận xét rộng chưa làm được điều ấy.']);

  add(17,'e29','B17','Viết về thơ',[
    [10,'Chia bài thơ thành các chặng cảm xúc.'],[20,'Xem cách đọc hình ảnh ở bài thơ, sau đó tự chọn hai chi tiết chuyển mạch.'],[40,'Lập dàn ý, bấm giờ viết 20 phút và kiểm tra độ dài.'],[20,'Thay hai câu diễn xuôi bằng phân tích từ ngữ và nhịp.']
  ],['Khổ đầu là “tôi lặng im”, khổ cuối là “tôi gọi tên ngày mới”. Đề hỏi diễn biến cảm xúc. Cần ưu tiên điều gì?',
    'Xác định bước chuyển và tìm chi tiết trung gian lí giải nó.','Đếm tất cả đại từ nhân xưng.','Chọn một tính từ duy nhất cho cả bài.',
    'Kết luận ngay đây là niềm vui vì chỉ căn cứ vào câu cuối bài.',
    'Diễn biến đòi hỏi ít nhất hai thời điểm và mối nối giữa chúng. Đại từ giúp nhận diện người nói nhưng chưa lí giải bước chuyển.'],
  ['Câu nào đã vượt qua mức diễn xuôi “mưa gõ từng nhịp lên mái vắng”?',
    'Động từ “gõ” tách tiếng mưa thành từng nhịp, càng làm rõ khoảng vắng.','Mưa rơi từng giọt trên mái nhà.','Trời mưa và trên mái có những tiếng động.',
    'Câu thơ tả cảnh mưa trên mái vắng với một từ ngữ được chọn lọc.',
    'Câu phân tích cần chỉ ra lựa chọn diễn đạt cụ thể và hiệu quả cảm nhận. Hai câu kia chủ yếu kể lại cảnh.']);

  add(18,'e43','B18','Tự sửa đoạn',[
    [15,'Đọc lại bài cũ và tự chấm trước khi xem mẫu.'],[25,'Đối chiếu với hướng dẫn viết. Chọn một nhận định còn thiếu căn cứ.'],[50,'Viết lại đoạn, giữ nguyên yêu cầu đề và thay lời khen chung bằng phân tích.'],[30,'So hai bản và ghi một thay đổi đã giúp lập luận rõ hơn.']
  ],['Đoạn văn đủ chữ và có dẫn thơ nhưng sau dẫn chứng chỉ ghi “rất hay”. Nên sửa gì trước?',
    'Giải thích từ ngữ vừa dẫn làm rõ luận điểm ra sao.','Bổ sung thêm hai câu thơ dài.','Thay “rất hay” bằng “vô cùng độc đáo”.',
    'Chuyển dẫn chứng xuống cuối đoạn rồi giữ nguyên lời nhận xét.',
    'Đoạn thiếu phần lí giải. Tăng số dẫn chứng hoặc cường độ lời khen vẫn để nguyên chỗ đứt trong lập luận.'],
  ['Khi so bản đầu và bản sửa, bằng chứng tiến bộ nào rõ nhất?',
    'Bản sửa giải thích được vì sao chi tiết đã dẫn ủng hộ nhận định.','Bản sửa dài hơn hai dòng.','Bản sửa dùng nhiều từ Hán Việt hơn.',
    'Bản sửa có thêm hai lời nhận xét của người nổi tiếng về tác giả.',
    'Độ dài và vốn từ chỉ hữu ích khi phục vụ yêu cầu đề. Căn cứ tốt là một tiêu chí cụ thể đã được đáp ứng rõ hơn.']);

  add(19,'e31','B19','Viết về truyện',[
    [10,'Chọn một chi tiết và ghi người đang quan sát nó.'],[25,'Xem bài giảng viết đoạn về truyện. Phân biệt lời kể với ý nghĩ nhân vật.'],[35,'Dùng đề 5 trong phiếu. Bấm giờ 20 phút để viết đoạn về điểm nhìn.'],[20,'Đổi người quan sát, rồi kiểm tra lại nhận định về tác dụng.']
  ],['Cha im lặng. Đứa trẻ nghĩ cha đang giận. Điều nào có thể khẳng định?',
    'Đứa trẻ diễn giải sự im lặng là cơn giận.','Người cha chắc chắn đang giận.','Người kể đã biết và xác nhận ý nghĩ của cha.',
    'Sự im lặng cho thấy người cha đang cố tình trừng phạt đứa trẻ.',
    'Lời nghĩ được quy cho đứa trẻ. Cảm nhận của nó có thể đúng hoặc sai, cần thêm thông tin từ người cha để kết luận.'],
  ['Muốn phân tích tác dụng của điểm nhìn đứa trẻ, câu hỏi thử nào hữu ích nhất?',
    'Nếu kể từ phía cha, điều gì sẽ được hé lộ sớm hơn?','Tác giả có bao nhiêu người con?','Truyện có bao nhiêu dấu chấm?',
    'Có thể đổi hết tên riêng thành đại từ mà vẫn giữ nguyên số câu không?',
    'Thử đổi vị trí quan sát cho thấy giới hạn thông tin của cách kể hiện tại, từ đó giải thích sự hồi hộp hoặc đồng cảm.']);

  add(20,'e43','B20','Viết đoạn xã hội',[
    [10,'Gạch động từ của đề. Viết một câu trả lời trực tiếp câu hỏi làm thế nào.'],[15,'Xem phần định hướng trong đề minh họa. Đọc lại tài liệu đoạn NLXH 200 chữ.'],[40,'Dùng TH09 để viết về lắng nghe. Nêu người thực hiện, hành động và tác dụng.'],[25,'Bỏ các câu chỉ nhắc lợi ích. Kiểm tra tính khả thi của cách làm.']
  ],['Đề hỏi làm thế nào để biết lắng nghe. Luận điểm nào trực tiếp nhất?',
    'Trước khi phản hồi, hãy nhắc lại ý chính để người nói xác nhận mình hiểu đúng.','Lắng nghe là một phẩm chất quý giá.','Ngày nay có nhiều người chưa biết lắng nghe.',
    'Lắng nghe giúp chúng ta thấu hiểu cảm xúc và tránh những xung đột không đáng có.',
    'Động từ hỏi hướng tới giải pháp. Nhắc lại và xác nhận là thao tác cụ thể, còn giá trị hay thực trạng chỉ làm nền.'],
  ['Sau khi nêu cách “đặt điện thoại xuống khi trò chuyện”, câu nào giải thích cơ chế thuyết phục nhất?',
    'Bớt bị ngắt quãng giúp ta nghe trọn ý và nhận ra lúc người kia còn do dự.','Ai cũng nên thành người tốt.','Điện thoại có mặt ở rất nhiều nơi.',
    'Khi bỏ điện thoại xuống, mọi bất đồng về quan điểm sẽ được giải quyết.',
    'Chỉ ra thay đổi ở mức tập trung giúp nối hành động với khả năng lắng nghe. Hai câu kia không giải thích được quan hệ ấy.']);

  add(21,'e32','B21','Viết hai đoạn',[
    [10,'Chọn một đoạn truyện và đặt hai câu hỏi, một về nghệ thuật, một về ứng xử.'],[20,'Xem cách viết đoạn truyện và chốt phạm vi dẫn chứng.'],[45,'Viết hai đoạn, mỗi đoạn 20 phút. Đổi trọng tâm giữa hai lượt.'],[45,'So hai câu chủ đề, tự chấm từng đoạn rồi sửa đoạn dễ bị lạc sang kiểu bài còn lại.']
  ],['Cùng một truyện về lời xin lỗi, luận điểm nào hợp với đoạn nghị luận văn học?',
    'Lời xin lỗi được đặt ở cuối truyện làm thay đổi cách hiểu sự im lặng ban đầu.','Khi mắc lỗi, mỗi người nên chủ động nhận trách nhiệm.','Nhà trường cần dạy học sinh cách xin lỗi.',
    'Trong đời sống, xin lỗi muộn vẫn có ý nghĩa nếu người nói thực sự thành tâm.',
    'Vị trí của lời thoại và tác dụng của nó thuộc cách tổ chức tác phẩm. Hai ý còn lại hướng đến ứng xử xã hội.'],
  ['Chuyển sang đoạn nghị luận xã hội từ truyện ấy. Có thể dùng chi tiết truyện thế nào?',
    'Dùng làm điểm xuất phát rồi lí giải một nguyên tắc ứng xử ngoài đời.','Dành cả đoạn phân tích ngôi kể.','Coi một tình huống hư cấu là số liệu đại diện cho cộng đồng.',
    'Tóm lược cốt truyện và kết luận rằng cách ứng xử của nhân vật đúng trong mọi hoàn cảnh.',
    'Ngữ liệu có thể gợi vấn đề. Muốn bàn về đời sống cần lập luận phù hợp với đời sống và tránh khái quát vô căn cứ.']);

  add(22,'e43','B22','Lập dàn ý',[
    [10,'Nêu vấn đề và quan điểm bằng một câu.'],[20,'Xem hướng dẫn phần viết của đề mẫu. Ghi bốn câu hỏi tìm ý.'],[40,'Hoàn thành bốn trục và phần phản biện. Thử dựng lại dàn ý trong năm phút.'],[20,'Chọn một ý trái chiều có sức nặng và chỉ ra điều kiện giới hạn nó.']
  ],['Đang bảo vệ sự kiên trì, cách phản biện nào công bằng nhất?',
    'Thừa nhận có lúc nên đổi cách làm khi dữ kiện cho thấy cách cũ không hiệu quả.','Gọi bất cứ ai đổi kế hoạch là thiếu ý chí.','Khẳng định kiên trì luôn dẫn tới thành công.',
    'Thừa nhận một hạn chế rồi kết luận mọi nỗ lực bền bỉ đều là cố chấp.',
    'Phân biệt giữ mục tiêu với giữ nguyên phương pháp giúp nhận ra giới hạn hợp lí của ý kiến đối lập.'],
  ['Dàn ý đã có định nghĩa, biểu hiện và lợi ích. Nếu đề yêu cầu đề xuất cách rèn luyện, còn thiếu gì?',
    'Một hành động khả thi, hoàn cảnh thực hiện và cách kiểm tra kết quả.','Một cách định nghĩa thứ hai.','Một câu danh ngôn dài hơn.',
    'Thêm một dẫn chứng về lợi ích nhưng bỏ qua điều người đọc có thể làm.',
    'Đọc lại động từ yêu cầu để tìm phần còn thiếu. Định nghĩa và lợi ích không thay thế được cách thực hiện.']);

  add(23,'e43','B23','Tập dẫn chứng',[
    [10,'Viết câu nêu quan điểm trước khi viết mở bài.'],[20,'Đối chiếu cách vào đề trong hướng dẫn và bài tham khảo.'],[40,'Viết mở bài, phân tích một ví dụ xác minh được rồi viết kết bài.'],[20,'Soát năm dẫn chứng dự kiến. Đánh dấu chỗ cần kiểm tra nguồn hoặc con số.']
  ],['Bạn nhớ một câu nói nhưng chưa chắc nguyên văn và người nói. Nên xử lí thế nào?',
    'Dùng lập luận của mình hoặc thay bằng ví dụ đã kiểm tra được.','Đặt trong ngoặc kép và gán cho người nổi tiếng nhất.','Thêm một con số ước chừng để tăng sức nặng.',
    'Viết lại bằng lời của mình và vẫn khẳng định chính người ấy đã nói câu đó.',
    'Trích dẫn nguyên văn đòi hỏi độ chính xác. Lập luận rõ và kiểm chứng được có giá trị hơn một thông tin chưa chắc chắn.'],
  ['Dẫn chứng cho thấy một nhóm đã sửa kế hoạch sau phản hồi rồi làm việc hiệu quả hơn. Câu nối nào phù hợp?',
    'Phản hồi giúp nhóm nhận ra bước thừa và phân bổ lại thời gian.','Vì vậy mọi lời phê bình đều đúng.','Nhóm này có rất nhiều thành viên.',
    'Một nhóm thành công nhờ phản hồi chứng tỏ không cần kiểm tra chất lượng của góp ý.',
    'Câu nối cần làm rõ cơ chế từ tiếp nhận phản hồi đến kết quả. Một ví dụ riêng lẻ không chứng minh được mệnh đề tuyệt đối.']);

  add(24,'e43','B24','Viết bài 600 chữ',[
    [10,'Đọc đề, gạch yêu cầu và lập dàn ý trong năm phút.'],[40,'Viết trọn bài NLXH trước khi mở bài chữa. Dành ít phút cuối để đọc lại.'],[20,'Xem hướng dẫn, so từng đoạn với luận điểm dự định ban đầu.'],[50,'Tự chấm theo bảng kiểm. Viết lại đoạn phản biện yếu nhất và so hai bản.']
  ],['Đang thiếu thời gian cho bài NLXH, bản thảo có ba ví dụ cùng chứng minh một ý nhưng chưa bàn giải pháp theo đề. Ưu tiên nào hợp lí?',
    'Giữ ví dụ tiêu biểu nhất và dành chỗ cho giải pháp.','Giữ cả ba vì nhiều ví dụ luôn được điểm cao hơn.','Kéo dài phần mở bài để đủ dung lượng.',
    'Lược bớt phần phân tích để giữ cả ba ví dụ rồi chỉ nhắc tên một giải pháp ở kết bài.',
    'Độ bao phủ yêu cầu đề quan trọng hơn việc lặp lại cùng chức năng chứng minh. Hãy giữ dẫn chứng có phần phân tích rõ nhất.'],
  ['Bài viết chủ trương chủ động học hỏi. Kết bài nào nối tiếp được lập luận?',
    'Chọn một điều chưa hiểu, tự đặt câu hỏi và kiểm tra lại sau mỗi buổi học.','Mở thêm một tranh luận mới về học phí.','Lặp nguyên văn định nghĩa đã có ở đầu bài.',
    'Bổ sung ngay một ví dụ dài về công nghệ và để việc giải thích cho người đọc.',
    'Kết bài có thể cụ thể hóa quan điểm thành một việc làm. Mở vấn đề mới chưa giải quyết dễ khiến bài đứt mạch.']);

  add(25,'e31','B25','Viết bài văn học',[
    [10,'Đọc ngữ liệu ngoài sách và viết dự đoán chủ đề.'],[15,'Xem cách phân tích truyện. Kiểm tra dự đoán bằng phần kết và một chi tiết lặp.'],[50,'Lập dàn ý, viết bài 600 chữ rồi kiểm tra các đoạn liên kết với nhau thế nào.'],[15,'Tự chấm và sửa một đoạn còn tách rời nội dung với nghệ thuật.']
  ],['Truyện kết thúc đúng lúc nhân vật đứng trước hai lựa chọn. Cách nhận xét nào có căn cứ nhất?',
    'Kết thúc để ngỏ khiến người đọc phải cân nhắc hệ quả của hai hướng.','Nhân vật chắc chắn đã chọn hướng thứ nhất.','Tác giả đã quên viết phần cuối.',
    'Việc để ngỏ chứng minh nhân vật sẽ không bao giờ lựa chọn.',
    'Việc dừng trước quyết định là một dấu hiệu hình thức. Có thể phân tích hiệu quả để ngỏ, còn kết quả cụ thể chưa được kể.'],
  ['Đề yêu cầu phân tích chủ đề và nghệ thuật. Cách triển khai nào làm rõ mối liên hệ giữa hai yếu tố?',
    'Từ chi tiết lặp, phân tích sự thay đổi ý nghĩa của nó trong hành trình nhân vật.','Liệt kê mọi biện pháp tu từ rồi dừng.','Kể toàn bộ diễn biến và thêm câu “nghệ thuật đặc sắc”.',
    'Chia bài thành hai danh sách, một bên là nội dung và một bên nêu tên các thủ pháp.',
    'Tác dụng của lựa chọn nghệ thuật là cầu nối với chủ đề. Không cần liệt kê nhiều thủ pháp khi chưa làm rõ hiệu quả.']);

  add(26,'e28','B26','So sánh hai bài',[
    [10,'Chọn hai ngữ liệu của đề 1A và đề 2. Lập một tiêu chí chung.'],[20,'Xem lại cách đọc hình ảnh của từng văn bản. Ghi một dẫn chứng mỗi bên.'],[45,'Viết bài so sánh theo từng tiêu chí, có cả giống và khác.'],[15,'Soát phần lí giải. Bỏ suy đoán tiểu sử không có căn cứ.']
  ],['Muốn so sánh cách hai bài thơ gợi nỗi nhớ, cặp dẫn chứng nào cùng tiêu chí?',
    'Âm thanh gợi nhớ trong bài thứ nhất và âm thanh gợi nhớ trong bài thứ hai.','Năm sinh tác giả thứ nhất và nhịp bài thứ hai.','Số khổ bài thứ nhất và quê quán tác giả thứ hai.',
    'Bối cảnh xuất bản của bài thứ nhất và tâm trạng người nói trong bài thứ hai.',
    'Hai dẫn chứng cần cùng trả lời một câu hỏi. Chọn chung bình diện âm thanh rồi so cách âm thanh kích hoạt kí ức.'],
  ['Hai bài cùng có hình ảnh con đò. Bước nào giúp tránh đồng nhất ý nghĩa?',
    'Đọc hành động, người nhìn và mạch cảm xúc đi kèm con đò ở mỗi bài.','Mặc định con đò luôn tượng trưng cho chia li.','Chỉ phân tích bài dài hơn.',
    'Coi hai con đò có ý nghĩa trái ngược chỉ vì chúng do hai người khác nhau viết.',
    'Hình ảnh giống nhau chưa đủ để kết luận về biểu tượng. Một bên có thể là chờ đợi, bên khác là đoàn tụ, tùy tín hiệu văn bản.']);

  add(27,'e43','B27','Tổng duyệt viết',[
    [10,'Ghi kiểu bài và số chữ cho hai câu trước khi viết.'],[60,'Viết hai phần liên tiếp trong 20 và 40 phút.'],[10,'Đối chiếu yêu cầu với hướng dẫn chấm trong đề minh họa.'],[40,'Đảo thứ tự hai dạng. Phác dàn ý cho kịch bản mới rồi viết lại đoạn 200 chữ.']
  ],['Đề yêu cầu đoạn xã hội và bài văn học. Bạn quen luyện theo thứ tự ngược lại. Nên làm gì đầu tiên?',
    'Ghi bên mỗi câu kiểu bài, phạm vi ngữ liệu và số chữ chính đề yêu cầu.','Dùng nguyên thứ tự quen thuộc.','Suy ra kiểu bài chỉ từ con số 200 hoặc 600.',
    'Chọn kiểu bài dựa vào ngữ liệu là thơ hay truyện trước khi đọc lời yêu cầu.',
    'Độ dài cho biết quy mô bài. Đối tượng nghị luận và động từ yêu cầu mới xác định nội dung phải viết.'],
  ['Đang soát bài với thời gian hạn chế, lỗi nào đáng ưu tiên sửa?',
    'Một đoạn phân tích nhầm nhân vật mà đề yêu cầu.','Hai câu liền nhau cùng có năm từ.','Mở bài chưa có danh ngôn.',
    'Câu mở đoạn không dùng cùng cách diễn đạt như dàn ý tham khảo.',
    'Nhầm đối tượng ảnh hưởng trực tiếp tới việc đáp ứng đề. Các đặc điểm còn lại tự chúng chưa phải là lỗi.']);

  add(28,'e43','exam','Thi thử 90 phút',[
    [25,'Làm 20 câu đọc hiểu. Ghim câu phân vân rồi quay lại sau.'],[20,'Viết đoạn theo đúng ngữ liệu được giao.'],[40,'Lập ý và viết bài dài, có dẫn chứng và lí giải.'],[5,'Soát câu bỏ trống, phạm vi và hai bài viết. Xem chữa sau khi nộp.']
  ],['Bạn đã dành 25 phút cho đọc hiểu và 20 phút cho đoạn viết trong buổi thi 90 phút. Nếu giữ 5 phút soát bài, còn bao lâu cho bài dài?',
    '40 phút.','45 phút.','35 phút.',
    '30 phút.',
    '90 − 25 − 20 − 5 = 40. Đây là cách phân bổ luyện tập, có thể điều chỉnh theo tốc độ của bạn.'],
  ['Khi soát bài, đáp án nào nên xem lại trước?',
    'Câu bạn vừa nhận ra đã bỏ qua chữ “không” trong yêu cầu.','Câu duy nhất có đáp án D trong một nhóm.','Câu bạn thấy lời giải thích ngắn quá dù đúng căn cứ.',
    'Câu có phương án ngắn hơn hẳn ba lựa chọn còn lại nhưng đã khớp yêu cầu.',
    'Từ phủ định có thể đảo điều kiện lựa chọn. Chuỗi chữ cái và độ dài phương án không phải chứng cứ nội dung.']);

  add(29,'e43','exam','Thi thử 90 phút',[
    [25,'Làm đề 02 trên web. Phân biệt lời khẳng định của tác giả với thông tin trích dẫn.'],[20,'Chốt đối tượng và viết đoạn ngắn.'],[40,'Hoàn thành bài dài, dành một đoạn lí giải dẫn chứng.'],[5,'Soát và nộp. Đối chiếu đáp án ngay trong đề web. Bản chữa phục dựng của lớp là một đề khác.']
  ],['Văn bản viết “công cụ có thể làm giảm nỗ lực khi người dùng phó mặc việc đánh giá”. Cách tóm tắt nào sát nhất?',
    'Nguy cơ giảm nỗ lực gắn với cách người dùng giao việc đánh giá cho công cụ.','Mọi người dùng công cụ đều mất khả năng đánh giá.','Công cụ không ảnh hưởng tới cách suy nghĩ.',
    'Cứ phó mặc việc đánh giá thì nỗ lực chắc chắn mất đi hoàn toàn.',
    'Phải giữ sắc thái “có thể” và điều kiện “khi”. Cả tuyệt đối hóa lẫn phủ nhận đều làm lệch phát biểu.'],
  ['Hai đề cùng mang số 02 nhưng khác ngữ liệu. Khi chữa bài, cần làm gì?',
    'Đối chiếu tên nguồn, văn bản, số câu và thứ tự đáp án trước khi chấm.','Dùng chung đáp án vì số đề trùng nhau.','Chỉ cần hai đề cùng có 20 câu đọc hiểu.',
    'Chỉ so đáp án của câu đầu và câu cuối để kết luận hai khóa trùng nhau.',
    'Số 02 chỉ có nghĩa trong bộ đề của nó. Khác ngữ liệu hoặc khác thứ tự phương án có thể khiến khóa chấm không còn đúng.']);

  add(30,'t24','exam','Thi thử 90 phút',[
    [25,'Thi đọc hiểu liên tục, chỉ ghi căn cứ ngắn cho câu cần quay lại.'],[20,'Viết đoạn và kiểm tra số chữ.'],[40,'Viết bài dài theo dàn ý, dành thời gian cho đoạn kết.'],[5,'Kiểm tra câu chưa làm và lỗi gõ. Chỉ xem bài giảng của lớp sau khi nộp.']
  ],['Đọc một câu quá lâu khi vẫn còn nhiều câu chưa mở. Thao tác nào giữ cơ hội làm phần còn lại?',
    'Ghim câu, ghi hai phương án còn phân vân rồi chuyển tiếp.','Chỉ chuyển câu khi chắc chắn tuyệt đối.','Đổi ngay phương án vì đã đọc quá lâu.',
    'Đọc lại toàn bộ văn bản từ đầu mỗi lần phân vân rồi mới cho phép mình sang câu tiếp.',
    'Ghim và lưu hướng suy nghĩ giúp quay lại nhanh. Thời gian đã bỏ ra không cho biết phương án nào đúng.'],
  ['Khi đọc lại đoạn 200 chữ, phát hiện câu cuối phủ định chính luận điểm đầu mà không giải thích. Cách sửa nào ưu tiên?',
    'Kiểm tra từ phủ định và nối kết luận với quan điểm đã chứng minh.','Thêm ví dụ mới nhưng giữ cả hai nhận định trái nhau.','Chỉ đổi phông chữ cho dễ đọc.',
    'Chuyển câu cuối lên đầu để hai nhận định trái chiều đứng cạnh nhau.',
    'Một mâu thuẫn không được lí giải làm mất tính nhất quán. Hãy xác định ý mình thực sự bảo vệ trước khi chỉnh câu chữ.']);

  add(31,'e43','radar','Mở sổ lỗi sai',[
    [15,'Lọc câu sai do đổi đáp án và chọn ba lỗi hay gặp nhất.'],[35,'Làm lại trước khi mở lời giải. Ghi bằng chứng mới cho từng câu.'],[30,'Xem lại đúng phần bài giảng còn vướng, sau đó tự nhắc hai bảng kiểm viết.'],[40,'Rà những câu đến hạn, viết ba quy tắc cá nhân và chuẩn bị cho buổi thi.']
  ],['Cùng một lỗi suy diễn xuất hiện ở ba bài thơ. Mục nào hữu ích nhất khi ghi sổ?',
    'Từ kích hoạt liên tưởng, chi tiết bị bỏ qua và câu hỏi dùng để kiểm tra lần sau.','Chỉ ghi số câu và chữ cái đúng.','Chép lại toàn bộ lời giải mà không phân loại.',
    'Ghi thật kĩ chủ đề từng bài thơ nhưng bỏ qua cách mình đã suy luận.',
    'Ghi cơ chế sai giúp bạn nhận ra lỗi khi đổi ngữ liệu. Số câu và chữ cái thường chỉ có tác dụng trong đề cũ.'],
  ['Bạn làm lại đúng câu cũ vì nhớ đáp án. Cách nào kiểm tra xem đã nắm cách suy luận?',
    'Làm câu khác cùng dạng và tự chỉ ra chi tiết loại phương án gần đúng.','Đọc lại đúng chữ cái vừa chọn thêm vài lần.','Chỉ nhìn điểm trung bình các đề đã làm.',
    'Làm lại câu cũ với thứ tự phương án thay đổi, dựa vào câu chữ đã thuộc lòng.',
    'Áp dụng vào một tình huống mới và giải thích được cách loại nhiễu là dấu hiệu rõ hơn của việc hiểu cách làm.']);
  window.HSCA_LESSON_GUIDES=guides;
})();
