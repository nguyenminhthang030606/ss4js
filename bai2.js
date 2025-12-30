let countEven=0;
let countOdd=0;
for (let i = 0; i < 5; i++) {
    let number = +prompt("nhap vao 1 so bat ki");
    if(number % 2===0){
        countEven++;
    }else{
        countOdd++;
    }
}
console.log("cac so chan la:" + countEven);
console.log("cac so le la :" + countOdd);

