SkullMC website + server link

FOLDERS
- index.html, logo.png, vercel.json : the website. Upload to Vercel / Netlify / GitHub Pages.
- link-server/  : small Node.js API (no packages needed). Needs a host that runs Node 18+ (VPS, Railway, Render...).
- link-plugin/  : Paper plugin source (/link command). Build with: mvn package  (Java 17)

HOW LOGIN WORKS ON THE SITE
- Premium name  : site checks the name. If it is a real premium account, that player's skin head shows.
- Cracked name  : Steve head. If the link server is ON, the player must verify (below).
- Bedrock Yes   : name gets a dot (.), no verification step.

TURN ON SERVER VERIFICATION (for cracked players)
1. Start the API:   SECRET=a-long-random-secret ORIGIN=https://your-site.com node link-server/server.js
2. Build the plugin from link-plugin/, put the jar in your server plugins/ folder, start once,
   then edit plugins/SkullLink/config.yml: set api (your API URL) and the same secret. Restart.
3. In index.html find   const LINK={api:""   and put your API URL inside the quotes.
   (all:true would also verify premium players.)
Then a cracked player logs in on the site, sees "/link 123456", joins play.ardentmc.fun, types it, and the site logs them in as server verified.
Staff can check a name any time:  GET /link/is-verified?name=NAME  with header  x-secret: your secret.

IMPORTANT
- The plugin was NOT compiled or tested here. The API and the website flow were tested.
- The page only shows who is verified. Real enforcement is staff checking before delivering items.
- On a cracked (offline-mode) server anyone can join with any name. Use a login plugin such as AuthMe so names are protected by passwords.
- Skin heads and the premium check need the site to be hosted online (they call playerdb.co and mc-heads.net).

EDIT: DATA (prices/perks), SALE (banner), LB (leaderboard), DISCORD and IP (top of the script).

VERIFICATION SCREEN
- The "Performing security verification" page shows once per visit (per browser session), then the site opens.
- It is a branded loading screen with a basic automation check. It is NOT real bot protection.
- For real protection use Cloudflare (free): add your domain to Cloudflare, then Security > Settings > turn on a Managed Challenge. Cloudflare then shows its own page before your site.

NEW FEATURES (index.html)
- Currency : prices auto-show in the visitor's country currency (21 currencies), changeable at the top. Rates are fixed estimates: edit RATES in the script. Base prices are in INR.
- Language : English / Hindi / Urdu switch (main labels). Urdu is right-to-left. Auto-selected from the browser language.
- Bundles  : new store tab. Edit under DATA > bundles.
- Gift     : cart has "This is a gift" with a friend's username. It is added to the order message.
- Coupons  : edit COUPONS (code: percent off) in the script.
- Vote     : edit the VOTE list (add the real vote site links in "u").
- Rules    : edit the rules list in the HTML. Staff roles are in ROLES. Add real staff names in the staffnames line.
- Auto country uses api.country.is when hosted, then falls back to the browser region and timezone.

PAYMENT FLOW
- Add to cart -> a Payment bar appears at the bottom (also inside the cart).
- Payment opens the "Review your order" page: items, total, order ID and the order text with a Copy order button.
- The Payment button there copies the order and opens the Discord ticket channel. The player creates a ticket, pastes the order, staff confirm payment and deliver the items.
- Ticket channel link: TICKET in the script. Main Discord link: DISCORD.
