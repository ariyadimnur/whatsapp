const qrcode = require('qrcode-terminal');
const { Client, LocalAuth } = require('whatsapp-web.js');
const fs = require('fs');

let keywords = {};
try {
    keywords = JSON.parse(fs.readFileSync('keywords.json'));
} catch (err) {
    console.error('Gagal load keywords.json', err);
}

const allowedGroups = [
    "1203630xxxx@g.us", 
    "1203630yyyy@g.us"
];

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-gpu',
            '--disable-dev-shm-usage',
            '--disable-software-rasterizer'
        ],
        headless: true
    }
});

client.on('qr', qr => {
    qrcode.generate(qr, { small: true });
    console.log('⚡ Scan QR ini dengan WhatsApp kamu!');
});

client.on('ready', () => {
    console.log('✅ Bot WhatsApp siap online 🚀');
});

client.on('message', msg => {
    const chat = msg.from;
    const body = msg.body.toLowerCase();

    if (msg.isGroupMsg && !allowedGroups.includes(msg.from)) return;

    for (const keyword in keywords) {
        if (body.includes(keyword)) {
            const responses = keywords[keyword];
            const reply = Array.isArray(responses)
                ? responses[Math.floor(Math.random() * responses.length)]
                : responses;
            client.sendMessage(chat, reply);
            break;
        }
    }
});

client.initialize();
