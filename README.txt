REZA PANEL - NODE.JS EDITION (FALIX)

This package is based on the uploaded BlueKnightPanel Node.js project. It does not use Cloudflare Workers or KV.
The VPN engine integration is retained from that project: sing-box and Xray-core are downloaded into the writable data folder and launched as child processes. The app creates its TCP multiplexer and routes supported proxy protocols and the web panel through the public SERVER_PORT.

FALIX INSTALL
1) Create/select an Application server with the Node.js application (not a Minecraft game server).
2) Upload and extract this ZIP into /home/container so index.js and package.json are directly in that folder.
3) In Falix, select Node.js 18+ (Node 24 default is fine).
4) Set these environment variables in Settings > Environment if needed:
   PANEL_PATH=reza
   DOMAIN=your-public-hostname
   PANEL_PASSWORD=your-strong-panel-password   (optional; first visit can create a password)
   BK_DATA_DIR=/home/container/reza-data
   
5) Start the server. Falix supplies SERVER_PORT; the app reads it automatically and binds to 0.0.0.0.
6) Open: http(s)://YOUR-FALIX-ADDRESS/reza
   The exact scheme/port depends on the public address shown in Falix Network.

IMPORTANT
- This app needs an Application server running Node.js. A normal Minecraft game server is not the correct server type.
- Falix app hosting documents one public application port. This project multiplexes its panel and proxy traffic on that one TCP port; whether every VPN protocol works depends on Falix's network rules and whether raw TCP/TLS traffic reaches the application without an HTTP-only proxy.
- The first launch may download sing-box and Xray binaries. Allow outbound downloads and enough disk/RAM. Free Falix app servers have limited resources; the engines may exceed the free plan's 512 MB RAM / 2 GB disk depending on enabled protocols.
- Generated config links are not proof of a working VPN connection. Test from an external client after deployment.
- Keep the data folder. It contains panel password/session data, UUID, generated state, certificates, and engine binaries/configs.
- Do not share PANEL_PASSWORD or subscription tokens.
