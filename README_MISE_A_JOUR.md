# ERP Groupe Scout OBION — Version Mise à Jour

## Contenu de l'archive
- `index.html` : Interface complète de l'application (avec bannière de délégation active et cache-busting mis à jour).
- `app.js` : Logique applicative complète incluant :
  1. **Délégations officielles actives** : Le Chef de Groupe peut déléguer un mandat daté (`Intérim complet`, `Programme & Camps`, `Effectifs & Maîtrise`, `Objectifs & Rapports`, `Missions`) à un Chef de Groupe Adjoint ou un Chef d'Unité. Les droits et boutons d'action correspondants s'activent automatiquement pendant la période de validité avec affichage d'un bandeau récapitulatif en haut de session.
  2. **Centre de Communication & Campagnes WhatsApp** : Filtrage strict des destinataires sans numéro valide (signalés en alerte sans bloquer la file d'envoi), bouton **« Ouvrir le suivant prêt »** avec avancement automatique dans la file, et **« Confirmer tous les ouverts »** pour valider en lot les messages déjà lancés dans WhatsApp.
  3. **Export CSV des Effectifs** : Implémentation de `exportEffectifsCsv()` (format UTF-8 avec BOM compatible Excel).

## Déploiement
Remplacez simplement `index.html` et `app.js` sur votre hébergement (Firebase Hosting / serveur statique) en conservant vos fichiers images (`logo.jpg`, `logo-app.jpg`, `logo-district.jpg`).
