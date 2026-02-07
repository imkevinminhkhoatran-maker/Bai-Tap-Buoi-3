let year = 2024;
let month = 2;

switch (month) {
    case 2:
        let isLeapYear = (year % 4 === 0 && year % 100 !== 0);
        isLeapYear 
            ? console.log("Tháng 2 có 29 ngày") 
            : console.log("Tháng 2 có 28 ngày");
        break;
    default:
        console.log("Tháng không hợp lệ");
        break;
}