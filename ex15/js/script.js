const phepTinhHienThi = document.getElementById("phep-tinh");
const ketQuaHienThi = document.getElementById("ket-qua");
const banPhim = document.getElementById("ban-phim");

let bieuThuc = "";
let daTinhXong = false;

function tachToken(bieuThucCanTinh) {
  const mauToken = /\s*(\d+(?:\.\d*)?|\.\d+|[()+\-*/%])/y;
  const tokens = [];
  let viTri = 0;

  while (viTri < bieuThucCanTinh.length) {
    mauToken.lastIndex = viTri;
    const ketQua = mauToken.exec(bieuThucCanTinh);
    if (!ketQua) {
      return null;
    }

    tokens.push(ketQua[1]);
    viTri = mauToken.lastIndex;
  }

  return tokens;
}

function tinhBieuThuc(bieuThucCanTinh) {
  if (!bieuThucCanTinh) {
    return null;
  }

  const tokens = tachToken(bieuThucCanTinh);
  if (!tokens || tokens.length === 0) {
    return null;
  }

  let viTri = 0;

  function docSoHang() {
    if (tokens[viTri] === "(") {
      viTri += 1;
      const giaTri = docBieuThuc();
      if (tokens[viTri] !== ")") {
        throw new SyntaxError("Thiếu dấu ngoặc đóng");
      }
      viTri += 1;
      return giaTri;
    }

    const token = tokens[viTri];
    if (!token || !/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(token)) {
      throw new SyntaxError("Số không hợp lệ");
    }

    viTri += 1;
    return Number(token);
  }

  function docDau() {
    if (tokens[viTri] === "+" || tokens[viTri] === "-") {
      const dau = tokens[viTri];
      viTri += 1;
      const giaTri = docDau();
      return dau === "-" ? -giaTri : giaTri;
    }

    return docSoHang();
  }

  function docHang() {
    let giaTri = docDau();

    while (
      tokens[viTri] === "*" ||
      tokens[viTri] === "/" ||
      tokens[viTri] === "%"
    ) {
      const toanTu = tokens[viTri];
      viTri += 1;
      const soHangBenPhai = docDau();

      if (toanTu === "*") {
        giaTri *= soHangBenPhai;
      } else if (toanTu === "/") {
        giaTri /= soHangBenPhai;
      } else {
        giaTri %= soHangBenPhai;
      }
    }

    return giaTri;
  }

  function docBieuThuc() {
    let giaTri = docHang();

    while (tokens[viTri] === "+" || tokens[viTri] === "-") {
      const toanTu = tokens[viTri];
      viTri += 1;
      const soHangBenPhai = docHang();
      giaTri = toanTu === "+" ? giaTri + soHangBenPhai : giaTri - soHangBenPhai;
    }

    return giaTri;
  }

  try {
    const giaTri = docBieuThuc();
    if (viTri !== tokens.length || !Number.isFinite(giaTri)) {
      return null;
    }
    return giaTri;
  } catch (error) {
    if (error instanceof SyntaxError) {
      return null;
    }
    throw error;
  }
}

function dinhDangSo(giaTri) {
  const soDaLamTron = Number(giaTri.toPrecision(12));
  return Object.is(soDaLamTron, -0) ? "0" : String(soDaLamTron);
}

