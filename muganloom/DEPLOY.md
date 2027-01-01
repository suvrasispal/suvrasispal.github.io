# Putting muganloom.com online

The site is a Node.js app with its own small database. It needs a host that runs Node.js or Docker
**and keeps files on disk**. Plain file hosting, such as basic shared hosting, GitHub Pages or Netlify's static sites,
can show the pages but not run accounts, saved items or the bag.

## Before customers can use it

- [ ] Replace the sample products, prices, sizes and stock in `data/products.ts`, and their pictures in `public/images/products`.
- [ ] Remove the "Our collections are a sample" line in `src/App.tsx`.
- [ ] Have a fluent Assamese reader check the Assamese words and the stories in `content/collections.ts`.
- [ ] Add a privacy policy. The site stores names, email addresses and passwords (hashed). Ask a lawyer what your country requires.
- [ ] Checkout, payment, password reset and email confirmation are not built yet.

To show the information pages first, you can go online with the sample notice in place.

## Option A: your own server, with Docker

Any Linux server with Docker works. 1 GB of memory is enough.

1. At the company where you bought muganloom.com, add two DNS records that point to the server's IP address:
   an `A` record for `@`, and an `A` record for `www`.
2. Open ports 80 and 443 on the server.
3. Copy this folder to the server, and run this inside it:

   ```
   docker compose up -d --build
   ```

4. Open https://muganloom.com. The secure certificate is set up for you, and can take a minute the first time.

For another domain, create a file named `.env` containing `DOMAIN=example.com` first.

**Update the site:** copy the new files over, then run the same command again. Accounts and bags are kept.

**Back up the database** (do this daily once you have customers):

```
docker compose exec shop node -e 'new (require("node:sqlite").DatabaseSync)("/data/shop.db").exec("VACUUM INTO \x27/data/backup.db\x27")'
docker compose cp shop:/data/backup.db ./backup-$(date +%F).db
docker compose exec shop rm /data/backup.db
```

## Option B: a Node.js hosting service

On a service that runs Node.js apps and offers a persistent disk:

| Setting | Value |
| --- | --- |
| Node version | 22.13 or newer |
| Build command | `npm ci --include=dev && npm run build` |
| Start command | `npm start` |
| Health check path | `/healthz` |
| Persistent disk | mounted at `/data` |

| Environment variable | Value |
| --- | --- |
| `APP_ORIGIN` | `https://muganloom.com` |
| `DATABASE_PATH` | `/data/shop.db` |
| `TRUST_PROXY` | `1` |

Then connect the domain in the service's settings. Without the persistent disk, every update would erase customer accounts.

## Check it after going live

- `https://muganloom.com/healthz` shows `ok`.
- You can create an account, save a piece, sign out, and sign in again.
- `https://muganloom.com/sitemap.xml` lists your pages. Submit that address in Google Search Console.
- Share the home page in a message app. The card shows the seal and a picture.

**If sign-in says "This request came from another site",** `APP_ORIGIN` doesn't match the address in the browser.
It must be exact, including `https://` and without `www`.

## Limits to know about

Run one copy of the app. SQLite and the sign-in limits live on that one server, which suits a shop this size.
To run several copies later, move to a database such as Postgres through `server/repositories.ts`.
