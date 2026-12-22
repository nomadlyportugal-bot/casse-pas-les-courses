# Casse pas les courses

Application web statique de Franck, avec Gab et Lili.

Adresse publique visée : https://cassepaslescourses.nomadlytravel.com/
Adresse temporaire GitHub Pages : https://nomadlyportugal-bot.github.io/casse-pas-les-courses/

## Publication

Les images WebP sont stockées en base64 dans `assets-b64/` car l'outil de publication utilisé n'accepte que des fichiers texte.

Deux façons de publier sur GitHub Pages, au choix :

1. **Depuis la branche** : Settings → Pages → Source : « Deploy from a branch », branche `main`, dossier `/ (root)`. Le chargeur intégré à `index.html` décode alors les images base64 dès le premier chargement, sans service worker (`sw.js` ne sert qu'à retirer l'ancien).
2. **Avec le workflow** : créer le fichier `.github/workflows/deploy-pages.yml` (contenu fourni par Muse, l'intégration Muse n'a pas la permission GitHub « workflows » pour le pousser elle-même). Le workflow assemble le site, décode les images dans `_site/assets/` et publie sur GitHub Pages à chaque envoi sur `main`.

Le fichier `CNAME` contient le domaine personnalisé `cassepaslescourses.nomadlytravel.com`.

## DNS à créer chez OVH

- Type : `CNAME`
- Sous-domaine : `cassepaslescourses`
- Cible : `nomadlyportugal-bot.github.io`

## Compte parent

Inscription et connexion via Supabase, avec la clé publishable côté client uniquement. Aucune clé secrète dans ce dépôt.
