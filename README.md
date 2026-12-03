# Luyện thi HSCA Ngữ văn – ĐH Sư phạm TP.HCM (HCMUE)

Website tĩnh (thuần HTML5, CSS3, Vanilla JS ES6+, không cần build) mô phỏng phòng thi máy tính Đánh giá năng lực chuyên biệt môn Ngữ văn của Trường Đại học Sư phạm TP.HCM (HSCA - HCMUE), chạy trực tiếp trên GitHub Pages.

## Cấu trúc thư mục

```text
hsca-ngu-van/
├── index.html                  # Giao diện trang chủ, phòng thi split-screen, kết quả, tự luận
├── css/
│   └── style.css               # Hỗ trợ Light / Dark mode và responsive tablet/mobile
├── js/
│   └── app.js                  # Bộ máy làm bài, đồng hồ, highlight, lưu localStorage, chấm & chẩn đoán
├── data/
│   └── tests.js                # Ngân hàng đề thi (mảng window.HSCA_TESTS)
├── assets/
│   └── images/
│       └── hsca-2025-dbscl.svg # Hình minh họa gốc Ngữ liệu 1 (Đề 01)
├── .gitignore                  # Loại trừ thư mục source_pdfs/ khi push lên GitHub
└── README.md
```

## Cách thêm đề mới (Đề 02, Đề 03...) vào `data/tests.js`

Mở tệp `data/tests.js` và thêm một object mới vào mảng `window.HSCA_TESTS` theo mẫu cấu trúc sau:

```js
window.HSCA_TESTS.push({
  id: "hsca-2025-de-02",
  code: "Đề 02",
  title: "Tên đề thi – Phần I: Đọc hiểu (20 câu)",
  subtitle: "Mô tả ngắn gọn về đề thi",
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
      title: null, // hoặc chuỗi nhan đề nếu có
      blocks: [
        { type: "paragraph", text: "Nội dung đoạn văn..." },
        // Nếu có hình minh họa:
        // { type: "figure", src: "assets/images/ten-hinh.png", alt: "...", caption: "..." }
        // Nếu là thơ:
        // { type: "stanza", lines: ["Dòng 1", "Dòng 2", "Dòng 3", "Dòng 4"] }
      ],
      source: "(Nguồn trích dẫn)"
    }
    // Thêm Ngữ liệu 2 (nl2) và Ngữ liệu 3 (nl3)...
  ],
  questions: [
    {
      id: 1,
      passageId: "nl1",
      prompt: "Nội dung câu hỏi?",
      // quote: ["Dòng trích dẫn 1", "Dòng trích dẫn 2"], // tùy chọn
      options: { A: "...", B: "...", C: "...", D: "..." },
      answer: "A",
      explanation: "Giải thích đáp án..."
    }
    // Câu 2 đến Câu 20...
  ],
  essays: [] // Tùy chọn cho phần tự luận tham khảo
});
```

## Chạy kiểm tra cục bộ

Mở terminal tại thư mục dự án và chạy:

```bash
python -m http.server 8765
```

Sau đó truy cập `http://localhost:8765/`.

## Bật GitHub Pages

1. Push toàn bộ thư mục này lên nhánh `main` của repository trên GitHub.
2. Vào **Settings** → **Pages** trên repository GitHub.
3. Tại mục **Build and deployment**, chọn **Source: Deploy from a branch**, chọn nhánh `main` và thư mục `/ (root)`, rồi bấm **Save**.
4. Chờ 1–2 phút và mở đường dẫn GitHub Pages được cấp.