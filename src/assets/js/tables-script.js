const buttonsContainer = document.getElementById('buttonsContainer');
            
// Обработчик клика для всех кнопок
buttonsContainer.addEventListener('click', function(e) {
    // Проверяем, что клик был именно по кнопке
    const button = e.target.closest('.special-button');
    if (!button) return;
                
    // Переключаем активное состояние только для этой кнопки
    const isActive = button.classList.contains('active');
                
    if (!isActive) {
        // Активация кнопки - круг исчезает, появляется border
        button.classList.add('active');
    } else {
        // Деактивация кнопки - border исчезает
        button.classList.remove('active');
    }
                
    // Можно также вывести информацию о состоянии всех кнопок
    console.log(`Кнопка ${button.dataset.number} ${button.classList.contains('active') ? 'активна' : 'неактивна'}`);
});

// Для предотвращения выделения текста при двойном клике
buttonsContainer.addEventListener('mousedown', function(e) {
    if (e.target.closest('.special-button')) {
        e.preventDefault();
    }
});
            
// Дополнительно: можно добавить обработку клавиатуры
document.addEventListener('keydown', function(e) {
    // Обработка цифр 0-9
    if (e.key >= '0' && e.key <= '9') {
        let buttonNumber;
        if (e.key === '0') {
            buttonNumber = '10';
        } else {
            const num = parseInt(e.key);
            buttonNumber = num < 10 ? `0${num}` : `${num}`;
        }
                    
        // Проверяем, что номер кнопки существует (01-13)
        if (parseInt(buttonNumber) >= 1 && parseInt(buttonNumber) <= 13) {
            const button = document.querySelector(`.special-button[data-number="${buttonNumber}"]`);
            if (button) {
                button.click();
            }
        }
    }
                
                // Обработка 11-13
                if (e.key === '1' && (e.shiftKey || e.location === 3)) {
                    const button = document.querySelector('.special-button[data-number="11"]');
                    if (button) button.click();
                }
                if (e.key === '2' && (e.shiftKey || e.location === 3)) {
                    const button = document.querySelector('.special-button[data-number="12"]');
                    if (button) button.click();
                }
                if (e.key === '3' && (e.shiftKey || e.location === 3)) {
                    const button = document.querySelector('.special-button[data-number="13"]');
                    if (button) button.click();
                }
            });