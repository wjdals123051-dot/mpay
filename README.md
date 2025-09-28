
# W PAY — Monorepo

Two Next.js 14 apps:
- `apps/web`: Main consumer site (Register, Buy, Wallet, Staking, Mining, Fees, Contact)
- `apps/admin`: Standalone Admin Console

## Quick start (each app runs independently)
```bash
cd apps/web
npm i
npm run dev
# open http://localhost:3000

# in another terminal
cd ../admin
npm i
npm run dev
# open http://localhost:3000 (admin runs on its own port)
```

This is a UI demo only (no backend). Hook up APIs per the backend spec.


---

## v2: Minimal backend wired (web)
- JSON file DB at `apps/web/server/db.json`
- API endpoints under `apps/web/app/api/*`
- Frontend wired to:
  - Register → creates user & logs in (cookie session)
  - Wallet → Issue Wallet calls API
  - Buy (Bank) → Confirm Bank Order creates order and shows reference code

### Simulate webhook & settlement
1) After creating a bank order, note the `reference` from the alert.
2) Mark as paid:
   ```bash
   curl -X POST http://localhost:3000/api/webhooks/bank \
     -H 'content-type: application/json' \
     -d '{"reference":"REFXXXX"}'
   ```
3) Settle & credit BTC (from browser session):
   ```bash
   curl -X POST http://localhost:3000/api/orders/settle \
     -H 'content-type: application/json' \
     -d '{"orderId":"<order-id>"}' \
     --cookie 'session=<copy session cookie from browser devtools>'
   ```

### Reward subscription & payouts
```bash
# Start subscription for logged-in user (weekly 0.001 BTC estimate)
curl -X POST http://localhost:3000/api/subscriptions/start \
  -H 'content-type: application/json' \
  -d '{"weeklyBtc":0.001}' --cookie 'session=<cookie>'
# Run due payouts (credits wallet if due)
curl -X POST http://localhost:3000/api/payouts/run
```

> Security note: Passwords are stored in plain text **for demo only**. Replace with proper hashing + auth before production.


---

## Deployment guide (quick)
### 1) Prepare environment
- Create `.env.local` in `apps/web` copying from `.env.example` and set a strong `SESSION_SECRET`.
- Optionally set `BTC_RATE_KRW`.

### 2) Deploy (Vercel example)
- Framework preset: **Next.js**
- Root directory: `apps/web`
- Install command: `npm i`
- Build command: `npm run build`
- Output: `.next`
- Env vars: `SESSION_SECRET`, `BTC_RATE_KRW`

### 3) Start locally (security improved)
```bash
cd apps/web
cp .env.example .env.local
npm i
npm run dev
```

### Notes
- Passwords now hashed with **bcryptjs**.
- Session cookie is **httpOnly** and **secure in production**.
- Still uses a file-based JSON database for demo. Swap to Postgres/Prisma before production.
