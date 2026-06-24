const mineflayer = require('mineflayer');

function createBot() {
    const bot = mineflayer.createBot({
        host: 'node-de-free-01.tickhosting.com',
        port: 52019,
        username: 'AFK_Bot_24',
        version: '1.20.1'
    });

    bot.on('spawn', () => {
        console.log('البوت دخل السيرفر بنجاح وهو الآن يحميه من الإغلاق!');
    });

    bot.on('end', () => {
        console.log('انقطع الاتصال، جاري إعادة المحاولة بعد 5 ثوانٍ...');
        setTimeout(createBot, 5000);
    });

    bot.on('error', (err) => {
        console.log('حدث خطأ في الاتصال:', err.message);
    });
}

createBot();
