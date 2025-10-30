function compare() {
    let f = Number(document.getElementById("f").value);
    let a = document.getElementById("a").value;
    let i = Number(document.getElementById("i").value);
    let result;
    switch (a) {
        case "+":
            result = f + i;
            break;
        case "-":
            result = f - i;
            break;
        case "*":
            result = f * i;
            break;
        case "/":
            result = f / i;
            break;
        default:
            result = "Invalid";
    }
    document.getElementById("result").innerText = "Result: " + result;
}
