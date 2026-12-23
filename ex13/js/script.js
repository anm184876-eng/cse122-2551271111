const anhChuSo = {
  gioChuc: document.getElementById("gio-chuc"),
  gioDonVi: document.getElementById("gio-don-vi"),
  phutChuc: document.getElementById("phut-chuc"),
  phutDonVi: document.getElementById("phut-don-vi"),
  giayChuc: document.getElementById("giay-chuc"),
  giayDonVi: document.getElementById("giay-don-vi")
};
const loiChao = document.getElementById("loi-chao");
const gioDoc = document.getElementById("gio-doc");

function capNhatCapSo(anhChuc, anhDonVi, giaTri) {
  anhChuc.src = "images/0" + Math.floor(giaTri / 10) + ".gif";
  anhDonVi.src = "images/0" + (giaTri % 10) + ".gif";
}

function capNhat() {
  const hienTai = new Date();
  const gio = hienTai.getHours();
  const phut = hienTai.getMinutes();
  const giay = hienTai.getSeconds();

  capNhatCapSo(anhChuSo.gioChuc, anhChuSo.gioDonVi, gio);
  capNhatCapSo(anhChuSo.phutChuc, anhChuSo.phutDonVi, phut);
  capNhatCapSo(anhChuSo.giayChuc, anhChuSo.giayDonVi, giay);
  gioDoc.textContent =
    String(gio).padStart(2, "0") + ":" +
    String(phut).padStart(2, "0") + ":" +
    String(giay).padStart(2, "0");

  if (gio < 12) {
    loiChao.textContent = "Chào buổi sáng";
  } else if (gio < 18) {
    loiChao.textContent = "Chào buổi chiều";
  } else {
    loiChao.textContent = "Chào buổi tối";
  }
}

capNhat();
setInterval(capNhat, 1000);
