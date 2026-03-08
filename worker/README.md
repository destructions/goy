# Proxy Webhook - Cloudflare Worker

Ce Worker reçoit les données du site et les envoie au webhook Discord.  
**Le webhook n’apparaît jamais dans le Network du navigateur** (il est stocké côté Cloudflare).

## Déploiement

1. **Installe Wrangler** (CLI Cloudflare) :
   ```bash
   npm install -g wrangler
   ```

2. **Connecte-toi à Cloudflare** :
   ```bash
   wrangler login
   ```

3. **Place-toi dans le dossier** :
   ```bash
   cd worker
   ```

4. **Déploie le Worker** :
   ```bash
   wrangler deploy
   ```
   Tu obtiendras une URL du type :  
   `https://giveaway-webhook-proxy.TON_SUBDOMAIN.workers.dev`

5. **Configure le webhook Discord** (secret) :
   ```bash
   wrangler secret put WEBHOOK_URL
   ```
   Colle ton URL de webhook Discord quand demandé.

6. **Mets à jour `script.js`** à la racine du projet :
   - Ouvre `script.js`
   - Remplace `API_BASE` par l’URL de ton Worker (ex. `https://giveaway-webhook-proxy.mon-compte.workers.dev`)

7. **Redéploie ton site sur Vercel.**
