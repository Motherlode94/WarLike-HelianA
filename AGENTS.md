# Règles du dépôt — WarLike HelianA

## Ce dépôt

Une application éducative autonome pour apprendre ensemble à lire, écrire, communiquer et mieux se comprendre. Elle est pensée notamment pour les enfants ayant une trisomie 21 et pour leurs parents, proches, enseignants et accompagnants. Site statique ; tout reste dans le navigateur.

## Avant de proposer un changement

```sh
node --test tests/*.test.mjs
```

## Interdit ici

- Réduire une personne à son diagnostic, dans un texte, un nom de variable visible ou un message. Pas de vocabulaire médical ou de promesse de résultat : l'application accompagne, elle ne soigne ni n'évalue.
- Dégrader l'accessibilité : lecture vocale, navigation sans interruption, contrastes, taille des cibles, parcours au clavier. Les tests d'accessibilité ne se contournent pas.
- Faire sortir du navigateur quoi que ce soit sur l'enfant ou sa famille : pas de compte, de suivi, de mesure d'audience ni d'appel à un autre site (WL-LOCAL-001). La politique est `connect-src 'self'`.
- Minuter, pénaliser ou classer l'enfant ; un message d'erreur qui décourage. Une réponse fausse se reprend, elle ne se sanctionne pas.
- Effacer la progression ou les réglages enregistrés (WL-DATA-001).
- Ajouter une image, une voix ou un texte sans en avoir les droits, ou du contenu qui ne convient pas à un enfant (WL-REPO-004).
- Un script ou un style écrit dans une page, un `onclick="…"` ou une ressource d'un autre site : la politique est `script-src 'self'`, `style-src 'self'` (WL-WEB-004).

## Autorisations

- Travail sur branche dédiée ; cinq pull requests ouvertes au plus (WL-PR-005).
- Ouvrir une PR, fusionner, modifier `main`, déployer ou toucher à Cloudflare : autorisation explicite du propriétaire (WL-PR-006).

## Règles communes

Ce dépôt suit la bible de production WarLike (dépôt `WarLike-Bible-`). Quand les capacités changent, le README et la version changent dans la même PR (WL-WORK-004).
