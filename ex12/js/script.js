const thuTrongTuan = [
  "Chủ nhật",
  "Thứ hai",
  "Thứ ba",
  "Thứ tư",
  "Thứ năm",
  "Thứ sáu",
  "Thứ bảy"
];

const ngayInput = document.getElementById("ngay");
const thangInput = document.getElementById("thang");
const namInput = document.getElementById("nam");
const form = document.getElementById("form-lich");

function hienThiLich(ngay, thang, nam) {
  const date = new Date(nam, thang - 1, ngay);

  document.getElementById("nam-hien-tai").textContent = String(nam);
  document.getElementById("thang-hien-tai").textContent =
    "Tháng " + String(thang);
  document.getElementById("ngay-hien-tai").textContent = String(ngay);
  document.getElementById("thu-hien-tai").textContent =
    thuTrongTuan[date.getDay()];
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const ngay = Number(ngayInput.value);
  const thang = Number(thangInput.value);
  const nam = Number(namInput.value);

  if (
    !Number.isInteger(ngay) ||
    !Number.isInteger(thang) ||
    !Number.isInteger(nam) ||
    thang < 1 ||
    thang > 12 ||
    ngay < 1 ||
    ngay > 31
  ) {
    alert("Vui lòng nhập Ngày, Tháng, Năm hợp lệ!");
    return;
  }

  const date = new Date(nam, thang - 1, ngay);
  if (
    date.getFullYear() !== nam ||
    date.getMonth() !== thang - 1 ||
    date.getDate() !== ngay
  ) {
    alert("Vui lòng nhập Ngày, Tháng, Năm hợp lệ!");
    return;
  }

  hienThiLich(ngay, thang, nam);
});

const homNay = new Date();
ngayInput.value = String(homNay.getDate());
thangInput.value = String(homNay.getMonth() + 1);
namInput.value = String(homNay.getFullYear());
hienThiLich(
  homNay.getDate(),
  homNay.getMonth() + 1,
  homNay.getFullYear()
);
