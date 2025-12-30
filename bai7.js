 let tienBanDau = parseFloat(prompt("Nhập số tiền gửi ban đầu:"));
    let laiSuat = parseFloat(prompt("Nhập lãi suất tháng (%):"));
    let soThang = parseInt(prompt("Nhập số tháng gửi:"));

    let r = laiSuat / 100;
    let tongTien = tienBanDau * Math.pow(1 + r, soThang);
    let tienLai = tongTien - tienBanDau;

    document.write("Tiền ban đầu: " + tienBanDau + "<br>");
    document.write("Lãi suất: " + laiSuat + "%<br>");
    document.write("Số tháng gửi: " + soThang + "<br>");
    document.write("Tiền lãi: " + tienLai.toFixed(3) + "<br>");
    document.write("Tiền nhận được: " + tongTien.toFixed(3));