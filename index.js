require('./keepalive');
const TelegramBot = require('node-telegram-bot-api');
const axios = require('axios');

const token = '8232078750:AAEkKGs-FZIP9ueftWtMLuOfNQPyuJpfjCs'; // we'll secure this later
const bot = new TelegramBot(token, { polling: true });

const SHEET_ID = '1FgbF3Pt4hX-K5iykJR9WJ2yYeA32WGp3S3TZ7ZHWMHk';
const SHEET_NAME = 'data'; // <— your tab name
const SHEET_URL = `https://gsx2json.com/api?id=${SHEET_ID}&sheet=${encodeURIComponent(SHEET_NAME)}`;

async function getTruthOrDare(column) {
  try {
    const { data } = await axios.get(SHEET_URL, { timeout: 10000 });
    const rows = data?.rows || [];
    const items = rows.map(r => r[column]).filter(Boolean);
    if (!items.length) return "No entries found.";
    return items[Math.floor(Math.random() * items.length)];
  } catch (err) {
    console.error("Fetch error:", err?.message || err);
    return "Oops! Could not fetch data.";
  }
}

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, "🎉 Welcome to Truth or Dare Bot!\nSend /truth or /dare to begin.");
});

bot.onText(/\/truth/, async (msg) => {
  const t = await getTruthOrDare('truth');
  bot.sendMessage(msg.chat.id, `🧠 Truth:\n${t}`);
});

bot.onText(/\/dare/, async (msg) => {
  const d = await getTruthOrDare('dare');
  bot.sendMessage(msg.chat.id, `🔥 Dare:\n${d}`);
});
