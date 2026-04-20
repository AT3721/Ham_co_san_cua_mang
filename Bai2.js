let nhapDay = prompt("Nhập dãy số: ");
let mangMoi = nhapDay.split("");
console.log(mangMoi);

let ketQua = "";

for (let i = 0; i < mangMoi.length; i++) {
    ketQua += mangMoi[i];
    if (Number(mangMoi[i]) % 2 == 0 && Number(mangMoi[i + 1]) % 2 == 0) {
        ketQua = ketQua + "-";
    }

}
document.write(ketQua);