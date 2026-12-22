# Casse pas les courses

Application web statique de Franck, avec Gab et Lili.

Adresse publique visée : https://cassepaslescourses.nomadlytravel.com/

## Publication

Le workflow `.github/workflows/deploy-pages.yml` assemble le site puis le publie sur GitHub Pages à chaque envoi sur la branche `main`.

Les images WebP sont stockées en base64 dans `assets-b64/` car l'outil de publication utilisé n'accepte que des fichiers texte. Le workflow les décode dans `_site/assets/` avant publication : le site publié contient bien les vraies images, sous `assets/`.

Le fichier `CNAME` contient le domaine personnalisé `cassepaslescourses.nomadlytravel.com`.

## DNS à créer chez OVH

- Type : `CNAME`
- Sous-domaine : `cassepaslescourses`
- Cible : `nomadlyportugal-bot.github.io`

## Compte parent

Inscription et connexion via Supabase, avec la clé publishable côté client uniquement. Aucune clé secrète dans ce dépôt.
