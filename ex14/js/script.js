const kyQuan = [
  {
    title: "Vịnh Hạ Long",
    description:
      "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
    image: "1-vinh-ha-long.jpg",
    alt: "Những đảo đá và hàng dừa ở Vịnh Hạ Long"
  },
  {
    title: "Hang Sơn Đoòng",
    description:
      "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
    image: "2-son-doong.jpg",
    alt: "Không gian xanh bên trong hang Sơn Đoòng"
  },
  {
    title: "Thác Bản Giốc",
    description:
      "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
    image: "3-thac-ban-gioc.jpg",
    alt: "Dòng thác Bản Giốc đổ qua núi đá"
  },
  {
    title: "Fansipan",
    description:
      "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
    image: "4-fansipan.jpg",
    alt: "Đỉnh Fansipan giữa mây núi"
  },
  {
    title: "Đồng bằng sông Cửu Long",
    description:
      "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
    image: "5-mekong.jpg",
    alt: "Thuyền chở hàng trên sông ở miền Tây"
  },
  {
    title: "Động Phong Nha",
    description:
      "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
    image: "6-phong-nha.jpg",
    alt: "Thạch nhũ trong Động Phong Nha"
  }
];

const luoiKyQuan = document.getElementById("luoi-ky-quan");

kyQuan.forEach(function (kyQuanItem, index) {
  const the = document.createElement("article");
  the.className = "the-ky-quan";

  const anh = document.createElement("img");
  anh.src = "images/" + kyQuanItem.image;
  anh.alt = kyQuanItem.alt;

  const noiDung = document.createElement("div");
  noiDung.className = "noi-dung-the";

  const tieuDe = document.createElement("h2");
  tieuDe.textContent = (index + 1) + ". " + kyQuanItem.title;

  const moTa = document.createElement("p");
  moTa.textContent = kyQuanItem.description;

  noiDung.append(tieuDe, moTa);
  the.append(anh, noiDung);
  luoiKyQuan.append(the);
});
