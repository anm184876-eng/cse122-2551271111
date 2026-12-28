const form = document.querySelector("#frmCLB");
const result = document.querySelector("#ketQua");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const name = form.elements.hoTen.value.trim();
  const studentId = form.elements.maSv.value.trim();
  const className = form.elements.lop.value;
  const skill = form.elements.kyNang.value;

  result.textContent = `Đăng ký thành công: ${name} (${studentId} - ${className}) | Kỹ năng: ${skill}`;
  result.classList.remove("d-none");
});

form.addEventListener("reset", () => {
  result.classList.add("d-none");
  result.textContent = "";
});
