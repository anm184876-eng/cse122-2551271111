const anh = document.getElementById("anh-thu-nghiem");
const nutHieuUng = document.querySelectorAll(".thanh-nut button");

const lopHieuUng = [
  "gray",
  "xray",
  "invert",
  "flip-h",
  "flip-v",
  "glow",
  "shadow",
  "bold-shadow",
  "drop-shadow",
  "blur",
  "wave",
  "mask",
  "alpha"
];

function boTatCaHieuUng() {
  anh.classList.remove(...lopHieuUng);
  nutHieuUng.forEach(function (nut) {
    nut.classList.remove("active");
  });
}

nutHieuUng.forEach(function (nut) {
  nut.addEventListener("click", function () {
    const daBat = nut.classList.contains("active");
    boTatCaHieuUng();

    if (!daBat) {
      anh.classList.add(nut.dataset.effect);
      nut.classList.add("active");
    }
  });
});
