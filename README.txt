LE BISCAYEN — VERSION DE DÉMARRAGE CONNECTÉE

Cette archive est un projet source React/Vite, pas une application Android installable.
Elle contient une connexion administrateur, une première gestion des adhérents et la création de concours.
Le tirage équilibré, la saisie des scores, les classements, l'espace public en lecture seule, les archives et le logo officiel ne sont pas encore développés.

CONFIGURATION
1. Sur un ordinateur, décompresser l'archive.
2. Copier .env.example en .env.
3. Renseigner VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY avec l'URL du projet et la clé Publishable.
4. Installer Node.js, puis lancer : npm install
5. Lancer en local : npm run dev
6. Pour construire le site : npm run build (dossier dist à publier sur un hébergeur compatible).

SÉCURITÉ
Le SQL fourni donne les droits de gestion à tout utilisateur authentifié. En conséquence, désactivez les inscriptions publiques et ne créez qu'un compte administrateur. Ne partagez jamais de clé secret/service_role.
La partie publique en lecture seule devra être ajoutée avec des règles dédiées avant d'ouvrir l'application aux adhérents.
