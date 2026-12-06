# H-SCA Ngữ văn · HCMUE

Web tĩnh HTML/CSS/Vanilla JS, không npm, không build, không cần tải dữ liệu hay thư viện bên ngoài. Toàn bộ dữ liệu và sơ đồ SVG nằm trong repo. Có thể chạy trên GitHub Pages tại `/hsca-ngu-van/`.

## Năm khu vực

1. **Phòng thi thử:** luyện Đọc hiểu mặc định 30:00, 20 câu; thi Full 90 phút với 20 trắc nghiệm + hai tự luận. Giữ chỉnh cỡ chữ A−/18px/A+, tô sáng, gắn cờ, ảnh phóng to, Light/Dark, lưu và tiếp tục.
2. **Chuyên đề Đọc hiểu:** 8 chuyên đề; lý thuyết và sơ đồ, Trap Radar, luyện nhanh, checklist. Bảng 20 dạng Thơ theo thứ tự yêu cầu, 4 cấu trúc/6 thao tác Nghị luận, ý kiến/bằng chứng, 12 dạng phá vỡ ngôn ngữ và BPTT. Chọn đáp án báo đúng/sai ngay; bấm mở lời giải để xem chi tiết. Một câu chỉ tính một lần trong lượt luyện, làm lại để mở lượt mới. 63 câu chuyên đề cũ được bảo tồn.
3. **Phòng viết:** hai kịch bản A/B, đếm chữ có ngưỡng xanh/cảnh báo, đồng hồ độc lập 20/40 phút, dàn ý, ngữ liệu tích hợp và rubric 2,0/4,0. Điểm tự chấm chỉ là ước lượng; không chấm nội dung tự động.
4. **Bản đồ năng lực & Sổ lỗi sai:** tổng hợp 3 nhóm Thông tin, Nghị luận, Thơ/Văn nghệ; lưu câu sai từ thi và luyện nhanh; đúng hai lượt liên tiếp để khắc phục; sao lưu JSON.
5. **Lộ trình:** giữ nguyên 32 mục B00–B31, gồm khởi động và 31 buổi, ngày 04/12/2026–21/02/2027. Nhãn tuần 10 theo nguyên bản dù trải dài qua 21/02. Lọc, tìm kiếm, ghi chú, checkbox và nút mở nội dung phù hợp. B28/B29/B30 mở lần lượt Đề 01/02/03 ở chế độ 90 phút, không tự xóa bản nháp.

## Ngân hàng đề và xuất xứ

- **Đề 01:** giữ nguyên dữ liệu đang có trong repo.
- **Đề 02:** bản luyện chuẩn hóa mở rộng theo SPT 2025. Giữ 10 câu từ ngân hàng cũ, bổ sung 2 câu AI, 2 câu thông tin và 6 câu truyện hiện đại tự biên soạn. Cấu trúc 7–7–6, tổng 20 câu; không gắn nhãn đây là nguyên bản đề chính thức. Mỗi câu giải thích lựa chọn đúng và từng phương án nhiễu. Số liệu trong văn bản rác vũ trụ là dữ kiện của ngữ liệu trích, không phải cập nhật hiện tại.
- **Đề 03:** phối hợp ngữ liệu/câu hỏi đã có để thực chiến tổng hợp B30, ghi rõ đây là đề mô phỏng.
- Bản 10 câu cũ được lưu trong `HSCA_LEGACY_TESTS` để giữ đúng ý nghĩa lịch sử và bản nháp trước nâng cấp.
- Nội dung học/bài tập có sẵn trong web; các link Drive và tên handout/PDF trong lịch là tham khảo tùy chọn, không phải tệp đã nhập nguyên văn. Truyện mới và đề so sánh được ghi rõ tự biên soạn.

## Cấu trúc

```text
index.html
css/style.css
data/tests.js              # Đề thi, bản cũ, rubric, kịch bản/dàn ý/ngữ liệu viết
data/reading-modules.js    # 8 chuyên đề, 63 câu luyện, lý thuyết và checklist
data/study-plan.js         # Toàn bộ lịch gốc B00–B31
js/app.js                  # Phòng thi, phòng viết, công cụ đọc, giao diện
js/study.js                # Chuyên đề và luyện nhanh
js/analytics.js            # Năng lực, sổ lỗi sai, xuất/nhập JSON
js/study-plan.js           # Lộ trình, ghi chú, tiến độ, điều hướng
assets/images/             # SVG đi kèm đề thi
assets/fonts/              # Be Vietnam Pro, Literata và giấy phép SIL OFL
tests/regression.cjs      # Kiểm tra dữ liệu và logic lưu trữ
```

## Dữ liệu trình duyệt

`localStorage` giữ lịch sử thi, bản nháp thi/tự luận, điểm tự chấm, sổ lỗi sai, tô sáng, checkbox chuyên đề và tiến độ lộ trình. Vào **Bản đồ năng lực & Sổ lỗi sai** để xuất/nhập `.json` (hỗ trợ bản sao lưu v2 và v3). Khi nhập, hệ thống kiểm tra toàn bộ tệp trước khi ghi và hoàn tác nếu hết dung lượng. Các khóa có trong bản sao lưu thay thế mục tương ứng; mục khác trên máy được giữ.

Không có máy chủ hay đồng bộ tài khoản. Hai trình duyệt/máy khác nhau cần chuyển tệp sao lưu. Xóa dữ liệu trang của trình duyệt sẽ xóa tiến độ nếu chưa sao lưu.

## Kiểm tra

```sh
node tests/regression.cjs
```

Mở `index.html` hoặc dùng máy chủ tĩnh bất kỳ. Tất cả script, stylesheet và ảnh dùng đường dẫn `./...`. GitHub Pages dùng nhánh `main`, thư mục `/ (root)`; không có bước npm/build.
