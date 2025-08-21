function tesAsynchronous() {
    return new Promise((resolve, reject) => {
        console.log("Pesan Kopi");
        setTimeout(() => {
            console.log("Kopi sudah siap");
            return resolve("Asynchronous operation completed");
        }, 2000);
    });
}

const prosesPemesanan = async () => {
    const response = await tesAsynchronous();
    console.log(response);
    console.log("Nikmati Kopi Anda");
}

prosesPemesanan();

const ambilUser = async ()=> {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users`);
    const data = await response.json();
    return data
}

ambilUser()

const ambilUser2 = async ()=> {
    return fetch(`https://jsonplaceholder.typicode.com/users`)
        .then(response => response.json())
        .then(todos => console.log(todos));
    }
    
ambilUser2()

async function ambilUser3() {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users`);
    const data = await response.json();
    console.log(data);
}

ambilUser3();