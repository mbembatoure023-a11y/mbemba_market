M'BEMBA MARKET — VERSION DE BASE

Ce dossier est un nouveau projet Next.js indépendant. Il ne remplace pas votre projet Bolt actuel.

CONTENU ACTUEL
- Page d'accueil responsive en français
- Slogan et 6 catégories validées
- Produits de démonstration (pas de vraies annonces)
- Panier de démonstration (pas encore enregistré en base)
- Fenêtre d'inscription/connexion Supabase (si les variables sont configurées)
- Présentation du modèle commerçant et de la commission de 5 %

IMPORTANT : CE QUI N'EST PAS ENCORE ACTIVÉ
- Les tables Supabase ne sont pas encore reliées aux écrans produits/commandes.
- Les demandes commerçants et validations administrateur sont à connecter.
- Les commandes, calculs comptables et versements réels nécessitent des fonctions serveur et des tests de sécurité.
- Wave et Orange Money nécessitent un prestataire de paiement, un compte marchand et des identifiants officiels. Aucun paiement réel n'est activé.
- Les textes et produits de la page sont des exemples.

CONFIGURATION SUPABASE
1. Copier .env.local.example vers .env.local
2. Renseigner NEXT_PUBLIC_SUPABASE_URL et NEXT_PUBLIC_SUPABASE_ANON_KEY avec les valeurs du projet Supabase.
3. Ne jamais mettre la clé secret/service_role dans le navigateur ni la partager dans un chat.

DÉMARRAGE (si Node.js est disponible)
- npm install
- npm run dev

Pour continuer dans Bolt/StackBlitz, importer ce dossier comme un NOUVEAU projet si la plateforme le permet. Ne pas écraser le projet Next.js Starter existant.
