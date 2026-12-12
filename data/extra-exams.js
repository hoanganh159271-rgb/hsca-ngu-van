/* Ba đề luyện độc lập. Mỗi lựa chọn đi liền với lí do chọn hoặc loại.
   evidence là số thứ tự đoạn/khổ (từ 1) để học sinh tìm lại căn cứ. */
(function () {
  'use strict';
  const keys = ['A', 'B', 'C', 'D'];
  function q(skill, evidence, prompt, answer, ...pairs) {
    const options = {}, distractors = {};
    let explanation;
    keys.forEach((key, i) => {
      options[key] = pairs[2 * i];
      if (key === answer) explanation = pairs[2 * i + 1];
      else distractors[key] = pairs[2 * i + 1];
    });
    return { skill, evidence, prompt, answer, options, explanation, distractors,
      distractorNote: Object.entries(distractors).map(([key, reason]) => key + ': ' + reason).join(' ') };
  }
  const eclipse = {
    genre: 'information', title: 'Trăng tròn và bóng Trái Đất',
    source: 'Biên soạn theo NASA Science, Eclipses and the Moon. Sơ đồ minh họa do trang tự dựng.',
    references: [['NASA Science · Eclipses and the Moon', 'https://science.nasa.gov/moon/eclipses/']],
    text: [
      'Một bạn chờ đến kì trăng tròn để quan sát nguyệt thực. Bạn chọn đúng pha của Mặt Trăng, nhưng có thể phải chờ qua nhiều lần trăng tròn mới gặp hiện tượng ấy. Vì sao?',
      'Khi trăng tròn, Mặt Trăng ở phía đối diện Mặt Trời nếu nhìn từ Trái Đất. Tuy nhiên, mặt phẳng quỹ đạo Mặt Trăng nghiêng so với mặt phẳng quỹ đạo của Trái Đất quanh Mặt Trời. Bởi vậy, trong nhiều kì trăng tròn, Mặt Trăng đi chếch phía trên hoặc phía dưới vùng bóng của Trái Đất. Chỉ khi đi vào vùng bóng ấy, Mặt Trăng mới có nguyệt thực.',
      'Vùng bóng có hai phần. Ở vùng nửa tối phía ngoài, Trái Đất chỉ che một phần đĩa Mặt Trời nếu quan sát từ Mặt Trăng. Khi Mặt Trăng chỉ lướt qua vùng này, độ sáng giảm nhẹ, mắt thường khó nhận ra. Nếu một phần đĩa Mặt Trăng lọt vào vùng bóng tối ở giữa và phần còn lại không vào đó trong suốt lần nguyệt thực, ta có nguyệt thực một phần. Khi cả đĩa lọt vào vùng bóng tối, nguyệt thực đạt pha toàn phần.',
      'Ngay cả lúc toàn phần, người quan sát vẫn có thể thấy một vầng trăng đỏ cam. Một phần ánh sáng Mặt Trời xuyên qua khí quyển Trái Đất rồi bị bẻ cong về phía Mặt Trăng. Ánh sáng xanh và tím dễ bị tán xạ hơn ánh sáng đỏ và cam. Vì vậy, trong phần ánh sáng còn đến được bề mặt Mặt Trăng, các sắc đỏ và cam nổi trội.'
    ],
    figure: { type: 'figure', src: './assets/images/bong-trai-dat.svg', alt: 'Ba vị trí minh họa. I chỉ trong vùng nửa tối. II nằm vắt qua ranh giới hai vùng. III nằm trọn trong vùng bóng tối.', caption: 'Ba vị trí của đĩa Mặt Trăng so với bóng Trái Đất. Hình mô tả các trường hợp riêng, không theo tỉ lệ.' },
    questions: [
      q('Điều kiện', [1,2], 'Phát biểu nào diễn đạt đúng quan hệ giữa trăng tròn và nguyệt thực?', 'B',
        'Trăng tròn bảo đảm xảy ra ít nhất một nguyệt thực nửa tối.', 'Nhiều kì trăng tròn đi ngoài cả hai vùng bóng.',
        'Trăng tròn là điều kiện cần, nhưng Mặt Trăng còn phải đi vào bóng Trái Đất.', 'Thử đảo chiều mệnh đề. Nguyệt thực diễn ra vào kì trăng tròn, còn một kì trăng tròn có thể không có nguyệt thực.',
        'Chỉ nguyệt thực toàn phần mới xảy ra vào kì trăng tròn.', 'Điều kiện về pha áp dụng cho cả ba loại.',
        'Trong một tháng có trăng tròn, độ nghiêng quỹ đạo giảm về không.', 'Văn bản dùng độ nghiêng để lí giải sự lệch vị trí, không nói độ nghiêng biến mất.'),
      q('Đọc sơ đồ', [3,5], 'Ở thời điểm II trong hình, có thể kết luận điều gì mà không cần biết quỹ đạo tiếp theo?', 'D',
        'Lần nguyệt thực này chắc chắn sẽ đạt pha toàn phần.', 'Hình tĩnh không cho biết đĩa sẽ tiến sâu thêm bao nhiêu.',
        'Lần nguyệt thực này chỉ thuộc loại nửa tối.', 'Một phần đĩa đã đi vào vùng tối ở giữa.',
        'Đĩa trăng đã đi qua pha toàn phần và đang ra khỏi bóng.', 'Hình không cho mũi tên chỉ hướng hay thứ tự thời gian.',
        'Một phần đĩa đang trong vùng bóng tối, phần còn lại ở vùng nửa tối.', 'Đường ranh cắt qua đĩa II. Đây là quan sát tại một thời điểm. Muốn phân loại cả lần nguyệt thực còn cần biết mức che phủ lớn nhất.'),
      q('Quan hệ nhân quả', [4], 'Chuỗi nào giải thích sát nhất vì sao trăng có thể có màu đỏ cam lúc toàn phần?', 'A',
        'Ánh sáng đi qua khí quyển, xanh tím bị tán xạ mạnh hơn, sắc đỏ cam chiếm ưu thế trong ánh sáng tới trăng.', 'Đoạn cuối nối đường đi của ánh sáng với sự khác nhau về mức độ tán xạ. Màu ta thấy phụ thuộc phần ánh sáng tới được Mặt Trăng.',
        'Khí quyển giữ lại ánh sáng đỏ cam nhiều hơn, vì vậy phần xanh tím tới trăng nhiều hơn.', 'Đảo ngược màu bị tán xạ mạnh và không giải thích được màu quan sát.',
        'Trái Đất chặn hết ánh sáng, bề mặt Mặt Trăng tự phát ra ánh sáng đỏ để bù lại.', 'Đoạn cuối vẫn xác định Mặt Trời là nguồn sáng.',
        'Mặt Trăng ở vùng nửa tối nên chỉ nhận được ánh sáng đỏ cam từ rìa Mặt Trời.', 'Toàn phần là khi cả đĩa trăng ở trong vùng bóng tối.'),
      q('Cách triển khai', [1,2,3,4], 'Văn bản triển khai thông tin theo trình tự nào?', 'C',
        'Tường thuật một lần quan sát, đo thời lượng rồi đánh giá thiết bị.', 'Bạn quan sát ở đầu chỉ là tình huống dẫn nhập.',
        'Định nghĩa ba loại, bác bỏ một giả thuyết, dự báo kì trăng sau.', 'Cuối bài giải thích màu sắc, không đưa lịch dự báo.',
        'Đặt vấn đề, giải thích điều kiện, phân loại theo vị trí rồi lí giải màu sắc.', 'Mỗi phần trả lời một câu hỏi khác nhau. Vì sao hiếm gặp, phân biệt ra sao và vì sao trong bóng tối vẫn thấy màu là ba bước sau lời dẫn.',
        'Đối chiếu hai thiên thể rồi lần lượt liệt kê lợi ích của việc quan sát.', 'Các thiên thể xuất hiện trong cùng một cơ chế, không phải hai đối tượng được so sánh.'),
      q('Phạm vi kết luận', [3,4], 'Bạn đọc viết “không thấy trăng tối đi, vậy đêm ấy chắc chắn không có nguyệt thực”. Chi tiết nào trực tiếp làm yếu kết luận đó?', 'B',
        'Mặt phẳng quỹ đạo Mặt Trăng có độ nghiêng.', 'Độ nghiêng giải thích tần suất chứ chưa cho biết khả năng nhận thấy.',
        'Ở nguyệt thực nửa tối, mức giảm sáng có thể quá nhỏ để nhận biết bằng mắt.', 'Phân biệt hiện tượng với khả năng phát hiện. Một trường hợp có xảy ra nhưng khó nhận thấy đã đủ bác từ “chắc chắn”.',
        'Sắc đỏ cam có thể nổi trội khi nguyệt thực toàn phần.', 'Màu của pha toàn phần không giải thích trực tiếp việc bỏ sót thay đổi nhỏ.',
        'Khi trăng tròn, Mặt Trăng ở phía đối diện Mặt Trời.', 'Vị trí tương đối không nói đến giới hạn quan sát của mắt.')
    ]
  };
  const correction = {
    genre: 'argument', title: 'Khoảng trắng bên lề',
    text: [
      'Tôi từng giữ rất kĩ những trang vở đỏ kín lời sửa của thầy. Đến lúc viết bài mới, tôi lại mắc những lỗi cũ. Một lời góp ý, dù chính xác, chỉ thật sự trở thành kiến thức của người học khi người ấy tự làm được một việc khác đi sau khi đọc nó.',
      'Chẳng hạn, bên câu “nhân vật rất buồn”, thầy viết “hãy tìm một cử chỉ”. Nếu bạn chép luôn câu văn mẫu của thầy, đoạn viết trước mắt có thể hay hơn. Nếu bạn lật lại truyện, tìm bàn tay cứ vuốt đi vuốt lại một nếp gấp rồi thử lí giải cái vuốt tay ấy, bạn đã học được cách đưa một nhận xét về gần với bằng chứng.',
      'Có người bảo như vậy thì chậm quá. Quả là, lúc sắp hết giờ nộp bài, một chỉ dẫn cụ thể có thể cứu cả một đoạn văn. Nhưng tốc độ sửa xong trang giấy hôm nay và khả năng tự sửa trang giấy ngày mai là hai thước đo khác nhau. Không nên dùng thước thứ nhất để tuyên bố ta đã đạt điều thứ hai.',
      'Tôi đề nghị để lại một khoảng trắng bên mỗi lời phê. Hãy ghi vào đó điều mình sẽ thử, rồi mang nó sang một đoạn khác chưa được ai sửa. Khoảng trắng chỉ vài dòng này có thể cho ta biết nhiều hơn số dòng mực đỏ.'
    ],
    questions: [
      q('Luận đề', [1,4], 'Ý kiến nào bao quát lập luận của toàn văn bản?', 'C',
        'Nên hạn chế số lời phê để người học đỡ mất thời gian đọc.', 'Bài không đặt giới hạn về số lời phê.',
        'Chất lượng bài văn được quyết định bởi số cử chỉ của nhân vật mà người viết tìm ra.', 'Đây là cách làm cho một kiểu nhận xét, không bao quát việc nhận phản hồi.',
        'Giá trị học tập của phản hồi thể hiện ở khả năng tự thay đổi cách làm trong một tình huống mới.', 'Đoạn đầu nêu tiêu chí, ví dụ làm rõ thao tác, đoạn cuối đề xuất thử trên đoạn khác. Cả ba cùng kiểm tra khả năng vận dụng.',
        'Mọi bài tập làm văn cần tuân theo một quy cách chừa lề chung.', 'Khoảng trắng là một gợi ý thực hành, không phải quy định trình bày.'),
      q('Vai trò dẫn chứng', [2], 'Vì sao người viết đặt hai cách xử lí cùng một lời phê cạnh nhau?', 'A',
        'Để làm rõ khác biệt giữa cải thiện một sản phẩm và học được cách cải thiện sản phẩm.', 'Giữ cố định lời phê, đổi hành động của học sinh. Nhờ thế người đọc thấy hai kết quả tưởng giống nhau thực ra khác về khả năng tự làm.',
        'Để xếp hạng chất lượng hai lời phê về nhân vật.', 'Cả hai cách đều bắt đầu từ một lời phê.',
        'Để khẳng định câu văn mẫu luôn thiếu bằng chứng.', 'Bài thừa nhận đoạn chép mẫu có thể hay hơn.',
        'Để chứng minh nhân vật đang cố giấu nỗi buồn với thầy.', 'Cử chỉ là ví dụ trong một truyện giả định, không thuộc tình huống giao tiếp với thầy.'),
      q('Phản biện', [3], 'Tác giả xử lí ý kiến “chậm quá” bằng cách nào?', 'D',
        'Phủ nhận tác dụng của chỉ dẫn trực tiếp trong mọi hoàn cảnh.', 'Cụm “Quả là” mở ra một sự thừa nhận.',
        'Đưa số liệu chứng minh tự tìm dẫn chứng thường nhanh hơn.', 'Đoạn văn không có kết quả đo thời lượng.',
        'Chấp nhận tốc độ là tiêu chí duy nhất và từ bỏ đề xuất ban đầu.', 'Câu sau “Nhưng” tách hai thước đo.',
        'Thừa nhận lợi ích trước mắt rồi chỉ ra giới hạn khi dùng nó để đánh giá việc học lâu dài.', 'Lần theo “Quả là” và “Nhưng”. Tác giả giới hạn điều có thể suy ra từ việc kịp sửa bài, nhờ đó bảo vệ luận đề ban đầu.'),
      q('Phép liên kết', [3], 'Cụm “điều thứ hai” thay cho nội dung nào?', 'B',
        'Lời phê thứ hai thầy ghi trên vở.', 'Không có thứ tự các lời phê trong đoạn.',
        'Khả năng tự sửa một trang viết về sau.', 'Tìm cặp danh ngữ đứng trước “hai thước đo”. Vế sau là khả năng tự sửa ngày mai, không phải bản thân một trang giấy.',
        'Tốc độ hoàn thành trang viết hôm nay.', 'Đây là thước đo thứ nhất.',
        'Việc nộp bài vào cuối giờ.', 'Đó là bối cảnh nhượng bộ, đứng ngoài cặp đối chiếu.'),
      q('Ý kiến và bằng chứng', [1,2,4], 'Câu nào chủ yếu nêu một đề xuất của người viết?', 'C',
        'Tôi từng giữ rất kĩ những trang vở đỏ kín lời sửa của thầy.', 'Đây là lời thuật lại một thói quen trước kia.',
        'Đến lúc viết bài mới, tôi lại mắc những lỗi cũ.', 'Câu kể về kết quả trải nghiệm của người viết.',
        'Tôi đề nghị để lại một khoảng trắng bên mỗi lời phê.', 'Động từ “đề nghị” hướng tới một hành động chưa thực hiện. Hai câu kể trải nghiệm và lời dẫn của thầy giữ các vai trò khác.',
        'Bên câu “nhân vật rất buồn”, thầy viết “hãy tìm một cử chỉ”.', 'Lời chỉ dẫn được dẫn lại là của thầy trong ví dụ.'),
      q('Vận dụng', [2,4], 'Sau lời nhận xét “em đang kể lại thơ”, thao tác nào cho thấy rõ nhất người học đã tiến bộ theo tiêu chí trong bài?', 'A',
        'Tự chọn một khổ thơ khác, chỉ ra một từ lặp và giải thích nhịp lặp diễn tả tâm trạng ra sao.', 'Tình huống mới giúp kiểm tra khả năng chuyển từ thuật nội dung sang phân tích hình thức và hiệu quả biểu đạt.',
        'Chép một đoạn bình thơ hay vào đúng chỗ bị phê.', 'Có sản phẩm tốt hơn nhưng chưa kiểm tra khả năng tự làm.',
        'Gạch chân toàn bộ câu kể trong đoạn đã được thầy đánh dấu.', 'Chưa thử viết hoặc chuyển sang đoạn mới.',
        'Xin thầy đọc và sửa hết các khổ còn lại trước khi viết.', 'Cách này loại bỏ cơ hội tự thử trên phần chưa được sửa.'),
      q('Mục đích viết', [1,3,4], 'Người viết chủ yếu muốn tác động thế nào đến bạn đọc?', 'D',
        'Kêu gọi nhà trường thay đổi cách tính điểm bài làm văn.', 'Các thước đo nêu ra để bàn về việc học, không phải quy chế tính điểm.',
        'Thuyết phục giáo viên dùng bút màu nhạt khi sửa bài.', 'Màu mực không phải đối tượng cần thay đổi.',
        'Hướng dẫn riêng cách phân tích cử chỉ nhân vật buồn trong truyện.', 'Chỉ đoạn hai minh họa kĩ năng này.',
        'Khuyến khích người học biến lời phê thành một hành động tự kiểm chứng được.', 'Động từ “hãy ghi”, “mang nó sang” hướng thẳng đến người nhận phản hồi. Đích tác động rộng hơn kĩ thuật tìm cử chỉ.')
    ]
  };
  const shirt = {
    genre: 'poetry', title: 'Đường gấu áo',
    text: [
      ['Mỗi tháng chín mẹ lại tháo một đường chỉ', 'thả gấu áo dài theo tôi một chút', 'vệt vải chưa từng ra nắng', 'xanh hơn cả mùa hè.'],
      ['Tôi lớn qua từng nếp gấp', 'qua tiếng kéo khẽ chạm vào đêm', 'mẹ cắn đứt đầu chỉ', 'giấu một tiếng ho vào tay.'],
      ['Tháng chín này tôi về', 'mang cho mẹ tấm áo may sẵn', 'mẹ xỏ kim, ngồi xuống', 'tay áo dài quá con ơi.'],
      ['Để con.', 'Lần đầu tôi gập vào một khoảng trời xanh', 'mấy lần luồn sợi chỉ', 'vẫn chưa qua được chiều hôm.']
    ],
    questions: [
      q('Thể thơ', [1,4], 'Dấu hiệu nào thuyết phục nhất để xác định đây là thơ tự do?', 'D',
        'Bài thơ chia thành bốn khổ có số dòng bằng nhau.', 'Nhiều thể thơ cùng có thể chia khổ bốn dòng.',
        'Bài có lời nói trực tiếp giữa hai người.', 'Lời trực tiếp cũng có thể xuất hiện trong lục bát.',
        'Bài thơ có từ ngữ chỉ thời gian ở đầu khổ.', 'Đây là cách tổ chức hình ảnh, không xác định luật thơ.',
        'Số tiếng giữa các dòng biến đổi và không theo chu kì vần, nhịp cố định.', 'Đối chiếu dòng “Để con.” chỉ hai tiếng với các dòng dài ngay sau nó. Bốn dòng mỗi khổ vẫn cho phép số tiếng và nhịp thay đổi.'),
      q('Chủ thể trữ tình', [1,3,4], 'Điểm tựa của lời trữ tình xuyên suốt bài thơ là ai?', 'A',
        'Người con đang nhìn lại tuổi học trò từ lần về thăm mẹ.', 'Đại từ “tôi” nối những mùa áo cũ với “Tháng chín này tôi về”. Tiếng gọi “con ơi” là lời mẹ được tái hiện trong dòng hồi tưởng ấy.',
        'Người mẹ đang kể chuyện nuôi con từ thuở nhỏ.', 'Đại từ “tôi” chỉ người mang áo về cho mẹ.',
        'Một người thợ may quan sát hai mẹ con.', 'Không có nhân vật thứ ba ở vị trí quan sát.',
        'Hai người thay nhau làm chủ thể, mỗi người kể trọn hai khổ.', 'Khổ ba và khổ bốn vẫn có lời của “tôi”.'),
      q('Nghĩa trong ngữ cảnh', [1], 'Vì sao “vệt vải chưa từng ra nắng” lại hiện ra khi mẹ sửa áo?', 'C',
        'Mẹ vừa ghép thêm một mảnh vải mới vào vai áo.', 'Khổ đầu chỉ có động tác tháo chỉ và thả gấu.',
        'Mẹ lộn toàn bộ chiếc áo để tránh nắng mùa hè.', 'Từ “vệt” gợi phần vải nhỏ dọc nếp gấp.',
        'Phần vải từng bị gấp vào trong lộ ra khi mẹ nới gấu áo cho con.', 'Đọc liền ba dòng đầu. Phần từng được che nay lộ ra, màu còn tươi tạo cơ sở thực cho liên tưởng về tuổi nhỏ.',
        'Chiếc áo mới mua vẫn còn nguyên nếp gấp ở cửa hàng.', 'Chiếc áo may sẵn xuất hiện ở thời điểm sau, dành cho mẹ.'),
      q('Chi tiết nghệ thuật', [2], 'Đặt cạnh “tiếng kéo khẽ”, hành động “giấu một tiếng ho vào tay” gợi điều gì rõ nhất?', 'B',
        'Người mẹ lo làm hỏng vải nên không dám dùng kéo.', 'Âm thanh của kéo cho thấy mẹ vẫn đang làm việc.',
        'Sự chăm chút lặng lẽ cho con đi cùng nỗi nhọc nhằn mẹ muốn nén lại.', '“Khẽ” và “giấu” đều giảm tiếng động. Việc nén tiếng ho đưa dấu hiệu mệt nhọc vào cảnh may áo rất nhẹ nhàng.',
        'Mẹ cố báo cho con biết mình mắc một căn bệnh nặng.', 'Động tác giấu ngược với ý báo tin. Bài chưa cho phép chẩn đoán bệnh.',
        'Người con phàn nàn vì mẹ thức khuya làm mình mất ngủ.', 'Không có lời trách hoặc chi tiết mất ngủ của người con.'),
      q('Nhịp điệu', [3,4], 'Hiệu quả nổi bật khi tách “Để con.” thành một dòng độc lập là gì?', 'A',
        'Tạo nhịp ngắt dứt khoát, đánh dấu lúc người con nhận về mình công việc của mẹ.', 'Sau lời mẹ, hai tiếng ngắn đổi vai người cầm kim. Sự dứt khoát của lời nói còn tương phản với vẻ lúng túng khi xỏ chỉ.',
        'Kéo dài lời mẹ dặn dò con phải sửa cho đúng.', 'Cách xưng “con” xác định đây là lời đáp.',
        'Làm nhịp thơ đều hẳn theo khuôn năm tiếng ở cuối bài.', 'Dòng chỉ có hai tiếng, dòng kế dài hơn rõ rệt.',
        'Xóa khoảng cách thời gian để quay hẳn lại thuở đi học.', 'Hành động sau đó tiếp diễn trong lần về thăm hiện tại.'),
      q('Biểu tượng', [1,3,4], '“Một khoảng trời xanh” ở khổ cuối có lớp nghĩa nào được văn bản nâng đỡ rõ nhất?', 'C',
        'Bầu trời được miêu tả như một chỉ dẫn về thời tiết mùa thu.', 'Động tác gập vào gắn hình ảnh với việc sửa áo.',
        'Ước mơ được rời quê đi học của mẹ khi còn trẻ.', 'Bài không kể tuổi trẻ hay ước mơ của mẹ.',
        'Màu vải gợi cả một quãng tuổi thơ được mẹ chăm nom, nay trở lại trong tay con.', 'Liên kết “xanh hơn cả mùa hè” với động tác gập tay áo. Kí ức được gọi về qua một màu sắc và một việc làm tương ứng.',
        'Mong muốn của người con cất chiếc áo đi để khỏi phải sửa.', 'Người con đã chủ động nhận kim và luồn chỉ.'),
      q('Ngôn ngữ thơ', [4], 'Cách viết “vẫn chưa qua được chiều hôm” tạo liên tưởng chủ yếu nhờ đâu?', 'D',
        'Sự lặp nguyên văn một lời người mẹ ở đầu bài.', 'Đây là lần duy nhất cụm từ xuất hiện.',
        'Cách tả chính xác thời gian cần có để khâu xong một áo.', '“Mấy lần” không xác định thời lượng may áo.',
        'Sự so sánh trực tiếp chiều hôm với một cây kim bằng từ “như”.', 'Dòng thơ không chứa phép so sánh trực tiếp đó.',
        'Từ “qua” chuyển từ việc luồn chỉ qua lỗ kim sang cảm giác khó đi hết một buổi chiều đầy xúc động.', 'Thao tác cụ thể tạo dự đoán “qua lỗ kim”. Khi “chiều hôm” thế vào vị trí ấy, thời gian như có bề dày, làm hiện nỗi bối rối của con.'),
      q('Cấu tứ', [1,2,3,4], 'Cặp chi tiết nào thể hiện rõ nhất cách tổ chức bài thơ theo thế đối ứng giữa hai thời điểm?', 'B',
        'Tháng chín và mùa hè cùng gợi hai mùa trong năm.', 'Hai thời điểm này cùng có ở khổ đầu, chưa gắn với đổi vai.',
        'Mẹ thả gấu áo cho con lớn lên, con gập tay áo để áo vừa với mẹ.', 'Hai chiều nới ra và gập vào nối cùng thao tác may với sự đảo vai chăm sóc. Đối ứng này bao quát cả hồi ức lẫn hiện tại.',
        'Tiếng kéo và tiếng ho cùng vang lên trong đêm.', 'Cả hai thuộc cùng một thời điểm quá khứ.',
        'Người con mua áo may sẵn, mẹ nhận ra tay áo dài.', 'Đây là hai sự việc liên tiếp trong hiện tại, chưa nối hai chặng thời gian.')
    ]
  };
  const xoe = {
    genre: 'information', title: 'Học một vòng Xòe',
    source: 'Biên soạn theo Cục Di sản văn hóa và hồ sơ di sản Nghệ thuật Xòe Thái của UNESCO.',
    references: [['Cục Di sản văn hóa · Nghệ thuật Xòe Thái', 'https://dsvh.gov.vn/nghe-thuat-xoe-thai-duoc-unesco-ghi-danh-vao-danh-sach-di-san-van-hoa-phi-vat-the-dai-dien-cua-nhan-loai-3426'],
      ['UNESCO · Art of Xòe dance', 'https://ich.unesco.org/en/RL/art-of-xoe-dance-of-the-tai-people-01575']],
    text: [
      'Năm 2021, UNESCO ghi danh Nghệ thuật Xòe Thái của Việt Nam vào Danh sách di sản văn hóa phi vật thể đại diện của nhân loại. Điều được cộng đồng gìn giữ ở đây bao gồm cả cách mọi người cùng múa và cách họ chỉ cho nhau múa.',
      'Xòe có ba loại chính. Bên cạnh Xòe nghi lễ và Xòe trình diễn, Xòe vòng là hình thức phổ biến nhất. Những tên gọi như Xòe khăn, Xòe quạt, Xòe nón lại cho ta biết một cách gọi theo đạo cụ được sử dụng trong một số điệu Xòe.',
      'Vào vòng, người múa nắm tay nhau, bước theo nhịp. Các động tác giơ tay, mở tay, hạ tay tưởng như rất đơn giản. Khi đặt trong vòng người đang chuyển động cùng tiếng tính tẩu, tiếng trống, tiếng chiêng, những cử chỉ ấy còn gửi gắm ước mong về sức khỏe và sự hòa hợp.',
      'Một cuộc Xòe tập thể cũng là dịp truyền dạy. Người thành thạo chỉ cho người mới cách đưa tay, chuyển chân cho khớp nhịp hoặc cách dùng một đạo cụ. Người học có thể quan sát, làm thử, điều chỉnh ngay trong lúc cùng tham gia. Bởi thế, nếu chỉ lưu tên các điệu múa, ta còn bỏ sót cả một phương thức chuyển giao kinh nghiệm.'
    ],
    questions: [
      q('Tra cứu', [1], 'Mốc 2021 trong văn bản xác định sự kiện nào?', 'C',
        'Cộng đồng bắt đầu thực hành Xòe vòng.', 'Thời điểm khởi đầu thực hành không được cung cấp.',
        'Ba loại Xòe được sáng tạo cùng lúc.', 'Phần phân loại không gắn với thời điểm hình thành.',
        'Nghệ thuật Xòe Thái được ghi danh vào danh sách di sản đại diện của nhân loại.', 'Đọc đúng chủ thể UNESCO và động từ “ghi danh”. Mốc công nhận không cho biết thời điểm di sản ra đời.',
        'Việc học Xòe từ người đi trước được đưa vào trường học.', 'Bài không đề cập mốc triển khai trong trường học.'),
      q('Phân loại', [2], 'Sơ đồ nào giữ đúng cấp phân loại trong đoạn hai?', 'A',
        'Xòe → Xòe nghi lễ, Xòe trình diễn, Xòe vòng.', 'Ba nhánh cùng cấp được nêu liền sau câu giới thiệu ba loại chính. Khăn, quạt và nón thuộc cách gọi theo một tiêu chí khác.',
        'Xòe → Xòe nghi lễ, Xòe vòng, Xòe khăn.', 'Xòe khăn thay nhầm vị trí của một loại chính.',
        'Xòe vòng → Xòe trình diễn, Xòe nghi lễ, Xòe nón.', 'Đặt nhầm hai hình thức ngang hàng xuống dưới Xòe vòng.',
        'Xòe → Xòe khăn, Xòe quạt, Xòe nón.', 'Ba ví dụ về đạo cụ không thay thế phép chia ba loại chính.'),
      q('Vai trò dẫn chứng', [3], 'Việc nêu tính tẩu, trống, chiêng chủ yếu giúp người đọc hình dung điều gì?', 'D',
        'Ba nhạc cụ bắt buộc phải có trong mọi cuộc Xòe.', 'Danh sách minh họa không có từ ngữ bắt buộc.',
        'Trật tự thời gian xuất hiện của các loại nhạc cụ.', 'Phép liệt kê không kèm mốc thời gian.',
        'Tiêu chí duy nhất dùng để phân loại Xòe.', 'Nhạc cụ nằm ở đoạn mô tả thực hành, không phải đoạn phân loại.',
        'Không gian âm thanh mà người múa cùng phối hợp động tác.', 'Cụm “cùng tiếng” đặt nhịp bước, động tác tay và âm thanh vào một chỉnh thể, giúp hình dung trải nghiệm trong vòng múa.'),
      q('Suy luận', [1,4], 'Để minh họa rõ nhất phương thức truyền dạy trong bài, nhóm học sinh nên quay cảnh nào?', 'B',
        'Một tủ kính ghi tên và kích thước từng đạo cụ.', 'Chỉ minh họa hiện vật, thiếu quá trình học.',
        'Một người mới nhìn người bên cạnh, thử bước rồi chỉnh chân theo nhịp được chỉ.', 'Cảnh này thể hiện đủ quan sát, thực hành và điều chỉnh trong cùng một cuộc Xòe. Đó là cơ chế truyền kinh nghiệm của đoạn cuối.',
        'Một người đọc tên ba loại Xòe trước tấm bản đồ.', 'Chỉ truyền đạt kết quả phân loại.',
        'Một nghệ nhân đã thành thạo biểu diễn một mình từ đầu đến cuối.', 'Có người làm mẫu nhưng chưa thấy sự tương tác với người học.'),
      q('Nhan đề', [1,3,4], 'Từ “Học” trong nhan đề nhấn vào phương diện nào?', 'A',
        'Khả năng một hoạt động chung đồng thời trở thành nơi tiếp nhận và truyền lại di sản.', 'Đọc câu đầu tiên về cách mọi người chỉ cho nhau múa cùng cảnh người mới ở cuối. Nhan đề dẫn đến cách một thực hành được nối tiếp.',
        'Quy trình kiểm tra để cấp giấy chứng nhận cho người múa.', 'Không có thủ tục thi hay cấp chứng nhận.',
        'Việc ghi nhớ trọn vẹn danh mục các loại đạo cụ.', 'Câu kết nêu giới hạn của việc chỉ lưu tên.',
        'Kĩ thuật biểu diễn độc lập của một cá nhân chuyên nghiệp.', 'Chữ “vòng” và việc cùng tham gia đều nhấn vào tính cộng đồng.')
    ]
  };
  const translation = {
    genre: 'argument', title: 'Khi nào một người đã hiểu?',
    text: [
      'Trong buổi tập giới thiệu sách, một bạn đọc trôi chảy cả trang về “điểm nhìn trần thuật”. Một em lớp dưới hỏi: “Nếu để người em kể lại, đoạn này sẽ mất điều gì?”. Căn phòng im bặt.',
      'Tại sao ta hay nhầm sự trôi chảy với sự hiểu? Có lẽ vì câu trả lời quen tai cho ta cảm giác vấn đề cũng đã quen thuộc. Nhưng hiểu một khái niệm còn đòi hỏi ta biết nó làm thay đổi cách đọc một trường hợp cụ thể ra sao.',
      'Hãy thử giữ nguyên sự việc, chỉ đổi người quan sát. Cậu anh lén giấu bằng khen vào ngăn bàn. Từ mắt người em đứng ngoài cửa, đó là một cử chỉ khó hiểu. Nếu người đọc còn biết cậu anh vừa hay tin em thi trượt, việc giấu đi bỗng có thể là một cách giữ gìn niềm vui cho người khác. Chữ “có thể” rất quan trọng. Thêm một dữ kiện mở ra một cách hiểu có cơ sở, chưa chắc đã khép mọi cách hiểu khác.',
      'Định nghĩa chuẩn xác vẫn cần. Nó cho cuộc trao đổi một điểm hẹn để mỗi người không dùng một nghĩa riêng. Song nếu chỉ hẹn nhau ở đó rồi ra về thì cuộc trao đổi chưa đi xa.',
      'Khi tự học, bên mỗi thuật ngữ, tôi thường đặt một câu hỏi bắt đầu bằng hai tiếng “nếu đổi”. Tôi thử trả lời bằng một chi tiết, sau đó tự hỏi chi tiết ấy cho phép tôi khẳng định đến đâu.'
    ],
    questions: [
      q('Vai trò dẫn chứng', [1,2], 'Khoảnh khắc “Căn phòng im bặt” được đặt ở đầu bài nhằm làm gì?', 'D',
        'Chứng thực định nghĩa mà bạn học vừa đọc là sai.', 'Bài chưa hề chép nội dung định nghĩa để thẩm định.',
        'Chỉ ra rằng cách học của lớp dưới luôn tốt hơn lớp trên.', 'Không có so sánh hai tập thể học sinh.',
        'Kết luận người nghe không hứng thú với tác phẩm được giới thiệu.', 'Im lặng sau một câu hỏi chưa đủ để kết luận về hứng thú.',
        'Tạo một tình huống có vấn đề giữa việc nhắc lại trôi chảy và việc giải thích được một thay đổi.', 'Câu hỏi của em nhỏ chuyển từ nhớ sang vận dụng. Sự im lặng tạo khoảng trống để đoạn sau nêu vấn đề cần bàn.'),
      q('Luận đề', [2,4,5], 'Theo người viết, dấu hiệu thuyết phục của việc hiểu một khái niệm là gì?', 'B',
        'Đọc lại đúng định nghĩa mà không cần nhìn tài liệu.', 'Việc tái hiện có ích nhưng chưa cho thấy khả năng sử dụng.',
        'Dùng khái niệm để lí giải trường hợp cụ thể và nhận ra giới hạn của suy luận.', 'Ghép yêu cầu vận dụng ở đoạn hai với câu hỏi “đến đâu” ở cuối bài. Cả thao tác lẫn mức chắc chắn đều cần được kiểm tra.',
        'Đề xuất được càng nhiều cách hiểu khác thường càng tốt.', 'Tác giả đòi hỏi căn cứ, không đếm số cách hiểu.',
        'Luôn loại bỏ thuật ngữ chuyên môn khi nói chuyện với bạn.', 'Đoạn bốn bảo vệ vai trò của định nghĩa.'),
      q('Phạm vi kết luận', [3], 'Tại sao người viết nhấn mạnh “có thể”?', 'A',
        'Để phân biệt một hướng lí giải có căn cứ với một kết luận duy nhất đã được chứng minh.', 'Việc em thi trượt hỗ trợ giả thuyết về sự tế nhị của anh. Động cơ thật vẫn chưa được xác nhận bằng lời anh hay chi tiết quyết định.',
        'Để phủ định hoàn toàn mối liên hệ giữa hai sự việc.', 'Đoạn văn vừa cho thấy dữ kiện mới làm thay đổi cách hiểu.',
        'Để xác nhận cậu anh không hề biết kết quả của em.', 'Giả thiết nêu rõ cậu anh “vừa hay tin”.',
        'Để nghi ngờ có hay không hành động giấu bằng khen.', 'Hành động được giữ cố định. Động cơ mới là phần suy ra.'),
      q('Thao tác lập luận', [3], 'Thao tác nào thể hiện rõ nhất trong cách đặt hai cách đọc việc giấu bằng khen cạnh nhau?', 'C',
        'Giải thích nguồn gốc từ ngữ bằng cách chiết tự.', 'Không có phân tích từng yếu tố tạo từ.',
        'Bác bỏ bằng cách chỉ ra lỗi trong lời kể của người em.', 'Người em chưa đưa ra một luận điểm bị phản bác.',
        'So sánh hai mức độ tiếp cận thông tin và hiệu quả diễn giải tương ứng.', 'Cùng một hành động được đặt dưới hai điều kiện biết khác nhau. Điểm giống làm nền để sự khác biệt trong cách hiểu hiện rõ.',
        'Chứng minh bằng thống kê phản ứng của nhiều nhóm độc giả.', 'Đoạn chỉ xây dựng một ví dụ giả định.'),
      q('Nghĩa trong ngữ cảnh', [4], 'Hình ảnh “điểm hẹn” diễn tả chính xác nhất vai trò nào của định nghĩa?', 'B',
        'Kết quả cuối cùng mà mọi cách phân tích bắt buộc phải giống nhau.', 'Người viết khuyến khích đi xa hơn điểm hẹn.',
        'Nền tảng chung về nghĩa để những người trao đổi có thể hiểu nhau.', 'Cụm “mỗi người không dùng một nghĩa riêng” giải thích chức năng quy ước chung. Điểm hẹn là nơi bắt đầu thảo luận.',
        'Một địa chỉ để tìm lại câu trả lời mẫu sau giờ học.', 'Không có địa điểm thực trong ẩn dụ này.',
        'Một thỏa thuận không chất vấn những cách đọc khác nhau.', 'Thử thay đổi và tự hỏi giới hạn chính là hoạt động chất vấn.'),
      q('Cách triển khai', [1,2,3,4,5], 'Dòng nào khái quát đúng đường đi của lập luận?', 'D',
        'Nêu định nghĩa, liệt kê các loại điểm nhìn, phân tích một tác phẩm rồi tổng kết lịch sử khái niệm.', 'Thuật ngữ được dùng làm ví dụ, không có bảng phân loại hay lịch sử.',
        'Đề xuất cách học, nêu số liệu kiểm nghiệm, bác bỏ kết quả rồi quay lại cách cũ.', 'Không có số liệu hoặc sự rút lại đề xuất.',
        'Kể hai câu chuyện song song rồi buộc người đọc chọn một nhân vật đáng tin.', 'Cả hai tình huống đều phục vụ một vấn đề về cách học.',
        'Nêu tình huống, đặt vấn đề, thử trên ví dụ, giới hạn nhận định rồi gợi ý tự học.', 'Mốc chuyển nằm ở “Tại sao”, “Hãy thử”, “vẫn cần” và “Khi tự học”. Mỗi mốc mở ra một chức năng mới.'),
      q('Vận dụng', [3,5], 'Cách học nào phù hợp nhất với đề xuất ở cuối bài khi tìm hiểu nhịp thơ?', 'C',
        'Đếm số tiếng ở mọi dòng rồi học thuộc kết quả đếm.', 'Có nhận diện nhưng chưa thử sự thay đổi hay diễn giải hiệu quả.',
        'Thay mọi dấu câu rồi kết luận cách đọc của mình là duy nhất.', 'Tuy có thay đổi, kết luận tuyệt đối vượt quá căn cứ.',
        'Thử hai chỗ ngắt ở một dòng, đọc thành tiếng và dùng ngữ cảnh để lí giải sắc thái của từng cách.', 'Thay một yếu tố, quan sát hiệu quả rồi đối chiếu văn cảnh là ba việc có thể tự kiểm tra. Cách này không buộc mọi dòng thơ có một nhịp duy nhất.',
        'Tìm câu bình có thuật ngữ nhịp điệu rồi ghi dưới nhan đề.', 'Việc chép lại chưa vận dụng thuật ngữ vào câu thơ.')
    ]
  };
  const chair = {
    genre: 'prose', title: 'Chiếc ghế ngoài khuôn hình',
    text: [
      'Trong tấm ảnh cả lớp chụp năm ấy có một chiếc ghế trống ở mép phải. Lần nào nhìn thấy nó tôi cũng nhớ buổi chiều mình đã hết sức cố gắng để cái ghế ấy biến đi.',
      'Hôm đó, tôi được giao đặt máy. Sân trường sau mưa chỉ còn một khoảnh gạch khô dưới giàn giấy. Tôi bảo các bạn ngồi sát vào. Bác Tư bảo vệ vừa kê xong chiếc ghế cuối thì có tiếng xe gọi ngoài cổng. Bác rút chùm chìa khóa, chạy ra.',
      'Tôi ghé mắt vào màn hình. Thừa một ghế. Tôi nhích chân máy sang trái. Cô chủ nhiệm bỗng nói: “Em cho cô xem với.” Cô nhìn rất lâu rồi kéo cái ghế vào gần hơn, sát chỗ cô ngồi.',
      '“Thế này có lệch không cô?” tôi hỏi. Cô cười: “Chờ một chút nhé.” Mấy đứa phía sau đã rục rịch. Nắng trên giàn giấy rút rất nhanh. Tôi bấm nút hẹn giờ, chạy về chỗ. Đèn chớp.',
      'Lúc chúng tôi ùa vào xem ảnh, bác Tư quay lại, hai ống quần xắn cao. Bác nhìn màn hình, lấy ngón tay còn đọng nước chạm nhẹ vào lưng ghế. “Ừ, chỗ bác đây rồi.”',
      'Mười năm sau lớp nhờ tôi phóng tấm ảnh ấy. Anh thợ chỉ vào mép phải: “Cắt đến đây cho cân nhé?”. Tôi giữ tay anh. Lúc đó tôi mới nhận ra mình đã chừa cho cái ghế một khoảng rộng bằng vai một người.'
    ],
    questions: [
      q('Ngôi kể', [1,2,6], 'Nhận định nào mô tả đúng người kể chuyện?', 'A',
        'Một người trong lớp kể ở ngôi thứ nhất, nhìn lại việc mình từng tham gia.', '“Tôi được giao đặt máy” định vị người kể trong sự kiện. Lời nhìn lại sau mười năm tạo khoảng cách với cái tôi lúc bấm máy.',
        'Một người kể toàn tri đứng ngoài lớp và biết rõ suy nghĩ của bác Tư.', 'Ta chỉ thấy bác qua cử chỉ và lời nói.',
        'Cô chủ nhiệm tự thuật qua đại từ “tôi”.', 'Người kể gọi nhân vật khác là cô chủ nhiệm.',
        'Anh thợ phóng ảnh kể lại câu chuyện của khách hàng.', 'Anh thợ xuất hiện cuối truyện trong lời kể của “tôi”.'),
      q('Thời gian trần thuật', [1,2,6], 'Cách sắp xếp thời gian nào tạo nên kết cấu truyện?', 'C',
        'Kể liên tục từng sự việc trong đúng một buổi chiều.', 'Cụm “Mười năm sau” mở thêm một thời điểm.',
        'Mở ở lần phóng ảnh, kể xuôi mười năm rồi quay về ngày chụp.', 'Mở đầu là lời bình về ảnh, lần phóng ảnh được kể ở cuối.',
        'Từ lời nhìn lại bức ảnh trở về buổi chụp, sau đó chuyển tới sự việc mười năm sau buổi chụp.', 'Các mốc “năm ấy”, “Hôm đó” và “Mười năm sau” cho thấy khác biệt giữa thứ tự kể và thứ tự trải nghiệm.',
        'Luân phiên hai câu chuyện độc lập của bác Tư và anh thợ.', 'Cả hai nhân vật đều gắn với một tấm ảnh.'),
      q('Điểm nhìn', [3,5], 'Vì sao câu “Thừa một ghế.” lúc đầu nghe rất tự nhiên nhưng về sau lại khiến người đọc phải nghĩ lại?', 'B',
        'Vì sau đó người kể phát hiện mình đếm thiếu số học sinh.', 'Không có sự điều chỉnh sĩ số.',
        'Vì cách nhìn của người lo bố cục lúc đầu chưa tính đến ý nghĩa của chỗ ngồi với bác Tư.', 'Câu ngắn nảy ra khi nhìn qua màn hình. Từ “chỗ bác” sau đó thêm một quan hệ con người vào vật mà “tôi” chỉ thấy là thừa.',
        'Vì chiếc ghế thật ra bị gãy và cần thay trước khi chụp.', 'Sự thay đổi thuộc cách hiểu, không có chi tiết ghế hỏng.',
        'Vì cô giáo ra lệnh lớp phải tháo bớt ghế.', 'Cô kéo ghế lại gần mình.'),
      q('Chi tiết nghệ thuật', [2,3,4,5], 'Cặp chi tiết nào là căn cứ mạnh nhất cho cách hiểu cô muốn dành một chỗ cho bác Tư?', 'D',
        'Khoảnh sân khô và hai ống quần bác xắn cao.', 'Cặp này làm rõ bối cảnh sau mưa.',
        'Đám bạn ngồi sát và máy ảnh có nút hẹn giờ.', 'Hai chi tiết gắn với việc chụp chung.',
        'Nắng rút nhanh và mấy bạn bắt đầu rục rịch.', 'Đó là sức ép thời gian lên người chụp.',
        'Cô kéo ghế về sát mình rồi đề nghị mọi người chờ sau khi bác chạy ra cổng.', 'Kết nối hai hành động của cô với sự vắng mặt tạm thời của bác. Câu “chỗ bác” củng cố cách hiểu mà truyện không nói thành lời.'),
      q('Lời thoại', [5], 'Cách hiểu nào sát nhất với lời “Ừ, chỗ bác đây rồi”?', 'C',
        'Bác nhận nhầm bóng mình xuất hiện trên lưng ghế.', 'Truyện vẫn gọi đó là ghế trống.',
        'Bác đang chỉ chỗ để cất chiếc ghế sau buổi chụp.', 'Bác chạm màn hình, không sắp xếp sân trường.',
        'Bác nhận ra một dấu hiệu mình vẫn được tính vào tập thể dù thiếu mặt trong ảnh.', 'Từ “chỗ” gắn với cử chỉ chạm vào ảnh chiếc ghế. Một chỗ trống vật chất trở thành sự hiện diện trong tình cảm.',
        'Bác trách mọi người đã dùng nhầm ghế của phòng bảo vệ.', 'Không có bằng chứng về quyền sở hữu hay giọng trách cứ.'),
      q('Nhịp kể', [4], 'Tác dụng của chuỗi “Mấy đứa… rục rịch. Nắng… rút rất nhanh… Đèn chớp.” là gì?', 'A',
        'Dồn cảm giác gấp gáp, giúp lí giải vì sao người kể bấm máy khi chưa chờ được bác.', 'Chuyển nhanh từ người sang ánh sáng rồi đến thao tác chụp. Câu kết rất ngắn khép lại cơ hội chờ thêm.',
        'Kéo dài thời gian để người kể bình luận về tuổi học trò.', 'Đoạn chủ yếu ghi các động tác liên tiếp.',
        'Báo hiệu một cơn mưa mới đã làm hỏng bức ảnh.', 'Không có kết quả ảnh hỏng hay mưa mới.',
        'Chuyển điểm nhìn vào nội tâm bác Tư ngoài cổng.', 'Đoạn vẫn giới hạn trong những gì người chụp thấy.'),
      q('Cấu tứ', [3,6], 'Đề nghị “Cắt đến đây cho cân nhé?” có vai trò gì trong kết cấu?', 'B',
        'Tạo thêm một sự cố kĩ thuật khiến tấm ảnh không thể phóng.', 'Không có bằng chứng về trở ngại kĩ thuật.',
        'Đặt người kể trước lựa chọn giống ngày cũ để sự thay đổi trong phản ứng được bộc lộ.', 'Động tác nhích máy ngày trước và giữ tay anh thợ hôm nay đều xoay quanh mép phải. Một tình huống lặp lại làm bật sự đổi khác.',
        'Lí giải vì sao lớp đã chọn bác Tư làm người chụp ảnh.', 'Người đặt máy là “tôi”.',
        'Xác nhận người kể đã muốn giữ nguyên chiếc ghế ngay từ đầu.', 'Mở truyện nói rõ “tôi” từng cố làm ghế biến đi.'),
      q('Chủ đề', [1,5,6], 'Ý nghĩa nào được gợi sâu nhất từ “một khoảng rộng bằng vai một người”?', 'D',
        'Giá trị của ảnh tập thể nằm ở cách đo chính xác khoảng cách giữa từng ghế.', 'Đơn vị “vai một người” đưa liên tưởng vượt ra ngoài phép đo.',
        'Kí ức thiếu xác thực nên ảnh cũ phải được chỉnh sửa thường xuyên.', 'Nhân vật ngăn thao tác cắt ảnh.',
        'Thời gian khiến người kể quên hẳn những người từng có mặt trong lớp.', 'Cả câu chuyện cho thấy kí ức đã trở lại.',
        'Sự gắn bó có thể được lưu giữ bằng chính khoảng trống dành cho người vắng mặt.', 'Từ “ghế” sang “vai một người” là sự chuyển từ vật đến người. Câu kết làm đầy ý nghĩa cho khoảng trống được nêu ngay đầu truyện.')
    ]
  };
  const rain = {
    genre: 'information', title: 'Sau một trận mưa, nước đi đâu?',
    source: 'Cơ chế thấm và dòng chảy được diễn giải theo USGS Water Science School. Thí nghiệm và số liệu dưới đây được giả định để luyện đọc biểu đồ.',
    references: [['USGS · Impervious Surfaces and Flooding', 'https://www.usgs.gov/water-science-school/science/impervious-surfaces-and-flooding']],
    text: [
      'Cùng nhận một lượng mưa, một bãi đất có cây và một sân lát kín có thể đưa những lượng nước rất khác nhau vào rãnh thoát. Một phần nước có thể ngấm xuống đất. Phần chảy trên bề mặt gọi là dòng chảy mặt. Ở nơi diện tích ít thấm tăng lên, lượng nước chảy tràn trên bề mặt thường tăng nếu các điều kiện khác tương đương.',
      'Để hình dung cơ chế này, xét một mô hình giả định. Ba khay có diện tích, độ dốc và lớp đất ban đầu như nhau. Khay A để hở toàn bộ đất. Khay B phủ kín một nửa mặt đất bằng vật liệu không thấm. Khay C phủ kín toàn bộ. Mỗi khay nhận đều 10 lít nước trong 5 phút. Nhóm học sinh thu riêng nước chảy trên mặt qua mép dưới mỗi khay, đến hết phút thứ mười tính từ lúc bắt đầu tưới.',
      'Biểu đồ cho biết lượng thu được ở lần thử này. Phần nước chưa vào bình có thể đã thấm vào đất, còn đọng trên khay hoặc chưa kịp chảy tới bình. Nhóm không đo riêng các phần đó. Mô hình cũng không tái hiện hệ thống cống của một khu phố.'
    ],
    figure: { type: 'figure', src: './assets/images/khay-nuoc.svg', alt: 'Nước chảy mặt thu được đến hết phút thứ mười. Khay A có 2 lít, B có 5 lít, C có 8 lít. Mỗi khay nhận 10 lít.', caption: 'Lượng nước chảy mặt thu được trong 10 phút (lít). Dữ liệu mô phỏng cho bài tập.' },
    questions: [
      q('Tra cứu', [2,4], 'Đại lượng nào thực sự được biểu diễn bằng chiều dài các thanh?', 'B',
        'Lượng nước tưới lên từng khay trong mười phút.', 'Thời gian tưới là năm phút, lượng tưới như nhau.',
        'Thể tích nước chảy mặt đã vào từng bình tính đến hết phút thứ mười.', 'Ghép tên biểu đồ, đơn vị lít và mốc dừng thu nước. Đại lượng được đo là thể tích tích lũy, không phải tốc độ ở phút cuối.',
        'Tốc độ nước thấm xuống đất tính bằng lít mỗi phút.', 'Trục dùng lít và không đo trực tiếp nước thấm.',
        'Phần trăm diện tích được phủ vật liệu không thấm.', 'Độ phủ là điều kiện được thay đổi, chưa phải kết quả đo.'),
      q('Đọc sơ đồ', [2,4], 'Tính theo lượng nước tưới vào từng khay, tỉ lệ thu được ở C cao hơn ở B bao nhiêu điểm phần trăm?', 'C',
        '3 điểm phần trăm.', '8 − 5 = 3 là chênh lệch thể tích tính bằng lít.',
        '60 điểm phần trăm.', 'Lấy 3 chia 5 được mức tăng tương đối 60% so với B, không phải hiệu hai tỉ lệ thu.',
        '30 điểm phần trăm.', 'Khay C thu 8/10 = 80%, B thu 5/10 = 50%. Hiệu hai tỉ lệ là 80 − 50 = 30 điểm phần trăm.',
        '50 điểm phần trăm.', '50% chỉ là tỉ lệ của riêng B.'),
      q('Phạm vi kết luận', [2,3,4], 'Vì sao chưa thể khẳng định đúng 8 lít đã thấm vào đất ở khay A?', 'D',
        'Vì nhóm không biết khay A đã nhận bao nhiêu nước.', 'Mỗi khay nhận 10 lít.',
        'Vì khay A được phủ hoàn toàn bằng vật liệu không thấm.', 'Khay C mới được phủ kín hoàn toàn. Khay A để hở toàn bộ đất.',
        'Vì biểu đồ chỉ cho tỉ lệ phần trăm, thiếu số lít nước thu được.', 'Thanh A ghi trực tiếp 2 lít.',
        'Vì 8 lít là phần chưa thu được, bao gồm cả những khả năng khác ngoài thấm.', 'Phép trừ 10 − 2 cho biết lượng chưa vào bình. Đoạn cuối nêu nước còn đọng hoặc đang chảy, nên chưa thể gán tất cả cho sự thấm.'),
      q('Điều kiện', [1,2], 'Việc giữ cùng diện tích, độ dốc, lớp đất, cách tưới và thời gian hứng nước chủ yếu nhằm mục đích gì?', 'A',
        'Giảm ảnh hưởng của các yếu tố khác khi so sánh tác động của độ phủ.', 'Đọc ngược từ đặc điểm khác nhau giữa ba khay là độ phủ. Giữ các điều kiện khác tương đương giúp so sánh kết quả hợp lí hơn.',
        'Bảo đảm ba bình thu được cùng một thể tích nước.', 'Các giá trị 2, 5, 8 khác nhau.',
        'Tái hiện đầy đủ hoạt động của cống trong khu phố.', 'Đoạn cuối loại trừ phạm vi này.',
        'Tự động tách riêng lượng nước đọng với lượng nước đã ngấm.', 'Nhóm chỉ hứng nước chảy mặt.'),
      q('Suy luận', [1,2,3,4], 'Dòng nào thích hợp nhất để ghi dưới biểu đồ như một nhận xét khoa học?', 'C',
        'Cứ phủ thêm 10% diện tích thì ở mọi khu phố lượng nước thu sẽ tăng đúng 0,6 lít.', 'Ba điểm của mô hình chưa cho quy luật tuyến tính phổ quát hay số đo cho một thành phố.',
        'Cứ sau năm phút tưới, nước chảy mặt của mọi khay sẽ ngừng ngay.', 'Thời điểm dừng tưới không xác định thời điểm dừng chảy.',
        'Trong lần thử này, khay có phần phủ lớn hơn thu được nhiều nước chảy mặt hơn ở cùng mốc đo.', 'Nhận xét giữ đúng ba giới hạn là lần thử, đại lượng và thời điểm. Các số tăng cùng độ phủ mà không cần ngoại suy sang nơi khác.',
        'Mọi nơi có mặt sân lát kín chắc chắn ngập ngay sau một trận mưa.', 'Ngập còn liên quan khả năng thoát nước, điều mà mô hình chưa khảo sát.')
    ]
  };
  const vote = {
    genre: 'argument', title: 'Phiếu bầu cho một bóng cây',
    text: [
      'Lớp tôi từng định chọn chỗ đặt ghế đá bằng một cuộc bỏ phiếu. Gốc phượng được nhiều phiếu nhất. Trước khi chuyển ghế, bạn trực thư viện hỏi: “Các bạn bỏ phiếu thường ra sân vào giờ nào?”.',
      'Đa số chúng tôi ra sân buổi sáng. Nhóm đọc sách buổi chiều ít người hơn nhiều. Đến ba giờ, nắng đã chiếm trọn gốc phượng, còn một vệt bóng râm nằm sát bức tường phía tây. Nếu mục tiêu là để ghế có người ngồi được vào cả hai buổi, lá phiếu sáng nay đã trả lời một câu hỏi hẹp hơn câu hỏi chúng tôi cần giải quyết.',
      'Tôi không nghĩ nên gạt bỏ biểu quyết. Khi các phương án đã được mô tả đủ rõ và mọi người có cơ hội cân nhắc, lá phiếu giúp nhóm đi đến quyết định. Điều cần dè chừng là sự tiện lợi của con số. Nó dễ khiến ta quên hỏi ai thường vắng mặt trong lúc đếm và cái gì chưa được đem ra cho mọi người lựa chọn.',
      'Một bạn phản đối: “Làm sao hỏi hết những người có thể ngồi ghế?”. Đúng, không cuộc họp nào có thể chứa hết những người sẽ đến sân trường. Nhưng chỉ cần đi một vòng sân vào buổi chiều và nghe thêm nhóm đọc sách, chúng tôi đã có thể phát hiện một điều đủ làm thay đổi phương án ban đầu.',
      'Trước lúc đếm phiếu, hãy thử đếm những góc nhìn còn thiếu. Có khi điều ta phải sửa đầu tiên chính là câu hỏi trên tờ phiếu.'
    ],
    questions: [
      q('Luận đề', [2,3,5], 'Quan điểm trung tâm của văn bản là gì?', 'D',
        'Một phương án có ít người ủng hộ thường có lợi cho tập thể hơn.', 'Văn bản không lấy thiểu số làm tiêu chí thay thế.',
        'Mọi quyết định của học sinh đều phải qua khảo sát kéo dài cả ngày.', 'Một vòng sân chiều là ví dụ, không phải thủ tục chung.',
        'Cách duy nhất để đặt ghế hợp lí là chọn sát tường phía tây.', 'Câu chuyện chưa công bố địa điểm cuối cùng.',
        'Cần kiểm tra phạm vi câu hỏi và những góc nhìn bị bỏ sót trước khi dựa vào kết quả biểu quyết.', 'Tình huống chiếc ghế minh họa hai thiếu hụt. Đoạn giữa bảo lưu vai trò bỏ phiếu và đoạn cuối chuyển thành nguyên tắc ra quyết định.'),
      q('Nghĩa trong ngữ cảnh', [1,2], '“Một câu hỏi hẹp hơn” nhiều khả năng là câu hỏi nào?', 'A',
        'Những người có mặt, chủ yếu dùng sân buổi sáng, thích vị trí nào?', 'Phiếu phản ánh sở thích của nhóm được hỏi với thói quen cụ thể. Mục tiêu ban đầu còn bao gồm khả năng dùng ghế vào buổi chiều.',
        'Làm thế nào duy trì bóng mát cho toàn bộ sân trường suốt năm?', 'Phạm vi này rộng hơn vấn đề đặt ghế.',
        'Vị trí nào đồng thời có ích cho người dùng cả sáng lẫn chiều?', 'Đây chính là câu hỏi cần giải quyết.',
        'Nhà trường có nên xây lại thư viện cạnh sân hay không?', 'Thư viện được nhắc đến qua người trực chứ chưa phải đối tượng bỏ phiếu.'),
      q('Phép liên kết', [3], 'Hai câu mở đầu đoạn ba có quan hệ nào với lập luận trước đó?', 'B',
        'Rút lại nhận xét về giới hạn của lá phiếu sáng nay.', 'Giới hạn vẫn được khẳng định ở cuối đoạn.',
        'Ngăn cách hiểu cực đoan bằng cách nêu điều kiện để biểu quyết vẫn có ích.', 'Tác giả dự phòng suy luận “thế thì bỏ phiếu vô ích”. Câu có từ “Khi” nêu điều kiện để công cụ phát huy tác dụng.',
        'Chuyển hẳn sang một vấn đề mới là cách đếm phiếu hợp lệ.', 'Bài vẫn bàn về giá trị của quyết định.',
        'Khẳng định ý kiến cá nhân quan trọng hơn mọi ý kiến tập thể.', 'Tác giả chấp nhận vai trò của quyết định nhóm.'),
      q('Phản biện', [4], 'Giả định ngầm nào trong lời phản đối ở đoạn bốn được tác giả tháo gỡ?', 'C',
        'Mọi người đều có thể nhìn thấy sân vào buổi chiều.', 'Người phản đối đang hỏi về số người cần tham vấn.',
        'Số đông chắc chắn không thể chọn đúng chỗ đặt ghế.', 'Lời phản đối không hề phủ nhận lựa chọn của số đông.',
        'Muốn bổ sung góc nhìn một cách có ích thì phải hỏi được tất cả những người liên quan.', 'Người viết đồng ý không thể hỏi hết, rồi đưa trường hợp chỉ cần hỏi thêm một nhóm đã có thông tin đáng giá. Một phản ví dụ đủ làm yếu đòi hỏi tuyệt đối.',
        'Một cuộc họp có thể chứa hết những người sẽ đến sân trường.', 'Hai bên cùng thừa nhận việc tập hợp đầy đủ là khó khả thi.'),
      q('Ý kiến và bằng chứng', [2,3,5], 'Trong phạm vi câu chuyện, chi tiết nào có thể kiểm tra trực tiếp bằng quan sát vào một giờ cụ thể?', 'A',
        'Lúc ba giờ chiều, gốc phượng đã nằm trọn trong nắng.', 'Đây là mô tả có đối tượng và thời điểm xác định trong câu chuyện. Khả năng kiểm tra khác với một phán đoán về điều nên làm.',
        'Điều cần dè chừng là sự tiện lợi của con số.', 'Cụm “cần dè chừng” biểu lộ đánh giá.',
        'Không nên gạt bỏ phương thức biểu quyết.', 'Đây là quan điểm của người viết.',
        'Trước lúc đếm phiếu, hãy thử đếm góc nhìn còn thiếu.', 'Đây là lời khuyên sử dụng cách nói hình ảnh.'),
      q('Ngôn ngữ', [3,5], 'Lặp từ “đếm” trong câu áp cuối tạo hiệu quả chủ yếu nào?', 'D',
        'Đưa ra một công thức số học để tính mức độ công bằng.', '“Góc nhìn” không được quy thành đơn vị tính điểm.',
        'Đồng nhất một góc nhìn với đúng một tờ phiếu.', 'Những người khác nhau có thể có chung góc nhìn.',
        'Nhấn vào lỗi cộng sai tổng số phiếu của lớp.', 'Vấn đề xảy ra trước khâu cộng phiếu.',
        'Mượn thao tác quen thuộc với con số để nhấn mạnh việc nhận diện những trải nghiệm chưa được xét đến.', 'Cùng một động từ nối hai đối tượng khác nhau. Từ phiếu có thể đếm cụ thể, câu văn chuyển sự chú ý sang phần nằm ngoài con số.'),
      q('Vận dụng', [2,3,4], 'Thư viện muốn chọn giờ mở cửa cho cả học sinh đi xe buýt và học sinh ở gần. Cách làm nào sát với bài viết nhất?', 'B',
        'Mở phiếu ở thư viện lúc tan học và dùng ngay kết quả của những bạn đang ở lại.', 'Cách lấy ý kiến có thể bỏ sót người bắt xe về sớm.',
        'Tìm giờ xe, hỏi cả hai nhóm về khung giờ có thể đến rồi đưa các phương án khả thi ra biểu quyết.', 'Kiểm tra ràng buộc thực tế và lắng nghe nhóm dễ vắng mặt trước khi xây dựng phương án. Cuối cùng vẫn dùng biểu quyết đúng vai trò.',
        'Giao hẳn việc quyết định cho một bạn phải đi xe buýt rất xa.', 'Chỉ chuyển quyền quyết định sang một trải nghiệm đơn lẻ khác.',
        'Hoãn mọi thử nghiệm cho đến khi từng học sinh đều trả lời đủ bảng hỏi.', 'Đoạn bốn đã lí giải vì sao thu đủ mọi ý kiến không phải điều kiện bắt buộc.')
    ]
  };
  const play = {
    genre: 'drama', title: 'Trước phút mở màn',
    text: [
      '(Sau cánh gà. Đồng hồ chỉ bảy giờ kém hai phút. Mai cầm tấm biển “Suất diễn có phụ đề”. An quỳ bên một chiếc máy chiếu. Trên màn vải chỉ có một ô sáng trắng.)',
      'MAI – Mở màn thôi. Ngoài kia họ bắt đầu vỗ tay rồi.\nAN – Chữ chưa lên.\nMAI – Diễn viên vẫn thuộc lời mà.\nAN – Thế mười hai bạn ở hàng ghế đầu đọc lời bằng gì?',
      '(Mai lật úp tấm biển. Tiếng vỗ tay ngoài rạp thưa dần.)\nMAI – Bây giờ chạy đi mượn máy khác thì lỡ cả suất diễn.\nAN – Cậu thử ngồi ở hàng ghế đầu đi.',
      '(An tắt tiếng đoạn phim mở đầu. Trên màn, hai diễn viên đối diện, môi mấp máy. Mai nhìn. Một hồi lâu.)\nMAI – Họ vừa cãi nhau hay vừa làm lành?\nAN – Cậu viết đoạn ấy mà.',
      '(Có tiếng gõ cửa. Một tờ giấy gấp đôi được luồn vào. Mai mở ra.)\nMAI – “Tụi mình có bản in lời thoại từ buổi tập. Cho tụi mình biết lúc nào sang trang nhé.”',
      '(Mai đặt ngửa tấm biển, lấy bút viết vào mặt sau. An nhìn đồng hồ.)\nMAI – Cho tớ mượn hai phút. Tớ sẽ ra nói rõ chuyện máy chiếu, hỏi xem các bạn có đồng ý dùng bản in không.\nAN – Còn tấm biển?\nMAI – (Giơ mặt vừa viết. Một con số 1 thật lớn.) Tớ xin vai mới.\n(Từ phía hàng ghế đầu, một bàn tay giơ lên. Rồi một bàn tay nữa. Đèn sân khấu sáng dần.)'
    ],
    questions: [
      q('Chỉ dẫn sân khấu', [1,2], 'Chi tiết nào trong chỉ dẫn mở đầu trực tiếp tạo sức ép thời gian cho cuộc đối thoại?', 'C',
        'Mai cầm tấm biển có phụ đề.', 'Tấm biển gợi lời hứa với khán giả.',
        'An quỳ bên máy chiếu.', 'Tư thế cho thấy An đang xử lí một trục trặc.',
        'Đồng hồ chỉ bảy giờ kém hai phút.', 'Mốc giờ đặt cạnh lời giục mở màn và tiếng vỗ tay khiến người xem cảm thấy thời gian để quyết định còn rất ít.',
        'Một ô sáng trắng trên màn vải.', 'Ô sáng gợi sự cố thiết bị. Đồng hồ mới trực tiếp tạo mốc thời gian.'),
      q('Xung đột kịch', [2,3], 'Xung đột chính ở đầu cảnh kịch là gì?', 'B',
        'Diễn viên muốn đổi lời còn người viết muốn giữ nguyên kịch bản.', 'Không có cuộc tranh luận về sửa lời.',
        'Mong muốn mở màn kịp lúc đối diện yêu cầu bảo đảm khán giả có thể theo dõi lời thoại.', 'Mai chú ý tiếng vỗ tay và việc lỡ suất. An hỏi người ở hàng đầu sẽ đọc bằng gì. Hai đòi hỏi đều có lí nên tạo ra thế khó.',
        'Mai muốn mượn máy mới còn An muốn hủy hẳn suất diễn.', 'Mai nêu bất lợi của việc mượn máy. An chưa đề nghị hủy.',
        'Người ở hàng đầu muốn lên sân khấu nhưng bị hai nhân vật từ chối.', 'Mảnh giấy đề xuất một cách theo dõi lời thoại.'),
      q('Hành động kịch', [3,4], 'An tắt tiếng đoạn phim ngay sau lời mời Mai thử ngồi hàng đầu để làm gì?', 'A',
        'Tạo tình huống cho Mai trực tiếp trải nghiệm khó khăn khi thiếu kênh tiếp nhận lời thoại.', 'Câu hỏi về cãi nhau hay làm lành cho thấy chỉ nhìn hình chưa đủ phân biệt ý nghĩa. Hành động có sức thuyết phục mà không cần diễn giảng.',
        'Kiểm tra xem diễn viên có nói đúng lời thoại đã thuộc không.', 'Tắt tiếng khiến việc kiểm tra lời nói khó hơn.',
        'Thông báo bằng hình ảnh rằng suất diễn đã bị hủy.', 'Đây là thao tác thử sau cánh gà.',
        'Giúp Mai tập trung viết lại phần mở đầu cho ngắn.', 'Không có yêu cầu thay phần mở đầu.'),
      q('Hàm ý', [4], 'Câu “Cậu viết đoạn ấy mà” tác động đến Mai bằng cách nào?', 'D',
        'Đổ lỗi cho Mai vì viết một đoạn đối thoại quá dài.', 'Độ dài không được nhắc đến.',
        'Nhắc Mai rằng chỉ tác giả mới được quyền thay đổi lời.', 'Vấn đề là khả năng hiểu, không phải quyền sửa văn bản.',
        'Đề nghị Mai bước ra đọc thay toàn bộ diễn viên.', 'Không có lời giao vai đọc ở đây.',
        'Gợi một nghịch lí: ngay người viết cũng khó đoán ý khi chỉ thấy hình, huống hồ người xem lần đầu.', 'Đặt câu đáp sát câu hỏi của Mai. An nhắc lợi thế biết trước nội dung để làm rõ sức nặng của trở ngại vừa trải qua.'),
      q('Bước ngoặt', [3,5,6], 'Tờ giấy từ ngoài cửa đã thay đổi thế kịch ra sao?', 'B',
        'Xác nhận rằng máy chiếu vừa được sửa xong.', 'Mai vẫn dự định thông báo về sự cố.',
        'Mở ra phương án phối hợp dùng bản in khi hai nhân vật đang mắc kẹt giữa diễn ngay và chờ máy.', 'Bản in có sẵn giải quyết một phần trở ngại. Việc báo số trang còn lại tạo ra hành động mới cho Mai.',
        'Chuyển câu chuyện sang việc tìm người viết kịch bản mới.', 'Bản in sử dụng lời thoại của buổi tập.',
        'Khép lại mọi vướng mắc vì khán giả không cần hỗ trợ nữa.', 'Người viết giấy vẫn cần biết lúc sang trang.'),
      q('Chi tiết nghệ thuật', [1,3,6], 'Chuỗi động tác nào giúp nhận ra rõ nhất sự thay đổi trong cách Mai ứng xử với lời hứa về phụ đề?', 'C',
        'An quỳ, An tắt tiếng, An nhìn đồng hồ.', 'Đây là hành động của An.',
        'Vỗ tay, gõ cửa, giơ tay.', 'Đây là tín hiệu từ khán giả.',
        'Cầm biển, lật úp rồi dùng mặt sau của biển để báo số trang.', 'Cùng một đạo cụ nối ba thời điểm. Từ lúng túng trước một cam kết khó giữ, Mai tìm cách thực hiện phần trách nhiệm của mình bằng phương tiện khác.',
        'Đọc bản in, sửa lời thoại, bước vào vai diễn viên chính.', 'Mai đọc giấy nhắn và viết con số, không sửa lời thoại.'),
      q('Hàm ý', [5,6], 'Có căn cứ nhất để hiểu “vai mới” của Mai là vai nào?', 'A',
        'Người báo số trang tương ứng với diễn biến trên sân khấu nếu khán giả chấp thuận.', 'Lời nhờ báo lúc sang trang kết nối trực tiếp với số 1. Điều kiện đồng ý vẫn được giữ vì Mai mới dự định ra hỏi.',
        'Người đóng thay một diễn viên quên lời trong phim.', 'Các diễn viên vẫn thuộc lời theo lời Mai.',
        'Người dịch toàn bộ kịch bản sang một ngôn ngữ khác.', 'Văn bản chỉ đề cập bản in có sẵn.',
        'Người sửa máy chiếu trong thời gian biểu diễn.', 'Con số được viết trên biển chứ không liên quan linh kiện máy.'),
      q('Phạm vi kết luận', [5,6], 'Nhận xét nào về đoạn kết tôn trọng nhất giới hạn của văn bản?', 'D',
        'Cả mười hai bạn đều đã xác nhận bản in hoàn toàn thay được phụ đề.', 'Hai bàn tay và ánh đèn chưa xác nhận ý kiến của cả nhóm.',
        'Các bàn tay giơ lên chứng minh họ đồng loạt yêu cầu trả vé.', 'Không có lời hay hành động đòi trả vé.',
        'Đèn sáng chứng tỏ thiết bị đã hoạt động và lời đã hiện trên màn.', 'Đèn sân khấu khác với chữ từ máy chiếu.',
        'Cử chỉ đáp lại và ánh sáng gợi khả năng cùng tháo gỡ trở ngại, còn kết quả của cả suất diễn để ngỏ.', 'Chỉ dẫn cuối tạo một hướng mở tích cực. Văn bản dừng trước khi cho biết mọi khán giả có đồng ý hay suất diễn diễn ra thế nào.')
    ]
  };

  function literature(section, prompt, guidelines) {
    return { prompt: 'Viết đoạn văn khoảng 200–250 chữ ' + prompt, guidelines,
      referenceText: section.title + '\n\n' + section.text.map(x => Array.isArray(x) ? x.join('\n') : x).join('\n\n') };
  }
  function social(prompt, guidelines) {
    return { prompt: 'Viết bài văn khoảng 600 chữ ' + prompt, guidelines };
  }
  window.HSCA_EXTRA_EXAMS = [
    {
      code: '06', title: shirt.title, sections: [eclipse, correction, shirt],
      essays: [
        literature(shirt, 'phân tích sự chuyển biến trong tình cảm của người con qua hai thao tác thả gấu áo và gập tay áo ở bài thơ Đường gấu áo (ngữ liệu 3).', [
          'Chốt một ý về sự đổi vai chăm sóc. Chọn đúng hai động tác và xác định ai thực hiện mỗi động tác.',
          'Nối vệt vải xanh trong tuổi nhỏ với khoảng trời xanh trong tay con. Giải thích vì sao một nếp gấp có thể giữ kí ức.',
          'Đọc tương phản giữa lời đáp rất ngắn với việc luồn chỉ mãi chưa qua. Khép đoạn bằng một nhận xét riêng về sự trưởng thành.'
        ]),
        social('bàn về cách người trẻ biến một lời góp ý thành sự tiến bộ có thể nhận ra trong lần làm tiếp theo.', [
          'Phân biệt nghe, sửa một sản phẩm và thay đổi cách làm. Nêu rõ tiêu chí để nhận ra tiến bộ.',
          'Phân tích một lần nhận phản hồi cụ thể. So sánh hành động trước và sau, chỉ ra cơ chế tạo thay đổi.',
          'Thử phản biện trường hợp góp ý thiếu căn cứ. Đề xuất cách kiểm tra lời khuyên và tự đánh giá ở lần sau.'
        ])
      ]
    },
    {
      code: '07', title: chair.title, sections: [xoe, translation, chair],
      essays: [
        literature(chair, 'phân tích vai trò của chi tiết chiếc ghế trống đối với sự thay đổi trong cách nhìn của nhân vật “tôi” ở ngữ liệu 3.', [
          'Đặt động tác nhích chân máy bên cạnh việc giữ tay anh thợ để nêu sự thay đổi.',
          'Phân tích lời bác Tư và đơn vị đo bằng vai người. Chỉ ra điểm nhìn giới hạn khiến ý nghĩa chiếc ghế hiện ra muộn.',
          'Đánh giá cách kể nhìn lại sau mười năm. Tránh gán cho người kể một chủ ý đã được tính trước từ lúc chụp.'
        ]),
        social('trình bày suy nghĩ về việc tự đặt câu hỏi để phân biệt cảm giác quen thuộc với sự hiểu biết thực sự trong học tập.', [
          'Nêu một dấu hiệu quan sát được của hiểu biết, chẳng hạn giải thích được tình huống mới.',
          'Dùng một trải nghiệm học tập để làm rõ quan hệ giữa đặt câu hỏi, thử lại và phát hiện lỗ hổng.',
          'Cân nhắc vai trò của ghi nhớ và tri thức nền. Đề xuất một cách tự kiểm tra mà học sinh có thể dùng ngay.'
        ])
      ]
    },
    {
      code: '08', title: play.title, sections: [rain, vote, play],
      essays: [
        literature(play, 'phân tích tác dụng của đạo cụ tấm biển trong việc thể hiện diễn biến tâm lí của Mai ở cảnh kịch Trước phút mở màn (ngữ liệu 3).', [
          'Xác định thế khó của Mai và ý nghĩa của dòng chữ ban đầu trên biển.',
          'Từ cử chỉ lật úp đến việc viết số 1, kết hợp lời thoại và hành động để phân tích biến chuyển tâm lí.',
          'Lí giải cách đạo cụ làm cho thay đổi bên trong trở thành điều khán giả nhìn thấy. Giữ độ mở của kết thúc.'
        ]),
        social('bàn về trách nhiệm lắng nghe những người ít có cơ hội lên tiếng khi người trẻ cùng ra một quyết định chung.', [
          'Nêu vấn đề về cơ hội tham gia và chất lượng quyết định. Tránh đồng nhất ít người với ít giá trị.',
          'Dùng một tình huống cụ thể, chỉ ra góc nhìn bị thiếu và tác động của việc bổ sung thông tin đến phương án.',
          'Phân biệt lắng nghe với buộc mọi người nhất trí. Đề xuất cách hỏi, cân nhắc và phản hồi trong giới hạn thời gian.'
        ])
      ]
    }
  ];
})();
