 let a = +prompt("Nhập a (a ≠ 0):");
    let b = +prompt("Nhập b:");
    let c = +prompt("Nhập c:");

    if (a === 0) {
        document.write("Không phải phương trình bậc 2");
    } else {
        let delta = b * b - 4 * a * c;

        if (delta < 0) {
            document.write("Phương trình vô nghiệm");
        } else if (delta === 0) {
            let x = -b / (2 * a);
            document.write("Phương trình có nghiệm kép x = " + x);
        } else {
            let x1 = (-b + Math.sqrt(delta)) / (2 * a);
            let x2 = (-b - Math.sqrt(delta)) / (2 * a);
            document.write("Phương trình có 2 nghiệm:<br>");
            document.write("x1 = " + x1 + "<br>");
            document.write("x2 = " + x2);
        }
    }