function capNhatManHinh() {
  phepTinhHienThi.textContent = bieuThuc
    .replace(/\*/g, "×")
    .replace(/\//g, "÷")
    .replace(/-/g, "−");

  if (!bieuThuc) {
    ketQuaHienThi.textContent = "0";
    return;
  }

  const giaTri = tinhBieuThuc(bieuThuc);
  ketQuaHienThi.textContent = giaTri === null ? "" : dinhDangSo(giaTri);
}

function batDauPhepTinhMoi() {
  if (daTinhXong) {
    bieuThuc = "";
    daTinhXong = false;
  }
}

function themChuSo(chuSo) {
  batDauPhepTinhMoi();
  const kyTuCuoi = bieuThuc.slice(-1);

  if (kyTuCuoi === ")") {
    bieuThuc += "*";
  } else if (
    chuSo !== "0" &&
    kyTuCuoi === "0" &&
    (bieuThuc.length === 1 || /[()+\-*/%]0$/.test(bieuThuc))
  ) {
    bieuThuc = bieuThuc.slice(0, -1);
  }

  bieuThuc += chuSo;
  capNhatManHinh();
}

function themDauThapPhan() {
  batDauPhepTinhMoi();

  if (bieuThuc.endsWith(")")) {
    bieuThuc += "*0.";
  } else {
    const soHienTai = bieuThuc.match(/(\d*\.?\d*)$/)[1];
    if (soHienTai.includes(".")) {
      return;
    }
    bieuThuc += soHienTai ? "." : "0.";
  }

  capNhatManHinh();
}

function themToanTu(toanTu) {
  if (daTinhXong) {
    const giaTriHienTai = tinhBieuThuc(bieuThuc);
    if (giaTriHienTai !== null) {
      bieuThuc = dinhDangSo(giaTriHienTai);
    }
    daTinhXong = false;
  }

  const kyTuCuoi = bieuThuc.slice(-1);
  if (!bieuThuc) {
    if (toanTu === "-" || toanTu === "+") {
      bieuThuc = toanTu;
    }
  } else if (kyTuCuoi === "(") {
    if (toanTu === "-") {
      bieuThuc += toanTu;
    }
  } else if (/[+\-*/%]$/.test(bieuThuc)) {
    if (bieuThuc.length === 1 && (kyTuCuoi === "-" || kyTuCuoi === "+")) {
      if (toanTu === "-") {
        bieuThuc = toanTu;
      }
    } else {
      bieuThuc = bieuThuc.slice(0, -1) + toanTu;
    }
  } else if (/\d|\)$/.test(kyTuCuoi)) {
    bieuThuc += toanTu;
  }

  capNhatManHinh();
}

function themNgoacMo() {
  const kyTuCuoi = bieuThuc.slice(-1);
  if (/\d|\)$/.test(kyTuCuoi)) {
    bieuThuc += "*";
  }
  bieuThuc += "(";
}

function themNgoacDong() {
  const soNgoacMo = (bieuThuc.match(/\(/g) || []).length;
  const soNgoacDong = (bieuThuc.match(/\)/g) || []).length;
  if (soNgoacMo > soNgoacDong && /[\d)]$/.test(bieuThuc)) {
    bieuThuc += ")";
  }
}

function themNgoac() {
  batDauPhepTinhMoi();

  const soNgoacMo = (bieuThuc.match(/\(/g) || []).length;
  const soNgoacDong = (bieuThuc.match(/\)/g) || []).length;
  const kyTuCuoi = bieuThuc.slice(-1);

  if (soNgoacMo > soNgoacDong && /[\d)]$/.test(kyTuCuoi)) {
    themNgoacDong();
  } else {
    themNgoacMo();
  }

  capNhatManHinh();
}

function xoaTatCa() {
  bieuThuc = "";
  daTinhXong = false;
  capNhatManHinh();
}

function xoaKyTuCuoi() {
  daTinhXong = false;
  bieuThuc = bieuThuc.slice(0, -1);
  capNhatManHinh();
}

function tinhKetQua() {
  const giaTri = tinhBieuThuc(bieuThuc);
  if (giaTri === null) {
    ketQuaHienThi.textContent = "Lỗi";
    daTinhXong = false;
    return;
  }

  ketQuaHienThi.textContent = dinhDangSo(giaTri);
  daTinhXong = true;
}

banPhim.addEventListener("click", function (event) {
  const nut = event.target.closest("button");
  if (!nut) {
    return;
  }

  if (nut.dataset.action === "clear") {
    xoaTatCa();
  } else if (nut.dataset.action === "equals") {
    tinhKetQua();
  } else if (nut.dataset.action === "parentheses") {
    themNgoac();
  } else if (nut.dataset.value === ".") {
    themDauThapPhan();
  } else if (/^\d$/.test(nut.dataset.value)) {
    themChuSo(nut.dataset.value);
  } else {
    themToanTu(nut.dataset.value);
  }
});

document.addEventListener("keydown", function (event) {
  if (/^\d$/.test(event.key)) {
    themChuSo(event.key);
  } else if (event.key === ".") {
    themDauThapPhan();
  } else if (["+", "-", "*", "/", "%"].includes(event.key)) {
    themToanTu(event.key);
  } else if (event.key === "×") {
    themToanTu("*");
  } else if (event.key === "÷") {
    themToanTu("/");
  } else if (event.key === "(") {
    batDauPhepTinhMoi();
    themNgoacMo();
    capNhatManHinh();
  } else if (event.key === ")") {
    themNgoacDong();
    capNhatManHinh();
  } else if (event.key === "Enter" || event.key === "=") {
    tinhKetQua();
  } else if (event.key === "Backspace") {
    xoaKyTuCuoi();
  } else if (event.key === "Escape" || event.key.toLowerCase() === "c") {
    xoaTatCa();
  } else {
    return;
  }

  event.preventDefault();
});
