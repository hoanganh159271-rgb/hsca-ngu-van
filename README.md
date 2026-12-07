# H-SCA Ngữ văn · HCMUE

Web tĩnh HTML/CSS/Vanilla JS, không npm, không build, không cần tải dữ liệu hay thư viện bên ngoài. Toàn bộ dữ liệu và sơ đồ SVG nằm trong repo. Có thể chạy trên GitHub Pages tại `/hsca-ngu-van/`.

## Năm khu vực

1. **Phòng thi thử:** luyện Đọc hiểu 20 câu hoặc thi đủ 90 phút gồm Đọc hiểu và hai câu viết. Đề 04 và 05 mặc định mở chế độ 90 phút để đo tiến bộ trên ngữ liệu mới. Kết quả hiện điểm Đọc hiểu quy đổi và điểm viết tham khảo theo bản nộp. Bạn có thể mở bản làm việc riêng của từng lượt nộp để sửa và chấm lại.
2. **Chuyên đề Đọc hiểu:** 8 chuyên đề với 63 câu luyện nhanh và 6 bộ luyện ngắn mới với 30 câu. Các bộ mới tập trung vào cấu trúc, mục đích toàn bài, ngữ cảnh, biểu tượng và câu hỏi tu từ. Lời giải kèm căn cứ trong văn bản và phân tích phương án nhiễu.
3. **Phòng viết:** hai kịch bản A/B, đồng hồ 20/40 phút, dàn ý, rubric tự chấm 2/4 điểm và phản hồi Gemini. Lưu bản đầu và bản sửa theo từng đề để đối chiếu nội dung và tiêu chí. Kho bài mẫu có bốn cặp trước và sau khi sửa, kèm chú giải và bài tập.
4. **Bản đồ năng lực & Sổ lỗi sai:** lưu lỗi từ đề thi và luyện nhanh. **Ôn hôm nay** chọn tối đa 5 lỗi đến hạn theo mốc 1, 3 và 7 ngày, kèm câu vận dụng cùng kỹ năng trên ngữ liệu mới khi có. Luyện lại Sổ lỗi sai theo lượt vẫn dùng mốc hai lần đúng liên tiếp.
5. **Lộ trình:** giữ nguyên 32 mục B00–B31, gồm khởi động và 31 buổi, ngày 04/12/2026–21/02/2027. Nhãn tuần 10 theo nguyên bản dù trải dài qua 21/02. Lọc, tìm kiếm, ghi chú, checkbox và nút mở nội dung phù hợp. B28/B29/B30 mở lần lượt Đề 01/02/03 ở chế độ 90 phút, không tự xóa bản nháp.

## Ngân hàng đề và xuất xứ

