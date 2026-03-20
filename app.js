// Регистрация Service Worker
if ('serviceWorker' in navigator) {
    window.addEventListener('load', async () => {
        try {
            const registration = await navigator.serviceWorker.register('service-worker.js');
            console.log('Service Worker зарегистрирован:', registration.scope);
        } catch (error) {
            console.error('Ошибка регистрации Service Worker:', error);
        }
    });
}

// Обработка формы регистрации
const registerForm = document.getElementById('registerForm');

if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // Сохранение данных пользователя
        const userData = { name, email };
        localStorage.setItem('user', JSON.stringify(userData));

        // Перенаправление на страницу благодарности
        window.location.href = 'thankyou.html';
    });
}

// PWA Install Prompt
let deferredPrompt;
const installBtn = document.getElementById('installBtn');

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installBtn.hidden = false;
});

if (installBtn) {
    installBtn.addEventListener('click', async () => {
        if (deferredPrompt) {
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            console.log('Установка:', outcome);
            deferredPrompt = null;
            installBtn.hidden = true;
        }
    });
}