# Reza Panel — Telegram Mini App + Bot

This version adds Telegram Mini App support and a Telegram bot webhook to the existing Express panel. The existing Reza Panel password login is intentionally preserved; Telegram verification does not bypass the password.

## 1) Requirements

- Node.js 18 or newer.
- A Telegram bot created with `@BotFather` (`/newbot`).
- A public domain with a valid HTTPS certificate. For production Mini Apps, use HTTPS with a trusted certificate. A self-signed certificate is not suitable.
- Telegram webhook must be reachable on port **443, 80, 88, or 8443**. The current public app port `14892` is not a supported Telegram webhook port. Put a reverse proxy such as Caddy/Nginx on 443 in front of the panel.

## 2) Configure environment variables

Copy `.env.example` to `.env` (or add these variables in your hosting provider's Secrets/Environment panel):

- `TELEGRAM_BOT_TOKEN`: token from BotFather.
- `TELEGRAM_WEBHOOK_SECRET`: random value (1–256 chars, letters/numbers/underscore/hyphen).
- `TELEGRAM_WEBHOOK_URL`: `https://YOUR_DOMAIN/telegram/webhook` (must use port 443 externally).
- `TELEGRAM_MINI_APP_URL`: `https://YOUR_DOMAIN/reza` (panel route is `/reza`).
- `TELEGRAM_ADMIN_IDS`: optional comma-separated Telegram numeric IDs that receive successful-login alerts and can use admin commands.

Do not commit `.env` or share your bot token. If the token has been exposed, regenerate it with BotFather.

## 3) Install and run

```bash
npm install
npm start
```

To configure the Telegram webhook, menu button, and bot commands, run once after setting environment variables:

```bash
npm run telegram:setup
```

The setup script uses the same environment variables and calls Telegram's Bot API. You can also configure the Mini App menu button manually with BotFather `/setmenubutton`.

## 4) Configure Caddy reverse proxy (recommended)

Point a DNS A record such as `panel.example.com` to the VPS public IP, then expose ports 80 and 443 and use this Caddyfile. This example assumes the existing panel listener speaks HTTPS on localhost port 14892 with a local/self-signed certificate:

```caddy
panel.example.com {
    reverse_proxy https://127.0.0.1:14892 {
        transport http {
            tls_insecure_skip_verify
        }
    }
}
```

Caddy obtains and serves a publicly trusted certificate for the domain. The `tls_insecure_skip_verify` option applies only to the private upstream hop from Caddy to the panel; browser/Telegram connections to Caddy still receive Caddy's valid certificate. Keep port 14892 firewalled from the public internet if Caddy is the only intended entry point, but verify VPN client traffic requirements before changing firewall rules because the panel also multiplexes VPN protocols on that port.

If the app listener on 14892 is plain HTTP rather than TLS, use `reverse_proxy 127.0.0.1:14892` instead.

## 5) Bot usage

- `/start` or `/panel`: sends an inline button that opens the Mini App.
- Menu button: opens the Mini App from the bot chat.
- `/id`: prints the Telegram chat ID so you can add it to `TELEGRAM_ADMIN_IDS`.
- `/status`: shows Xray/sing-box/Argo process status (admin only).
- `/traffic`: reports today/month/all-time traffic and active connections (admin only).
- `/traffic_reset`: resets the traffic counters only after the explicit `/traffic_reset CONFIRM` confirmation (admin only).
- Successful password logins and first-time password setup send an alert to every ID in `TELEGRAM_ADMIN_IDS`, including timestamp, source IP (best effort), and browser user-agent. Passwords and session tokens are never sent.

Users still enter the existing Reza Panel password. The bot does not expose a command to read or change the panel password. Mini App `initData` is sent to `/telegram/auth` and verified server-side with the bot token; it is not treated as a replacement for the panel password.

## 6) Admin setup

1. Start a private chat with your bot and send `/id`.
2. Copy the numeric chat ID returned by the bot.
3. Put it in `TELEGRAM_ADMIN_IDS` on the server. Multiple IDs can be comma-separated.
4. Restart the app. Send `/status` or `/traffic` to verify admin access.

Only IDs explicitly listed in `TELEGRAM_ADMIN_IDS` receive login alerts and can run admin commands. Do not put a public group ID here unless you intentionally want login metadata disclosed to that group.

## 7) BotFather

1. Open `@BotFather` and create the bot with `/newbot`.
2. Add the token to your environment variables.
3. Run `npm run telegram:setup`.
4. Optionally use BotFather `/mybots` → select bot → Bot Settings → Configure Mini App → Enable Mini App, and set the same Mini App URL as the Main Mini App.

## 8) Security

- Keep `TELEGRAM_BOT_TOKEN` and `TELEGRAM_WEBHOOK_SECRET` server-side only. Login notifications contain IP and browser metadata, so keep `TELEGRAM_ADMIN_IDS` limited to trusted private chats.
- Do not use `initDataUnsafe` for authentication. This integration verifies raw `Telegram.WebApp.initData` on the server.
- Do not enable Telegram auto-login unless you deliberately design and audit a separate account-linking policy.
- Rotate the bot token if it is ever disclosed.
