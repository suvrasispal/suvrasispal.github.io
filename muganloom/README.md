# Muga & Loom

A guide to the silks of Assam, with a shop inside it. This stage covers every guide page,
product categories with filters, product pages, email accounts, saved items and the bag. Checkout, payments and orders are not built yet.

## Run it

You need [Node.js](https://nodejs.org) 22.13 or newer.

```
npm install
npm run dev
```

Open http://localhost:3000. The database file, `shop.db`, is created on the first run.
Delete it to start fresh. Node prints a warning that its SQLite module is experimental; that is expected.

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the shop and restarts as you edit |
| `npm test` | Runs the automated tests |
| `npm run build`, then `npm start` | Runs the production version |
| `npm run build:preview` | Makes `dist-preview`, a version with no server, for showing the design |

To put the site online, follow [DEPLOY.md](DEPLOY.md). Logo files are in `brand`.

Settings are listed in `.env.example`. In production, set `APP_ORIGIN` to your public `https://` address.
Sign-in fails if it does not match the address people use.

## Try each feature

1. **Guide:** open `/silks`, then `/silks/muga`, `/silks/pat`, `/silks/eri`, `/silks/oak-tasar` and `/silks/cotton`. Also `/making`, `/garments`, `/heritage`, `/buying-guide` and `/glossary`.
2. **Collections:** open `/collections`, then an occasion such as `/collections/bihu`, `/collections/bridal` or `/collections/naamghor`. Choose Mekhela Chador, Saree and other types along the top. Pages for one garment type are still at `/categories/sarees` and so on.
3. **Filters:** tick Muga and Bridal, and watch the address change. Reload, and they stay. Set your own price range with From and To.
4. **Accounts:** go to `/register`. Try an empty form, a short password, and an email that is already used. Then sign out and in again.
5. **Saving, signed out:** tap a heart. Sign in or create an account, and that piece is saved for you.
6. **Saving, signed in:** tap hearts, reload, then open `/saved` or `/account`.
7. **Bag:** add a piece while signed out, change the quantity and reload. Sign in, and it joins the bag in your account.

## How filters combine

Choices in one group widen the results (Muga or Pat). Choices in different groups narrow them
(Muga, and a dupatta, and bridal). Type (Mekhela Chador, Saree, Dupatta), material (Muga, Pat, Cotton) and occasion (Bihu, Bridal) are
separate groups, so Muga with Dupatta shows Muga dupattas.

## Where things are

```
content/                 Every word of the guide pages, as plain data
content/collections.ts   The occasions, their stories and pictures
data/products.ts         Sample catalogue. Replace this first.
shared/                  Types, filter rules and form checks, used by browser and server
server/app.ts            The API
server/pages.ts          Titles, descriptions and share cards for each page
server/repositories.ts   What the API needs from a database
server/sqlite.ts         The SQLite version of that
src/api/client.ts        What the screens need from a backend
src/api/http.ts          The version that calls the API
src/api/demo.ts          The version used by preview builds
src/state/shop.tsx       Who is signed in, saved items and the bag
src/pages, src/components
public/images/guide/     Pictures for the guide pages
public/images/products/  <slug>.webp and <slug>-detail.webp for each product
```

**To use your own products:** edit `data/products.ts` and add two pictures per product, named after its slug.
Restart to see the change. A product taken out of that file also leaves saved items and bags.

**To use another database or a shop platform:** write new classes that match `server/repositories.ts`
and pass them to `createApp`. The screens do not change.

## Security notes

- Passwords are hashed with scrypt and a separate salt for each account.
- The session is a random token in a cookie that page scripts can't read. The database holds only its hash. Sessions last 30 days.
- Sign-in tries are limited. Counts are kept in memory, so use a shared store if you run more than one server.
- Prices and stock limits come from the server. The browser sends only product ids and quantities.
- Not built yet, and needed before launch: email confirmation, password reset, and account deletion.
