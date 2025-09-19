// Функция для показа окна с текущей датой и временем
document.getElementById('showDateTime').addEventListener('click', function() {
    // Получаем текущую дату и время
    let currentDate = new Date();
    
    // Форматируем вывод даты и времени
    let dateString = `${currentDate.getFullYear()}-${currentDate.getMonth()+1}-${currentDate.getDate()}`;
    let timeString = `${currentDate.getHours()}:${currentDate.getMinutes()}:${currentDate.getSeconds()}`;
    
    alert(`Сегодня ${dateString}, сейчас ${timeString}`);
})