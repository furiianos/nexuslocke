# NexusLocke — préparation cloud

Ce kit prépare la couche Supabase sans modifier `App.jsx` et sans toucher à Netlify.

## 1. Installer le SDK

À la racine du projet :

```bash
npm install @supabase/supabase-js
```

## 2. Créer le projet Supabase

1. Crée un projet sur https://supabase.com/.
2. Dans **Project Settings > API**, récupère l'URL du projet et la clé publishable (ou anon).
3. Copie `.env.example` vers `.env.local`.
4. Renseigne `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY`.
5. Ne mets JAMAIS la clé `service_role` dans le navigateur, dans Git ou dans Netlify.

## 3. Créer les tables

Dans Supabase > SQL Editor, exécute `supabase/schema.sql`.

Le schéma fournit :
- profils publics et statistiques ;
- roster et inventaire ;
- historique des runs ;
- présence des joueurs ;
- défis Rival ;
- vue `public_leaderboard` ;
- RPC transactionnelle `use_neeko_tail`.

La fonction Queue de Neeko vérifie côté serveur que le joueur est connecté, possède l'objet, que le champion est bien dans le roster adverse et qu'il ne le possède pas déjà. La consommation et l'ajout du champion sont faits dans la même transaction.

## 4. Authentification Google

Dans Supabase > Authentication > Providers, active Google et configure les identifiants OAuth Google. Ajoute les URL locales et l'URL Netlify dans **Authentication > URL Configuration > Redirect URLs**.

## 5. Fichiers JS

- `src/lib/supabase.js` : client Supabase.
- `src/lib/cloudApi.js` : premières fonctions d'auth, classements, roster, présence et Queue de Neeko.

Exemple :

```js
import { signInWithEmail, getPublicLeaderboard } from './lib/cloudApi';

const { data, error } = await signInWithEmail({
  email: 'joueur@example.com',
  password: 'mot-de-passe',
});

if (error) throw error;

const { data: leaderboard, error: leaderboardError } =
  await getPublicLeaderboard('total_runs');
if (leaderboardError) throw leaderboardError;
```

## 6. Ce qui reste à raccorder à l'application

Ce kit est une fondation, pas encore une migration complète de l'interface :
- remplacer le sélecteur de profils locaux par la session Supabase ;
- charger et sauvegarder les runs et rosters via Supabase ;
- mettre à jour les statistiques après chaque run terminé ;
- remplacer la liste locale des joueurs présents par `player_presence` + Realtime ;
- raccorder la création/réponse aux défis Rival ;
- remplacer l'ancien handler Queue de Neeko par `useNeekoTail`.

Ces changements doivent être faits dans `App.jsx` en respectant les noms et la structure exacte de ses états et handlers. Le code actuel de l'application n'est volontairement pas écrasé par ce kit.

## 7. Validation sans consommer de déploiement Netlify

Dans une copie locale du projet :
1. Installer les dépendances (`npm install`).
2. Ajouter le SDK (`npm install @supabase/supabase-js`).
3. Ajouter les fichiers du kit.
4. Lancer `npm run build`.
5. Tester en local avec `npm run dev`.

Aucun déploiement Netlify n'est nécessaire pendant cette préparation.
