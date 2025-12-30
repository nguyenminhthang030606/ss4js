let num = +prompt("Moi ban nhap 1 so bat ky:");
for (let i = 0; i <= num; i++) {
    if (num % i ===0) {
        document.write("ước của  "+num );
        document.write("là: "+ i);
    }
}