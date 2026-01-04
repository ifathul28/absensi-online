const form = document.getElementById("absenForm");
const tbody = document.getElementById("dataAbsensi");

let dataAbsensi = JSON.parse(localStorage.getItem("absensi")) || [];

function tampilkanData() {
  tbody.innerHTML = "";

  dataAbsensi.forEach((item, index) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${item.nama}</td>
      <td>${item.nim}</td>
      <td>${item.tanggal}</td>
      <td class="${item.status.toLowerCase()}">${item.status}</td>
      <td>
        <button onclick="hapusData(${index})">Hapus</button>
      </td>
    `;

    tbody.appendChild(tr);
  });
}

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const nama = document.getElementById("nama").value;
  const nim = document.getElementById("nim").value;
  const tanggal = document.getElementById("pickdate").value;
  const status = document.getElementById("status").value;

  dataAbsensi.push({ nama, nim, tanggal, status });
  localStorage.setItem("absensi", JSON.stringify(dataAbsensi));

  form.reset();
  tampilkanData();
});

function hapusData(index) {
  dataAbsensi.splice(index, 1);
  localStorage.setItem("absensi", JSON.stringify(dataAbsensi));
  tampilkanData();
}

tampilkanData();
