# Binance Relay Worker

This is a Cloudflare Worker that relays requests to the Binance API, avoiding
Google Apps Script IP blocks.

## Setup

1. Fork or import this repo into your GitHub account.
2. In Cloudflare dashboard → Workers & Pages → "Import repository".
3. Select this repo.
4. Deploy.

## Security (Optional)

- Add a Worker secret `RELAY_SECRET` in Cloudflare dashboard.
- Then pass `x-api-key: <your-secret>` in every request header.
