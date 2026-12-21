const form = document.getElementById("form-lich");

const inputNgay = document.getElementById("input-ngay");
const inputThang = document.getElementById("input-thang");
const inputNam = document.getElementById("input-nam");

const hienThiNgay = document.getElementById("ngay");
const hienThiThang = document.getElementById("thang");
const hienThiNam = document.getElementById("nam");
const hienThiThu = document.getElementById("thu");

const loiChao = document.getElementById("loi-chao");

function capNhatLoiChao() {
    const gio = new Date().getHours();

    if (gio < 12) {
        loiChao.textContent = "Chào buổi sáng!";
    } else if (gio <= 17) {
        loiChao.textContent = "Chào buổi chiều!";
    } else {
        loiChao.textContent = "Chào buổi tối!";
    }
}

function capNhatLich(ngay, thang, nam) {

    const ngayThangNam = new Date(0);
    ngayThangNam.setFullYear(nam, thang - 1, ngay);
    ngayThangNam.setHours(12, 0, 0, 0);

    if (
        ngayThangNam.getFullYear() !== nam ||
        ngayThangNam.getMonth() !== thang - 1 ||
        ngayThangNam.getDate() !== ngay
    ) {
        alert("Ngày, tháng, năm không hợp lệ!");
        return false;
    }

    let thu = new Intl.DateTimeFormat("vi-VN", {
        weekday: "long"
    }).format(ngayThangNam);

    thu = thu.charAt(0).toUpperCase() + thu.slice(1);

    hienThiNam.textContent = nam;
    hienThiThang.textContent = "Tháng " + thang;
    hienThiNgay.textContent = ngay;
    hienThiThu.textContent = thu;

    return true;
}

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const ngay = Number(inputNgay.value);
    const thang = Number(inputThang.value);
    const nam = Number(inputNam.value);

    if (
        inputNgay.value === "" ||
        inputThang.value === "" ||
        inputNam.value === "" ||
        !Number.isInteger(ngay) ||
        !Number.isInteger(thang) ||
        !Number.isInteger(nam) ||
        ngay < 1 ||
        thang < 1 || thang > 12 ||
        nam < 1
    ) {
        alert("Vui lòng nhập ngày, tháng, năm hợp lệ!");
        return;
    }

    capNhatLich(ngay, thang, nam);
});

capNhatLoiChao();

capNhatLich(24, 12, 2026);