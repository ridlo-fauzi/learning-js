const pass = document.getElementById('pass');
const check = document.getElementById('check');
const label = document.querySelector('.lebel');

check.addEventListener('click', () => {
    if (pass.type == 'password') {
        pass.removeAttribute('type');
        pass.setAttribute('type', 'text');
        label.innerHTML = 'Hide Password';
    } else {
        pass.removeAttribute('type');
        pass.setAttribute('type', 'password');
        label.innerHTML = 'Show Password';
    }
});