- **Đề 01:** có nút đối chiếu với [PDF đề minh họa H‑SCA Ngữ văn 2025 của HCMUE](https://dgnl.hcmue.edu.vn/images/PDF/dethi/2025_DGNLCN_De-minh-hoa_Ngu-van.pdf).
- **Đề 02:** bản luyện chuẩn hóa mở rộng theo SPT 2025. Giữ 10 câu từ ngân hàng cũ, bổ sung 2 câu AI, 2 câu thông tin và 6 câu truyện hiện đại tự biên soạn. Cấu trúc 7–7–6, tổng 20 câu; không gắn nhãn đây là nguyên bản đề chính thức. Mỗi câu giải thích lựa chọn đúng và từng phương án nhiễu. Số liệu trong văn bản rác vũ trụ là dữ kiện của ngữ liệu trích, không phải cập nhật hiện tại.
- **Đề 03:** phối hợp ngữ liệu/câu hỏi đã có để thực chiến tổng hợp B30, ghi rõ đây là đề mô phỏng.
- **Đề 04 và 05:** hai đề mô phỏng tự biên soạn. Mỗi đề có ba ngữ liệu mới, 20 câu Đọc hiểu, một đoạn viết khoảng 200–250 chữ và một bài khoảng 600 chữ.
- Bản 10 câu cũ được lưu trong `HSCA_LEGACY_TESTS` để giữ đúng ý nghĩa lịch sử và bản nháp trước nâng cấp.
- Nội dung học/bài tập có sẵn trong web; các link Drive và tên handout/PDF trong lịch là tham khảo tùy chọn, không phải tệp đã nhập nguyên văn. Truyện mới và đề so sánh được ghi rõ tự biên soạn.

## Cấu trúc

```text
index.html
css/style.css
data/tests.js              # Đề thi, bản cũ, rubric, kịch bản/dàn ý/ngữ liệu viết
data/fresh-exams.js        # 2 đề mô phỏng 90 phút có ngữ liệu mới
data/micro-practice.js     # 6 bộ Đọc hiểu ngắn có dẫn chứng và phân tích nhiễu
data/write-revision-examples.js # 4 cặp bài viết trước và sau khi sửa
data/reading-modules.js    # 8 chuyên đề, 63 câu luyện, lý thuyết và checklist
data/study-plan.js         # Toàn bộ lịch gốc B00–B31
js/app.js                  # Phòng thi, phòng viết, công cụ đọc, giao diện
js/study.js                # Chuyên đề và luyện nhanh
js/analytics.js            # Năng lực, sổ lỗi sai, xuất/nhập JSON
js/essay-coach.js          # Chấm bản nháp và gợi ý tư duy trong Phòng viết
js/study-plan.js           # Lộ trình, ghi chú, tiến độ, điều hướng
assets/images/             # SVG đi kèm đề thi
assets/fonts/              # Be Vietnam Pro, Literata và giấy phép SIL OFL
server.cjs                # Máy chủ riêng gọi Gemini API, không cần cài npm
tests/regression.cjs      # Kiểm tra dữ liệu và logic lưu trữ
```

## Dữ liệu trình duyệt

`localStorage` giữ lịch sử thi, bản nháp, hai phiên bản bài viết, điểm tham khảo, lịch ôn lỗi, tiến độ bộ luyện ngắn, tô sáng và lộ trình. Vào **Bản đồ năng lực & Sổ lỗi sai** để xuất/nhập `.json` (hỗ trợ bản sao lưu v2 và v3). Khi nhập, hệ thống kiểm tra toàn bộ tệp trước khi ghi và hoàn tác nếu hết dung lượng. Các khóa có trong bản sao lưu thay thế mục tương ứng; mục khác trên máy được giữ.

Bản GitHub Pages lưu tiến độ theo trình duyệt và địa chỉ web. Khi chuyển sang máy chủ riêng, xuất bản sao lưu từ Pages rồi nhập vào địa chỉ mới để tiếp tục từ bản nháp hiện tại.

## Gemini 4 Hydrogen trên máy chủ riêng

Trên Windows, mở `Mo-HSCA.cmd` trong thư mục này với Node.js 22 trở lên. Lần đầu, dán khóa vào dấu nhắc ẩn và nhấn Enter. Các lần sau, chỉ cần mở lại `Mo-HSCA.cmd`. Khóa được Windows mã hóa theo tài khoản và lưu tại `%LOCALAPPDATA%\HSCA-NguVan\gemini-key.xml`. [Tạo khóa trong Google AI Studio](https://aistudio.google.com/api-keys).

Nếu cần đổi khóa, mở PowerShell trong thư mục này và chạy `powershell.exe -NoProfile -ExecutionPolicy RemoteSigned -File .\start-hsca.ps1 -ResetKey`. Giữ cửa sổ máy chủ mở khi dùng web.

Bạn cũng có thể khởi động từ PowerShell 7 với khóa chỉ dùng cho phiên hiện tại:

```powershell
$env:GEMINI_API_KEY = Read-Host 'Gemini API key' -MaskInput
try { node server.cjs } finally { Remove-Item Env:GEMINI_API_KEY }
```

Mở [Phòng viết trên máy này](http://127.0.0.1:8787/) và chọn **Gemini 4 Hydrogen** dưới ô nhập bài. **Chấm bản nháp** trả điểm tham khảo theo từng tiêu chí. **Gợi ý tư duy** trả ba câu hỏi gợi mở, kể cả khi chưa có nháp. Hai nút gửi đề, ngữ liệu và bản nháp hiện tại tới Google. Khóa chỉ có trong tiến trình máy chủ, còn chi phí và hạn mức theo dự án Google AI Studio của bạn. [Tài liệu model](https://aistudio.google.com/docs/models/gemini-4-hydrogen).

Máy chủ mặc định nghe trên `127.0.0.1:8787`. Nếu truy cập từ thiết bị khác qua reverse proxy, đặt `HSCA_ORIGIN` thành origin HTTPS của máy chủ và chuyển tiếp `Host` tương ứng. Đặt proxy sau xác thực để giới hạn người có thể gọi API bằng khóa của bạn. Có thể đổi cổng bằng `HSCA_PORT`.

### Gemini online qua Cloudflare Workers

Repo có Worker riêng cho API. Đăng nhập Wrangler rồi triển khai `wrangler.jsonc`. Cấu hình hai secret `GEMINI_API_KEY` và `HSCA_ACCESS_CODE` trên Worker. Tạo mã truy cập ngẫu nhiên có ít nhất 32 ký tự và chỉ chia sẻ với người được dùng Gemini. `HSCA_WEB_ORIGIN` giới hạn origin của trang gọi API. [Tài liệu Cloudflare về secret](https://developers.cloudflare.com/workers/configuration/secrets/).

Sau khi Worker chạy, đặt `HSCA_GEMINI_ONLINE_URL` trong `js/gemini-config.js` thành URL HTTPS của Worker, kèm đường dẫn `/api/essay-coach`, rồi cập nhật GitHub Pages. Người dùng nhập mã truy cập một lần ngay trong Phòng viết. Trình duyệt lưu mã đó riêng với bản sao lưu tiến độ. Khóa Gemini được giữ trên Worker.

## Kiểm tra

```sh
node tests/regression.cjs
node --test tests/essay-coach.cjs
node --test tests/essay-coach-online.mjs
node --test tests/today-review.cjs
```

Mở `index.html` hoặc dùng máy chủ tĩnh bất kỳ. Tất cả script, stylesheet và ảnh dùng đường dẫn `./...`. GitHub Pages dùng nhánh `main`, thư mục `/ (root)`; không có bước npm/build.
