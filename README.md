# Idriss Immo

Annonces immobilières vérifiées en Algérie. Français et arabe, installable sur iPhone, publication réservée à l'administrateur.

- `web/index.html` : application visiteur (accueil, recherche, fiche avec vidéo et WhatsApp, à propos)
- `web/admin.html` : espace administrateur (connexion, ajout et modification des annonces, photos, vidéo)
- `web/config.js` : vos 3 réglages (URL Supabase, clé anon, numéro WhatsApp)
- `supabase/schema.sql` : base de données **vide**, avec les règles d'accès

Aucune étape de compilation : ce sont des fichiers statiques.

## Mise en ligne en 4 étapes (environ 30 minutes)

### 1. Créer la base de données (Supabase, gratuit au départ)
1. Créez un compte sur https://supabase.com puis **New project** (choisissez la région la plus proche, par exemple Paris).
2. Ouvrez **SQL Editor > New query**, collez le contenu de `supabase/schema.sql` et cliquez **Run**. Les tables et le stockage sont créés, vides.
3. **Authentication > Providers > Email** : désactivez les inscriptions publiques (« Allow new users to sign up »).
4. **Authentication > Users > Add user** : créez votre compte (email + mot de passe, cochez « Auto confirm user »).
5. Dans le SQL Editor, exécutez (avec votre email) :
   `insert into public.admins (user_id) select id from auth.users where email = 'VOTRE_EMAIL';`

### 2. Renseigner `web/config.js`
- `SUPABASE_URL` et `SUPABASE_ANON_KEY` : **Project Settings > API** (clé **anon public**).
- `WHATSAPP` : votre numéro au format international sans `+` (par exemple `213555123456`).
- N'ajoutez **jamais** la clé `service_role` dans ce dépôt (il est public).

### 3. Publier le site (au choix, gratuit)
- **Cloudflare Pages, Netlify ou Vercel** : importez ce dépôt GitHub, commande de build vide, dossier de publication `web`.
- Ou **GitHub Pages** (Settings > Pages) en publiant le dossier `web`.
Chaque `git push` met le site à jour automatiquement.
Si Cloudflare crée un projet « Workers » plutôt que « Pages », le fichier `wrangler.jsonc` à la racine lui indique de servir le dossier `web`.

### 4. Remplir la base
Ouvrez `https://votre-site/admin.html`, connectez-vous, puis **Ajouter une annonce**.
Une annonce n'est visible du public que si son statut est **En ligne**. Le badge « Vérifié » apparaît quand les 3 contrôles sont cochés.

## Sur iPhone
Ouvrez le site dans Safari > **Partager > Sur l'écran d'accueil** : il s'ouvre comme une application.
Pour l'App Store, l'étape suivante est d'emballer ce site avec Capacitor (compte développeur Apple requis).

## Modifier l'application avec Claude
Demandez les changements à Claude Code dans ce dépôt, testez, puis `git push`. Le site se met à jour.

## Reste à faire avant l'App Store
- Relire et compléter `web/privacy.html` (adresse e-mail de contact).
- Remplacer l'icône `web/icon.svg` / `web/icon-180.png` par votre logo.
- Prévoir un nom de domaine et des sauvegardes régulières de la base (Supabase > Database > Backups).

## Structure du site

- `web/index.html`, `app.css`, `app.js` : le site public (liste, carte d'Alger, fiche, favoris, visite 360°). Il lit uniquement les annonces « En ligne » dans Supabase.
- `web/geo.js` : contours des communes d'Alger (données geoBoundaries ADM3, simplifiées). Les clés (`hydra`, `el-biar`…) sont celles enregistrées dans la colonne `commune`.
- `web/admin.html` : l'espace administrateur (annonces, photos, visites 360°, vidéo).
- `web/shared.js`, `config.js`, `style.css` : outils communs et réglages (la clé « anon » est publique par conception ; ne mettez jamais la clé `service_role` dans ce dépôt).

Visite 360° : dans l'admin, ajoutez des photos panoramiques (format 2:1) avec un nom par pièce. Le bouton « Visite 360° » n'apparaît que si une annonce en a.
