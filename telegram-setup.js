// Configure Telegram webhook, menu button and bot commands.
// Required environment variables: TELEGRAM_BOT_TOKEN, TELEGRAM_WEBHOOK_SECRET,
// TELEGRAM_WEBHOOK_URL, TELEGRAM_MINI_APP_URL
require('dotenv').config();
const axios = require('axios');
const token = String(process.env.TELEGRAM_BOT_TOKEN || '').trim();
const secret = String(process.env.TELEGRAM_WEBHOOK_SECRET || '').trim();
const webhookUrl = String(process.env.TELEGRAM_WEBHOOK_URL || '').trim();
const miniAppUrl = String(process.env.TELEGRAM_MINI_APP_URL || '').trim();
if (!token || !secret || !webhookUrl || !miniAppUrl) {
  console.error('Missing env: TELEGRAM_BOT_TOKEN, TELEGRAM_WEBHOOK_SECRET, TELEGRAM_WEBHOOK_URL, TELEGRAM_MINI_APP_URL');
  process.exit(1);
}
if (!/^https:\/\//i.test(webhookUrl) || !/^https:\/\//i.test(miniAppUrl)) {
  console.error('Telegram webhook and Mini App URLs must use HTTPS.'); process.exit(1);
}
if (!/^[A-Za-z0-9_-]{1,256}$/.test(secret)) {
  console.error('TELEGRAM_WEBHOOK_SECRET must contain 1-256 characters: A-Z, a-z, 0-9, _ or -.'); process.exit(1);
}
const api = `https://api.telegram.org/bot${token}`;
async function call(method, data) {
  const r = await axios.post(`${api}/${method}`, data, { timeout: 15000 });
  if (!r.data || !r.data.ok) throw new Error(`${method}: ${JSON.stringify(r.data)}`);
  return r.data.result;
}
(async () => {
  const me = await call('getMe', {});
  console.log(`Bot verified: @${me.username}`);
  await call('setWebhook', {
    url: webhookUrl,
    secret_token: secret,
    allowed_updates: ['message'],
    drop_pending_updates: true
  });
  console.log('Webhook configured.');
  await call('setChatMenuButton', {
    menu_button: { type: 'web_app', text: 'Open Reza Panel', web_app: { url: miniAppUrl } }
  });
  console.log('Chat menu button configured.');
  await call('setMyCommands', { commands: [
    { command: 'start', description: 'Open Reza Panel' },
    { command: 'panel', description: 'Open the panel' },
    { command: 'status', description: 'Server status (admin)' },
    { command: 'traffic', description: 'Traffic report (admin)' },
    { command: 'traffic_reset', description: 'Reset traffic counters (admin)' },
    { command: 'id', description: 'Show Telegram chat ID' },
    { command: 'help', description: 'Show commands' }
  ]});
  console.log('Bot commands configured. All done.');
})().catch(err => { console.error(err.response?.data || err.message); process.exit(1); });
