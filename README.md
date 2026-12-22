# Foamline

Booking and shop management for auto detailers. One server runs many shops. Each shop gets its own login, prices and booking link.

## Run it

Needs Node 22.13 or newer. There is nothing to install.

    node server.js

Open http://localhost:3000 for the homepage. Create a shop at `/signup`, log in at `/login`. The sample shop is at `/demo`. Customers book at `/b/your-shop-name`.

## Put it online

Use a host that runs Node and keeps a disk between deploys (Render, Railway, Fly.io or a small VPS). Start command: `node server.js`. Set:

| Setting | Value |
|---|---|
| `DB_FILE` | A path on the persistent disk, such as `/data/app.db` |
| `TRUST_PROXY` | `1` when the host puts HTTPS in front of the app. Leave it out otherwise |
| `PORT` | Most hosts set this for you |

Without a persistent disk, every deploy erases all shops. Run one copy of the server only. Back up `app.db` every day.

## Approving shops

Set `ADMIN_EMAIL` on the host to your own login email (separate several with commas). That account sees a **Shops** tab under Setup, where you approve new shops, turn off a booking link, or pause an account. New shops can sign up and set up, but customers cannot book them until you approve them.

## Manage accounts

    node server.js reset EMAIL NEWPASSWORD
    node server.js pause EMAIL
    node server.js resume EMAIL

`pause` turns off a shop's login and booking link, for example when they stop paying.

## Files

- `server.js`: accounts, database, API
- `public/home.html`, `home.css`, `home.js`: the homepage people see before they log in
- `public/core.js`: pricing and scheduling rules, used by the server and the browser
- `public/book.js`: the customer side
- `public/desk.js`: the shop side
- `public/car.js`: the 3D studio, dirt, foam and water effects
- `public/bodies.js`: the sedan, SUV, truck and van shapes

## Not built yet

- Automatic texts and email. Messages open in the detailer's own texting app.
- Card payments in the app. Shops paste their own payment link and mark deposits paid.
- Charging shops a subscription.
- Password reset by email. Use the `reset` command.
- Terms of service and a privacy policy. You need both before you take real customers.

## Credits

3D coupe and wheels: "Car Concept" by Eric Chadwick, (c) 2024 Darmstadt Graphics Group GmbH, licensed under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Simplified, with textures and plate removed. Keep the credit in Setup. three.js: MIT. Archivo: SIL Open Font License.

Shop pictures are stored in the same database file, so one backup covers everything.

## Google Ads booking tracking

Each shop can paste its Google Ads conversion code (the `send_to` value, like `AW-123456789/AbC-dEf`) in Setup, Brand and link. The booking page then loads the Google tag and counts every finished booking with its price. You can also fill codes in at startup with `ADS_TAGS=slug=AW-.../label;other-slug=AW-.../label`; it only fills a shop whose code is empty.
