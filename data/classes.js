// Các mã bài dùng chữ cái của khóa và số dòng gốc trên bảng của trung tâm.
(function () {
  'use strict';
  const groups = {
    p: 'PEDA 2K9 · Nền tảng', e: 'EMPIRE 2K9 · Chuyên đề',
    b: 'PEDA 2K8 · Nền tảng', t: 'PEDA 2K8 · Luyện đề', r: 'EMPIRE 2K8 · Ôn tập'
  };
  const topics = ['Tổng hợp','Thơ','Nghị luận','Thông tin','Truyện','Kí','Kịch','Tiếng Việt và tu từ','Tác gia','Viết','Luyện đề'];
  const lessons = {};
  function add(source,row,num,title,topic,note='') {
    const id = source + row;
    lessons[id] = {id,source,row,num,title,topic,note};
  }
  const two = x => String(x).padStart(2,'0');
  const run = (s,first,last,start,title,topic) => {
    for(let n=first;n<=last;n++) add(s,n,two(start+n-first),title,topic);
  };

  // Buổi 25 tách thành hai dòng. Từ đây STT trên bảng khác số buổi trên tiêu đề.
  add('p',7,'01','Chữa đề minh họa chung HN và TP.HCM',0,'Giai đoạn 1 học chung. Đọc kĩ tên kì thi trên đề.');
  run('p',8,11,2,'Chuyên đề Thơ',1);
  add('p',12,'06','Thơ · Thực hành 03',1,'Thư mục có đáp án Thơ mới.');
  run('p',13,17,7,'Chuyên đề Truyện',4);
  run('p',18,20,12,'Chuyên đề Kí',5);
  run('p',21,23,15,'Sân khấu dân gian và kịch',6);
  add('p',24,'18','Văn bản nghị luận',2);
  add('p',25,'19','Văn bản nghị luận và thông tin',[2,3]);
  add('p',26,'20','Văn bản thông tin',3,'Bài giảng trong bảng bắt đầu ở phút 25 giây 21.');
  run('p',27,29,21,'Tác gia văn học',8);
  add('p',30,'24','Kiến thức về từ',7);
  add('p',31,'25a','Kiến thức về từ · Phần 1',7);
  add('p',32,'25b','Kiến thức về từ · Tiếp theo',7,'Bảng lớp không gắn tài liệu riêng. Xem lại tài liệu 25a.');
  run('p',33,34,26,'Kiến thức về câu',7);
  run('p',35,36,28,'Kiến thức về văn bản',7);
  for(let n=0;n<5;n++) add('p',37+n,String(30+n),'Biện pháp tu từ · Phần '+(n+1),7,n<4?'Buổi 30–33 dùng chung thư mục có PDF của buổi 30–31.':'');

  for(let i=1;i<=3;i++) add('e',26+i,'CĐ1.'+i,'Đọc hiểu thơ · Buổi '+i,1);
  for(let i=1;i<=2;i++) {
    add('e',30+i,'CĐ4.'+i,'Viết đoạn nghị luận văn học về truyện · Buổi '+i,[4,9]);
    const part=i===1?'Lý thuyết':'Luyện tập';
    add('e',33+i,'CĐ6.'+i,'Văn bản thông tin · '+part,3);
    add('e',36+i,'CĐ7.'+i,'Văn bản nghị luận · '+part,2);
    add('e',39+i,'CĐ8.'+i,'Đọc hiểu kí · '+part,5);
  }
  add('e',43,'Đề mẫu','Hướng dẫn kĩ năng và giải đề minh họa H-SCA',[0,9,10]);
  run('b',3,8,1,'Chuyên đề 1 · Thơ',1);
  run('b',9,12,7,'Chuyên đề 2 · Truyện',4);
  run('b',13,15,11,'Kí',5);
  run('b',16,17,14,'Kịch và sân khấu dân gian',6);
  run('b',18,19,16,'Văn bản nghị luận',2);
  add('b',20,'18','Văn bản thông tin',3);
  run('b',21,22,19,'Tác gia văn học',8);
  add('b',23,'21','Kiến thức về từ',7);
  add('b',24,'22','Kiến thức về câu',7);
  for(let i=0;i<3;i++) add('b',25+i,String(23+i),'Kiến thức văn bản · Phần '+(i+1),7,i?'Bảng lớp không gắn tài liệu riêng. Xem tài liệu buổi 23.':'');
  add('b',28,'26','Biện pháp tu từ',7);
  run('t',3,32,1,'Luyện đề Văn H-SCA',10);
  run('r',26,30,1,'Ôn tập Văn H-SCA',0);
  add('r',32,'Đề 1','Chữa đề phục dựng 01',10);
  add('r',33,'Đề 2','Chữa đề phục dựng 02',10,'Đề 02 có bản chữa viết tay, không có video.');
  add('r',34,'Đề 3','Chữa đề phục dựng 03',10,'Có bài giảng. Chưa thấy PDF riêng của Đề 03 trong thư mục chung.');
  for(let i=1;i<=3;i++) add('r',35+i,'TN '+i,'Luyện trắc nghiệm · Phần '+i,10);

  // Mỗi buổi có một danh sách chính và các bài ôn tùy chọn. Số đề trên web và trên lớp độc lập.
  const plan = {};
  function set(n,core,extra='',refs=[],hint='') {
    const split=s=>s?s.split(' '):[];
    plan['B'+two(n)]={core:split(core),extra:split(extra),refs,hint};
  }
  set(0,'e43','p7',[], 'Làm đề H-SCA trước khi xem chữa. PEDA 01 là buổi nền tảng chung.');
  set(1,'e27 p8','b3 b4');
  set(2,'e28 p9 p10','b5 b6');
  set(3,'e29 p11 p12','b7 b8 r36');
  set(4,'e37 p24','b18');
  set(5,'e38 p24 p25','b19',[], 'Buổi 19 PEDA nối nghị luận với thông tin. Mở phần nghị luận trước.');
  set(6,'e34 e35 p26','p25 b20 r37');
  set(7,'p37 p38','p39 p40 p41 b28',[], 'Làm phần 1–2 trước. Phần 3–5 đi sâu hơn vào cùng chuyên đề.');
  set(8,'p30 p31 p32 p33 p34','b23 b24',[], 'Học về từ ở 24–25b, sau đó chuyển sang câu ở 26–27.');
  set(9,'p35 p36','b25 b26 b27');
  set(10,'p13 p14','b9 b10');
  set(11,'p14 p15 p16 p17','b11 b12',[], 'Đề TH05 nằm ở buổi 08. Xem đáp án ở buổi 09, sau đó làm TH06 ở buổi 10.');
  set(12,'p21 p22 p23','b16 b17');
  set(13,'e40 p18 p19','b13 b14');
  set(14,'e41 p18 p20','b15',[], 'Làm TH07 ở buổi 12 PEDA rồi đối chiếu đáp án ở buổi 14.');
  set(15,'p27 p28 p29','b21 b22 r38 r26');
  // Các mã tài liệu viết bên dưới tham chiếu thư viện bài viết có sẵn trên web.
  set(16,'e43','p41 e31',['sm-chung-nlvh','w0'],'Xem phần hướng dẫn viết, sau đó áp dụng vào đoạn 200 chữ.');
  set(17,'e29 e43','p12',['w7','sm-chung-nlvh'],'Chọn ngữ liệu thơ rồi viết đoạn. Video thơ dùng để đọc lại ngữ liệu.');
  set(18,'e43','r27',['sm-chung-nlvh','s2'],'Tự chấm trước khi xem bài mẫu để đối chiếu cách triển khai.');
  set(19,'e31 e32','p14',['w8','sm-nlvh-truyen-nhanvat']);
  set(20,'','e43',['sm-chung-nlxh','w1','w2'],'Tập viết đoạn NLXH 200 chữ. Xem thêm hướng dẫn của đề mẫu để phân biệt yêu cầu về độ dài.');
  set(21,'','p41 e32 r28',['sm-chung-nlvh','sm-chung-nlxh','w0']);
  set(22,'e43','',['sm-chung-nlxh','sm-nlxh-tuoitre','w6'],'Đối chiếu câu NLXH 600 chữ trong đề mẫu với khung lập luận.');
  set(23,'','e43',['sm-nlxh-tuoitre','w5','s1']);
  set(24,'e43','r29',['sm-chung-nlxh','w3','w4'],'Viết trong 40 phút rồi mới mở bài chữa.');
  set(25,'','e27 e31',['sm-nlvh-tho-cabai','sm-nlvh-truyen-nhanvat','w7']);
  set(26,'','e28 e32',['sm-nlvh-tho-sosanh','w9'],'Dùng hai bài giảng đọc hiểu và viết đoạn để ôn ngữ liệu, sau đó so sánh bằng cùng tiêu chí.');
  set(27,'e43','r30',['s0','s2','w0']);
  for (let i=0;i<3;i++) {
    const tests = Array.from({length:10},(_,k)=>'t'+(3+i*10+k));
    set(28+i,i===0?'e43 r32':i===1?'r33 e43':'r34',tests.join(' '),[], (i===1?'Đề phục dựng 02 chỉ có bản chữa viết tay. Video đề minh họa dùng để ôn kĩ năng. ':'')+'Thi thử trên web trước. Bộ bổ sung gồm đề phục dựng và 10 buổi luyện riêng của PEDA, không dùng làm đáp án cho đề thi trên web.');
  }
  set(31,'e43','r36 r37 r38',['s2'],'Chỉ xem lại dạng còn sai và đối chiếu bảng kiểm trước khi thi.');
  window.HSCA_CLASSES={groups,topics,lessons,plan};
})();
