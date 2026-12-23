const formThem = document.getElementById("form-them");
const oNhap = document.getElementById("cong-viec-moi");
const danhSach = document.getElementById("danh-sach");
const thongKe = document.getElementById("thong-ke");

let congViec = [
  { id: 1, ten: "Hoàn thành bài tập Lập trình Web", daXong: true },
  { id: 2, ten: "Làm bài tập CSS Grid", daXong: false },
  { id: 3, ten: "Quay video OBS nộp bài", daXong: false }
];
let idTiepTheo = 4;

function capNhatThongKe() {
  const soViecChuaXong = congViec.filter(function (viec) {
    return !viec.daXong;
  }).length;

  thongKe.textContent = "Còn " + soViecChuaXong + " việc chưa hoàn thành";
}

function doiTrangThai(id) {
  congViec = congViec.map(function (viec) {
    if (viec.id === id) {
      return { ...viec, daXong: !viec.daXong };
    }
    return viec;
  });

  veDanhSach();
}

function xoaCongViec(id) {
  congViec = congViec.filter(function (viec) {
    return viec.id !== id;
  });

  veDanhSach();
}

function taoDong(viec) {
  const dong = document.createElement("li");
  dong.className = "dong-viec";

  const oKiem = document.createElement("input");
  oKiem.className = "o-kiem";
  oKiem.type = "checkbox";
  oKiem.checked = viec.daXong;
  oKiem.setAttribute("aria-label", "Đánh dấu hoàn thành: " + viec.ten);
  oKiem.addEventListener("change", function () {
    doiTrangThai(viec.id);
  });

  const tenViec = document.createElement("span");
  tenViec.className = viec.daXong ? "ten-viec da-xong" : "ten-viec";
  tenViec.textContent = viec.ten;

  const nutXoa = document.createElement("button");
  nutXoa.className = "nut-xoa";
  nutXoa.type = "button";
  nutXoa.textContent = "Xóa";
  nutXoa.setAttribute("aria-label", "Xóa công việc: " + viec.ten);
  nutXoa.addEventListener("click", function (event) {
    event.stopPropagation();
    xoaCongViec(viec.id);
  });

  dong.addEventListener("click", function (event) {
    if (event.target.closest("button, input")) {
      return;
    }
    doiTrangThai(viec.id);
  });

  dong.append(oKiem, tenViec, nutXoa);
  return dong;
}

function veDanhSach() {
  const fragment = document.createDocumentFragment();

  congViec.forEach(function (viec) {
    fragment.append(taoDong(viec));
  });

  danhSach.replaceChildren(fragment);
  capNhatThongKe();
}

formThem.addEventListener("submit", function (event) {
  event.preventDefault();

  const tenViec = oNhap.value.trim();
  if (!tenViec) {
    oNhap.setCustomValidity("Vui lòng nhập tên công việc.");
    oNhap.reportValidity();
    return;
  }

  congViec.push({
    id: idTiepTheo,
    ten: tenViec,
    daXong: false
  });
  idTiepTheo += 1;
  oNhap.value = "";
  oNhap.setCustomValidity("");
  veDanhSach();
  oNhap.focus();
});

oNhap.addEventListener("input", function () {
  oNhap.setCustomValidity("");
});

veDanhSach();
