const express = require('express');
const cors = require('cors');
const app = express();

// Разрешаем запросы с любых доменов (важно!)
app.use(cors({
    origin: '*' // Временно разрешаем все домены
}));

// Для тестирования - статические данные
app.get('/api/stats', (req, res) => {
    console.log('Запрос получен!');
    
    // Генерируем случайные данные для демо
    const data = {
        // Просадка
        drawdown_current: (Math.random() * 100).toFixed(2) * -1,
        drawdown_week: (Math.random() * 200).toFixed(2) * -1,
        drawdown_month: (Math.random() * 500).toFixed(2) * -1,
        
        // Прибыль
        profit_today: (Math.random() * 300).toFixed(2),
        profit_week: (Math.random() * 1500).toFixed(2),
        profit_month: (Math.random() * 5000).toFixed(2),
        
        // Позиции
        positions_buy: Math.floor(Math.random() * 5) + 1,
        positions_sell: Math.floor(Math.random() * 5) + 1,
        positions_total: Math.floor(Math.random() * 10) + 2,
        
        // Последние сделки
        trades: [
            {
                time: new Date().toLocaleTimeString(),
                type: Math.random() > 0.5 ? 'BUY' : 'SELL',
                volume: (Math.random() * 0.2 + 0.1).toFixed(2),
                price: (2300 + Math.random() * 50).toFixed(2),
                profit: (Math.random() * 100 - 20).toFixed(2)
            },
            {
                time: new Date(Date.now() - 3600000).toLocaleTimeString(),
                type: Math.random() > 0.5 ? 'BUY' : 'SELL',
                volume: (Math.random() * 0.2 + 0.1).toFixed(2),
                price: (2300 + Math.random() * 50).toFixed(2),
                profit: (Math.random() * 100 - 20).toFixed(2)
            },
            {
                time: new Date(Date.now() - 7200000).toLocaleTimeString(),
                type: Math.random() > 0.5 ? 'BUY' : 'SELL',
                volume: (Math.random() * 0.2 + 0.1).toFixed(2),
                price: (2300 + Math.random() * 50).toFixed(2),
                profit: (Math.random() * 100 - 20).toFixed(2)
            }
        ]
    };
    
    res.json(data);
});

// Проверка что сервер работает
app.get('/', (req, res) => {
    res.send('IgnisFX API работает!');
});

// Запускаем сервер
const PORT = process.env.PORT || 10000;
app.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`);
});