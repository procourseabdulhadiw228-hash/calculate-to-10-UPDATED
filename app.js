

while (true) {
    value = Number(prompt("Koi number daalo jisko 10 se multiply karna hai:"));

    if (!isNaN(value)) {
        alert("Result: " + (value * 10));
        break;
    } else {
        alert("Sahi value insert karo (sirf number daalo)");
    }
}
