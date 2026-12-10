document.addEventListener('DOMContentLoaded', () => {
    // 1. Зберігання ОС та браузера у localStorage і відображення у футері
    const systemInfo = {
        platform: navigator.platform,
        userAgent: navigator.userAgent,
        language: navigator.language,
        cookieEnabled: navigator.cookieEnabled
    };
    localStorage.setItem('systemInfo', JSON.stringify(systemInfo));

    const savedInfo = JSON.parse(localStorage.getItem('systemInfo'));
    const infoBlock = document.getElementById('system-info');
    if (savedInfo && infoBlock) {
        infoBlock.innerHTML = `
            <p><strong>ОС/Платформа:</strong> ${savedInfo.platform}</p>
            <p><strong>Браузер:</strong> ${savedInfo.userAgent}</p>
        `;
    }

    // 2. Отримання коментарів роботодавців (заміни 1 на свій номер варіанта)
    const VARIANT = 1;
    const commentsContainer = document.getElementById('comments-container');

    fetch(`https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`)
        .then(response => response.json())
        .then(comments => {
            commentsContainer.innerHTML = '';
            comments.forEach(item => {
                const div = document.createElement('div');
                div.className = 'comment-item';
                div.innerHTML = `
                    <h4>${item.name} <small>(${item.email})</small></h4>
                    <p>${item.body}</p>
                `;
                commentsContainer.appendChild(div);
            });
        })
        .catch(error => {
            commentsContainer.textContent = 'Не вдалося завантажити коментарі.';
            console.error(error);
        });

    // 3. Модальне вікно форми зворотного зв'язку через 1 хвилину (60000 мс)
    const modal = document.getElementById('feedback-modal');
    const closeBtn = document.getElementById('close-modal');

    setTimeout(() => {
        modal.classList.remove('hidden');
    }, 60000);

    closeBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
    });

    // 4. Автоматична та ручна зміна теми (07:00 - 21:00 -> денна)
    const themeBtn = document.getElementById('theme-toggle');
    const currentHour = new Date().getHours();

    if (currentHour < 7 || currentHour >= 21) {
        document.body.classList.add('dark-theme');
    }

    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
    });
});