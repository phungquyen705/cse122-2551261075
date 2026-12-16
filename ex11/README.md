# Bài 11 - Thư viện ảnh Việt Nam

## 1. Introduction

Bài tập xây dựng giao diện thư viện ảnh giới thiệu sáu danh thắng thiên nhiên tiêu biểu của Việt Nam bằng HTML và CSS.

Trang web hiển thị các hình ảnh theo dạng lưới, mỗi hình ảnh đi kèm chú thích tương ứng.

Giao diện được thiết kế với tông màu tối, bố cục rõ ràng và có khả năng tự điều chỉnh trên các kích thước màn hình khác nhau.

## 2. Technologies Used

- HTML5: Xây dựng cấu trúc và nội dung trang thư viện ảnh.
- CSS3: Thiết kế giao diện, bố cục và hiệu ứng hiển thị.
- CSS Grid: Sắp xếp hình ảnh theo dạng lưới.
- Visual Studio Code: Soạn thảo mã nguồn.
- Live Server: Chạy trang web trên trình duyệt.

## 3. Folder Structure

```text
ex11/
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   ├── 6-phong-nha.jpg
│   └── ex11-screenshot.png
├── index.html
└── README.md
```

## 4. Features and Interface

- Hiển thị tiêu đề và phần giới thiệu thư viện ảnh.
- Trình bày sáu danh thắng thiên nhiên tiêu biểu của Việt Nam.
- Sử dụng thẻ `figure` và `figcaption` để hiển thị hình ảnh và chú thích.
- Cung cấp nội dung mô tả thay thế cho từng hình ảnh thông qua thuộc tính `alt`.
- Sử dụng CSS Grid để sắp xếp các hình ảnh thành dạng lưới.
- Hiển thị ba cột trên màn hình lớn.
- Hiển thị hai cột trên màn hình vừa.
- Hiển thị một cột trên màn hình nhỏ.
- Sử dụng `object-fit: cover` để hình ảnh hiển thị đồng đều.
- Bố cục tự điều chỉnh khi hiển thị trên các kích thước màn hình khác nhau.

## 5. How to Run

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Mở file `ex11/index.html`.
3. Nhấn chuột phải vào file `index.html`.
4. Chọn **Open with Live Server**.
5. Thư viện ảnh Việt Nam sẽ được mở trên trình duyệt.

## 6. Interface Screenshot

![Vietnam Image Gallery Interface](images/ex11-screenshot.png)