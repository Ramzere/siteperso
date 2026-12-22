# siteperso

Ma page d'accueil : liens par espace (Perso, Leroy Automation, CESI), favoris, recherche, météo du jour et agenda.

## Ajouter ou modifier un lien

Tout est dans `liens.js` : une ligne par lien.

```js
{ nom: "YouTube", url: "https://www.youtube.com/", icone: "fa-brands fa-youtube", couleur: "#e0201b" },
```

L'icône est une classe [Font Awesome gratuite](https://fontawesome.com/search?o=r&m=free). La couleur est facultative.

## Fichiers

- `liens.js` : les liens, les favoris de départ et le lieu de la météo
- `index.html`, `styles.css`, `app.js` : la page
- `LEROY_AUTOMATION.html`, `CESI.html` : anciennes adresses, redirigées vers l'accueil

Ne jamais mettre de mot de passe dans ce dépôt.
