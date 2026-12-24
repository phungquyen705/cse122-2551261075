# Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## 1. Introduction

Xây dựng thư viện ảnh nghệ thuật giới thiệu các danh thắng nổi tiếng của Việt Nam. Trang web sử dụng CSS Grid để bố trí hình ảnh và CSS Hover để tạo hiệu ứng phóng to khi người dùng di chuyển chuột lên ảnh.

## 2. Technologies Used

- HTML5
- CSS3
- CSS Grid Layout
- CSS Transitions
- CSS Transform
- Responsive Web Design

## 3. Folder Structure

```text
ex23/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    ├── 6-phong-nha.jpg
    └── ex23-screenshot.png
```

## 4. Features and Interface

- Thư viện gồm 6 hình ảnh danh thắng Việt Nam.
- Bố cục hình ảnh dạng lưới 3 cột trên màn hình máy tính.
- Hình ảnh có chiều cao 180px và sử dụng `object-fit: cover`.
- Các khung ảnh được bo góc 12px và có hiệu ứng đổ bóng.
- Sử dụng `overflow: hidden` để giới hạn vùng hiển thị ảnh.
- Hiệu ứng Hover Zoom với `transform: scale(1.12)`.
- Sử dụng CSS Transition để tạo chuyển động phóng to mượt mà.
- Lớp phủ gradient ở đáy ảnh hiển thị tên địa danh.
- Giao diện responsive với bố cục 2 cột trên tablet và 1 cột trên điện thoại.
- Hỗ trợ tùy chọn giảm chuyển động của hệ điều hành.

## 5. How to Run

1. Mở thư mục `ex23` bằng Visual Studio Code.
2. Mở file `index.html`.
3. Sử dụng trình duyệt hoặc tiện ích Live Server để chạy trang web.
4. Di chuyển chuột lên từng ảnh để xem hiệu ứng Hover Zoom.

## 6. Interface Screenshot

![Bài 23 - Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom](images/ex23-screenshot.png)

## 7. Author

Sinh viên thực hiện: PHUNG VU QUYEN

Môn học: CSE122 - Phát triển Web

## 8. Contact

GitHub: https://github.com/phungquyen705/cse122-2551261075