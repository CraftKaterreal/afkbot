const mineflayer = require('mineflayer');
const http = require('http');

// 1. WEB-SERVER FÜR RENDER (Wichtig: Verhindert den Error nach 60s)
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('AFK Bot für KalleCity ist aktiv!');
});
server.listen(process.env.PORT || 3000);

// 2. MINECRAFT BOT EINSTELLUNGEN
const botArgs = {
  host: 'kallecity.mcsh.io',
  // port: 25565, // Standardport, falls nötig ändern
  username: 'AFK_Bot_Render', // Dein Bot-Name
  version: '1.20.1' // Ersetze dies durch die Server-Version von KalleCity!
};

let bot;

function createBot() {
  bot = mineflayer.createBot(botArgs);

  bot.on('login', () => {
    console.log('Bot hat sich eingeloggt!');
  });

  // Anti-AFK Kick: Der Bot bewegt sich alle 30 Sekunden minimal
  bot.on('spawn', () => {
    console.log('Bot ist gespawnt auf kallecity.mcsh.io');
    setInterval(() => {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 500);
    }, 30000); 
  });

  // Automatischer Reconnect bei Kick oder Error
  bot.on('end', () => {
    console.log('Verbindung verloren. Verbinde neu in 10 Sekunden...');
    setTimeout(createBot, 10000);
  });

  bot.on('error', (err) => console.log('Fehler:', err));
}

createBot();
