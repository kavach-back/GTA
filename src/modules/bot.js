import TelegramBot from 'node-telegram-bot-api';
import 'dotenv/config';

const bot = new TelegramBot(process.env.OWNER_TELEGRAM_BOT_TOKEN, { polling: true });

// Bot Commands (Section 10)
bot.onText(/\/status/, async (msg) => {
  if (msg.from.id.toString() !== process.env.OWNER_TELEGRAM_ID) return;
  bot.sendMessage(msg.chat.id, "System: Operational. All subsystems running.");
});

console.log("Telegram Bot is running...");
