const fs = require("fs");

const files = ["input1.json", "input2.json"];

files.forEach(fileName => {
    if (!fs.existsSync(fileName)) {
        console.log(`File not found: ${fileName}`);
        return;
    }

    const data = JSON.parse(fs.readFileSync(fileName, "utf-8"));
    const k = data.keys.k;

    let roots = [];
    let count = 0;
    for (let key in data) {
        if (key === "keys") continue;
        let base = parseInt(data[key].base);
        let value = data[key].value;
        let root = BigInt(parseInt(value, base));
        roots.push(root);
        count++;
        if (count === k) break;
    }

    let coeffs = [1n];

    for (let r of roots) {
        let newCoeffs = new Array(coeffs.length + 1).fill(0n);
        for (let i = 0; i < coeffs.length; i++) {
            newCoeffs[i] += coeffs[i];
            newCoeffs[i + 1] -= coeffs[i] * r;
        }
        coeffs = newCoeffs;
    }

    console.log(`File: ${fileName}`);
    console.log("Constant term c:", coeffs[coeffs.length - 1].toString());
});
