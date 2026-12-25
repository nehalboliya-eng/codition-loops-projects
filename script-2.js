let num = 10;

while (num >= 0) {
    if (num > 0) {
        if (num % 2 == 0) {
            console.log("Positive Even Number");
        } else {
            console.log("Positive Odd Number");
        }
    } else {
        console.log("Number is Zero");
    }

    break;
}