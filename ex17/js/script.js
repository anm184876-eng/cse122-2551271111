const formDangKy = document.getElementById("form-dang-ky");
const hoTen = document.getElementById("ho-ten");
const email = document.getElementById("email");
const matKhau = document.getElementById("mat-khau");
const xacNhanMatKhau = document.getElementById("xac-nhan-mat-khau");
const thongBao = document.getElementById("thong-bao");

function hienThiTrangThai(input, noiDungLoi, hopLe) {
  const dongThongBao = document.getElementById(input.getAttribute("aria-describedby"));
  input.classList.toggle("loi", !hopLe);
  input.classList.toggle("ok", hopLe);
  input.setAttribute("aria-invalid", String(!hopLe));
  dongThongBao.className = hopLe ? "bao-loi ok" : "bao-loi loi";
  dongThongBao.textContent = hopLe ? "✓ Hợp lệ" : "✗ " + noiDungLoi;
  return hopLe;
}

function kiemTraHoTen() {
  const giaTri = hoTen.value.trim();
  if (giaTri.length < 2) {
    return hienThiTrangThai(hoTen, "Họ và tên phải có ít nhất 2 ký tự.", false);
  }
  return hienThiTrangThai(hoTen, "", true);
}

function kiemTraEmail() {
  const dinhDangEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!dinhDangEmail.test(email.value.trim())) {
    return hienThiTrangThai(email, "Email không hợp lệ (thiếu tên miền).", false);
  }
  return hienThiTrangThai(email, "", true);
}

function kiemTraMatKhau() {
  if (matKhau.value.length < 6) {
    return hienThiTrangThai(matKhau, "Mật khẩu phải có ít nhất 6 ký tự.", false);
  }
  return hienThiTrangThai(matKhau, "", true);
}

function kiemTraXacNhan() {
  if (!xacNhanMatKhau.value) {
    return hienThiTrangThai(
      xacNhanMatKhau,
      "Vui lòng xác nhận mật khẩu.",
      false
    );
  }
  if (xacNhanMatKhau.value !== matKhau.value) {
    return hienThiTrangThai(
      xacNhanMatKhau,
      "Mật khẩu xác nhận không khớp.",
      false
    );
  }
  return hienThiTrangThai(xacNhanMatKhau, "", true);
}

function kiemTraTatCa() {
  const ketQua = [
    kiemTraHoTen(),
    kiemTraEmail(),
    kiemTraMatKhau(),
    kiemTraXacNhan()
  ];
  return ketQua.every(Boolean);
}

formDangKy.addEventListener("input", function (event) {
  thongBao.textContent = "";

  if (event.target === hoTen) {
    kiemTraHoTen();
  } else if (event.target === email) {
    kiemTraEmail();
  } else if (event.target === matKhau) {
    kiemTraMatKhau();
    kiemTraXacNhan();
  } else if (event.target === xacNhanMatKhau) {
    kiemTraXacNhan();
  }
});

formDangKy.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!kiemTraTatCa()) {
    const oKhongHopLe = formDangKy.querySelector(".o-nhap.loi");
    if (oKhongHopLe) {
      oKhongHopLe.focus();
    }
    return;
  }

  thongBao.textContent = "Đăng ký thành công!";
});

kiemTraTatCa();
