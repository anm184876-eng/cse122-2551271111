const root = document.documentElement;
const nutChuyen = document.getElementById("cong-gat");
const chanTrang = document.querySelector(".chan-trang");

function capNhatGiaoDien(chuDe) {
  root.setAttribute("data-theme", chuDe);
  const laCheDoSang = chuDe === "light";

  nutChuyen.setAttribute("aria-checked", String(!laCheDoSang));
  chanTrang.textContent =
    "Đây là giao diện ở chế độ " +
    (laCheDoSang ? "Sáng (light)" : "Tối (dark)") +
    ".";
}

nutChuyen.addEventListener("click", function () {
  const chuDeHienTai = root.getAttribute("data-theme");
  capNhatGiaoDien(chuDeHienTai === "dark" ? "light" : "dark");
});

capNhatGiaoDien(root.getAttribute("data-theme") || "dark");
