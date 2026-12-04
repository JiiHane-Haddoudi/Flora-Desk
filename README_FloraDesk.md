# FloraDesk

**Application web de gestion d'inventaire pour une pépinière**

FloraDesk facilite la gestion quotidienne des plantes d'une pépinière.
L'application centralise les informations des plantes, aide à suivre les
quantités disponibles et permet de retrouver rapidement un produit.

 **Application en ligne :** 

------------------------------------------------------------------------

## 1. Présentation du projet

La gestion manuelle d'un inventaire peut entraîner des erreurs de
comptage, des ruptures de stock et une perte de temps. FloraDesk propose
une interface simple pour gérer les plantes et consulter les
informations importantes de l'inventaire.

### Objectifs

-   Centraliser les informations des plantes.
-   Faciliter l'ajout, la consultation, la modification et la
    suppression.
-   Rechercher une plante par son nom ou son nom scientifique.
-   Filtrer les plantes par catégorie.
-   Trier l'inventaire selon plusieurs critères.
-   Repérer les plantes dont le stock est critique.
-   Consulter les indicateurs de l'inventaire.

## 2. Fonctionnalités et utilisation

### Dashboard

Le Dashboard donne une vue générale de l'inventaire et permet de
consulter les indicateurs disponibles.

### Inventaire des plantes

Les plantes sont présentées sous forme de cartes. Les informations
gérées comprennent : - Nom commun et nom scientifique - Catégorie -
Exposition et besoin d'arrosage - Quantité en stock - Prix et image

### Ajouter une plante

1.  Ouvrir l'espace **Inventaire**.
2.  Cliquer sur le bouton d'ajout.
3.  Remplir les champs du formulaire.
4.  Vérifier les informations et valider.

### Modifier une plante

1.  Repérer la carte de la plante.
2.  Cliquer sur l'action de modification.
3.  Modifier les champs souhaités.
4.  Valider le formulaire.

### Supprimer une plante

1.  Repérer la plante concernée.
2.  Cliquer sur l'action de suppression.
3.  Confirmer si une confirmation est demandée.

### Recherche

Saisir le nom commun ou le nom scientifique dans le champ de recherche
pour retrouver une plante.

### Filtrage

Choisir une catégorie dans le filtre pour afficher uniquement les
plantes correspondantes.

### Tri multi-critères

  Critère             Ordres disponibles
  ------------------- ---------------------------
  Nom                 A-Z / Z-A
  Prix                Croissant / décroissant
  Quantité en stock   Croissante / décroissante

### Stock critique

Les plantes dont la quantité est inférieure ou égale au seuil défini
dans l'application (5 unités dans la logique actuelle) sont signalées
comme étant en **stock critique**. Cela aide à repérer les besoins de
réapprovisionnement.

### Espace météo

L'application comprend un espace dédié aux informations météorologiques
proposées par cette section.

## 3. Technologies utilisées

  Technologie    Utilisation
  -------------- ---------------------------------------------
  HTML5          Structure des pages et des formulaires
  Tailwind CSS   Mise en forme et responsive design
  JavaScript     Interactions et logique de l'application
  LocalStorage   Conservation des données dans le navigateur
  JSON           Conversion et manipulation des données

## 4. Méthodes JavaScript utilisées

  Méthode / API              Rôle
  -------------------------- -----------------------------------------------------
  `querySelector()`          Sélectionner un élément HTML
  `querySelectorAll()`       Sélectionner plusieurs éléments HTML
  `addEventListener()`       Réagir aux actions de l'utilisateur
  `forEach()`                Parcourir les plantes pour afficher les cartes
  `filter()`                 Filtrer les plantes selon une condition
  `find()`                   Retrouver une plante, notamment par son identifiant
  `map()`                    Construire un tableau mis à jour
  `sort()`                   Trier les plantes
  `JSON.stringify()`         Convertir les données en chaîne JSON
  `JSON.parse()`             Reconvertir une chaîne JSON en données JavaScript
  `localStorage.setItem()`   Enregistrer les données
  `localStorage.getItem()`   Récupérer les données

## 5. Stockage des données

FloraDesk utilise le **LocalStorage** du navigateur pour conserver les
données de l'inventaire. Les données des plantes sont stockées sous la
clé `dataLocal`.

À savoir : - Les données sont conservées dans le même navigateur et le
même profil utilisateur. - Elles ne sont pas automatiquement
synchronisées entre plusieurs appareils ou navigateurs. - Effacer les
données du site dans le navigateur peut supprimer l'inventaire
enregistré. - Une base de données distante serait nécessaire pour une
synchronisation multi-utilisateur.

## 6. Comment utiliser le site ?

1.  Ouvrir https://floradesksc.vercel.app dans un navigateur.
2.  Consulter le Dashboard.
3.  Ouvrir l'Inventaire pour afficher les plantes.
4.  Ajouter, modifier ou supprimer une plante.
5.  Utiliser la recherche pour retrouver une plante.
6.  Filtrer les plantes par catégorie.
7.  Trier les résultats par nom, prix ou quantité.
8.  Vérifier les plantes signalées en stock critique.
9.  Consulter l'espace météo.

**Conseils :** saisir des informations exactes, vérifier les quantités
et éviter d'effacer les données du site dans le navigateur si l'on
souhaite conserver l'inventaire local.

## 7. Lancer le projet en local

Si vous disposez des fichiers source : 1. Télécharger ou cloner le dépôt
du projet. 2. Ouvrir le dossier dans un éditeur de code. 3. Lancer
`index.html` avec un serveur local, par exemple Live Server dans Visual
Studio Code, notamment si le projet charge des fichiers JSON avec
`fetch` ou utilise des modules JavaScript. 4. Ouvrir l'adresse locale
fournie par le serveur dans le navigateur.

L'organisation exacte des fichiers peut varier selon la version du
projet.

## 8. Améliorations possibles

-   Ajouter une authentification.
-   Connecter une base de données distante.
-   Synchroniser l'inventaire entre plusieurs appareils.
-   Ajouter des notifications de stock critique.
-   Générer des rapports et des statistiques.
-   Enrichir les informations météorologiques.


## Captures d'écran

### Dashboard
![Dashboard](assets/screenShots/Dashboard.png)

### Inventaire
![Inventaire](assets/screenShots/Inventaire.png)

### Météo
![Météo](assets/screenShots/Meteo.png
)

## 9. Auteur

-   **Projet :** FloraDesk
-   **Type :** Application web de gestion d'inventaire
-   **Lien :** https://floradesksc.vercel.app
-   **Auteur :** À compléter

------------------------------------------------------------------------

*FloraDesk --- Une gestion plus simple et plus claire de votre
pépinière.*
