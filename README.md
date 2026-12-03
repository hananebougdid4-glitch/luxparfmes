# LUXE PARFUM

A responsive luxury-perfumery storefront built with React, TypeScript, Vite, Three.js and React Three Fiber. The site includes French, Arabic (RTL) and English UI, an interactive 3D bottle, a sample fragrance catalog, AI assistant endpoints, and an order form.

## Requirements

- Node.js 20 or newer
- npm

## Run locally

```bash
npm install
Copy-Item .env.example .env
npm run dev
```

Open the Vite URL printed in the terminal (normally `http://localhost:5173`). The Express API runs on port 3001 and is proxied by Vite.

## Optional integrations

Copy `.env.example` to `.env` and configure values on the server only:

- `AI_API_KEY`, `AI_API_URL`, `AI_MODEL`: OpenAI-compatible chat-completions provider. With no key, LUXE AI clearly runs in demo mode.
- `ORDER_WEBHOOK_URL`: server-side endpoint that receives validated order JSON. With no webhook, the API acknowledges a demo request and logs only redacted contact details.
- `VITE_BUSINESS_ADDRESS`: public business address displayed beside the map. This value is bundled into the site, so use only a public address.

Never commit `.env` or expose provider credentials in client-side code. The catalog, testimonials, and location in this starter are illustrative; replace them with verified business information before accepting real customers. Reviews in particular are explicitly identified as demo content.

## Production build

```bash
npm run build
npm start
```

`npm start` starts the API. Serve the generated `dist/` folder through a static host or configure your production web server to serve it and forward `/api` requests to the Express process. Add HTTPS, a real order-management provider, privacy/terms pages, and operational monitoring before production use.
