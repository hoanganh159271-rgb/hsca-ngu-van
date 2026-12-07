(function () {
  const rubrics = {
    "cau1": {
      "title": "Tự chấm Câu 1 · Thang 2,00 điểm",
      "totalMax": 2,
      "sourceNote": "Bảng kiểm tự đánh giá theo thang điểm yêu cầu: điểm ước lượng, cần đối chiếu chất lượng bài viết.",
      "items": [
        {
          "id": "c1-structure",
          "label": "Hình thức đoạn",
          "maxScore": 0.25,
          "origScore": "0,25đ",
          "desc": "Một đoạn văn thống nhất, dung lượng phù hợp."
        },
        {
          "id": "c1-issue",
          "label": "Đúng vấn đề",
          "maxScore": 0.25,
          "origScore": "0,25đ",
          "desc": "Trả lời đúng trọng tâm ngay từ câu chủ đề."
        },
        {
          "id": "c1-development",
          "label": "Triển khai",
          "maxScore": 1,
          "origScore": "1,00đ",
          "desc": "Luận điểm rõ, lí lẽ và dẫn chứng phù hợp; phân tích thay vì kể lại."
        },
        {
          "id": "c1-expression",
          "label": "Chính tả / diễn đạt",
          "maxScore": 0.25,
          "origScore": "0,25đ",
          "desc": "Dùng từ, đặt câu, liên kết và chính tả rõ ràng."
        },
        {
          "id": "c1-creative",
          "label": "Sáng tạo",
          "maxScore": 0.25,
          "origScore": "0,25đ",
          "desc": "Có cách nhìn hoặc cách diễn đạt riêng, được chứng minh."
        }
      ]
    },
    "cau2": {
      "title": "Tự chấm Câu 2 · Thang 4,00 điểm",
      "totalMax": 4,
      "sourceNote": "Bảng kiểm tự đánh giá theo thang điểm yêu cầu: điểm ước lượng, cần đối chiếu chất lượng bài viết.",
      "items": [
        {
          "id": "c2-structure",
          "label": "Bố cục bài văn",
          "maxScore": 0.25,
          "origScore": "0,25đ",
          "desc": "Có mở bài, thân bài, kết bài cân đối."
        },
        {
          "id": "c2-issue",
          "label": "Xác định đúng luận đề",
          "maxScore": 0.5,
          "origScore": "0,50đ",
          "desc": "Giới hạn đúng yêu cầu, đối tượng và phạm vi bàn luận."
        },
        {
          "id": "c2-development",
          "label": "Luận điểm & dẫn chứng",
          "maxScore": 2,
          "origScore": "2,00đ",
          "desc": "Hệ thống ý chặt chẽ, phân tích dẫn chứng cụ thể và chính xác."
        },
        {
          "id": "c2-reasoning",
          "label": "Lập luận & phản biện",
          "maxScore": 0.5,
          "origScore": "0,50đ",
          "desc": "Lí giải thuyết phục; xem xét góc nhìn khác trong NLXH hoặc đối chiếu cách đọc trong NLVH."
        },
        {
          "id": "c2-expression",
          "label": "Chính tả / diễn đạt",
          "maxScore": 0.25,
          "origScore": "0,25đ",
          "desc": "Liên kết các đoạn; tránh lỗi từ, câu và chính tả."
        },
        {
          "id": "c2-creative",
          "label": "Sáng tạo",
          "maxScore": 0.5,
          "origScore": "0,50đ",
          "desc": "Kiến giải có cơ sở, giọng điệu và cách tổ chức bài riêng."
        }
      ]
    }
  };
  if (typeof module === "object" && module.exports) module.exports = rubrics;
  else window.HSCA_ESSAY_RUBRICS = rubrics;
})();
