// Bảng tra mô tả cách đọc thường dùng. Mỗi câu luyện chỉ rõ phạm vi riêng theo lệnh hỏi.
(function () {
  'use strict';
  const modules = window.HSCA_READING_MODULES;
  const areas = {
    L: ['Chi tiết được hỏi', 'Dò đúng từ, câu, cặp dòng hoặc ô dữ liệu được chỉ ra.'],
    K: ['Câu quanh đó', 'Đọc thêm trong khổ, đoạn hoặc lượt lời để hiểu chi tiết.'],
    W: ['Toàn ngữ liệu', 'Theo dõi các phần chính từ đầu đến cuối bản đề cho.'],
    P: ['Đối chiếu hai phần', 'Ghép đúng hai vị trí, hai văn bản hoặc lời văn với biểu đồ.']
  };
  const genres = ['Thơ', 'Nghị luận', 'Thông tin', 'Truyện', 'Kí', 'Kịch', 'Tiếng Việt', 'Tổng hợp'];
  const forms = {};
  function form(code, module, name, area, cue, read, trap) {
    forms[code] = { code, module, name, area, cue, read, trap };
  }
  const poem = (n, ...rest) => form('p' + n, 0, modules[0].visualWidget.forms[n - 1].name, ...rest);
  poem(1, 'W', 'Bài thơ được viết theo thể nào?', 'Đếm tiếng ở nhiều dòng thuộc đầu, giữa, cuối. Kiểm tra cách gieo vần và số dòng mỗi khổ.', 'Một dòng năm tiếng chưa đủ kết luận cả bài là thơ năm chữ.');
  poem(2, 'W', 'Ai đang bộc lộ cảm xúc? Chủ thể trữ tình xuất hiện thế nào?', 'Tìm lời xưng, đối tượng được gọi và người quan sát. Xem giọng nói có đổi qua các khổ không.', 'Tách người đang nói khỏi người được tả. Đừng thêm tiểu sử từ một chữ “về”.');
  poem(3, 'L', 'Chỉ ra, tìm, chi tiết nào, hình ảnh nào xuất hiện?', 'Khoanh đúng dòng hoặc khổ mà đề giới hạn. Trích đủ từ mang đặc điểm được hỏi.', 'Nếu đề hỏi hình ảnh gợi cảm nhận gì, chuyển sang đọc thêm ngữ cảnh như dạng 7 hoặc 9.');
  poem(4, 'L', 'Những tiếng nào hiệp vần? Dòng thơ ngắt nhịp ra sao?', 'Đọc thành tiếng phần được nêu. Đối chiếu âm vần, chỗ ngắt cú pháp. Hỏi quy luật chung thì kiểm tra thêm khổ khác.', 'Hai tiếng giống phụ âm đầu chưa chắc cùng vần. Một dòng có thể có hơn một cách ngắt.');
  poem(5, 'L', 'Gọi tên, xác định biện pháp tu từ trong câu', 'Tìm dấu hiệu và kiểm tra quan hệ giữa các sự vật. Nếu phép điệp kéo dài, dò đủ các vị trí lặp.', '“Như” có thể chỉ phỏng đoán. Muốn gọi là so sánh, phải chỉ được hai vế và nét chung.');
  poem(6, 'W', 'Bài có thể chia mấy phần? Bố cục ra sao?', 'Ghi một ý cho mỗi khổ. Ghép các khổ cùng nhiệm vụ, xác định điểm đổi cảnh, thời gian hoặc giọng điệu.', 'Số khổ và số phần ý có thể khác nhau.');
  poem(7, 'K', 'Từ này có nghĩa gì? Hình ảnh hay hai câu thơ gợi điều gì?', 'Xác định vật được tả và nét được mượn. Đọc câu trước, sau và cả khổ. Nếu hình ảnh trở lại, dò các lần xuất hiện.', 'Vị của quả chưa tự chuyển sang trăng. Biểu tượng xuyên suốt cần được kiểm tra bằng cả bài.');
  poem(8, 'W', 'Cấu tứ, cách tổ chức hình tượng, trục liên tưởng', 'Nối hình ảnh mở đầu với kết thúc, theo dõi mỗi lần nó đổi vai trò. Thử dùng một câu mô tả cách các phần được tổ chức.', 'Chủ đề trả lời bài viết về điều gì. Cấu tứ trả lời tác giả tổ chức điều ấy ra sao.');
  poem(9, 'K', 'Sắc thái, cảm nhận, tâm trạng trong khổ thơ', 'Tìm từ cảm thán, động tác và nhịp ở khổ được hỏi. Đối chiếu đối tượng mà cảm xúc hướng tới.', 'Đề hỏi cảm hứng chủ đạo thì cần toàn bài. Cảnh vắng chưa tự chứng minh người nói buồn.');
  poem(10, 'K', 'Biện pháp tu từ có tác dụng gì?', 'Chỉ dấu hiệu trong câu, thử bỏ nó, rồi đọc khổ để xem nét nào nhạt đi và giọng thay đổi ra sao.', '“Gợi hình, gợi cảm” chưa chỉ được tác dụng cụ thể.');
  poem(11, 'W', 'Hình tượng xuyên suốt gợi lớp nghĩa nào?', 'Đọc từ nghĩa thực ở lần đầu đến những liên tưởng khác thường ở các phần sau. Giữ cách hiểu giải thích được nhiều lần xuất hiện.', 'Đừng tự gán một ý nghĩa quen thuộc cho mọi hình ảnh cùng tên.');
  poem(12, 'W', 'Mạch cảm xúc biến chuyển như thế nào?', 'Đánh dấu trạng thái đầu, điểm ngoặt và trạng thái cuối. Mỗi mốc cần một dấu hiệu về lời nói hoặc hành động.', 'Liệt kê cảnh theo thứ tự chưa giải thích cảm xúc thay đổi.');
  poem(13, 'K', 'Cách dùng từ lạ, phá vỡ trật tự hoặc kết hợp thông thường', 'Khôi phục cách nói quen, tìm phần bị đổi rồi đọc câu lân cận để hiểu hiệu quả của sự thay đổi.', 'Đừng vội quy một kết hợp lạ thành lỗi dùng từ.');
  poem(14, 'W', 'Nhan đề có ý nghĩa gì? Vì sao đặt tên như vậy?', 'Đọc tên bài, tìm những chỗ đáp lại nhan đề, đặc biệt ở đoạn kết. Nối vật cụ thể với ý nghĩa của cả hành trình.', 'Giải nghĩa từng chữ trong tên bài dễ bỏ qua sự đổi nghĩa ở cuối.');
  poem(15, 'P', 'Quan hệ giữa hai khổ, hai lần lặp, mạch liên kết', 'Đặt hai phần đề nêu cạnh nhau, gạch nét được giữ lại và nét thay đổi. Nếu hỏi mạch toàn bài, đi tiếp qua mọi khổ.', 'Cùng một từ có thể làm hai nhiệm vụ khác nhau.');
  poem(16, 'W', 'Chủ đề, thông điệp, tư tưởng bao quát', 'Tìm điều nối được các hình ảnh chính với giọng điệu và đoạn kết. Thử đối chiếu đáp án với khổ dễ bị bỏ sót nhất.', 'Một nhận xét đúng riêng khổ cuối có thể chưa đủ bao quát.');
  poem(17, 'W', 'Quan niệm sống nào hiện lên qua bài?', 'Tìm những lựa chọn hoặc cách ứng xử được người nói trân trọng. Xem phần kết củng cố hay điều chỉnh cách nhìn đó.', 'Đừng biến một trải nghiệm có điều kiện thành chân lí cho mọi người.');
  poem(18, 'K', 'Đồng tình đến mức nào với ý được nêu?', 'Đọc đủ ngữ cảnh của ý kiến trước khi đánh giá. Nếu đề hỏi quan điểm toàn bài, kiểm tra cả bài rồi mới phản hồi.', 'Được quyền có ý kiến khác. Với trắc nghiệm, đánh giá lí lẽ và độ bám văn bản của mỗi phương án.');
  poem(19, 'W', 'Bài học nào có thể rút ra từ bài thơ?', 'Nối chi tiết, hệ quả và một việc có thể làm. Kiểm tra xem hành động ấy có phù hợp mạch chung không.', 'Một lời khuyên hay nhưng thiếu cầu nối với văn bản là lựa chọn yếu.');
  poem(20, 'P', 'So sánh hai điểm nhìn, hai cách cảm nhận', 'Tìm người nhìn, vị trí, thời điểm và đối tượng ở từng phần. So cùng một tiêu chí ở hai bên.', 'Cùng ngôi xưng chưa chắc cùng điểm nhìn.');

  form('n1',1,'Luận đề và phạm vi','W','Vấn đề trung tâm, luận đề, nội dung chính','Tóm một ý mỗi đoạn. Kiểm tra ý nào giải thích được cả dẫn chứng lẫn giải pháp cuối bài.','Chủ đề rộng như “công nghệ” chưa nêu điều người viết muốn bàn.');
  form('n2',1,'Cách triển khai lập luận','W','Diễn dịch, quy nạp hay tổng hợp?','Đánh dấu chỗ xuất hiện nhận định chung lần đầu, rồi xác định vai trò từng phần sau.','Câu kết nhắc lại luận đề chưa đủ chứng minh văn bản quy nạp.');
  form('n3',1,'Luận điểm trong đoạn','K','Đoạn này tập trung khẳng định điều gì?','Đọc hết đoạn chỉ định, thử bỏ ví dụ và giữ nhận xét bao trùm phần còn lại.','Đừng lấy một ví dụ thay cho điều nó minh họa.');
  form('n4',1,'Dẫn chứng và nhận xét','K','Ví dụ này chứng minh gì? Đâu là bằng chứng?','Đọc câu dẫn vào ví dụ và câu rút ý sau nó. Phân biệt sự việc quan sát được với điều người viết suy ra.','Một sự việc có thật vẫn có thể không liên quan đến nhận định đang xét.');
  form('n5',1,'Lời chuyên gia và mức độ','L','Theo ai? Có thể, chủ yếu, duy nhất, một số','Khoanh đúng lời người được hỏi, giữ nguyên chủ thể, chiều nhân quả và từ giới hạn. Đọc lùi nếu có từ thay thế.','Không tự nâng “một trong” thành nguyên nhân chính.');
  form('n6',1,'Phản biện và nhượng bộ','K','Tuy nhiên, dẫu vậy, tác giả phản hồi ý kiến nào?','Đọc sang hai phía từ nối. Xác định phần thừa nhận, phần giới hạn và lí do.','Một ý kiến được dẫn ra có thể là điều tác giả sắp chất vấn.');
  form('n7',1,'Mục đích thuyết phục','W','Người viết muốn người đọc thay đổi điều gì?','Đối chiếu tình huống mở, điều được phân tích và hành động được đề nghị ở cuối.','Phân biệt thao tác kể chuyện với mục đích toàn bài.');
  form('n8',1,'Đối chiếu lập luận','P','Hai đoạn, hai ví dụ giống hoặc khác ở điểm nào?','Ghi kết luận và cách chứng minh của từng phần rồi đặt cạnh nhau.','Một kết luận hợp với bên đầu chưa chắc đúng với bên sau.');
  form('i1',2,'Đọc số liệu','L','Bao nhiêu, đơn vị nào, tính đến lúc nào?','Đọc tiêu đề, đơn vị, đúng hàng hoặc cột và mốc đo.','Số đầu vào có thể khác số thu được.');
  form('i2',2,'Ghép hình với lời','P','Đối chiếu biểu đồ với mô tả','Lấy số từ hình, điều kiện từ phần chữ rồi ghép đúng đại lượng.','Chênh lệch số lượng chưa phải chênh lệch phần trăm.');
  form('i3',2,'Giới hạn suy luận','K','Đoạn này cho phép kết luận đến đâu?','Đọc câu nêu kết quả cùng chú thích về điều chưa đo và giới hạn mô hình.','Chưa đo được không đồng nghĩa với giá trị bằng không.');
  form('i4',2,'Thông tin cốt lõi','W','Văn bản giải thích hiện tượng nào?','Ghép vấn đề đầu, cách minh họa, kết quả và điều kiện cuối.','Một số nổi bật chưa phải ý chính.');
  form('t1',3,'Ngôi kể','L','Ai kể? Dấu hiệu ngôi kể nằm ở câu nào?','Dò lời người kể ngoài dấu thoại. Đọc thêm đoạn khác nếu nghi đổi người kể.','Chữ “tôi” trong lời thoại chỉ xác định người nói câu ấy.');
  form('t2',3,'Điểm nhìn và thái độ','K','Cảnh được nhìn qua ai? Ai đang nghĩ?','Đọc trước và sau nhận xét, tìm người nhìn, biết, cảm hoặc thực hiện động tác tiếp theo.','Lời nhận xét của nhân vật có thể thay đổi theo thời gian.');
  form('t3',3,'Chi tiết nghệ thuật','P','Cùng một vật ở hai thời điểm có gì thay đổi?','Dò hai lần xuất hiện, ghi người hành động và ý nghĩa ở mỗi lần.','Giữ cả nghĩa ban đầu lẫn nghĩa mới nảy sinh.');
  form('t4',3,'Chủ đề truyện','W','Đâu là thay đổi quan trọng của nhân vật?','Theo dõi mong muốn, hành động, bước ngoặt và kết thúc.','Đừng chỉ kể lại bối cảnh xảy ra câu chuyện.');
  form('k1',4,'Cái tôi trong kí','K','Cảm nhận chủ quan thể hiện ở đâu?','Tách việc được kể khỏi so sánh và lời bình ở câu bên cạnh.','Một cảm giác được ví von chưa phải số liệu thực nghiệm.');
  form('k2',4,'Mạch liên tưởng trong kí','W','Tác giả đi từ quan sát nào đến suy ngẫm nào?','Theo dõi các lần đổi đối tượng quan sát qua từng đoạn.','Một món ăn có thể dẫn tới cả cách sống và nếp ứng xử.');
  form('d1',5,'Chỉ dẫn sân khấu','K','Cử chỉ, nét mặt có tác dụng gì với lời thoại?','Đặt phần chỉ dẫn cạnh lời vừa nói và phản ứng gần nhất.','Tách hành động biểu diễn khỏi lời nhân vật nói ra.');
  form('d2',5,'Xung đột kịch','P','Mục đích hai phía đối lập thế nào?','Ghép yêu cầu của một bên với cách bên kia đáp lại.','Tranh cãi phụ có thể che mất đòi hỏi chính của cảnh.');
  form('v1',6,'Nghĩa từ trong ngữ cảnh','K','Từ này được dùng theo nghĩa nào?','Đọc chủ thể và từ đi kèm, thử thay bằng cách nói khác rồi đọc cả câu liền sau.','Nghĩa quen nhất trong từ điển có thể không hợp câu.');
  form('v2',6,'Phép thế và quy chiếu','K','Từ này chỉ ai, vật gì hoặc ý nào?','Thử thay từ chỉ định bằng từng ý gần đó. Giữ cách thay đúng ngữ pháp và mạch nhân quả.','Danh từ gần nhất chưa chắc là đối tượng được thay thế.');
  form('g1',7,'Phong cách qua văn bản','W','Đặc điểm nào thể hiện rõ trong đoạn trích?','Đối chiếu nhiều chi tiết về ngôn ngữ và cách nhìn trong chính đoạn trích. Câu hỏi về tiểu sử hoặc văn học sử cần kiến thức riêng.','Một đoạn trích không đủ khái quát tất cả sáng tác của một tác giả.');
  form('g2',7,'Phương án chưa có căn cứ','P','Nhận định nào KHÔNG được hai phần ủng hộ?','Khoanh từ phủ định. Kiểm tra cả hai vế của từng đáp án theo hai nguồn đã nêu.','Vế đầu khớp có thể che một vế sau bị thêm thắt.');

  const sets = ['Hình ảnh và liên tưởng', 'Chữ, nhịp và giọng', 'Từ một khổ đến cả bài', 'Lí giải và so sánh', 'Lập luận', 'Thông tin và truyện', 'Kí, kịch và tiếng Việt'];
  const passages = {};
  function text(id, title, credit, paragraphs, verse = false) {
    passages[id] = { id, title, credit, paragraphs, verse };
  }
  function moduleText(id, m, n, title) {
    const p = modules[m].practice.passages[n];
    text(id, title, p.title.split(' — ')[1] || 'Ngữ liệu chuyên đề ' + (m + 1), p.paragraphs, m === 0);
  }
  function paper(id, number, index) {
    const p = window.HSCA_TESTS.find(t => t.code === 'Đề 0' + number).passages[index];
    text(id, p.title, 'Đề 0' + number + ' · ' + (id === 'water' ? 'Mô hình giả định' : 'Ngữ liệu tự biên soạn'),
      p.blocks.map(b => b.lines ? b.lines.join('\n') : b.text || b.alt), !!p.blocks[0].lines);
    if (id === 'water') passages[id].figure = p.blocks.find(b => b.type === 'figure');
  }
  for (const p of Object.values(window.HSCA_READING_LOGIC.passages))
    text(p.id, p.title, p.credit, p.paragraphs, p.id === 'tho');
  moduleText('grass',0,0,'Mùa hè trên vạt cỏ');
  moduleText('cloud',0,1,'Lời hát những đám mây');
  moduleText('island',0,4,'Em đã đến những Sinh Tồn, Song Tử Nam Yết…');
  moduleText('sea',0,5,'Núi và biển');
  moduleText('pho',4,0,'Phở');
  moduleText('stage',5,0,'Vợ Trương Ba đối chất với Nam Tào, Bắc Đẩu');
  paper('lamp',4,2);
  paper('shirt',6,2);
  paper('path',5,1);
  paper('chair',7,2);
  paper('water',8,0);
  for (const [id, source] of [['flood','tho-vach-nuoc'], ['bridge','tho-cay-cau'], ['photo','nl-anh-ky-niem'], ['group','nl-sua-bai-nhom']]) {
    const p = window.HSCA_MICRO_PRACTICE.find(x => x.id === source);
    text(id, p.title, 'Bộ đọc ngắn · Ngữ liệu tự biên soạn', p.passage, p.genre === 'poetry');
  }
  text('fruit','Một múi trăng','Thơ viết cho bài luyện',[
    'Trên vành rổ tre ngoài hiên\nvầng trăng cong, một múi bưởi\nem nghiêng đầu nhìn thật lâu\nsợ trăng lăn vào bóng tối.',
    'Bà tách quả vừa hái xuống\ntrao em một múi trăng vàng\nrăng chạm vào từng tép mọng\nvị ngọt tan trên đầu lưỡi.',
    'Trăng còn nguyên trên đầu ngõ\nbưởi trong tay cứ vơi dần\nem để dành phần to nhất\nđợi người đi chợ về ăn.'
  ],true);
  text('rain','Bản nhạc hiên nhà','Thơ viết cho bài luyện',[
    'Giọt mưa gõ lên mái thiếc\ntừng đồng xu nhỏ ngân vang\nem thôi lật trang vở mới\nlắng tai đếm những âm tròn.',
    'Rồi mưa thưa dần ngoài ngõ\nmột giọt chậm rơi vào thau\ncả nhà cùng ngồi im lặng\nchờ nghe đồng cuối rơi đâu.'
  ],true);
  text('post','Con tem','Thơ viết cho bài luyện',[
    'Ngày bé tôi bóc con tem\nngâm trong chén nước\nchỉ giữ lại cánh buồm xanh\nvứt phong thư đầy nét mực.',
    'Bây giờ chuyển nhà\nmở hộp sắt\ncánh buồm còn nguyên\nbàn tay cha đã khuất.',
    'Tôi lật mặt sau con tem\ncố tìm qua lớp hồ khô\nmột nét nghiêng\ncủa chữ cha từng viết.'
  ],true);
  text('window','Hai phía cửa tàu','Thơ viết cho bài luyện',[
    'Con tựa trán vào ô kính\nthấy sân ga lùi thật nhanh\nbóng mẹ co thành chấm nhỏ\nlọt giữa hai hàng cây xanh.',
    'Mẹ đứng yên trên sân ga\nthấy toa tàu mang con đi\nô cửa vừa bằng bàn tay\nrồi tan vào màu cỏ úa.'
  ],true);
  text('after','Đêm trực','Thơ viết cho bài luyện',[
    'Một đốm lửa đỏ cuối hành lang\nmẹ khép cửa phòng, chân bước vội\ntôi choàng dậy, tay quờ tìm dép\ntiếng ai ngoài ngõ gọi tên nhà.',
    'Lại gần, một đốm hoa trên áo\ncô y tá dưới bóng đèn khuya\nmẹ thở ra, cười “em con ngủ”\ntôi rón chân đi kiếm bình trà.'
  ],true);

  // Mỗi cặp gồm phương án và lí do. Đặt cặp đúng vào vị trí cố định để bảo toàn lượt đã lưu.
  const questions = [];
  const letters = ['A','B','C','D'];
  function q(id, passageId, type, key, prompt, evidence, route, proofNotes, correct, ...others) {
    const area = key[0], answer = key[1], proof = Number(key[2]) - 1;
    const quotes = evidence.map(set => set.split('|'));
    quotes.splice(proof, 0, quotes.shift());
    proofNotes.splice(proof, 0, '');
    const pairs = others.slice();
    pairs.splice(letters.indexOf(answer), 0, correct);
    const options = {}, distractors = {};
    pairs.forEach(([option, reason], i) => {
      options[letters[i]] = option;
      if (letters[i] !== answer) distractors[letters[i]] = reason;
    });
    questions.push({ id, passageId, type, area, answer, proof, prompt, quotes, route, proofNotes,
      options, explanation: correct[1], distractors });
  }

  // 1–8. Cùng một hình ảnh, đổi lệnh hỏi hoặc đổi ngữ cảnh.
  q(1,'tho','p3','LB2','Riêng cụm “trăng non múi bưởi” lấy nét nào của múi bưởi để tả trăng?',
    ['trăng non múi bưởi','mùa sắp gặt|mùa phôi thai','nắng thu|con nghé đợi'],
    'Đề hỏi nét chung của hai vật. Thử chỉ ngay nét ấy trên vầng trăng trước khi đọc rộng hơn.',
    ['Lần lượt nói về hai vụ mùa. Chưa có chi tiết để so hình dáng trăng với múi bưởi.','Hai nét này giúp nhận ra không khí buổi chiều. Đề chỉ hỏi hai vật giống nhau ở đâu.'],
    ['Đường cong của một múi nhỏ.','Trăng non có phần sáng cong, giống đường viền một múi bưởi. Chỉ riêng cụm này đã gợi được hình dáng.'],
    ['Vị ngọt của tép bưởi chín.','Vị ngọt gắn với việc nếm. Cụm thơ chưa tạo liên hệ ấy với trăng.'],
    ['Hương bưởi lan khắp làng.','Hương thơm là chi tiết được người đọc bổ sung.'],
    ['Sự yên ả của buổi chiều quê.','Đây có thể là ấn tượng về cảnh, nhưng đề đang hỏi nét chung giữa hai vật.']);
  q(2,'tho','p9','KD3','Đặt vào cảnh cuối đoạn trích, hình ảnh “trăng non múi bưởi” góp phần tạo ấn tượng nào?',
    ['nắng thu đang trải đầy|trăng non múi bưởi|con nghé đợi','sắp vàng hoe bốn bên|mùa sắp gặt','mắt dài như dao cau|con sông màu biếc'],
    'Chữ “góp phần” yêu cầu nối vầng trăng với cảnh trong khổ cuối. Thử xem lựa chọn nào giải thích được cả ánh sáng và dáng đợi.',
    ['Những chữ này gợi vụ gặt sắp đến. Chưa có chi tiết nào nối vị quả với ánh trăng trong khổ cuối.','Đôi mắt và màu sông làm nên vẻ đẹp của quê hương ở các khổ khác. Đề đang giới hạn ở cảnh có trăng.'],
    ['Một buổi chiều thôn quê dịu và tĩnh.','Nét trăng cong mảnh hiện khi nắng vẫn còn. Con nghé đứng đợi bên cầu. Cảm giác yên ả đến từ tổ hợp đó.'],
    ['Vị ngọt của vụ thu hoạch đã xong.','Mùa còn “sắp gặt”. Khổ cuối cũng chưa gợi hành động nếm.'],
    ['Nỗi cô quạnh của người chờ mãi trong đêm.','Đợi là có thật nhưng chủ thể đợi là con nghé. Chưa có dấu hiệu đêm dài hay tuyệt vọng.'],
    ['Sự náo nức của một đám đông ra đồng.','Không có cảnh đông người hoặc nhịp hoạt động gấp ở khổ này.']);
  q(3,'tho','p16','WA1','Khi phải bao quát cả đoạn trích, cách đọc nào giải thích được cả trăng non lẫn những dòng về phù sa và mùa gặt?',
    ['đất quê mình thịnh vượng|ôi con sông màu nâu|dâng cho mùa sắp gặt|trăng non múi bưởi','trăng non múi bưởi|bên cầu con nghé đợi','mấy cô coi máy nước|mắt dài như dao cau'],
    'Cụm “cả đoạn trích” yêu cầu thử đáp án ở nhiều khổ. Một chi tiết đẹp trong khổ cuối chỉ giải thích một phần.',
    ['Đây là bằng chứng tốt cho cảm giác ở khổ cuối. Nó bỏ sót vai trò của sông đối với đời sống hai bờ.','Cả hai dòng đều tả các cô gái. Thử đọc lại những khổ không có nhân vật ấy.'],
    ['Tình yêu cảnh sắc và cuộc sống đang sinh sôi bên sông quê.','“Quê mình” xác định sự gắn bó, tiếng “ôi” bộc lộ tình cảm, còn phù sa và mùa gặt mở rộng từ cảnh sang đời sống.'],
    ['Một khoảnh khắc yên ả khi trăng vừa ló.','Hợp với khổ cuối nhưng bỏ phần phù sa và mùa màng.'],
    ['Nỗi day dứt vì đã để lỡ vụ thu hoạch.','Vụ mùa được chờ đón. Văn bản chưa kể một lần bỏ lỡ.'],
    ['Niềm tự hào riêng về vẻ đẹp của những cô gái.','Chỉ hai dòng hướng tới các cô gái. Còn cả dòng sông và miền quê cần giải thích.']);
  q(4,'tho','p7','KC2','Trong khổ bắt đầu bằng “nước vẫn nước đôi dòng”, việc lặp lại “vẫn” gợi nét nào của cảnh quê?',
    ['nước vẫn nước đôi dòng|chiều vẫn chiều lưỡi hái','nắng thu đang trải đầy|đã trăng non múi bưởi','dâng cho mùa sắp gặt|bồi cho mùa phôi thai'],
    'Đọc hai dòng liền nhau như một cặp trong khổ. “Vẫn” cùng chi phối hai nét cảnh. Những dòng về mùa màng ở xa dễ kéo ta sang chuyện chu kì.',
    ['Nắng và trăng giúp nhận ra lúc chuyển chiều. Cả hai dòng đều ở khổ khác, thiếu chữ đang được hỏi.','Hai mùa cho phép liên tưởng đến sự tiếp nối. Hãy thử xem “vẫn” trực tiếp đi với những từ nào.'],
    ['Cảnh còn giữ những đường nét thân quen.','Thử thay bằng “vẫn như xưa”. Cả nước và chiều đều giữ đặc điểm đã quen với người nhìn.'],
    ['Một vòng thời gian vừa kết thúc và trở lại từ đầu.','Điệp cấu trúc là sự lặp trong lời thơ. Chưa có điểm quay lại của thời gian.'],
    ['Dòng nước đã làm địa hình đổi khác.','“Vẫn” không diễn tả sự biến đổi địa hình.'],
    ['Hai buổi chiều ở hai mùa khác nhau.','Hai nét cảnh cùng hiện diện. Không có hai mốc mùa trong cặp dòng.']);
  q(5,'fruit','p7','KA3','Ở khổ 2 của “Một múi trăng”, điều gì cho phép ta đọc “một múi trăng vàng” theo hướng vị giác?',
    ['răng chạm vào từng tép mọng|vị ngọt tan trên đầu lưỡi','một múi bưởi|bóng tối','vơi dần|phần to nhất'],
    'Đọc tiếp sau hình ảnh được hỏi. Tên một loại quả chỉ gợi khả năng, hành động và cảm giác ở hai dòng kế mới xác nhận.',
    ['Lúc này em còn đang ngắm vầng trăng trên trời. Đề đã chuyển sang khổ 2.','Lượng bưởi ít đi và phần được chia nhiều hơn chỉ cho biết số lượng. Ta chưa biết người ăn cảm thấy vị gì.'],
    ['Em đang cắn múi bưởi và cảm nhận vị ngọt.','“Răng chạm” và “đầu lưỡi” đặt chiếc múi trong trải nghiệm ăn thật. Lần này cách đọc theo vị giác có bằng chứng.'],
    ['Màu vàng chứng tỏ mọi quả bưởi đã ngọt.','Màu vỏ hay màu múi không bảo đảm độ ngọt.'],
    ['Vầng trăng ở khổ đầu có dáng cong.','Hình dáng giải thích sự giống nhau khi nhìn, chưa nói được vị.'],
    ['Em muốn để dành một phần cho người khác.','Ý chia phần nằm ở khổ sau và cho biết cách ứng xử của em.']);
  q(6,'fruit','p15','PC1','Hình ảnh trăng và bưởi đổi vai trò thế nào từ khổ 1 sang khổ 2?',
    ['vầng trăng cong, một múi bưởi|trao em một múi trăng vàng','Trăng còn nguyên|bưởi trong tay cứ vơi dần','răng chạm vào từng tép mọng|vị ngọt tan'],
    'Ghi vật đang được nhìn hoặc cầm ở mỗi khổ rồi mới ghép hai kết quả. Khổ cuối chỉ giúp kiểm tra thêm.',
    ['Đây là lời ở khổ cuối, giúp kiểm tra cách hiểu. Để thấy hình ảnh đổi vai, cần đặt cạnh nhau hai cách gọi ở khổ 1 và 2.','Đây là bằng chứng rất mạnh về việc ăn bưởi ở khổ 2. Còn thiếu đối tượng được tả ở khổ 1.'],
    ['Ban đầu mượn bưởi tả trăng, sau mượn trăng gọi múi bưởi.','Ở hiên em nhìn lên trăng. Lúc bà tách quả, vật em nhận là múi bưởi được gọi bằng tên trăng.'],
    ['Cả hai khổ đều chỉ miêu tả trăng trên trời.','Khổ 2 có vật được trao và được cắn.'],
    ['Từ tả vị ngọt chuyển sang tả hình dáng.','Đúng hai giác quan nhưng đảo thứ tự.'],
    ['Từ nhớ nhà chuyển sang tiếc nuối tuổi thơ.','Không có khoảng cách thời gian hồi tưởng trong hai khổ.']);
  q(7,'rain','p7','KD2','Trong “từng đồng xu nhỏ ngân vang”, nét nào của đồng xu được các dòng bên cạnh làm nổi bật?',
    ['Giọt mưa gõ lên mái thiếc|ngân vang|lắng tai đếm','từng đồng xu nhỏ|trang vở mới','cả nhà cùng ngồi im lặng|chờ nghe'],
    'Cần tìm cả nguồn phát âm và cách em đón nhận âm thanh. Khổ sau xác nhận thêm việc lắng nghe.',
    ['Tên đồng xu gợi được cả hình tròn lẫn kim loại. Trang vở chưa giúp phân biệt tác giả đang nhấn vào nét nào.','Việc chờ nghe xác nhận có âm thanh nhưng chưa chỉ ra âm ấy giống tiếng đồng xu ở đâu.'],
    ['Tiếng kim loại vang gọn thành từng tiếng có thể đếm.','“Gõ”, “mái thiếc”, “ngân vang” và “lắng tai” cùng chọn nét âm thanh.'],
    ['Giá trị nhỏ của số tiền em dành dụm.','Bài dùng đồng xu để hình dung âm thanh, chưa kể việc tiết kiệm.'],
    ['Màu bạc phản chiếu qua cửa sổ.','Màu bạc có thể gợi từ vật thật, nhưng chưa có dấu hiệu ánh sáng.'],
    ['Cảm giác kim loại lạnh trong lòng bàn tay.','Em nghe mưa. Không có động tác cầm đồng xu.']);
  q(8,'rain','p10','KB1','Cách gọi giọt mưa cuối là “đồng cuối” có tác dụng gì trong khổ 2?',
    ['mưa thưa dần|một giọt chậm|chờ nghe đồng cuối','trang vở mới|những âm tròn','Giọt mưa gõ lên mái thiếc|từng đồng xu nhỏ'],
    'Đọc động từ và nhịp thời gian quanh chữ “cuối”. Khổ đầu giải thích nguồn gốc liên tưởng, khổ sau mới cho thấy hiệu quả lúc này.',
    ['Hai chi tiết ở khổ đầu cho thấy âm thanh được hình dung thế nào. Hãy tìm dấu hiệu cho tốc độ rơi ở khổ 2.','Đây là cách mở đầu liên tưởng mưa và tiền xu. Muốn hiểu chữ “cuối”, cần nghe nhịp mưa lúc sắp tạnh.'],
    ['Kéo dài cảm giác chờ một tiếng mưa lẻ giữa khoảng im.','Mưa thưa, giọt rơi chậm và cả nhà chờ nghe. Gọi là “đồng cuối” khiến tiếng rơi như tách hẳn ra.'],
    ['Báo hiệu cả nhà đã tiêu hết tiền.','Cách hiểu sát nghĩa đồng tiền bỏ mất mạch tả mưa.'],
    ['Làm cơn mưa hiện lên ngày càng dồn dập.','“Thưa dần” và “chậm” chỉ chiều ngược lại.'],
    ['Gợi nỗi sợ mạnh đến mức mọi người phải im tiếng.','Im lặng ở đây đi với “chờ nghe”, chưa có dấu hiệu sợ hãi.']);


  // 9–16. Chữ, nhịp và giọng.
  q(9,'tho','p1','WC3','Kiểu tổ chức số tiếng nào được duy trì trong đoạn trích “Chiều sông Thương”?',
    ['Đi suốt cả ngày thu|những gì ta gửi gắm|cả chiều thu sang sông.','dùng dằng hoa quan họ|nở tím bên sông Thương','chiều vẫn chiều lưỡi hái|những gì sông muốn nói'],
    'Dùng mẫu đầu, giữa, cuối để nhận ra quy luật rồi rà các dòng còn lại. Dấu lược trong bản trích không tính là một tiếng.',
    ['Hai dòng liền nhau có thể cùng năm tiếng dù các khổ khác dài ngắn khác nhau. Thử thêm một dòng ở giữa và cuối bài.','Bạn mới kiểm tra một cặp dòng ở giữa bài. Hãy đối chiếu cả phần đầu và phần cuối trước khi kết luận.'],
    ['Các dòng đều có năm tiếng.','Đếm “Đi / suốt / cả / ngày / thu”, rồi kiểm tra lần lượt các khổ. Các dòng ở giữa và cuối giữ cùng độ dài.'],
    ['Luân phiên dòng sáu tiếng với dòng tám tiếng.','Đếm từng tiếng ở hai dòng đầu đã không cho kết quả sáu và tám.'],
    ['Mỗi khổ rút dần từ năm tiếng xuống bốn.','Dòng cuối các khổ vẫn đủ năm tiếng.'],
    ['Chỉ đoạn mở và kết có số tiếng bằng nhau.','Ngay cả “những gì ta gửi gắm” ở phần giữa cũng có năm tiếng.']);
  q(10,'grass','p4','LD2','Theo cách gieo vần lục bát, tiếng “đây” ở cuối dòng mở đầu bắt vần với tiếng nào trong dòng tám tiếng ngay sau đó?',
    ['Bây giờ tôi lại đến đây|Dưới vòm cây cũ rụng đầy tiếng ve','Ngồi trên vạt cỏ lắng nghe|vọng về hè ơi','Cứa trên lá cỏ gãy nhàu trưa nay.|Bây giờ tôi lại đến đây\nĐi tìm em'],
    'Chỉ xét cặp dòng đề nêu. Đọc tới tiếng thứ sáu của dòng tám và kiểm tra phần vần.',
    ['Đó là hai dòng sau cặp đề giới hạn. Dù chúng cũng có vần, ta cần tìm tiếng bắt vần với “đây” ở dòng hai.','“Bây giờ tôi lại đến đây” còn lặp về sau. Dòng “Cứa trên lá cỏ…” thuộc khổ kế, không phải dòng hai của khổ mở.'],
    ['“đầy”, tiếng thứ sáu.','“Đây” và “đầy” có cùng phần vần ây. Vị trí tiếng thứ sáu ở dòng tám tạo mắt nối của cặp lục bát.'],
    ['“vòm”, tiếng thứ hai.','Vị trí và vần om đều không phù hợp.'],
    ['“ve”, tiếng cuối.','“Ve” nối sang “nghe” ở cặp sau. Nó không hiệp vần với “đây”.'],
    ['“cũ”, tiếng thứ tư.','Đúng vị trí thứ tư nhưng phần vần khác ây.']);
  q(11,'island','p5','LA1','Riêng dòng “Hoa bàng vuông như từng đóm lửa” có dấu hiệu rõ nhất của biện pháp nào?',
    ['Hoa bàng vuông như từng đóm lửa','Thức nở cùng anh lính gác canh khuya','Đêm đảo xa nghe dặt dìu câu hát'],
    'Hai vật và từ nối cùng có trong một dòng. Chỉ đọc sang dòng sau nếu đề chuyển sang hỏi hiệu quả hoặc một biện pháp khác.',
    ['Chữ “Thức” gợi nhân hóa rất rõ nhưng nằm ở câu tiếp. Nếu bỏ câu ấy đi, dấu hiệu nào còn nguyên trong dòng đề dẫn?','Dòng này đặt bối cảnh. Nó không chứa hai đối tượng được đặt cạnh nhau trong dòng hỏi.'],
    ['So sánh.','Hoa và đóm lửa là hai vế được đặt cạnh nhau qua từ “như”.'],
    ['Nhân hóa qua hành động thức đêm.','Chữ “Thức” thuộc dòng sau. Chọn phương án này sẽ vượt ranh giới đề nêu.'],
    ['Hoán dụ dùng bộ phận thay cho toàn thể.','Hai vế có nét giống nhau, không có quan hệ bộ phận với toàn thể.'],
    ['Điệp ngữ lặp một cụm từ.','Trong dòng đã trích không có cụm từ nào được lặp lại.']);
  q(12,'island','p10','KC3','Khi đọc tiếp câu sau, so sánh hoa với “từng đóm lửa” làm hiện lên cảnh gì?',
    ['Đêm đảo xa|từng đóm lửa|Thức nở cùng anh lính gác canh khuya','muôn sóng trập trùng|Cờ Tổ quốc','hương tóc người thương|màu mắt ngày tiễn anh'],
    'Từ “cùng” gắn hình ảnh hoa với người thức canh. Dừng ở chữ “lửa” dễ bỏ mất quan hệ này.',
    ['Sóng và cờ xác định không gian đảo. Còn thiếu nét sáng của hoa và sự gắn bó với người canh gác.','Đây là những liên tưởng hướng về người ở xa. Chúng không cho biết hoa hiện ra thế nào trong đêm trực.'],
    ['Những điểm sáng ấm như cùng thức với người lính giữa đêm.','Đóm lửa gợi ánh sáng nổi trên nền đêm. Dòng kế làm hoa hiện lên như bạn đồng hành của người gác.'],
    ['Một đám cháy thật đang lan trên đảo.','Từ “như” đánh dấu so sánh. Hoa vẫn là đối tượng được miêu tả.'],
    ['Buổi chia tay với người thân bên bến tàu.','Cuộc tiễn đưa xuất hiện trong hồi tưởng ở phần khác.'],
    ['Màu cờ phản chiếu lên những cánh hoa.','Có cả cờ và hoa trong bài nhưng thiếu quan hệ phản chiếu.']);
  q(13,'grass','p13','KB1','Cách nói “rụng đầy tiếng ve” tạo hiệu quả gì khi người nói trở về dưới vòm cây?',
    ['Dưới vòm cây cũ rụng đầy tiếng ve|Ngồi trên vạt cỏ lắng nghe','phượng cháy trong tôi|tóc em','Tiếng bom lẫn tiếng sấm mưa|vết giày đi xa'],
    'So “ve kêu dưới vòm cây” với câu thơ rồi đọc tiếp hành động lắng nghe. Nét khác lạ nằm ở việc cho âm thanh một chuyển động cụ thể.',
    ['Hai hình ảnh cũng gợi mùa hè, nhưng đề hỏi vì sao âm thanh có thể “rụng đầy”. Hãy ghép động từ với đối tượng của nó.','Kí ức chiến tranh là một lớp nghĩa của bài. Nó chưa giải thích tác dụng của cách kết hợp từ đang hỏi.'],
    ['Khiến tiếng ve như có hình khối, rơi xuống và phủ đầy khoảng cỏ.','Người ta thường nói lá rụng. Đặt “rụng” bên “tiếng ve” khiến âm thanh như vật có thể rơi, có thể phủ kín một không gian.'],
    ['Cho thấy đàn ve đã rơi khỏi cành và chết.','Thứ được nói là “rụng” ở đây là tiếng ve.'],
    ['Miêu tả đám lá khô che lấp tiếng ve.','Dòng thơ không tả lá làm nghẹt âm, người nói vẫn lắng nghe.'],
    ['Xác nhận người nói đang trực tiếp nghe tiếng bom lúc này.','Tiếng bom thuộc phần hồi tưởng phía sau.']);
  q(14,'tho','p9','KD2','Trong khổ bắt đầu bằng “ôi con sông màu nâu”, tiếng “ôi” nghiêng về cảm xúc nào?',
    ['ôi con sông màu biếc|dâng cho mùa sắp gặt|bồi cho mùa phôi thai','vẫn chưa về tới ngõ|dùng dằng hoa quan họ','màu nâu|màu biếc'],
    'Một tiếng “ôi” có thể là vui hay buồn. Đọc hai động từ sau lời gọi để xác định thái độ với dòng sông.',
    ['Sự nấn ná ở khổ đầu có thể đi cùng tình yêu quê. Muốn xác định sắc thái của tiếng “ôi”, cần xem lời đi ngay sau đó.','Hai màu giúp hình dung sông trông thế nào. Động từ ngay sau mới gợi việc sông làm cho mùa màng.'],
    ['Yêu mến và biết ơn dòng sông nuôi dưỡng mùa màng.','Hai chữ “dâng”, “bồi” gợi sự trao tặng bền bỉ, làm rõ sắc thái trìu mến của lời gọi.'],
    ['Lo dòng sông đang bị ô nhiễm.','Màu nâu chưa đủ chứng minh ô nhiễm, nhất là khi bài đã nhắc đến phù sa.'],
    ['Buồn vì sông làm vụ mùa thất bát.','“Dâng”, “bồi” hướng về sự nuôi dưỡng.'],
    ['Nuối tiếc vì dòng sông đã biến mất.','Sông được gọi trực tiếp và đang góp sức cho các mùa.']);
  q(15,'grass','p2','WB3','Xuyên suốt “Mùa hè trên vạt cỏ”, điều gì có thể xác định chắc về tiếng nói trữ tình?',
    ['Bây giờ tôi lại đến đây|Nhớ thời trong buổi tiễn đưa|Đi tìm em của những ngày chiến tranh','Tiếng bom lẫn tiếng sấm mưa|vết giày đi xa','tóc em|Em ơi'],
    'Lần theo đại từ, hành động nhớ và người được gọi qua cả ba phần. Giữ đúng mức thông tin văn bản cho phép.',
    ['Có thể nhận ra kí ức về chiến tranh. Chỉ từ đây chưa xác định được người đang nói là ai, đang hướng tới ai.','Bạn tìm ra người được nhớ tới. Hãy dò thêm đại từ chỉ người nhớ và việc người ấy đang làm.'],
    ['Một người xưng “tôi” trở lại chốn cũ và hướng nỗi nhớ về “em”.','“Tôi” là người trở lại, hồi tưởng và tìm kiếm. “Em” là đối tượng của nỗi nhớ.'],
    ['Người được gọi là “em” đang tự kể về mình.','Cặp “tôi” và “em” tách người nói khỏi người được gọi.'],
    ['Một người lính chắc chắn đang trên đường nhập ngũ.','Chiến tranh có trong hồi ức. Bài chưa xác nhận nghề nghiệp hay hành trình nhập ngũ hiện tại.'],
    ['Một khách qua đường lần đầu đến vạt cỏ.','“Lại đến” cùng những hồi ức cho thấy đây là chốn quen.']);
  q(16,'tho','p7','KA2','Trong khổ mở đầu, “dùng dằng” khiến hành trình về tới ngõ được cảm nhận ra sao?',
    ['Đi suốt cả ngày thu|vẫn chưa về tới ngõ|dùng dằng hoa quan họ','hoa quan họ|nở tím','mùa sắp gặt|mùa phôi thai'],
    'Đọc hai dòng trước để xem chữ gợi sự nấn ná tác động lên cảm giác về hành trình. Màu tím riêng lẻ chưa trả lời được.',
    ['Màu hoa giúp hình dung cảnh níu chân. Để biết hành trình nhanh hay chậm, cần đối chiếu thời gian đã đi với nơi đã tới.','Hai mùa gắn với công việc bồi đắp của dòng sông. Câu hỏi chỉ nói về đường về tới ngõ.'],
    ['Nhịp về dường như chậm lại vì cảnh sắc níu chân.','“Suốt cả ngày” mà “vẫn chưa” tới, tiếp đó là “dùng dằng” và hoa tím. Câu chữ gợi sự lưu luyến.'],
    ['Người đi lạc vì đã xa nhà quá lâu.','Thời gian đi kéo dài chưa giải thích được bằng việc lạc đường.'],
    ['Bước chân gấp gáp để chạy kịp vụ gặt.','“Dùng dằng” gợi sự trì hoãn. Mùa gặt cũng nằm ở phần khác.'],
    ['Người trở về nhất quyết từ bỏ quê nhà.','Nấn ná chưa đủ để kết luận từ bỏ.']);


  // 17–24. Đọc toàn bài khi cần và nhận ra câu hỏi hẹp giữa các câu hỏi rộng.
  q(17,'post','p6','WB2','Ba khổ “Con tem” lần lượt làm nhiệm vụ gì?',
    ['Ngày bé tôi bóc con tem|Bây giờ chuyển nhà|bàn tay cha đã khuất|cố tìm qua lớp hồ khô','cánh buồm xanh|nét mực','một nét nghiêng|của chữ cha từng viết.'],
    'Mỗi khổ cần có một vai trò. Lần theo mốc thời gian và động từ, thử xem trật tự đáp án có khớp cả ba chặng không.',
    ['Đây là hai chi tiết cùng ở khổ 1. Cần thêm dấu hiệu đổi thời gian ở khổ 2 và hành động cuối.','Đúng là người con muốn tìm chữ cha khi bài khép lại. Phần này chưa lí giải việc đã làm thuở nhỏ.'],
    ['Kể việc chọn giữ tem thuở nhỏ, gặp lại tem khi cha đã mất, tìm lại nét chữ cha.','“Ngày bé”, “bây giờ” và “cố tìm” mở ba chặng từ hành động cũ tới nhận thức mới.'],
    ['Nhận thư của cha, đi biển cùng cha, trở về nhà.','Cánh buồm là hình trên tem. Chưa có chuyến đi biển.'],
    ['Tìm chữ cha, gỡ tem, mở hộp sắt.','Đều có thể nhận ra các chi tiết ấy nhưng thứ tự bị đảo.'],
    ['Bóc tem, tìm hộp, vui mừng đọc lại toàn bộ bức thư.','Khổ cuối mới nói cố tìm một nét chữ, chưa cho thấy đọc lại được.']);
  q(18,'shirt','p8','WD1','Cách nào mô tả trúng cấu tứ của “Đường gấu áo”?',
    ['thả gấu áo dài theo tôi|tay áo dài quá con ơi|Lần đầu tôi gập vào','tiếng kéo khẽ chạm vào đêm|đầu chỉ','xanh hơn cả mùa hè|tiếng ho'],
    'Tìm thao tác được lặp với chiều thay đổi và xem ai thực hiện mỗi lần. Một chi tiết về màu sắc hoặc thời gian chưa dựng được trục toàn bài.',
    ['Tiếng kéo và đầu chỉ tạo không khí khâu vá. Cần xem ai đang sửa áo cho ai ở từng thời điểm.','Màu áo và tiếng ho gợi sự đổi thay. Hai chi tiết chưa cho thấy hành động nào được lặp lại theo hướng đảo ngược.'],
    ['Tổ chức quanh việc sửa áo, từ mẹ nới cho con đến con gập cho mẹ.','Động tác thả và gập đối nhau, người chăm sóc đổi vai. Hình ảnh áo nối hai thời điểm của tình thân.'],
    ['Sắp các màu áo theo thứ tự bốn mùa.','Có tháng chín và màu xanh nhưng không có chuỗi bốn mùa.'],
    ['Đặt hai người thợ may cạnh nhau để so tài.','Không có mục đích thi đua hay so tay nghề.'],
    ['Giải thích tuần tự cách may một chiếc áo.','Những chi tiết kĩ thuật phục vụ mạch cảm xúc và đổi vai.']);
  q(19,'flood','p11','WC3','Qua các lần xuất hiện, “vạch nâu” mang thêm ý nghĩa nào ngoài dấu nước thực?',
    ['Đêm nước lên|một vạch nâu mẹ chừa|con nhớ những bàn tay','đặt thước ngang vạch ấy|Thấy mình cao hơn','tường khô rồi|mẹ quét vôi'],
    'Đọc từ trận nước, việc chừa vạch đến điều người con nhớ mỗi lần chạm tay. Chỉ đọc đoạn đo chiều cao sẽ thiếu lớp nghĩa sau.',
    ['Ở đây vạch nước có thêm công dụng đo chiều cao. Đề còn đòi giải thích vì sao mẹ muốn giữ vạch ấy.','Đây là hoàn cảnh có thể khiến dấu nước biến mất. Lời mẹ giải thích điều muốn giữ lại mới là chỗ quyết định.'],
    ['Kí ức về lúc cả xóm cùng giúp nhau qua cơn ngập.','Dấu nước khiến con nhớ “những bàn tay” từng chuyền nước, cùng giữ ánh sáng trong đêm.'],
    ['Một công cụ chuyên dùng để đo chiều cao.','Có việc đặt thước, nhưng “chuyên dùng” bỏ mất cả nguồn gốc lẫn nỗi nhớ.'],
    ['Một lời tiên báo chính xác mực nước năm sau.','Bài kể việc đã qua, không đưa ra dự báo.'],
    ['Dấu hiệu người mẹ quên hoàn thành việc quét vôi.','“Riêng” và “chừa” cho thấy hành động có chủ ý.']);
  q(20,'lamp','p12','WA2','Người xưng “tôi” thay đổi thế nào từ lúc ngồi trên xe đến khi về qua ngõ tối?',
    ['chỉ mong trạm cuối đến cho rồi|Tôi kéo nhẹ đôi giày|để một người cũng kịp bước cùng mình','Ngoài bến|dưới mái tôn','Bác tài vẫn chờ|kịp vịn thành xe'],
    'Cần trạng thái của “tôi” ở đầu, một hành động cho thấy thay đổi và ý nghĩ cuối. Chỉ quan sát bác tài chưa đủ.',
    ['Bến và mái tôn định vị cảnh chờ xe. Chưa có tâm trạng ở điểm xuất phát lẫn thay đổi sau chuyến đi.','Bạn đã tìm đúng sự việc khiến người kể suy nghĩ. Hãy tìm thêm thái độ trước đó và hành động của chính người kể sau đó.'],
    ['Từ sốt ruột muốn tới nơi tới biết chậm lại vì người khác.','Bước chuyển hiện ra khi “tôi” tự dọn lối, sau khi chứng kiến những người biết nhường và chờ.'],
    ['Từ yêu thích chuyến xe đến giận bác tài vì chậm.','Đầu bài “tôi” đã sốt ruột. Cuối bài không có giận dữ.'],
    ['Từ lo trời mưa đến nhẹ nhõm vì mưa tạnh.','Mưa là nền cảnh, câu kết nói về việc kịp bước cùng người khác.'],
    ['Từ ngại giao tiếp tới chủ động làm quen em bé.','Không có cuộc làm quen hay lời thoại nào với em.']);
  q(21,'post','p14','WC1','Vì sao nhan đề “Con tem” vẫn có sức gợi khi điều “tôi” khao khát ở cuối lại là chữ cha?',
    ['chỉ giữ lại cánh buồm xanh|cánh buồm còn nguyên|của chữ cha từng viết.','Bây giờ chuyển nhà|mở hộp sắt','chén nước|lớp hồ khô'],
    'Đặt nhan đề bên hai lần người con cầm tem rồi kiểm tra kết thúc. Cần nhận ra điều còn nguyên và điều không thể lấy lại.',
    ['Mở hộp sắt là dịp nhìn lại kỉ vật. Chỉ riêng nó chưa cho thấy điều từng giữ khác điều đang tìm ra sao.','Cả hai đều thuộc vật liệu gắn với con tem. Cần biết phần nào của lá thư từng bị vứt đi.'],
    ['Vật được giữ làm nổi bật giá trị của điều từng bị bỏ đi.','Thuở nhỏ con giữ hình đẹp và bỏ thư. Sau này chính mặt sau tem khiến con tìm kiếm dấu chữ của cha.'],
    ['Con tem là vật có giá trị tiền bạc nhất trong nhà.','Bài không định giá đồ vật.'],
    ['Con tem lưu trọn nội dung bức thư nên thay được người cha.','“Cố tìm” đến một nét chữ cho thấy sự thiếu vắng.'],
    ['Nhan đề báo trước hành trình vượt biển của hai cha con.','Cánh buồm xanh nằm trên tem.']);
  q(22,'bridge','p15','PA3','Đối chiếu khổ 1 và khổ 2, sợi dây xanh nối hai cảnh bằng cách nào?',
    ['tay cầm chiếc giỏ|Buộc quanh chìa khoá','đi một mình qua cầu|nhường lối','mui đò|nước dềnh lên mạn'],
    'Giữ đúng hai khổ được hỏi. Ghi sợi dây buộc vào đâu và giúp ai ở mỗi khổ.',
    ['Hành động nhường lối cho thấy ảnh hưởng của bà về sau. Đề giới hạn ở hai khổ đầu và hỏi về sợi dây.','Cảnh đò lí giải vì sao cần buộc đồ khi qua sông. Còn thiếu công dụng của sợi dây ở lần thứ hai.'],
    ['Một đồ vật đổi công dụng nhưng vẫn mang sự chăm chút của bà.','Khi đi chợ, dây giúp giữ giỏ. Đến lượt cháu đi học, dây giúp tìm chìa khóa. Hai việc nhỏ nối hai hành trình.'],
    ['Chiếc cầu thay thế hoàn toàn mọi thứ liên quan đến bà.','Chính sợi dây bà gỡ khỏi giỏ vẫn nằm trong túi cháu.'],
    ['Bà đưa cho cháu hai sợi dây riêng biệt.','Khổ 2 nói rõ sợi dây được gỡ khỏi giỏ.'],
    ['Sự nhường đường của cháu làm bà quyết định đi chợ lại.','Việc nhường lối nằm ở khổ 3. Không có sự trở lại chợ của bà.']);
  q(23,'after','p9','KB3','Riêng trong khổ cuối “Đêm trực”, cử chỉ của mẹ cho thấy trạng thái nào rõ nhất?',
    ['mẹ thở ra, cười|em con ngủ','chân bước vội|tôi choàng dậy','một đốm hoa|bóng đèn khuya'],
    'Đọc động tác cùng lời mẹ nói và việc tiếp theo. Đừng kéo nguyên nỗi lo từ khổ mở sang khoảnh khắc đã đổi.',
    ['Đây là trạng thái lo lắng lúc đầu. Nếu lấy nó cho đoạn cuối, bạn bỏ qua sự thay đổi sau khi nhìn rõ.','Ánh đèn giúp xác định nơi chốn, chưa cho thấy phản ứng của mẹ.'],
    ['Nhẹ nhõm khi biết em bé đang ngủ.','Tiếng thở ra, nụ cười và lời báo tin cùng hướng về sự yên lòng.'],
    ['Hoảng hốt vì phát hiện hỏa hoạn.','Đốm đỏ được nhận ra là bông hoa trên áo.'],
    ['Bực vì có người đánh thức cả nhà.','Hành động cười và lời báo tin không hỗ trợ thái độ trách móc.'],
    ['Thất vọng vì cô y tá đã rời đi.','Không có chi tiết cô y tá rời đi.']);
  q(24,'window','p2','WD1','Nhận xét nào thận trọng nhất về tiếng nói và cái nhìn xuyên suốt bài “Hai phía cửa tàu”?',
    ['Con tựa trán vào ô kính|Mẹ đứng yên trên sân ga|thấy toa tàu mang con đi','bóng mẹ co thành chấm nhỏ|hai hàng cây xanh','vừa bằng bàn tay|màu cỏ úa'],
    'Muốn nhận diện cách kể xuyên suốt, dò đủ cả hai khổ. Phân biệt việc đặt tầm nhìn vào nhân vật với việc nhân vật trực tiếp xưng danh.',
    ['Ta mới có cảnh người con nhìn ra từ tàu. Muốn kết luận về lời thơ xuyên suốt, cần kiểm tra ai thấy gì ở khổ sau.','Hai chi tiết cùng thuộc cảnh nhìn từ nhà ga. Cần quay lại chủ thể ở ô kính đầu bài.'],
    ['Lời thơ lần lượt theo cái nhìn của con và mẹ, chưa xác định danh tính người kể ngoài hai cảnh.','Mỗi khổ cho biết một nhân vật thấy gì. Không có lời tự giới thiệu xác định ai đang thuật cả hai phía.'],
    ['Chỉ người con nhìn, cả hai khổ đều ở trong toa.','Khổ sau đặt mẹ trên sân ga và cho thấy toa tàu rời đi.'],
    ['Chính tác giả trực tiếp xác nhận mình là người mẹ.','Có hình ảnh mẹ nhưng không có lời xác nhận tiểu sử.'],
    ['Một nhân viên nhà ga tự kể chuyện của mình.','Sân ga không đồng nghĩa với việc người kể là nhân viên nhà ga.']);


  // 25–32. Chọn lập luận đủ bằng chứng.
  q(25,'sea','p17','WC3','Nhìn toàn bài “Núi và biển”, cách ứng xử nào được gợi ra qua hình ảnh biển, núi và lời nhắn nhủ?',
    ['Đừng hùng hổ, cũng chớ lạnh lùng|hiền hoà biết sống cho nhau|biển đã âm thầm hẹn trước','Biển thét gào|núi cứ lặng im','núi cao hơn tất cả|biển dễ thấy mênh mông'],
    'Đọc diễn biến từ thế đối lập đầu bài tới lời khuyên và hành động của biển cuối bài. Phải giải thích được chuyển biến ấy.',
    ['Biển thét và núi im mở ra sự tương phản. Lời nhắn về cách ứng xử còn điều chỉnh cả hai thái cực ấy.','Hai hình ảnh nhấn vào tầm vóc. Cần đọc tới lời khuyên và sự gắn bó ở đoạn kết để suy ra thái độ sống.'],
    ['Biết giữ mình mà vẫn thấu hiểu và nâng đỡ nhau.','Sự vững vàng đi cùng lời kêu gọi yêu thương. Cử chỉ của biển ở cuối đưa lời gọi ấy vào hình ảnh cụ thể.'],
    ['Cứ im lặng trước mọi việc là đủ để sống tốt.','Lời “chớ lạnh lùng” ngăn việc tuyệt đối hóa sự im lặng.'],
    ['Kẻ mạnh hơn nên làm bên kia khuất phục.','Phần sau hướng về việc sống cho nhau.'],
    ['Muốn hiểu nhau, trước hết phải xóa mọi khác biệt.','Núi và biển vẫn giữ đặc điểm riêng.']);
  q(26,'cloud','p18','KA1','Phản hồi nào bám sát nhất lời nhắn “đừng buộc ràng / bởi thức ăn trong chiếc lồng lộng lẫy” ở phần sau?',
    ['thức ăn trong chiếc lồng lộng lẫy|chúng ta tự do trên đôi cánh|đường bay không định sẵn','rừng già|màu hổ phách','đàn chim miệt mài di trú|điệp khúc ngày tàn'],
    'Xem điều cụ thể được đem trao đổi với tự do trong đoạn có lời nhắn. Đánh giá độ khớp của lập luận, không chấm sở thích cá nhân.',
    ['Đây là vẻ hấp dẫn của cảnh vật. Đề yêu cầu phản hồi về sự ràng buộc trong lời nhắn ở phần sau.','Di trú cho thấy chim di chuyển. Muốn bàn về tự do, cần tìm xem lựa chọn nào bị đánh đổi để được nuôi ăn.'],
    ['Tôi đồng tình với việc cân nhắc cái giá của tiện nghi nếu nó lấy mất quyền tự chọn đường đi.','Chiếc lồng có thức ăn và vẻ đẹp nhưng giới hạn đôi cánh. Điều kiện “nếu” giữ đúng phạm vi ý kiến.'],
    ['Tôi đồng tình vì hễ nhận giúp đỡ là đánh mất tự do.','Bài nêu sự ràng buộc, không quy mọi giúp đỡ thành cầm giữ.'],
    ['Tôi phản đối vì chim di trú luôn thích ở yên.','“Miệt mài di trú” ngược với lí do ở yên.'],
    ['Tôi đồng tình vì lồng đẹp chắc chắn thiếu thức ăn.','Chính thức ăn trong lồng mới là sức hấp dẫn được nêu.']);
  q(27,'lamp','p19','WD2','Từ cả hành trình trong “Đèn ở trạm cuối”, việc làm nào vận dụng sát nhất điều “tôi” nhận ra?',
    ['Bác tài vẫn chờ|cho lối đi còn đủ một bàn chân|để một người cũng kịp bước cùng mình','Mở lòng tay|tấm vé nhàu','mưa còn thành sợi|ngõ tối'],
    'Tìm hành động lặp lại ở nhiều người rồi nối với điều được nhận ra ở cuối. Chọn một việc mới có cùng mục đích.',
    ['Tấm vé xác nhận một chuyến đi. Muốn rút ra cách ứng xử, hãy tìm việc một người đã làm giúp người khác.','Mưa và tối là hoàn cảnh. Bài học phải giải thích được hành động của cả bác tài và người kể.'],
    ['Khi đi cùng nhóm, điều chỉnh bước chân để bạn đi chậm cũng theo kịp.','Giống người lái xe chờ và người kể dọn lối, hành động cụ thể này tạo điều kiện cho người khác cùng đi.'],
    ['Giữ vé của mọi chuyến xe để sưu tầm.','Bài có vé nhưng không đề cao việc sưu tầm.'],
    ['Tránh đi xe buổi tối để khỏi gặp trời mưa.','Mưa chỉ là hoàn cảnh của câu chuyện.'],
    ['Lúc nào cũng kéo dài hành trình dù chẳng ai cần.','Đi chậm có mục đích giúp người khác. Phương án bỏ mất điều kiện ấy.']);
  q(28,'window','p20','PB1','Đối chiếu hai khổ “Hai phía cửa tàu”, vì sao lúc thì sân ga lùi, lúc thì toa tàu rời đi?',
    ['Con tựa trán vào ô kính|thấy sân ga lùi|Mẹ đứng yên trên sân ga|thấy toa tàu mang con đi','hai hàng cây xanh|màu cỏ úa','bóng mẹ co thành chấm nhỏ|lọt giữa hai hàng cây xanh'],
    'Cùng một cuộc chia tay, điền cho mỗi khổ hai dữ kiện là ai nhìn và đứng ở đâu. Đối tượng như đang chuyển động phụ thuộc vào đó.',
    ['Màu cây cỏ thay đổi theo cảnh. Chúng chưa chỉ ra vị trí của hai người quan sát.','Đây là những gì người con nhìn thấy. Chưa có cách nhìn của người mẹ để đối chiếu.'],
    ['Người con nhìn từ trên tàu, người mẹ nhìn từ sân ga.','Người ngồi trên tàu thấy cảnh lùi. Từ chỗ đứng trên sân ga, mẹ thấy tàu đi xa. Hai hình ảnh tương hợp.'],
    ['Tàu đổi hướng giữa hai khổ.','Không có dấu hiệu tàu quay lại.'],
    ['Con ở lại còn mẹ đi xa.','Đã đảo vị trí hai người.'],
    ['Hai cuộc chia tay diễn ra ở hai nhà ga.','Đổi góc nhìn không chứng minh có thêm một sự kiện.']);
  q(29,'after','p15','PC2','Đối chiếu “một đốm hoa trên áo” ở khổ sau với “đốm lửa” ở khổ đầu. Nên hiểu lại “đốm lửa” ra sao?',
    ['Một đốm lửa đỏ|Lại gần, một đốm hoa trên áo|cô y tá dưới bóng đèn khuya','chân bước vội|tôi choàng dậy','em con ngủ|kiếm bình trà'],
    'Đặt hai lần gọi tên đốm đỏ bên nhau. “Lại gần” cho biết tầm nhìn thay đổi và chi tiết nào cần được hiểu lại.',
    ['Bước vội và giật mình giải thích vì sao thoạt đầu dễ tưởng có chuyện nguy hiểm. Chúng chưa chứng minh vật đỏ là lửa.','Đây là lúc nhân vật đã yên tâm. Cần quay lại đúng lúc vật màu đỏ được nhìn rõ.'],
    ['Đó là ấn tượng thoáng đầu về một đốm màu, sau nhìn rõ là hoa trên áo.','Cùng một đốm đỏ được nhận ra rõ hơn khi khoảng cách rút ngắn. Bước vội giải thích nỗi lo chứ chưa xác nhận có cháy.'],
    ['Cô y tá đã dập tắt đám cháy trên áo.','Không có động tác dập lửa.'],
    ['Một đốm lửa đã biến thành hoa vì phép màu.','Dấu hiệu thay đổi nằm ở việc lại gần. Không có yếu tố biến hóa kì ảo nào khác.'],
    ['Mẹ mang theo một bó hoa từ ngoài ngõ.','Hoa ở trên áo cô y tá.']);
  q(30,'shirt','p7','KB3','Hai chữ “Để con.” ở đầu khổ cuối là lời đề nghị làm gì?',
    ['mẹ xỏ kim, ngồi xuống|tay áo dài quá con ơi.|Để con.|mấy lần luồn sợi chỉ','tháng chín mẹ lại tháo|thả gấu áo','mang cho mẹ tấm áo may sẵn|tiếng ho'],
    'Đọc lời ngay trước câu rút gọn và động tác ngay sau. Hai khổ liền nhau cùng chứa một lượt đối đáp.',
    ['Đó là việc mẹ từng làm cho con. Đề đang hỏi lần người con lên tiếng ở cuối bài.','Bạn đã tìm được chiếc áo mới. Lời mẹ và cử chỉ tiếp theo mới xác định phần việc người con muốn nhận.'],
    ['Để con tự tay sửa tay áo cho mẹ.','Mẹ đang xỏ kim vì tay áo dài. Người con nhận lấy công việc và loay hoay luồn chỉ.'],
    ['Để con ra ngoài mua một tấm áo khác.','Áo đã được mang về, việc kế tiếp là luồn chỉ.'],
    ['Để con ngồi yên cho mẹ thả gấu áo học trò.','Đó là chiều chăm sóc ở những tháng chín trước.'],
    ['Để con tiễn mẹ ra khỏi nhà.','Không có hành động đi ra trong lượt lời này.']);
  q(31,'tho','p3','LD1','Riêng trong “mắt dài như dao cau”, chữ nào nói thẳng nét được dùng làm cơ sở so sánh?',
    ['mắt dài như dao cau','mấy cô coi máy nước','hạt phù sa rất quen|sao mà như cổ tích'],
    'Tìm từ chỉ đặc điểm được nêu trực tiếp trong một dòng, chưa cần suy ra cảm xúc của người ngắm.',
    ['Cụm này cho biết đôi mắt thuộc về ai. Đề hỏi đặc điểm nào của mắt được đem ra so sánh.','Đây cũng là một phép so sánh nhưng đối tượng đã đổi sang hạt phù sa.'],
    ['“Dài”, chỉ đường nét của đôi mắt.','Từ đứng giữa đối tượng được tả và từ so sánh đã gọi rõ nét chung.'],
    ['“Như”, chỉ độ sắc của ánh nhìn.','“Như” nối hai vế. Nó không miêu tả độ sắc.'],
    ['“Dao”, chỉ tính cách quyết liệt.','Một vật được đem so sánh không xác nhận tính cách người được tả.'],
    ['“Cau”, chỉ hương thơm của đôi mắt.','Tách “cau” ra khỏi tên đồ vật làm sai đơn vị nghĩa.']);
  q(32,'pair','p15','PA2','So dòng “đã trăng non múi bưởi” ở ngữ liệu A với “trao em một múi trăng vàng” ở ngữ liệu B. Điều gì khiến cách đọc theo vị giác mạnh hơn ở B?',
    ['A · nắng thu đang trải đầy|đã trăng non múi bưởi|B · Bà tách quả vừa hái xuống|vị ngọt tan trên đầu lưỡi','con nghé đợi|chiều thu sang sông','một múi trăng vàng|răng chạm vào từng tép mọng'],
    'Kiểm tra bối cảnh cả hai bên. Chỉ nêu một câu có vị ngọt ở B vẫn chưa lí giải hình ảnh ở A.',
    ['Nhóm chữ chỉ có ở A và giúp hiểu cảm giác về chiều thu. Chưa có chứng cứ nào cho thấy B gợi vị giác.','Bạn có bằng chứng thuyết phục cho B. Cần thêm vế A để xác định trăng ở đó đang được tả trong hoàn cảnh nào.'],
    ['A đặt trăng trong cảnh chiều, B có quả được tách và hành động nếm thật.','Tên gọi giống nhau, vật được tả khác nhau. Căn cứ vị giác ở B là hành động ăn và cảm giác nơi đầu lưỡi.'],
    ['Cả hai đều có chữ “trăng” nên đều miêu tả vị ngọt.','Tên vật không quyết định giác quan được chọn.'],
    ['Chỉ chữ “vàng” ở B đã bảo đảm vị ngọt.','“Vàng” là dấu hiệu màu sắc. Phải đọc tiếp đến hành động nếm.'],
    ['A tả cảnh thôn quê nên mọi liên tưởng đến cây trái đều sai.','Cách dùng bưởi để gợi dáng trăng vẫn hợp cảnh quê. Điều còn thiếu riêng ở A là dấu hiệu nếm.']);
  text('pair','Hai cách gọi trăng','A · Hữu Thỉnh, Chiều sông Thương. B · Một múi trăng, thơ luyện tập',[
    'A · ' + passages.tho.paragraphs[5], 'B · ' + passages.fruit.paragraphs[1]
  ],true);


  // 33–40. Nghị luận.
  q(33,'path','n1','WB3','Luận đề nào giải thích được cả chuyện bậc thang, lời phản đối về bộ lọc và lần đi thử đường sau đó?',
    ['chưa hỏi người đi cần một con đường như thế nào|kiểm tra điều kiện đi được|đi thử đoạn dốc','tuyến đi bộ ngắn nhất|Màn hình đã trả lời rất nhanh','đường thuận tiện cho xe lăn|Những tùy chọn đó đáng dùng'],
    'Kiểm tra mỗi phương án ở ba vị trí có vai trò khác nhau. Một ví dụ công cụ hữu ích chưa thể thay cho luận đề.',
    ['Hai chi tiết cho biết công cụ trả lời nhanh. Điều cần tìm là vì sao kết quả nhanh vẫn chưa đáp ứng người đi.','Bộ lọc cho thấy tác giả thừa nhận ích lợi của công cụ. Hãy tìm thêm việc cần làm sau khi chọn bộ lọc.'],
    ['Khi dùng công cụ, cần đặt câu hỏi theo nhu cầu người dùng và kiểm tra điều kiện thực.','Bậc thang bộc lộ câu hỏi thiếu tiêu chí. Phản biện chỉ giới hạn của bộ lọc. Lần đi thử cho thấy cách sửa.'],
    ['Công cụ bản đồ càng tính nhanh càng đáng tin.','Phần đầu đã có câu trả lời nhanh nhưng chưa giúp người bạn đi được.'],
    ['Trường học nên thay mọi bậc thang bằng dốc.','Giải pháp xây dựng này không được bàn tới.'],
    ['Đường ngắn nhất lúc nào cũng là lựa chọn sai.','Văn bản thừa nhận nó hữu ích với người đang vội.']);
  q(34,'photo','n2','WD2','Nguyên tắc chung xuất hiện ở đâu trong cách lập luận của bài về hai nhóm chụp ảnh?',
    ['nhóm An mang về bốn mươi tấm ảnh|Nhóm Vy chụp ít hơn|Hai cách làm gợi ra một nguyên tắc','không dừng lại để nhìn|nối hai nơi','quay một đoạn phim|ghi âm một lời kể'],
    'Dò nơi đầu tiên người viết phát biểu nguyên tắc bao trùm. Kiểm tra hai đoạn trước là ví dụ cụ thể hay đã có sẵn nguyên tắc đó.',
    ['Bạn đã tìm được sai sót của nhóm An. Một ví dụ chưa đủ xác định lúc nào tác giả rút ra nguyên tắc chung.','Đây là các trường hợp được mở rộng sau khi nêu nguyên tắc. Cần đối chiếu với hai nhóm ở đầu bài.'],
    ['Từ hai trường hợp khác nhau, đoạn cuối rút ra nguyên tắc rồi mở rộng cách áp dụng.','Đầu bài kể hai cách ghi nhận. Đến “Hai cách làm gợi ra…” mới xuất hiện yêu cầu chung về xác định mục đích.'],
    ['Nguyên tắc được phát biểu ngay câu đầu rồi hai nhóm minh họa.','Câu đầu kể số ảnh và đối tượng nhóm An chụp.'],
    ['Mỗi đoạn đưa một nguyên tắc riêng, không có phần tổng hợp.','“Hai cách làm” gom hai trường hợp về một kết luận.'],
    ['Tác giả nêu một ý kiến rồi phủ định toàn bộ giá trị của ảnh.','Đoạn cuối vẫn khẳng định ảnh có ích khi đi với quan sát.']);
  q(35,'group','n3','KA1','Luận điểm riêng của đoạn bắt đầu bằng “Trước hết” là gì?',
    ['đọc chéo giúp phát hiện mâu thuẫn|thật sự đo mức độ mệt mỏi','giải thích rõ các từ mơ hồ|bốn trong sáu người','Chia việc có thể giúp nhóm hoàn thành nhanh|lập luận thống nhất'],
    'Khoanh đoạn 2. Tìm nhận xét đứng trước ví dụ và câu kết giúp làm rõ nhận xét ấy.',
    ['Đây là luận điểm và ví dụ của đoạn kế tiếp. Đề giới hạn ở đoạn mở bằng “Trước hết”.','Hai ý này thuộc lời giới thiệu chung. Muốn tìm luận điểm riêng, hãy xem đoạn 2 đang phát hiện vấn đề gì.'],
    ['Đọc chéo giúp phát hiện độ vênh giữa kết luận và điều dữ liệu đo được.','Về muộn chưa đồng nghĩa với mệt hơn. Đọc chéo buộc nhóm kiểm tra lại bước suy luận đó.'],
    ['Cần cho biết chính xác “đa số” là bao nhiêu người.','Đây là một điểm đúng của đoạn 3.'],
    ['Học bù chiều thứ sáu là nguyên nhân khiến mọi học sinh mệt.','Mức độ mệt chính là điều chưa được đo đủ.'],
    ['Cần chia việc để hoàn thành bản thảo nhanh.','Chi tiết chia việc ở phần mở đầu không phải luận điểm đoạn 2.']);
  q(36,'path','n4','KC3','Ví dụ người mang sách khi trời mưa ở đoạn 2 được dùng để làm rõ điều gì?',
    ['có mái che|mang sách khi trời mưa|bỏ qua đối tượng và hoàn cảnh','ảnh chụp mấy bậc thang|chống nạng','đoạn có mái che|đi thử đoạn dốc'],
    'Đọc câu nêu ví dụ cùng câu khái quát kế tiếp. Lần nhắc mái che ở đoạn cuối có nhiệm vụ kể kết quả thực hành.',
    ['Chiếc nạng và bậc thang cũng minh họa nhu cầu của người đi. Đề chỉ yêu cầu giải thích ví dụ người mang sách ở đoạn 2.','Đoạn cuối kể cách kiểm tra thực tế. Ta cần câu khái quát đặt cạnh ví dụ trời mưa ở đoạn 2.'],
    ['Tiêu chí đánh giá con đường thay đổi theo nhu cầu và hoàn cảnh của người đi.','Mái che có ích khi cần giữ sách khô. Điều kiện cụ thể khiến “tốt nhất” mang nghĩa khác với “ít mét nhất”.'],
    ['Đường có mái che ở trường này chắc chắn dài hơn.','Hai tuyến không được so chiều dài.'],
    ['Đa số người dùng bản đồ đều mang sách khi đi học.','Một tình huống ví dụ chưa cho tỉ lệ người dùng.'],
    ['Một người chống nạng không thể mang theo sách.','Bài không gộp hai tình huống thành một người như vậy.']);
  q(37,'nl','n5','LC1','Nếu chỉ xét cụm “có thể là một trong những nguyên nhân”, cách thay nào bảo toàn cả hai giới hạn của nhận định?',
    ['có thể là một trong những nguyên nhân','sẽ góp phần làm tăng các vụ án nghiêm trọng','nhiều tiện ích nhưng không ít thách thức'],
    'Xét đủ hai dấu hiệu ngay trong cụm. Một dấu hiệu nói về độ chắc chắn, dấu hiệu kia nói về số nguyên nhân.',
    ['Đây là nhận định tiếp theo về một hệ quả khác. Từ “sẽ” làm mức khẳng định khác với “có thể”.','Hai vế này nói về công nghệ. Đề hỏi mức độ chắc chắn và số lượng nguyên nhân trong lời chuyên gia.'],
    ['Là một yếu tố có khả năng góp phần gây ra.','“Có khả năng” giữ mức dự đoán. “Một yếu tố” cùng “góp phần” để ngỏ các nguyên nhân khác.'],
    ['Chắc chắn là một nguyên nhân.','Giữ “một” nhưng đánh mất “có thể”.'],
    ['Có thể là lí do duy nhất.','Giữ mức dự đoán, đánh mất “một trong”.'],
    ['Nhiều khả năng là nguyên nhân quan trọng nhất.','Tự thêm thứ hạng và tăng độ chắc chắn.']);
  q(38,'path','n6','KB2','Đoạn 3 dùng “Tuy nhiên” để điều chỉnh ý nào về các bộ lọc đường đi?',
    ['Những tùy chọn đó đáng dùng|vẫn có thể đang bị sửa|kiểm tra điều kiện đi được','Sáng khai giảng|phòng họp','Màn hình đã trả lời rất nhanh|bạn đang chống nạng'],
    'Đặt câu ngay trước và ngay sau từ nối cạnh nhau. Cần giữ cả phần thừa nhận và giới hạn vừa bổ sung.',
    ['Bạn đang ở câu chuyện mở đầu. Đề hỏi điều chỉnh trong đoạn bàn về bộ lọc.','Đây là lí do người kể thấy cách hỏi cũ có vấn đề. Cần đọc cả phần thừa nhận lẫn phần giới hạn ở đoạn 3.'],
    ['Bộ lọc hữu ích, song tình trạng thực tế vẫn cần được xác minh.','Tác giả công nhận tùy chọn rồi nêu khả năng lối đi đang sửa. Ví dụ giới hạn độ tin cậy của kết quả.'],
    ['Tác giả bác bỏ việc dùng bản đồ số trong mọi trường hợp.','“Đáng dùng” cho thấy người viết vẫn thừa nhận lợi ích.'],
    ['Bất cứ đường dốc nào cũng đang sửa.','Một khả năng bị biến thành sự thật ở mọi nơi.'],
    ['Tốc độ tính toán là vấn đề duy nhất cần khắc phục.','Trục phản biện là khả năng đi được trong thực tế.']);
  q(39,'nl','n7','WD3','Đoạn trích về thần tượng hướng người đọc tới cách ứng xử nào?',
    ['cái xấu được cộng đồng a dua, cổ xúy|thần tượng đến mê muội|sự chung tay của gia đình, nhà trường','tự tin thể hiện bản thân|cái “tôi” lớn hơn','chạm tay|màn hình smartphone'],
    'Đọc vấn đề được đặt ra, các ý giải thích và chủ thể được kêu gọi ở cuối. Đừng lấy một phương tiện hoặc một đối tượng được mô tả làm mục tiêu bài viết.',
    ['Đây là một nhận xét về thế hệ trẻ. Hãy kiểm tra nó có giải thích được cảnh báo đầu bài và lời đề nghị cuối bài không.','Thao tác chạm màn hình lí giải tốc độ tiếp cận thông tin. Nó chưa cho thấy tác giả muốn ai làm gì.'],
    ['Nhận ra rủi ro của sự hâm mộ lệch lạc và cùng định hướng cho người trẻ.','Đoạn đầu nêu mối lo, phần giữa chỉ các yếu tố ảnh hưởng, phần cuối hướng tới sự phối hợp giáo dục.'],
    ['Yêu cầu học sinh thôi ngưỡng mộ mọi nhân vật nổi tiếng.','Vấn đề được giới hạn ở xu hướng mê muội, cảm tính.'],
    ['Thuyết phục phụ huynh thay điện thoại bằng tivi.','Hai phương tiện là ví dụ cho việc dễ tiếp cận thông tin.'],
    ['Giao toàn bộ trách nhiệm cho cơ quan chức năng.','Đoạn kết nêu cả gia đình và nhà trường.']);
  q(40,'photo','n8','PA2','Đặt đoạn về An cạnh đoạn về Vy, khác biệt nào giải thích tốt nhất vì sao nhóm Vy kể được quan hệ giữa chợ và bến?',
    ['không dừng lại để nhìn lối đi|hỏi thêm về chỗ dỡ hàng','bốn mươi tấm ảnh|Nhóm Vy chụp ít hơn','một khu chợ cũ|một tấm ảnh kèm lời chú thích'],
    'Đối chiếu thao tác quan sát ở cả hai nhóm. Số ảnh là một khác biệt có thật, nhưng tự nó chưa giải thích hiểu biết về bến sông.',
    ['Số ảnh khác nhau là sự thật. Để giải thích kết quả, hãy tìm xem mỗi nhóm đã tìm hiểu lối đi như thế nào.','Đây là đối tượng chụp và sản phẩm sau cùng. Câu hỏi cần hành động tạo ra hiểu biết về mối liên hệ.'],
    ['An bỏ qua lối nối, còn Vy đặt câu hỏi và tìm hiểu chỗ dỡ hàng.','Quan hệ giữa hai địa điểm được giải thích bằng thông tin nhóm Vy chủ động tìm thêm.'],
    ['Vy chụp ít hơn nên tất yếu hiểu sâu hơn.','Chụp ít mà không quan sát vẫn có thể bỏ sót quan hệ.'],
    ['An không hề tới chợ, còn Vy có mặt trực tiếp.','An đem về nhiều ảnh thực địa.'],
    ['Vy dùng thiết bị có độ phân giải cao hơn.','Văn bản không so sánh máy ảnh.']);


  // 41–48. Thông tin và truyện.
  q(41,'water','i1','LD2','Theo biểu đồ, đến hết phút thứ mười, bình của khay B thu được bao nhiêu nước chảy mặt?',
    ['Nước chảy mặt thu được đến hết phút thứ mười.|B có 5 lít','Mỗi khay nhận đều 10 lít nước trong 5 phút','Khay A có 2 lít|C có 8 lít'],
    'Dò đúng tên đại lượng, thời điểm đo và thanh B. Có thể dùng dòng mô tả chữ ngay dưới hình.',
    ['Đây là lượng nước đưa vào. Đề hỏi lượng thu được ở đầu ra của riêng khay B.','Đúng đại lượng nhưng cả hai số đều nằm ở khay khác.'],
    ['5 lít.','Thanh B dừng ở 5 lít, là lượng nước đã vào bình khi kết thúc thu.'],
    ['10 lít.','Đây là lượng nước tưới vào mỗi khay.'],
    ['8 lít.','Đây là số đọc ở khay C.'],
    ['2 lít.','Đây là số đọc ở khay A.']);
  q(42,'water','i2','PA3','Ghép điều kiện bố trí thí nghiệm với kết quả. Khi chuyển từ khay để hở hoàn toàn sang khay phủ kín hoàn toàn, lượng thu thay đổi thế nào?',
    ['Khay A để hở toàn bộ đất|Khay C phủ kín toàn bộ|Khay A có 2 lít|C có 8 lít','Khay B phủ kín một nửa|B có 5 lít','diện tích, độ dốc|Mỗi khay nhận 10 lít'],
    'Lời văn cho biết khay nào hở, khay nào kín. Biểu đồ cho biết lượng thu. Cần cả hai mới xác định được chiều thay đổi.',
    ['Bạn mới có trường hợp phủ một nửa. Đề cần hiệu giữa hai trường hợp ở hai đầu thang đo.','Đây là những yếu tố được giữ như nhau. Để tính mức thay đổi cần hai số đo đầu ra và tên khay tương ứng.'],
    ['Tăng 6 lít.','Khay A thu 2 lít, C thu 8 lít. Lấy 8 trừ 2 được 6 lít tăng thêm.'],
    ['Giảm 6 lít.','Đúng độ chênh nhưng đảo chiều A sang C.'],
    ['Tăng 3 lít.','Đây là mức chênh A với B hoặc B với C.'],
    ['Tăng 8 lít.','8 lít là giá trị cuối, chưa trừ lượng ban đầu.']);
  q(43,'water','i3','KB1','Đọc phần giải thích ngay sau mô tả phép thử, vì sao không thể gọi toàn bộ lượng nước chưa vào bình là nước đã thấm?',
    ['còn đọng trên khay|chưa kịp chảy tới bình|không đo riêng các phần đó','có thể ngấm xuống đất|dòng chảy mặt','thu riêng nước chảy trên mặt|phút thứ mười'],
    'Dò cả các khả năng được liệt kê lẫn câu giới hạn phép đo trong đoạn 3. Định nghĩa ở đầu bài chưa cho biết phần nào đã được tách riêng.',
    ['Nước có khả năng ngấm. Cần kiểm tra xem còn khả năng nào khác khiến nước chưa vào bình hay không.','Quy trình và mốc thời gian cho biết ta đã thu gì. Chúng chưa liệt kê các phần còn lại.'],
    ['Có nhiều nơi nước có thể còn lại và nhóm chưa đo tách từng phần.','Ngoài thấm còn có đọng hoặc chưa chảy tới nơi. Biết tổng phần thiếu không cho biết riêng lượng đã thấm.'],
    ['Nước chắc chắn đã bốc hơi hết.','Không có phép đo hay kết luận ấy.'],
    ['Mọi khay đều không thể thấm nước.','Mô hình có cả khay để đất hở.'],
    ['Các khay được cấp lượng nước khác nhau.','Mỗi khay đều nhận 10 lít.']);
  q(44,'water','i4','WC3','Phát biểu nào khái quát đúng cả mục đích mô hình lẫn giới hạn của kết quả?',
    ['diện tích ít thấm tăng lên|một mô hình giả định|không tái hiện hệ thống cống|Khay A có 2 lít, B có 5 lít, C có 8 lít','C có 8 lít|Mỗi khay nhận 10 lít','diện tích, độ dốc và lớp đất ban đầu như nhau|10 lít nước trong 5 phút'],
    'Kiểm tra cách giới thiệu vấn đề, bố trí, kết quả và lời giới hạn. Một thanh biểu đồ chỉ đủ trả lời câu hỏi tra số.',
    ['Các con số chỉ mô tả một khay. Chưa có xu hướng so sánh hoặc giới hạn khi áp dụng vào thực tế.','Các yếu tố được giữ cố định giúp hiểu bố trí. Chưa có kết quả lẫn điều mô hình bỏ qua.'],
    ['Trong mô hình, mức phủ kín lớn hơn đi kèm lượng nước mặt thu được lớn hơn. Chưa thể dùng số đó dự báo trực tiếp cho một khu phố.','Kết quả tăng qua A, B, C phù hợp giả thuyết đầu bài. Lời giới hạn nhắc tới hệ thống cống mà mô hình chưa tái hiện.'],
    ['Mọi khu phố lát kín sẽ thu chính xác tám phần mười nước mưa.','Ngoại suy một khay sang mọi khu phố bỏ mất giới hạn mô hình.'],
    ['Thí nghiệm nhằm so sánh ba lượng mưa khác nhau.','Lượng tưới được giữ như nhau.'],
    ['Có thể tính chính xác cả lượng nước ngấm và đọng trên mỗi khay.','Các phần đó không được đo riêng.']);
  q(45,'chair','t1','LA3','Riêng câu “Hôm đó, tôi được giao đặt máy” cho biết điều gì về người kể?',
    ['Hôm đó, tôi được giao đặt máy.','Em cho cô xem với.','Ừ, chỗ bác đây rồi.'],
    'Tìm đại từ nằm trong lời trần thuật. Hai lời thoại còn lại xác định người đang đối đáp ở từng thời điểm.',
    ['Đây là người nói trong lời thoại. Muốn tìm ngôi kể, phải xét lời trần thuật được đề dẫn.','Đây là lời nhân vật ở một thời điểm khác. Đại từ trong lời thoại không xác định ngôi của câu đang hỏi.'],
    ['Người kể xưng tôi và trực tiếp tham dự việc chụp ảnh.','“Tôi” đi với một nhiệm vụ trong sự kiện, là dấu hiệu ngôi kể thứ nhất có tham dự.'],
    ['Cô giáo tự kể chuyện lớp mình.','Lời cô ở đoạn sau được dẫn lại, không phải câu trần thuật này.'],
    ['Bác bảo vệ kể chuyện đặt máy.','Chữ “bác” là lời thoại của bác Tư khi xem ảnh.'],
    ['Người kể đứng ngoài và biết suy nghĩ của tất cả nhân vật.','Câu hỏi chỉ cho biết người kể nhận một nhiệm vụ.']);
  q(46,'chair','t2','KC2','Câu ngắn “Thừa một ghế.” phản ánh cách nhìn của ai ở thời điểm đó?',
    ['Tôi ghé mắt vào màn hình.|Thừa một ghế.|Tôi nhích chân máy sang trái.','Cô nhìn rất lâu|kéo cái ghế vào gần hơn','Anh thợ chỉ vào mép phải|cho cân nhé'],
    'Ở câu thiếu chủ thể, đọc lùi để biết ai đang nhìn và đọc tới để xem ai hành động theo nhận xét đó.',
    ['Đây là phản ứng sau đó của cô giáo. Hãy lần theo chuỗi động tác sát câu “Thừa một ghế.”','Anh thợ cũng có ý định chỉnh ảnh nhưng xuất hiện ở thời điểm khác.'],
    ['Của người kể khi đang tìm cách bố trí khung hình.','Hai động tác của “tôi” kẹp lấy nhận xét. Ngay sau khi thấy ghế thừa, người đặt máy dịch chân máy.'],
    ['Của cô giáo muốn loại chiếc ghế.','Cô kéo ghế vào gần mình.'],
    ['Của bác Tư vì bác không đến kịp.','Bác rời đi trước khi câu nhận xét xuất hiện.'],
    ['Của người thợ phóng ảnh mười năm sau.','Người thợ có ý kiến tương tự nhưng ở mốc thời gian khác.']);
  q(47,'chair','t3','PD1','So hành động đối với mép ảnh lúc chụp và mười năm sau. Ý nghĩa chiếc ghế trong mắt “tôi” đổi ra sao?',
    ['Thừa một ghế.|Tôi giữ tay anh.|một khoảng rộng bằng vai một người','Cô chủ nhiệm|sát chỗ cô ngồi','hai ống quần xắn cao|lấy ngón tay còn đọng nước'],
    'Cần hai hành động của cùng nhân vật ở hai mốc. Hành động của cô hoặc bác giúp cắt nghĩa nhưng không tự chứng minh chuyển biến của “tôi”.',
    ['Bạn xác định được nơi đặt ghế. Cần hai hành động trái chiều của chính người kể ở hai mốc.','Những nét này gợi tình cảnh của bác Tư. Chúng chưa thể hiện quyết định của người kể khi nhìn lại mép ảnh.'],
    ['Từ thứ làm lệch bố cục thành chỗ cần giữ cho một người vắng mặt.','Từng tìm cách đưa ghế ra ngoài, người kể nay ngăn người thợ cắt ảnh. Đơn vị “vai một người” làm chiếc ghế có ý nghĩa con người.'],
    ['Từ chỗ dành cho cô thành chỗ dành cho người thợ.','Không có ai dành ghế cho người thợ phóng ảnh.'],
    ['Từ kỉ vật cần giữ thành chướng ngại phải bỏ đi.','Đã đảo chiều hai thời điểm.'],
    ['Từ một ghế bị hỏng thành ghế vừa được sửa.','Vật vẫn vậy, cách nhìn thay đổi.']);
  q(48,'chair','t4','WB2','Nhan đề, lời bác Tư và đoạn kết cùng gợi vấn đề nào của câu chuyện?',
    ['cái ghế ấy biến đi|chỗ bác đây rồi|bằng vai một người','chỉ còn một khoảnh gạch khô|giàn giấy','Đèn chớp.|Mười năm sau'],
    'Kết nối mong muốn ban đầu, tiếng nói của người vắng trong ảnh và quyết định muộn. Hỏi chủ đề thì phải giải thích được cả ba.',
    ['Khoảnh gạch và giàn giấy giới thiệu khung cảnh. Chủ đề cần giải thích được cả chiếc ghế và lựa chọn cuối truyện.','Mốc thời gian cho thấy có bước chuyển, chưa nói được điều gì thay đổi trong nhận thức.'],
    ['Cách người ta nhận ra và giữ chỗ cho một thành viên dễ bị quên.','Chiếc ghế giúp người xem nhớ tới bác Tư. Sự đổi ý ở cuối làm nổi bật ý nghĩa được thuộc về tập thể.'],
    ['Kinh nghiệm chụp ảnh sau một trận mưa.','Mưa tạo bối cảnh, không giải thích lời bác và quyết định cuối.'],
    ['Lời trách bác bảo vệ thiếu tinh thần trách nhiệm.','Bác chạy ra cổng khi có tiếng gọi, người kể không chê trách.'],
    ['Khó khăn khi tìm một người phóng ảnh giỏi.','Người thợ xuất hiện để làm rõ lựa chọn của người kể.']);


  // 49–56. Đọc theo đặc trưng thể loại và kiểm tra giới hạn của một nhận định.
  q(49,'pho','k1','KC1','Trong đoạn 2 của “Phở”, cách nói “nuốt được cả một cái chăn bông” gợi rõ nhất điều gì?',
    ['bát phở nóng|một tấm áo kép|ngủ yên đến sáng','cơn gió nhẹ|giời quạt cho mình','một cái tên hiệu|uy tín trong nghề nghiệp'],
    'Hình ảnh có vẻ vô lí nếu hiểu theo nghĩa đen. Đọc câu trước về mùa đông và điều người ăn tin rằng mình sẽ làm được sau bữa ăn.',
    ['Đây cũng là một cách liên tưởng tới cảm giác khi ăn phở, nhưng gắn với một tình huống nóng lạnh khác.','Đoạn sau chuyển sang tên hiệu và uy tín. Hãy quay lại cảm giác cơ thể ở đoạn 2.'],
    ['Hơi ấm của bát phở đem lại cảm giác được ủ ấm từ bên trong.','“Áo kép”, “chăn bông” và giấc ngủ yên cùng gợi khả năng xua lạnh theo cảm nhận của người ăn.'],
    ['Một phép đo nhiệt độ chính xác của món ăn.','Cách ví von diễn đạt cảm giác, không có số đo.'],
    ['Tên gọi một nguyên liệu lạ của món phở.','Người ăn “tự coi như” mình nuốt chăn, một cách nói hình ảnh.'],
    ['Hiệu quả giải nhiệt khi gặp gió vào mùa nắng.','Chi tiết có trong cùng đoạn nhưng thuộc mùa khác.']);
  q(50,'pho','k2','WA3','Mạch liên tưởng của ba đoạn trích “Phở” được sắp xếp ra sao?',
    ['Sớm, trưa, chiều, tối, khuya|mùa nào ăn cũng thấy có nghĩa|Tên người bán phở','tấm áo kép|cái chăn bông','phở Phúc|phở Lộc|phở Thọ'],
    'Lấy một mốc tiêu biểu ở mỗi đoạn rồi thử tóm theo đúng thứ tự thay đổi đối tượng quan sát.',
    ['Cả hai liên tưởng đều tập trung ở đoạn nói về mùa. Thiếu điểm mở đầu và hướng chuyển ở đoạn cuối.','Các tên hiệu minh họa ý đoạn 3. Chúng không đại diện cho mạch của cả ba đoạn.'],
    ['Từ thời điểm và dịp ăn, qua cảm nhận theo mùa, tới nếp đặt tên hàng phở.','Đoạn 1 nói giờ ăn và sự tiếp đãi, đoạn 2 chuyển mùa, đoạn 3 chuyển sang tên hàng.'],
    ['Từ tên hàng, qua công thức nấu, đến bảng giá.','Không có công thức hay bảng giá.'],
    ['Từ bữa ăn mùa đông đến mùa nắng rồi dừng ở chuyện quạt mát.','Đây mới là một phần đoạn 2 và còn đảo thứ tự.'],
    ['Từ một tiểu sử người bán đến lịch sử nghề phở.','Những tên riêng chỉ là ví dụ về nếp đặt tên.']);
  q(51,'stage','d1','KD2','Chỉ dẫn “xăm xăm tiến đến” làm lời “tôi phải hỏi các người cho ra nhẽ” có sắc thái gì?',
    ['xăm xăm tiến đến|phải hỏi các người cho ra nhẽ|Các người phải trả lời tôi','ngờ ngợ nhìn Đế Thích|Ông... ông là...','bàng hoàng|mất bao giờ'],
    'Ghép hành động trong ngoặc với lời ngay sau của đúng nhân vật. Cử chỉ ở lượt trước có thể diễn tả trạng thái khác.',
    ['Bạn đang xét lúc người vợ còn nhận diện Đế Thích. Cử chỉ được hỏi xảy ra sau khi đã biết Nam Tào và Bắc Đẩu là ai.','Đây là chỉ dẫn và lời của Đế Thích. Hãy xác định đúng người thực hiện động tác tiến đến.'],
    ['Quyết liệt đòi một lời giải thích.','Bước tiến thẳng cùng “phải hỏi”, “phải trả lời” củng cố thế chủ động chất vấn.'],
    ['Rụt rè thăm dò danh tính người mới gặp.','Điều này phù hợp lượt “Ông... ông là...” trước đó.'],
    ['Bàng hoàng khi vừa nghe tin báo tử.','“Bàng hoàng” là chỉ dẫn dành cho Đế Thích.'],
    ['Bình thản chấp nhận cách giải quyết của hai quan.','Lời buộc trả lời trái với thái độ chấp nhận.']);
  q(52,'stage','d2','PB3','Đặt yêu cầu của vợ Trương Ba cạnh lời đối đáp của Nam Tào và Bắc Đẩu, mâu thuẫn nào hiện ra rõ nhất?',
    ['phải hỏi các người cho ra nhẽ|Tại bác!|Bác gạch chứ!|làm cho chồng tôi sống lại','Ông nhà tôi mất rồi!|Tôi vừa đánh cờ với ông ấy','Tôi là tiên Đế Thích|quan nhà giời'],
    'So đòi hỏi của người chịu mất mát với cách người gây ra sai sót phản ứng. Cần lời từ cả hai phía.',
    ['Cặp lời này là trao đổi ban đầu với Đế Thích. Đề hỏi xung đột giữa người vợ với Nam Tào và Bắc Đẩu.','Lời giới thiệu cho biết địa vị các nhân vật. Cần hành động và phản ứng mới thấy hai bên muốn gì.'],
    ['Một phía đòi giải thích và sửa sai, phía kia đổ trách nhiệm cho nhau.','Vợ Trương Ba muốn chồng được sống lại. Hai quan lại tranh xem ai gây lỗi. Hai hướng ứng xử đẩy xung đột lên cao.'],
    ['Hai quan không đồng ý về việc Đế Thích có biết đánh cờ.','Chuyện đánh cờ dùng để nhận ra Đế Thích.'],
    ['Vợ Trương Ba muốn đi dự tiệc còn hai quan ngăn lại.','Bữa tiệc xuất hiện trong lời kể lí do làm việc vội của hai quan.'],
    ['Hai phía cùng tìm cách che giấu cái chết.','Người vợ công khai đòi làm rõ sự việc.']);
  q(53,'lamp','v1','KA2','Trong câu “có những lúc về nhà là đi chậm”, “đi chậm” nên được hiểu sát nhất thế nào?',
    ['có những lúc về nhà là đi chậm|để một người cũng kịp bước cùng mình.','Xe qua ba ngã tư|tắt nắng','gần như vắng|phía xa'],
    'Đọc sang dòng mở đầu bằng “để”. Phần chỉ mục đích giải thích vì sao người nói chọn đi chậm.',
    ['Số ngã tư và thời điểm thuộc bối cảnh chuyến xe. Ngay sau “đi chậm” có phần giải thích mục đích.','Khoảng cách và cảnh vắng có thể khiến ta liên tưởng đến tốc độ đi. Chúng chưa cho biết vì sao người kể chọn đi chậm.'],
    ['Chủ động điều chỉnh nhịp của mình để người khác theo kịp.','Quan hệ giữa hành động và mục đích được nối trực tiếp bằng “để”. Chữ “có những lúc” cũng giới hạn lời nhận xét.'],
    ['Di chuyển khó khăn vì trời quá tối.','Có cảnh tối nhưng dòng tiếp đã nói rõ một mục đích khác.'],
    ['Thói quen coi mọi sự chậm trễ là tốt.','Cụm “có những lúc” loại cách khái quát này.'],
    ['Trì hoãn vì không muốn trở về nhà.','Nhân vật vẫn về, chỉ thay đổi cách đi.']);
  q(54,'path','v2','KD1','“Những tùy chọn đó” ở đoạn 3 thay cho thông tin nào?',
    ['chọn đường tránh bậc thang, đường ít dốc hoặc đường thuận tiện cho xe lăn|Những tùy chọn đó','Một tuyến đường ít mét nhất|Một tuyến có mái che','đang bị sửa|tình trạng hiện tại'],
    'Đọc lùi một câu, thay cụm được hỏi bằng danh sách đứng trước rồi thử đọc tiếp. “Đó” cần một nhóm đã được nhắc.',
    ['Đây là những ví dụ về nhu cầu ở đoạn trước. Hãy thay “những tùy chọn đó” bằng danh sách được nêu ngay trước nó.','Đây là khó khăn khi dùng bộ lọc. Cụm “đó” đang trỏ ngược về các lựa chọn đã nêu.'],
    ['Các cách lọc đường theo bậc thang, độ dốc hoặc nhu cầu đi xe lăn.','Đây là danh sách tiêu chí ngay trước đại từ chỉ định và phù hợp với việc nói đến lựa chọn đường trên bản đồ.'],
    ['Hai tuyến trong đoạn 2 dành cho người vội và người mang sách.','Đây là hai ví dụ về nhu cầu. Ngay trước câu hỏi có một danh sách khác cụ thể hơn.'],
    ['Những đoạn đường đang thi công.','Việc thi công chỉ được dùng trong ý nêu sau “Tuy nhiên”.'],
    ['Hai người đi họp vào ngày khai giảng.','Người đi họp không phải là các tùy chọn của bản đồ.']);
  q(55,'pho','g1','WB2','Nhận định nào về lối viết của tác giả được chính ba đoạn “Phở” nâng đỡ vững nhất?',
    ['pha thêm một ấm trà|vừa nuốt được cả một cái chăn bông|một cái uy tín trong nghề nghiệp','tên cúng cơm|tên con','Sớm, trưa, chiều, tối, khuya|Trong một ngày'],
    'Chỉ xét lối viết trong văn bản đang đọc. Chọn bằng chứng trải qua các đoạn để tránh dùng một câu riêng lẻ làm kết luận về mọi sáng tác.',
    ['Tên gọi là một nét quan sát ở phần cuối. Đề cần cách viết còn thấy được ở những phần khác.','Dãy thời điểm chứng minh tác giả có liệt kê. Nó bỏ qua hình ảnh ví von và lời bình ở phần sau.'],
    ['Quan sát đời thường được đan với liên tưởng bất ngờ và lời bình dí dỏm.','Từ trà và chăn bông đến cái tên thành uy tín, nhiều đoạn đều phối hợp chi tiết thực với cách nhìn riêng.'],
    ['Mọi tác phẩm của tác giả đều viết về nghề bán phở.','Một đoạn trích không cho phép kết luận về toàn bộ sáng tác.'],
    ['Tác giả chỉ liệt kê dữ liệu, tránh bộc lộ cảm giác cá nhân.','“Giời quạt”, “nuốt chăn bông” thể hiện liên tưởng rất riêng.'],
    ['Cả ba đoạn đều kể một chuỗi biến cố xoay quanh một nhân vật.','Đối tượng quan sát liên tục chuyển từ dịp ăn đến mùa và tên hàng.']);
  q(56,'pair','g2','PC3','Đối chiếu hai phần A và B. Nhận định nào KHÔNG được câu chữ ủng hộ?',
    ['nắng thu đang trải đầy|trăng non múi bưởi|tép mọng|vị ngọt tan trên đầu lưỡi','con nghé đợi|cả chiều thu sang sông.','Bà tách quả vừa hái xuống|trao em một múi trăng vàng'],
    'Khoanh từ phủ định trước, sau đó đối chiếu từng vế với hai nguồn. Muốn bác chữ “cả hai”, chỉ cần một bên không thỏa.',
    ['Bạn đã xác định được cảnh chiều ở A. Cần đối chiếu thêm cách dùng hình ảnh múi quả ở B để kiểm tra các ý về cả hai.','Đây là bằng chứng cho việc bà trao quả. Muốn kiểm tra nhận định về cảm giác nếm, hãy đọc tiếp trong B rồi đối chiếu với A.'],
    ['Cả hai đoạn đều miêu tả trực tiếp cảm giác nếm vị ngọt.','Chỉ B có răng, tép bưởi, đầu lưỡi và vị ngọt. A đặt trăng trong cảnh chiều. Vậy nhận định có chữ “cả hai” không đủ căn cứ.'],
    ['A đặt vầng trăng bên những dấu hiệu của chiều thu.','Có nắng thu và chiều thu ở hai đầu khổ. Đây là ý đúng nên không chọn.'],
    ['B có một người trao cho em phần quả vừa tách.','Bà tách quả rồi trao cho em. Ý được xác nhận.'],
    ['Cả hai cùng nối trăng với hình dung về một múi quả.','A có “trăng non múi bưởi”, B có “múi trăng vàng” ngay sau động tác tách quả.']);
  window.HSCA_SCOPE_DATA = { areas, forms, genres, sets, passages, questions };
})();
