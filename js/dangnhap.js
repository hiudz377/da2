// ../js/login.js

document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.querySelector('#email').value;
        const password = document.querySelector('#password').value;

        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            alert('Đăng nhập thành công!');
            window.location.href = 'home.html'; // Chuyển về trang chủ
        } else {
            alert('Email hoặc mật khẩu sai!');
        }
    });
});