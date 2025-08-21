const nilai = 80

if (nilai >= 90) {
    console.log("Nilai A")
}else if (nilai >= 80) {
    console.log("Nilai B")
}else if (nilai >= 70) {
    console.log("Nilai C")    
}else if (nilai >= 60) {
    console.log("Nilai D dan tidak lulus")
} else {
    console.log("Anda tidak lulus dan dikeluarkan dari sekolah ini")
}

switch (nilai) {
    case nilai >= 90:
        console.log("Nilai A")
        break;
    case nilai >= 80:
        console.log("Nilai B")
        break;
    case nilai >= 75:
        console.log("Nilai C")
        break;
    case nilai >= 50:
        console.log("Nilai D dan tidak lulus")
        break;

    default:
        console.log("Anda tidak lulus dan dikeluarkan dari sekolah ini")
}