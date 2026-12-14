// Mỗi phiếu gắn với một tài liệu gốc. Nội dung đề và trang chữa vẫn do Drive phân quyền.
(function () {
  'use strict';
  const source = window.HSCA_CLASS_LINKS;
  const supplemental = {
  "b10": ["1tE2iVqzj6hyWl1RCTtmoeVyTKEPmOVIM", "1cQUsIRUCR8A8TSVdOSylYZ0XXkJ8fOcH"],
  "b13": ["1d_GfTcPHpXMnbRX_U2T981hg2OyZevIp", "1EXLVi_jx9SgClUPe2su3hb9UHiQSelEF"],
  "b16": ["16WA-bYfa8tvXj0qUvabpE_5TEqksweFk", "1eNNvI4fY6gJslpaftREF7eKvh6BO0M8K"],
  "b18": ["1QWr2DepYMKymWHEAYqwyoKKEf2EZDHLk", "1DePsbKsH-s9MhaTdt0WdIkMB-HZuU73p"],
  "b20": ["1elLLQ-aFMu0DDfRCZ8xH9rlsjHvBRiPQ", "1kE-2prdMFXU64D-aoZ7yuifO3Tqv7Ef6"],
  "b21": ["1Ijz8lCB92noZIViK-9pb2R4t7PWe-UdW", "1sO6vBqLUs7fuYquUftQw7atw6fK-_f7c"],
  "b22": ["16XBwiaetJqbHnNHVtbwufpNUx83_vH1c", "1YrWwmf-ftSq6D0Y1MzOYeSbxclW6O3cg"],
  "b23": ["1PzrELb3kGj12L4BYkNsyt2giaz1D6kHd", "1uY5xFQEpBHvkTx2NQ5x0VT_ucrdKeEu5"],
  "b24": ["1iLmmPC4r0jTtjRSHCOnUgX7WbgRVAGuz", "1z7A2_XvoHxQtAFdpjFFxBzELZftXk6pg"],
  "b25": ["1Mlor5ZD6BhfHPrWvXYSUy0X0XfZixBVx", "1rO5p23xivUZ9uqJ3ckepRrGrt-3-v3FJ"],
  "b28": ["1zIhpc10Q204bms-BPczP7sqz6vRvpSHk", "1kzjwmbcK5iNly_4txh8wDyPpcsgJ0aDI"],
  "t3": ["1cpXHXQntluQVYAmaag-C-8luy07a30xl", "1Ye0IR_CvHWKbT2GLL0hLi-p3wwXawnIs"],
  "t4": ["1jH4rmG2LOKPjah5W3gIPanqM8_8hm4Kg", "1lV_fitvs-9fMBUQbRqHgogQmUtmL-oR6"],
  "t5": ["1o29Y6SbDkOfeHV6IFjZdzgOI605epljj", "18MnG-r7mcjHnMcojQ_gRWD-53k63qU_8"],
  "t6": ["1KylZ7U7DabJ7htD7fOSDxXL0AWIS0eeN", "1EcNlPb0YxvbVMql_KuzTGN4EOk36j4y3"],
  "t7": ["1Q8og5m8PoVJhWsZtuS4-OuhXMjaDT3Kw", "1MSE8RFqd67jSrP9JdJbhWlKWf6r8tCmE"],
  "t8": ["1tYRymK_Phw-Ft7NXzfcVnLBSlCm23hKy"],
  "t9": ["1_ObeDhfXOixeKrFZXrvCAHu7mjERsVga", "1tiogvU7sBDl6_sofvivuf6RJyCYWEoio"],
  "t10": ["1W2ah9BcpXTtspdG0QjfNzNi_x0L49YWu", "1RZ7X7tqCcQRwLWq99NdTfsXcQNeikv3J"],
  "t11": ["19tZ5GqQ0rVCgfy9q3oMpf5lJqV7fB8jZ", "1k8BI5a89830ZJio7Q-VG1kvElbqAzzTT"],
  "t12": ["1KYxJWqjksJnU8KsnQh5xurFuy_7lmu2j", "18pmfoMjLrJw-wMhiYX4SmsVEel5cpEku"],
  "t13": ["1zTSGgr0MwaVl1jfAAjMOKPfYVI3A0lZW", "11ITXe5WB2WiKb-g5qzBfq9WIZ8TI0TBB"],
  "t14": ["1fBr6-mxyItHf2q1mQnNz4lXH1GyA3YbZ"],
  "t15": ["1VxkGwB0jWWBBz45-mjx_eXJEWQFDZgYZ"],
  "t16": ["1eeVUA4l7vdj8AxnhrkJL9Fh5hjXGdwzF", "17Qze-Y4RKMZuqN3WmF_OTOXcdREFirtn"],
  "t17": ["1x8yN-0mTN2qJgqPdOBj7EfPyzyiViqke", "1NBZ8AkIoUu15gpFkTznxWAy1cu4IcuC3"],
  "t18": ["1yaoePKZpYKPY7SRFXncmfUV7n24RB-q7", "133oSpY9rT6XZanM4mhBgOnoOtwJ5bVrb"],
  "t19": ["1uAOOze6YVPoUw0ijIGznJSMocKXuKlg7", "1xE3Dp5Gby9kcUenjl5hck4Ph07hWhkID"],
  "t20": ["1yJfKC7UwoLZgB-eFw5uMtOVt5QgW4Lgz", "185D89mBfkY__atOOutS5C31Fyh9R7Tgs", "14n5QQytX2RJAqYE9R77LHPnhgdbOxorl"],
  "t21": ["1YaOlof9Ew2hkScVLZXVgfeK0SC_J8c-J"],
  "t22": ["1u6GJSzWS6uQjDXoWA7xh-s3ohIKjon5H", "1ejgko2DG32l6CUP9FUbE5ziGJyHuq2Z5", "1jubZ68jo-xaotAoz3tTO3mNWdzeKmLlT"],
  "t23": ["10xndA0ZIAZVWXjnxG24Z2X1oQPHdqlQ-", "1ncC8P7eaY3h66xBuPzdR3DYcMR_CuoIq"],
  "t24": ["1BLR77U_I2p57VwWJ5QZKSFxDQxCxsDpL", "17dZiF6Otw2dbIFjg8g3hSF7CHIt7EwL2"],
  "t25": ["1v566YHtn1YYJB7Iirm8PD17v0UUXBuM-", "1no28TLBu7NUX0oMfC8I1R4-6ZjLGirAY"],
  "t26": ["1URyQnKhIQJ6AsDnndVuxa80JIDgOhIHF", "1dsljv3HDMLoFTgW_0cQdrBlV3Jw-L2eS"],
  "t27": ["1clnFs-n4zJwTrJsxUbdIQHK1-eBz3Kam", "1KPv3m8YuIyU3lG-1KODc6AlQsLw-8UNV", "14d71BuuMbc6NfSZff_gGaYM7IrwrfjRk"],
  "t28": ["1nYtgpAGEb42pmjHHJ6345fJ2fuKEC6wv", "10FadhgTD9vZEcOV2qpLOzSzzd8SlR_d_"],
  "t29": ["1emw8ACPB_ivuSQbVRRa0Ys2ha8SkuyyT", "1b1XNU0zl3-2wc5D-jO8-xpQmptAHIKX-"],
  "t30": ["1Zs6vmsTMFStCC3dROc9kN1cxVWJYojFF", "1ZzdVA6nwyQnVzshA9X5M_IMYlsPfM8qQ"],
  "t32": ["1nIUEKUBhQfVsQlnMkaH7KdgSgKDAwRaj"]
};
  const books = {};
  for (const [id, files] of Object.entries(source.files)) {
    Object.values(files).forEach((v,i) => { books[id+'-'+i]=v; });
  }
  for (const [id, files] of Object.entries(supplemental)) {
    files.forEach((v,i) => { books[id+'-'+i]=v; });
  }
  for (const [id,[,v]] of Object.entries(source.links)) {
    if (v?.startsWith('file/')) books[id+'-0']=v.slice(5);
  }
  const activities={}, byLesson={}, bySession={};
  function bind(target, ids, keys) {
    ids.split(' ').forEach(id=>{ (target[id] ||= []).push(...keys.split(' ')); });
  }
  function add(id, title, src, fields, options={}) {
    activities[id]={id,title,src,fields,...options};
    return id;
  }
  const series=(n,make)=>Array.from({length:n},(_,i)=>make(i+1));
  const mc=(n,start=1)=>series(n,i=>({mode:'mc',no:String(i+start-1)}));
  const short=(no,ask,hint)=>({mode:'short',no:String(no),ask,hint});
  const essay=(no,ask,words=200,hint='')=>({mode:'essay',no:String(no),ask,words,hint});
  const qs=(names,nums,checks)=>names.split('|').map((s,i)=>short(nums?.[i]||i+1,s,checks?.[i]));
  const ref=(src,title)=>({src,title});

  const link=(ids,keys)=>bind(byLesson,ids,keys);
  const connect=(ids,keys)=>bind(bySession,ids,keys);
  const skills='Đọc đề trong PDF, chọn phương án rồi ghi lại từ ngữ hoặc chi tiết giúp bạn loại phương án gần đúng nhất.';
  const full=(n=20)=>[...mc(n),essay('V1','Câu viết 1 · Xem yêu cầu trong đề',200),essay('V2','Câu viết 2 · Xem yêu cầu trong đề',600)];
  function objective(ids,id,name,src,n,note,opts={}) {
    add(id,name,src,mc(n),{note:note||skills,...opts});
    link(ids,id);
  }
  const baseNote='Tìm phần câu hỏi trắc nghiệm ở cuối tài liệu. Các buổi dùng chung bộ câu hỏi sẽ lưu cùng một bài làm.';
  objective('p8 p9 p10 p11 p12','poetry','Thơ · 30 câu','p8-0',30,baseNote);
  objective('p13 p14 p15 p16 p17','story','Truyện · 40 câu','p13-0',40,baseNote);
  objective('p18 p19 p20','memoir','Kí · 30 câu','p18-0',30,baseNote);
  objective('p21 p22 p23','drama','Kịch và sân khấu dân gian · 25 câu','p21-0',25,baseNote);
  objective('p23 p24 p25','argument','Nghị luận · 25 câu','p24-0',25,baseNote);
  objective('p25 p26','information','Văn bản thông tin · 25 câu','p26-0',25,baseNote);
  for(const [id,title,num] of [['nguyenTrai','Nguyễn Trãi','6–11'],['nguyenDu','Nguyễn Du','18–23'],['hoChiMinh','Nguyễn Ái Quốc – Hồ Chí Minh','28–33']]){
    objective('p27 p28 p29',id,title+' · 10 câu','p27-0',10,'Phần luyện ở trang '+num+'. Mỗi tác gia có 10 câu, đánh số lại từ 1.');
  }
  byLesson.p28.unshift(byLesson.p28.splice(1,1)[0]);
  byLesson.p29.unshift(byLesson.p29.pop());
  objective('p30 p31 p32','word','Kiến thức về từ · 25 câu','p30-0',25,baseNote);
  objective('p33 p34','sentence','Kiến thức về câu · 25 câu','p33-0',25,baseNote);
  objective('p35 p36','text','Kiến thức văn bản · 25 câu','p35-0',25,baseNote);
  objective('p41','figures','Biện pháp tu từ · 20 câu','p41-0',20,baseNote);
  add('th01','TH01 · Tứ thơ','p9-1',[essay('1','Phân tích cấu tứ bài Thư gửi mẹ',500,'Có nêu được nguyên tắc tổ chức bài thơ, các lần trở về và ý nghĩa của đoạn kết?')]);
  link('p9','th01');
  add('th03','TH03 · Tràng giang','p12-1',[essay('1','Bàn về cách đọc Tràng giang từ góc nhìn tình yêu nước',200,'Bạn đã chốt quan điểm, dẫn thơ và giải thích mối liên hệ với tình quê chưa?')],{combined:true});
  link('p12','th03');
  add('th04','TH04 · Người kể chuyện','p14-1',[essay('1','Phân tích vai trò của người kể chuyện trong đoạn trích',200,'Người kể cho ta biết những gì, giới hạn ở đâu và thể hiện thái độ nào?')],{combined:true});
  link('p14','th04');
  add('th05','TH05 · Sử thi','p14-2',qs('Bối cảnh cuộc đối đầu|Ấn tượng về Achilleus|Phép so sánh và tác dụng|Phản ứng của Hektor|Vai trò của các vị thần'),{answer:'p15-1',note:'Ở câu 3, xác định hai đối tượng được so sánh rồi mới phân tích nét nổi bật của nhân vật.'});
  link('p14 p15 p16','th05');
  add('th06','TH06 · Truyện ngắn','p16-1',[
    ...qs('Ngôi kể và dấu hiệu nhận biết|Nhân vật được tập trung khắc họa|Ý nghĩa nhan đề|Giọng điệu trần thuật|Suy nghĩ từ câu chuyện'),
    essay('V1','Sự thay đổi điểm nhìn khi khắc họa nhân vật',200,'Chỉ ra điểm nhìn trước và sau, rồi phân tích hiệu quả của sự chuyển dịch.')
  ],{answer:'p17-1'});
  link('p16 p17','th06');
  add('th07','TH07 · Đọc hiểu kí','p18-1',[essay('1','Hiệu quả của sự kết hợp hư cấu và phi hư cấu',200,'Có chỉ ra được chi tiết thuộc mỗi loại và hiệu quả khi đặt chúng cạnh nhau?')],{answer:'p20-1'});
  link('p18 p19 p20','th07');
  add('th08','TH08 · Kịch','p23-1',qs('Nhân vật chính|Tình huống kịch|Mâu thuẫn kịch|Hiệu quả của xung đột|Tính cách nhân vật|Thông điệp và lí do lựa chọn|Trách nhiệm trong công việc',['1a','1b','1c','2a','2b','3a','3b']),{answer:'p23-2'});
  link('p23','th08');
  add('th09','TH09 · Nghị luận','p24-1',[
    ...qs('Âm thanh trong kí ức tuổi thơ|Luận đề của văn bản|Điệp cấu trúc trong đoạn trích|Cách lập luận và ngôn ngữ biểu cảm|Suy nghĩ của bạn · 5–7 dòng',null,[
      'Đối chiếu đúng những âm thanh được nhắc tới khi nhân vật vừa thức dậy. Bỏ những âm thanh chỉ do bạn hình dung.',
      'Câu trả lời phải bao quát cả nhu cầu được lắng nghe lẫn việc chủ động trò chuyện. Thử kiểm tra nó với đoạn mở và đoạn kết.',
      'Khoanh cấu trúc lặp, gọi tên ý được nhấn mạnh và giải thích vì sao chuỗi câu hỏi khiến người đọc tự vấn.',
      'Tách hai ý. Một ý về trình tự triển khai lí lẽ, một ý về từ ngữ hoặc câu văn bộc lộ cảm xúc. Mỗi ý cần có dẫn chứng.',
      'Giải thích mối quan hệ giữa nói, lắng nghe và thấu hiểu. Chốt bằng một cách ứng xử cụ thể.'
    ]),essay('V1','Làm thế nào để biết lắng nghe?',200,'Trọng tâm là cách thực hiện. Nêu thao tác cụ thể, lí do và một tình huống minh họa.')
  ],{answer:'p24-2',note:'Đề có 5 câu đọc hiểu và 1 đoạn viết. Câu hỏi ở trang 2–3. Bài làm này dùng chung cho Buổi 04 và 05.'});
  link('p24','th09');
  add('th10','TH10 · Chợ tình Khau Vai','p26-1',qs('Địa điểm|Thời gian tổ chức|Thông tin từ truyền thuyết|Bố cục|Trình tự triển khai thông tin|Chi tiết làm nổi bật đối tượng|Giải thích nhận định của tác giả|Suy nghĩ cá nhân|Bài học rút ra|Giới thiệu chợ tình · 5–7 dòng',['1a','1b','1c','1d','2a','2b','2c','3a','3b','3c']),{note:'Bám vào mục và đoạn được hỏi ở nhóm 1 và 2. Với nhóm 3, hãy đưa thêm lí giải của riêng mình.'});
  link('p26','th10');
  add('vekim','Thực hành viết đoạn thơ','p41-1',[essay('1','Diễn biến cảm xúc của chủ thể trữ tình trong thơ Hoàng Nhuận Cầm','200–250','Theo dõi các tín hiệu âm thanh và chỗ chuyển cảm xúc trong bài.')]);
  link('p41','vekim');
  add('spt','Đề chính thức SPT 2025','p7-0',[...mc(10),essay('V1','Đoạn nghị luận xã hội · Trình bày quan điểm'),essay('V2','Bài nghị luận văn học · Phân tích thơ',600)],{note:'Đề SPT trong tài liệu lớp có 10 câu trắc nghiệm và 2 phần viết. Đây là bản gốc, có cấu trúc riêng.'});
  link('p7','spt');
  const poemSkills='Thể thơ|Dấu hiệu nhận biết|Đặc điểm hình thức|Chi tiết ở khổ 3|Nhận diện biện pháp tu từ|Chi tiết theo yêu cầu|Nhân vật trữ tình|Hình ảnh mang tính biểu tượng|Đề tài|Lí giải cách dùng từ|Ý nghĩa hình ảnh|Hiệu quả nghệ thuật|Giải thích câu thơ|Vai trò của nhan đề|Cảm hứng chủ đạo|Chủ đề|Sự vận động cảm xúc|Tình cảm của người viết|Liên hệ hai câu kết|Rút ra suy nghĩ|Đánh giá quan điểm|Vận dụng từ bài thơ|Đối chiếu hai ngữ liệu';
  add('emTh','Thơ · 23 câu theo từng dạng','e27-0',qs(poemSkills),{answer:'e27-2',refs:[ref('e27-1','Phiếu học sinh')],note:'Mở trang 3–16. Mỗi dạng có ngữ liệu riêng. Hãy xác định phạm vi đọc trước khi trả lời.'});
  link('e27','emTh');
  function poem(id,code,pg,title,skills) {
    const key='poem'+code;
    add(key,'Đề '+code+' · '+title,id+'-0',[
      ...qs(skills),
      essay('V1','Đoạn nghị luận văn học',200,'Bám vào một đặc điểm của ngữ liệu, dẫn thơ rồi giải thích tác dụng.'),
      essay('V2','Bài nghị luận xã hội',600,'Nếu tài liệu chỉ nêu kiểu bài, hãy chọn một vấn đề từ ngữ liệu và ghi lại vấn đề bạn chọn.')
    ],{answer:id+'-2',refs:[ref(id+'-1','Phiếu học sinh')],note:'Đề in ở trang '+pg+'. Hai phần viết theo dạng bài trong tài liệu. Mốc 200 và 600 chữ dùng để canh độ dài khi luyện.'});
    link(id,key);
  }
  poem('e28','1A','1–2','Lời hát những đám mây','Dấu hiệu thể thơ|Biện pháp tu từ|Sự thay đổi đại từ xưng hô|Giải thích câu thơ|Thông điệp');
  poem('e28','1B','3–5','Lời hát những đám mây','Nhân vật trữ tình|Các hình ảnh theo yêu cầu|Tác dụng nghệ thuật|Cách hiểu của bạn|Điểm tương đồng');
  poem('e28','2','6–8','Tôi chỉ viết trên giấy có kẻ giòng','Các mốc thời gian|Ý nghĩa từ ngữ và hình ảnh|Tác dụng của biện pháp tu từ|Phân tích mạch cảm xúc|Vận dụng từ lối sống ngay thẳng');
  poem('e29','3','1–2','Đất','Từ ngữ và hình ảnh|Hình thức nghệ thuật|Ý nghĩa hình ảnh|Lí giải cách diễn đạt|Liên hệ');
  poem('e29','4','3–4','Em đã đến những Sinh Tồn, Song Tử Nam','Từ ngữ biểu cảm|Từ láy|Ý nghĩa triết lí|Tình cảm|Liên hệ');
  poem('e29','5','5–6','Núi và biển','Hành động ở khổ đầu|Phép điệp từ|Cách sống được gợi ra|Giọng điệu chủ đạo|Bày tỏ và bảo vệ quan điểm');
  const storyTasks=['Diễn biến tâm trạng của Dí','Chủ đề của Mùa tỏi cô đơn','Nghệ thuật của Mùa tỏi cô đơn','Tình huống trong Mùa hoa gạo đỏ','Ý nghĩa của chi tiết được chọn','Yếu tố kì ảo trong Phẩm tiết'];
  ['e31','e32'].forEach((id,i)=>{
    const fields=storyTasks.slice(i*3,i*3+3).map((v,j)=>essay(String(i*3+j+1),v,200));
    add(id,'Viết về truyện · Câu '+(i? '4–6':'1–3'),id+'-0',fields,{answer:id+'-3',refs:[ref(id+'-1','Phiếu học sinh'),ref(id+'-2','Bản giáo viên')],note:'Tìm lần lượt ba đề ở trang '+(i?'8, 12 và 15':'13, 15 và 19')+'. Mỗi đề có một ô viết và bộ đếm chữ riêng.'});
    link(id,id);
  });
  const emData=[
    ['e35','Thông tin','Đề tài|Đối tượng|Cách trình bày|Yếu tố theo yêu cầu|Phương tiện trình bày|Nhận xét cách tổ chức|Lí giải quan hệ|Vai trò đoạn mở|Thông điệp|Quan điểm cá nhân|Từ hiện tượng đến đời sống|Lựa chọn và lí giải'],
    ['e38','Nghị luận','Vấn đề nghị luận|Thao tác lập luận|Trích dẫn|Căn cứ ở đoạn 4|Biện pháp tu từ|Phong cách ngôn ngữ|Lí do được nêu|Vai trò của chi tiết|Giải thích ý kiến|Luận điểm chính|Phân tích tác dụng|Giải thích ý nghĩa|Đồng tình hay bác bỏ|Thái độ tác giả|Liên hệ bối cảnh|Vận dụng'],
    ['e41','Kí','Ngôi kể|Căn cứ trong đoạn trích|Tác dụng kiểu câu|Diễn biến cảm xúc|Khát vọng sống|Dấu hiệu thể loại|Đặc điểm tác phẩm|Tìm chi tiết|Phân tích tác dụng|Hình ảnh nhân vật|Chủ thể trần thuật|Cái tôi của người viết|Bày tỏ quan điểm|Liên hệ bản thân|Ý nghĩa của nhật kí']
  ];
  for (const [k,title,prompts] of emData) {
    const fields=qs(prompts);
    add(k,title+' · '+fields.length+' câu tự luận',k+'-0',fields,{answer:k+'-2',refs:[ref(k+'-1','Phiếu học sinh')],note:'Ngữ liệu ở đầu đề, câu hỏi bắt đầu tại trang 2. Khi trả lời, nêu căn cứ cụ thể rồi giải thích mối liên hệ.'});
    link(k,k);
  }
  // Mỗi hoạt động dưới đây là phần vận dụng bổ sung trên web, tách riêng với đề của lớp.
  const workshop=(id,title,src,fields,note)=>add(id,title,src,fields,{custom:true,note:note||'Dùng ví dụ trong tài liệu làm căn cứ. Đây là bài vận dụng thêm trên web.'});
  workshop('e34','Phân tích một văn bản thông tin','e34-0',qs('Chọn một mục và viết ý chính trong một câu|Những dữ liệu nào giúp làm sáng tỏ ý chính?|Thử bỏ một dữ liệu. Ý nào sẽ yếu đi và vì sao?'));
  workshop('e37','Lập sơ đồ lập luận','e37-0',qs('Chọn một ngữ liệu nghị luận, ghi vấn đề và quan điểm của tác giả|Ghi các luận điểm theo thứ tự xuất hiện|Tìm một lí lẽ và một bằng chứng. Chúng làm rõ luận điểm nào?|Đánh dấu chỗ nêu quan điểm, chỗ triển khai và chức năng của đoạn kết'));
  workshop('e40','Đọc một đoạn kí','e40-0',qs('Ghi sự việc, thời gian hoặc địa danh có thật|Chọn lời bình hé lộ cái tôi người viết|Hai lớp chi tiết phối hợp tạo hiệu quả gì?'));
  for (const id of ['e34','e37','e40'])link(id,id);
  add('sample','Đề minh họa H-SCA 2025','r26-0',full(),{answer:'e43-0',refs:[ref('r26-1','Bài làm tham khảo')],note:'Làm bài từ bản đề chưa chữa. Sau khi nộp, đối chiếu đúng số câu và thứ tự phương án với bản giáo viên.'});
  link('e43 r26','sample');
  add('rebuild1','Đề phục dựng 01','r32-0',full(),{answer:'r32-1',note:'Tệp đi kèm là bảng tiêu chí chấm phần viết. Không dùng bảng này để chấm phần trắc nghiệm.'});
  add('rebuild2','Đề phục dựng 02','r33-0',[essay('V1','Nhận xét tình huống và nhân vật người anh trong Bộ răng vàng'),essay('V2','Ảnh hưởng của sự so sánh với người khác đến giá trị bản thân',600)],{answer:'r33-1',combined:true,note:'Tài liệu của lớp gồm hai câu viết. Hãy dừng sau phần yêu cầu rồi mở phần dàn ý khi đã viết xong.'});
  link('r32','rebuild1'); link('r33','rebuild2');
  add('revision','Luyện trắc nghiệm tổng hợp','r36-0',mc(50),{answer:'r36-1',refs:[ref('r37-0','Bản chữa phần 2')],note:'Ba buổi dùng một tập câu hỏi. Video cũ đã gỡ. Chọn số câu cần luyện rồi mở bản chữa đúng phần. Phần cuối PDF có thể kèm lời giải.',adjust:true});
  link('r36 r37 r38','revision');
  function videoOnly(id,title,fields,folder){
    add(id,title,null,fields,{folder,adjust:true,note:'Bài giảng hoặc thư mục dùng chung chưa có đề riêng đã xác minh. Mở nguồn của lớp rồi chỉnh phiếu theo yêu cầu trên màn hình.'});
    link(id,id);
  }
  videoOnly('r34','Phiếu tự luyện · Đề phục dựng 03',full(),'r34');
  activities.r34.note='Video đã gỡ, chưa xác minh được đề 03 trong thư mục. Chỉ dùng phiếu khi có bản đề của lớp. Bài ôn thay thế dùng ngữ liệu khác.';
  const tasks={
    r27:'Chọn một nhân vật. Từ hai chi tiết trong bài, viết một câu khái quát tính cách.',
    r28:'Tìm chi tiết lặp lại. Diễn giải ý nghĩa của nó lần đầu và khi xuất hiện lại.',
    r29:'Nêu một luận điểm, chọn dẫn chứng phù hợp và giải thích điều dẫn chứng chứng minh.',
    r30:'Gạch dưới vấn đề nghị luận. Viết kết bài ngắn khẳng định lại quan điểm của mình.'
  };
  for(const [k,ask] of Object.entries(tasks)){
    videoOnly(k,'Thực hành với tài liệu lớp',[short(1,ask)],k);
    activities[k].custom=true;
    activities[k].note='Video cũ đã gỡ. Đây là bài luyện thêm trên web. Chọn ngữ liệu phù hợp trong thư mục hoặc tham khảo bài ôn thay thế.';
  }
  const figurative=[
    'Tìm thuật ngữ khớp định nghĩa','Quan hệ giữa hai đối tượng','Cách sắp xếp các chi tiết','Quan hệ giữa áo chàm và con người','Vị trí lặp của cụm từ',
    'Hình tượng sóng','Giác quan gắn với động từ','Đối chiếu câu tả thực và câu có phép tu từ','Trang phục và người mặc','Các phép tu từ phối hợp',
    'Xác định nghịch ngữ','Chú ý từ phủ định trong lệnh hỏi','Đối tượng so sánh','Chuỗi chi tiết trong đoạn văn','Đặc tính con người gán cho sự vật',
    'Tìm thuật ngữ dùng sai','Kiểm tra mục đích của câu hỏi','Kiểm tra quan hệ giữa hai lớp nghĩa','Kiểm tra quan hệ nghĩa','Các hình ảnh so sánh',
    'Tác dụng của cách dùng từ','Hệ thống hình ảnh biểu tượng','Yếu tố lặp và yếu tố thay đổi','Tác dụng của màu sắc và hình khối','Quan hệ giữa hai vế'
  ];
  const hints=[
    'Nét tương đồng và thao tác đặt hai đối tượng cạnh nhau là hai dấu hiệu cần tìm.',
    'Phân biệt sự tương đồng với quan hệ gần gũi như bộ phận và toàn thể.',
    'Chú ý chuỗi từ hoặc cụm từ cùng chức năng được đặt liên tiếp để làm nổi bật đặc điểm.',
    'Trang phục là dấu hiệu nhận biết người mặc. Kiểm tra kiểu quan hệ giữa vật gọi thay và người được nói tới.',
    'Vạch ranh giới hai lần xuất hiện của cụm từ và nhìn phần xen giữa chúng.',
    'Tìm điểm gặp giữa nhịp sóng và trạng thái tâm hồn để giải thích phép liên tưởng.',
    'Đặt giác quan vốn đi với động từ cạnh giác quan dùng để tiếp nhận đối tượng trong câu thơ.',
    'Một hiện tượng tự nhiên có thể chỉ được kể lại theo nghĩa trực tiếp. Kiểm tra từng vế trước khi gọi tên phép tu từ.',
    'Nối mỗi chi tiết trang phục với nhóm người mà nó đại diện.',
    'Đánh dấu các từ lặp trước, rồi kiểm tra các phép khác để tránh chọn đáp án chỉ đúng một nửa.',
    'Ghép hai nét nghĩa trái hướng và xem sự kết hợp đó gợi sắc thái đánh giá nào.',
    'Khoanh từ phủ định trong câu hỏi. Một thành ngữ chỉ cảnh long đong chưa tự tạo ra mâu thuẫn về nghĩa.',
    'Xác định hai vế được nối bằng từ so sánh và đặc điểm chung của chúng.',
    'Tìm các yếu tố đồng chức được xếp nối. Hãy thử rút gọn danh sách để nhận ra hiệu quả.',
    'Xem hành động hay phẩm chất nào vốn thuộc về con người lại được gán cho cây cối.',
    'Tách đặc điểm cấu tạo từ khỏi cách tổ chức lời văn để tạo hiệu quả biểu đạt.',
    'Tiêu chí là mục đích của người hỏi. Họ thực sự cần một câu trả lời hay đang bộc lộ thái độ?',
    'Lời nói mỉa tạo ra độ lệch giữa điều nói ra và ý định đánh giá ngầm.',
    'Thử thay từ chỉ quan hệ bằng “đối lập” để kiểm tra định nghĩa nghịch ngữ.',
    'Đọc đủ hai vế so sánh. Đáp án phải khớp cả hình thức lẫn đối tượng được miêu tả.',
    'Kiểm tra cách từ láy kết hợp với cảm giác nhớ và không gian, tránh chỉ gọi tên cấu tạo từ.',
    'Đọc các hình ảnh trong cùng một hệ thống rồi mới suy ra tầng nghĩa biểu tượng.',
    'Ghi phần khuôn câu giữ nguyên và phần thay đổi. Từ đó xác định tác dụng của phép lặp.',
    'Gom các từ gợi màu sắc và hình khối. Đọc lại nhịp của chuỗi hình ảnh để kiểm tra hiệu quả.',
    'Đặt hai hình ảnh song song để nhìn rõ sự đối lập về ý nghĩa và sắc thái.'
  ];
  const pages=[1,1,2,2,3,3,4,5,5,6,7,7,8,9,9,10,11,11,12,12,13,14,14,15,16];
  const figures=mc(25).map((f,i)=>({...f,page:pages[i],key:'DBBCBBDACDAAADABBBABBCBBB'[i],ask:figurative[i],hint:hints[i]}));
  ['ĐĐSĐ','ĐSĐĐ','ĐĐSĐ'].forEach((key,i)=>figures.push({mode:'tf',no:String(i+26),page:i===2?18:17,ask:'Xét từng nhận định a, b, c, d',key,hint:'Đọc lại từng nhận định trong tệp, gạch từ khiến mệnh đề sai và thử thay bằng một từ đúng.'}));
  add('rhetoric','Tu từ · 25 câu chọn đáp án và 3 câu đúng/sai','p37-0',figures,{combined:true,note:'Tệp lớp có lời giải sau từng câu. Hãy dừng ở các phương án để trả lời trước. Web chấm từng câu khi nộp.'});
  link('p37 p38 p39 p40','rhetoric');
  const foundational={
    b10:['Truyện',40,'b10 b11 b12'],b13:['Kí',30,'b13 b14 b15'],b16:['Kịch',25,'b16 b17'],
    b18:['Nghị luận',25,'b18 b19'],b20:['Thông tin',25,'b20'],b21:['Tác gia',10,'b21'],b22:['Tác gia · Buổi 20',10,'b22'],
    b23:['Từ',25,'b23'],b24:['Câu',25,'b24'],b25:['Văn bản',25,'b25 b26 b27'],b28:['Biện pháp tu từ',20,'b28']
  };
  const adjustNote='Bản quét của lớp. Kiểm tra số câu và kiểu câu trong PDF trước khi làm. Dùng “Chỉnh phiếu” nếu khác mẫu đang hiển thị.';
  for(const [k,[name,n,owners]] of Object.entries(foundational)) {
    const paperIndex=k==='b25'?0:1;
    objective(owners,k,'Bài tập '+name+' · 2K8',k+'-'+paperIndex,n,adjustNote,{adjust:true,refs:[ref(k+'-'+(1-paperIndex),'Lý thuyết')]});
  }
  workshop('b3','Đọc một bài thơ · 2K8','b3-0',qs('Xác định ai đang cất lời và căn cứ cho cách hiểu đó|Ghi một hình ảnh và nét cụ thể được liên tưởng|Trở lại khổ thơ. Cảm xúc nào được nâng đỡ bởi cả hình ảnh lẫn ngữ cảnh?'));
  workshop('b9','Đọc một truyện · 2K8','b9-0',qs('Chọn một cảnh trong truyện, cho biết ai kể|Ai đang quan sát và cảm nhận trong cảnh đó?|Nêu tác dụng nếu đổi người quan sát'));
  link('b3 b4 b5 b6 b7 b8','b3');link('b9','b9');
  const papers={
    // Bài và đáp án được ghép theo tên đề, không dựa vào thứ tự của tệp trong thư mục.
    t3:['01',1,0],t4:['02',0,1],t5:['03',1,0],t6:['04',1,0],t7:['05',0,1],t8:['06',0],t9:['07',0,1],
    t10:['08',1,0],t11:['09',1,0],t12:['10',1,0],t13:['11',1,0],t14:['12',0],t15:['13',0],t16:['14',0,1],t17:['15',1,0],
    t18:['01 · Cô Huyền',1,0],t19:['1A',0,1],t20:['2A',0,1,2],t21:['02 · Cô Huyền',0,'t23-0'],
    t22:['3A',1,0,2],t23:['03 · Cô Huyền',1,'t25-1'],t24:['4A',1,0],t25:['03 · Cô Huyền',0,1],
    t26:['04 · Cô Huyền',1,0],t27:['Buổi 25',1,0,2],t28:['05 · Cô Huyền',1,0],t29:['6A',1,0],
    t30:['06 H-SCA',1,0],t32:['8A',0]
  };
  for(const [id,[label,paper,key,also]] of Object.entries(papers)) {
    const other=typeof key==='string'?key:key==null?null:id+'-'+key;
    const refs=also==null?[]:[ref(id+'-'+also,id==='t27'?'Ghi chú của lớp':'Bản VT')];
    add(id,'PEDA · '+(id==='t27'?'':'Đề ')+label,id+'-'+paper,full(),{answer:other,refs,adjust:true,note:adjustNote+
      (id==='t21'?' Tệp chữa nằm ở buổi 21, chỉ có phần tự luận.':id==='t23'?' Dùng đáp án Đề 03 ở buổi 23, kiểm tra thứ tự câu trước khi đối chiếu.':id==='t19'?' Thư mục chỉ có thêm bản VT.':'')});
    link(id,id);
  }
  for(const id of ['t11','t29'])activities[id].note+=' Chưa kiểm tra được nội dung tệp đáp án. Hãy đối chiếu mã đề khi mở bản chữa.';
  // Chỉ có khóa chấm tự động khi đủ 20 câu và đúng mã đề.
  for(const [id,answers] of [['t22','ACDCDDCBCBDBBBBDDBDB'],['t27','BBCDBCACBCBBCCBBBCDD']]){
    const a=activities[id];
    a.adjust=false;
    a.fields.slice(0,20).forEach((f,i)=>{f.key=answers[i];});
    a.note=id==='t22'?'Đề 3A gồm 20 câu đọc hiểu và 2 câu viết. Phiếu dùng bản VT để khớp với phần chữa.':'Tệp Đề 20 nằm ở Buổi 25. Tệp ghi chú tách riêng với đáp án.';
    if(id==='t22'){a.src='t22-2';a.refs=[ref('t22-1','Bản đề gốc')];}
  }
  for(const id of ['t26','t28','t30']){
    const a=activities[id];a.adjust=false;a.note='Làm 20 câu đọc hiểu và 2 câu viết. Mở bản chữa khi nộp để tự đối chiếu.';
  }
  videoOnly('t31','PEDA · Phiếu buổi 29',full(),'t31');

  const atWork=[
    [16,'Viết đoạn theo ba lớp','r26-0',qs('Nêu nhận định của bạn|Chọn chi tiết làm căn cứ|Giải thích chi tiết và đánh giá hiệu quả').concat(essay('V1','Ghép ba lớp thành một đoạn văn'))],
    [17,'Viết đoạn về thơ','p41-1',[essay('V1','Cảm xúc của chủ thể trữ tình','200–250')]],
    [18,'Tự sửa một đoạn văn','r26-1',qs('Tìm một nhận định còn thiếu căn cứ|Chỉ ra chỗ kể lại thay cho phân tích').concat(essay('V1','Viết lại đoạn sau khi đối chiếu'))],
    [19,'Luyện chi tiết và điểm nhìn','e32-0',[essay('V1','Chọn chi tiết từ đề 5. Phân tích ý nghĩa của nó qua điểm nhìn kể chuyện')]],
    [20,'Đoạn nghị luận xã hội','p24-1',[essay('V1','Từ ngữ liệu TH09, đề xuất cách rèn thói quen biết lắng nghe')]],
    [21,'Hai đoạn cùng một ngữ liệu','e32-0',[essay('V1','Chọn một đoạn trích và nhận xét về nghệ thuật kể chuyện'),essay('V2','Từ vấn đề trong đoạn trích, nêu cách ứng xử của bạn')]],
    [22,'Bốn trục và phản biện','r26-0',qs('Từ câu viết 2, giải thích vấn đề bằng một câu|Nêu một biểu hiện trong thực tế|Phân tích ý nghĩa hoặc hệ quả|Đề xuất cách hành động|Nêu một ý kiến ngược và giới hạn của nó')],
    [23,'Mở bài, dẫn chứng, kết bài','r26-0',qs('Viết mở bài dẫn vào vấn đề của câu viết 2|Chọn dẫn chứng và phân tích mối liên hệ|Viết kết bài có quan điểm riêng')],
    [24,'Nghị luận xã hội · 40 phút','r26-0',[essay('V2','Viết bài hoàn chỉnh theo câu viết 2 của đề minh họa',600)]],
    [25,'Từ dàn ý đến bài văn học','e31-0',qs('Chọn một truyện và chốt vấn đề|Dự kiến trình tự các luận điểm và dẫn chứng').concat(essay('V2','Viết bài phân tích tác phẩm đã chọn',600))],
    [26,'So sánh hai bài thơ','e28-0',qs('Điểm chung có căn cứ ở cả hai văn bản|Khác biệt về cách tổ chức hình ảnh|Lí giải sự khác biệt').concat(essay('V2','So sánh hai ngữ liệu của đề 1A và đề 2',600))],
    [27,'Tổng duyệt phần viết','r26-0',[essay('V1','Đoạn văn học theo đề minh họa','200–250'),essay('V2','Bài xã hội theo đề minh họa',600)]]
  ];
  for(const [n,title,src,fields] of atWork){
    const id='write'+n;
    workshop(id,title,src,fields,'Bài vận dụng theo mục tiêu Buổi '+n+'. Ngữ liệu lấy từ tệp bên cạnh. Bài viết lưu riêng với bài thi thử.');
    connect('B'+n,id);
  }
  for(const [id,testId] of [['sample','hsca-2025-minh-hoa'],['spt','spt-2025-legacy-10']]){
    const bank=[...window.HSCA_TESTS,...window.HSCA_LEGACY_TESTS].find(b=>b.id===testId);
    const a=activities[id];
    a.fields=bank.questions.map(q=>({mode:'mc',no:String(q.id),ask:q.prompt,options:q.options,key:q.answer,hint:q.explanation,explain:q.distractorNote})).concat(
      bank.essays.map((q,i)=>essay('V'+(i+1),q.prompt,i?600:id==='sample'?'200–250':200)));
    a.bank=bank;
  }
  // Hiển thị đề đặc thù của từng buổi trước bộ bài tập tổng hợp.
  const primary={p9:'th01',p12:'th03',p14:'th04',p15:'th05',p16:'th06',p17:'th06',p18:'th07',p19:'th07',p20:'th07',p23:'th08',p24:'th09',p26:'th10'};
  for(const [k,first] of Object.entries(primary))byLesson[k].sort((a,b)=>(b===first)-(a===first));
  // Mỗi cặp là trang PDF và số câu cuối trên trang. Tập Tác gia đánh số lại ba lần.
  const ends={
    poetry:'29:3 30:6 31:9 32:11 33:15 34:16 35:20 36:22 37:25 38:27 39:30',
    story:'14:1 15:5 16:9 17:13 18:15 19:19 20:20 21:22 22:25 24:29 25:30 26:33 27:35 28:36 29:40',
    memoir:'9:2 10:6 11:10 12:14 13:15 14:17 15:20 17:24 18:25 19:29 20:30',
    drama:'15:2 16:6 17:10 18:14 19:15 20:17 21:20 23:22 24:25',
    argument:'7:1 8:4 9:7 10:10 12:14 13:15 14:18 15:20 17:23 18:25',
    information:'6:2 7:4 8:8 9:10 10:12 11:15 12:17 13:20 15:23 16:25',
    nguyenTrai:'7:2 8:5 10:9 11:10',nguyenDu:'19:3 20:5 22:8 23:10',hoChiMinh:'29:2 30:5 31:6 32:10',
    word:'9:4 10:8 11:13 12:16 13:20 14:24 15:25',
    sentence:'10:3 11:5 12:7 13:9 14:12 15:15 16:17 17:19 18:21 19:22 20:24 21:25',
    text:'17:1 18:5 19:8 20:10 21:14 22:15 23:16 24:21 25:25',
    figures:'9:1 10:5 11:8 12:10 13:13 14:16 15:18 16:20',
    th05:'2:5',th06:'3:4 4:6',th08:'3:7',th09:'2:2 3:6',th10:'2:9 3:10',
    emTh:'3:1 4:4 5:6 6:8 8:10 9:12 10:13 11:15 12:18 13:19 14:20 15:22 16:23',
    poem1A:'2:7',poem1B:'4:5 5:7',poem2:'7:3 8:7',poem3:'2:7',poem4:'4:7',poem5:'5:1 6:7',
    e35:'2:6 3:12',e38:'2:6 3:13 4:16',e41:'2:7 3:15',e31:'13:1 15:2 19:3',e32:'8:1 12:2 15:3'
  };
  for(const [id,ranges] of Object.entries(ends)){
    const sections=ranges.split(' ').map(pair=>pair.split(':').map(Number));
    activities[id].fields.forEach((q,i)=>{q.page=sections.find(([,last])=>i<last)[0];});
  }
  // Bài tập có thể trùng nhau giữa các buổi. Ưu tiên đúng tệp được cấp
  // cho buổi đang học, vẫn dùng một mã bài làm để tiếp tục ở buổi sau.
  function forLesson(owner,id){
    const base=activities[id];
    if(owner==='p32')owner='p31'; // Phần tiếp theo dùng tài liệu buổi 25a.
    const names=Object.keys(source.files[owner]||{});
    if(!names.length||!owner.startsWith('p'))return base;
    const match=src=>{
      if(!src)return src;
      const [lesson,index]=src.split('-');
      const name=Object.keys(source.files[lesson]||{})[index];
      const i=names.indexOf(name);
      return i<0?src:owner+'-'+i;
    };
    const a={...base,src:match(base.src),answer:match(base.answer)};
    if(owner==='p21'&&id==='drama')a.refs=[ref('p21-1','Lý thuyết · Bản thứ hai')];
    return a;
  }
  window.HSCA_WORKSHEETS={books,activities,byLesson,bySession,forLesson};
})();
