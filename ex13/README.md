# Bài 13 – Đồng hồ số điện tử thời gian thực

## 1. Introduction

Bài tập xây dựng đồng hồ số điện tử hiển thị thời gian thực bằng HTML, CSS và JavaScript. Đồng hồ tự động cập nhật giờ, phút, giây và thay đổi lời chào theo từng buổi trong ngày.

## 2. Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- `Date()` – lấy thời gian hiện tại.
- `setInterval()` – cập nhật đồng hồ mỗi giây.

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

- Hiển thị giờ, phút và giây theo thời gian thực.
- Sử dụng hình ảnh GIF để hiển thị các chữ số.
- Dấu hai chấm có hiệu ứng nhấp nháy.
- Tự động cập nhật thời gian sau mỗi giây bằng `setInterval()`.
- Thay đổi lời chào theo thời gian trong ngày:
  - Chào buổi sáng.
  - Chào buổi trưa.
  - Chào buổi chiều.
  - Chào buổi tối.
- Giao diện được căn giữa và hỗ trợ màn hình nhỏ.

## 5. How to Run

1. Mở thư mục `ex13` bằng Visual Studio Code.
2. Mở file `index.html`.
3. Chạy trang web bằng tiện ích Live Server.
4. Quan sát đồng hồ và lời chào tự động cập nhật.

## 6. Interface Screenshot

![Ex13 Screenshot](images/ex13-screenshot.png)

## 7. Author

Sinh viên thực hiện: PHUNG VU QUYEN

Môn học: CSE122 - Phát triển Web

## 8. Contact

GitHub: https://github.com/phungquyen705/cse122-2551261075