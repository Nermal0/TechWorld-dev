import autocannon from 'autocannon';

const URL = 'http://localhost:5173';

console.log('🚀 Запуск нагрузочного теста...\n');

// Тест 1: Публичный эндпоинт (список товаров)
await autocannon({
    url: `${URL}/api/products`,
    connections: 50,       // Количество одновременных соединений
    duration: 10,          // Длительность теста в секундах
    pipelining: 1,         // HTTP pipelining
    method: 'GET',
    headers: {
        'Accept': 'application/json'
    },
    title: 'GET /api/products'
});

console.log('\n---\n');

// Тест 2: Авторизация (POST с FormData)
// Примечание: для POST с файлами/FormData нужен отдельный подход,
// но для базового стресс-теста email/password достаточно JSON или urlencoded
await autocannon({
    url: `${URL}/api/auth`,
    connections: 30,
    duration: 10,
    method: 'POST',
    body: JSON.stringify({
        email: 'test@mel.ew',
        password: 'Test12312'
    }),
    headers: {
        'Content-Type': 'application/json'
    },
    title: 'POST /api/auth'
});

console.log('\n✅ Тестирование завершено!');