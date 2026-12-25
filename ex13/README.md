# Bài 13 – Đồng hồ số điện tử thời gian thực

## 1. Introduction

Bài tập xây dựng trang web đồng hồ điện tử hiển thị thời gian thực bằng HTML5, CSS3 và JavaScript. Đồng hồ hiển thị giờ, phút, giây theo định dạng `hh:mm:ss` và tự động cập nhật theo thời gian của máy tính. Đồng thời, trang web hiển thị lời chào tương ứng với từng buổi trong ngày.

## 2. Technologies Used

- HTML5 – xây dựng cấu trúc trang web.
- CSS3 – thiết kế giao diện và bố cục responsive.
- JavaScript (ES6) – xử lý thời gian và cập nhật nội dung.
- `Date()` – lấy giờ, phút và giây hiện tại.
- `setInterval()` – tự động cập nhật đồng hồ mỗi giây.
- GIF – hiển thị các chữ số LED và dấu hai chấm nhấp nháy.

## 3. Folder Structure

```text
ex13/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 00.gif
    ├── 01.gif
    ├── 02.gif
    ├── 03.gif
    ├── 04.gif
    ├── 05.gif
    ├── 06.gif
    ├── 07.gif
    ├── 08.gif
    ├── 09.gif
    ├── haicham.gif
    └── ex13-screenshot.png
```

## 4. Features and Interface

- Hiển thị đồng hồ điện tử theo định dạng giờ, phút và giây (`hh:mm:ss`).
- Sử dụng hình ảnh GIF từ `00.gif` đến `09.gif` để hiển thị các chữ số.
- Sử dụng `haicham.gif` để tạo dấu hai chấm nhấp nháy.
- Đồng hồ tự động cập nhật thời gian mỗi giây mà không cần người dùng thao tác.
- Hiển thị lời chào theo thời gian hiện tại:
  - Chào buổi sáng!
  - Chào buổi chiều!
  - Chào buổi tối!
- Giao diện có khung đồng hồ nền đen và hộp lời chào nền trắng.
- Bố cục được căn giữa và hỗ trợ hiển thị trên màn hình nhỏ.

## 5. How to Run

1. Mở thư mục `ex13` bằng Visual Studio Code.
2. Mở file `index.html`.
3. Chạy trang web bằng tiện ích Live Server.
4. Quan sát đồng hồ và lời chào tự động cập nhật theo thời gian thực.

## 6. Interface Screenshot

![Ex13 Screenshot](images/ex13-screenshot.png)

## 7. Author

Sinh viên thực hiện: PHUNG VU QUYEN

Môn học: CSE122 - Phát triển Web

## 8. Contact

GitHub: https://github.com/phungquyen705/cse122-2551261075