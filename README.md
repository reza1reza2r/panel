# Reza Panel — Telegram Admin Edition

## Requirements
- Node.js 18+
- Environment variables on your host:
  - `BOT_TOKEN`: Telegram bot token from BotFather
  - `ADMIN_ID`: `8811439320`
  - `PORT`: set by the host (optional)

**Security:** Do not put the bot token in `index.js`, GitHub, or this ZIP. Since the token was pasted into a chat, rotate it in BotFather before production use, then set the replacement as `BOT_TOKEN` in the host's Environment Variables/Secrets.

## Install and run
```bash
npm install
npm start
```

## Telegram commands (admin only)
- `/start` or `/help` — help
- `/id` — show Telegram ID
- `/status` — panel uptime, port and engine status
- `/engines` — Xray, sing-box and Argo status
- `/traffic` — current traffic snapshot

The bot uses Telegram long polling, so no webhook or public callback URL is required. Successful panel logins and initial password setup are sent to the admin chat. Open the bot and press Start once so it can message you.

The bot reports engine status; it does not start/stop VPN engines. Existing panel login/session duration and VPN/Node code are retained from the 11:58 source file.
