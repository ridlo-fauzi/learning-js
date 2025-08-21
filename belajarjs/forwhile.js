for (let i = 0; i < 10; i++) {
    console.log("Perulangan ke-" + i);
}   
console.log("Selesai perulangan");
let array = ["perulangan", "dengan", "for", "loop"];
for (let i = 0; i < array.length; i++) {
    console.log(array[i]);
}
console.log("Selesai perulangan");

let angka = 10;
while (angka > 1) {
    angka = angka -1;
    console.log("Perulangan ke-" + angka);
}

for (let i = 10; i > 0; i--) {
    console.log("*");
    for (let j = 0; j < i; j++) {
        console.log("*");
    }
}