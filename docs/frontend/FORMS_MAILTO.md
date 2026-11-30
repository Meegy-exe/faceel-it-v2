# Formulaires publics en V1 : envoi par `mailto:`

Trois formulaires publics, sans back-end en V1 :

| Formulaire | Vue | Route |
|---|---|---|
| Contact | `client/src/views/ContactView.vue` | `/contact` |
| Candidature sur offre | `client/src/views/ApplicationView.vue` | `/offres/:id/postuler` |
| Candidature spontanée | `client/src/views/ApplicationView.vue` | `/candidature-spontanee` |

`ApplicationView.vue` sert les deux candidatures : l'absence de `:id` dans la route (`isSpontaneous`) distingue la candidature spontanée.

## 1. Fonctionnement (V1)

Aucune donnée ne transite par un serveur ou un service tiers. À la soumission, la vue :

1. construit une URL `mailto:` via `client/src/services/emailService.ts` ;
2. la stocke dans `mailtoHref` et passe `submitted` à `true` ;
3. ouvre la messagerie du visiteur avec `window.location.href = mailtoHref.value`.

Le visiteur relit le mail pré-rempli et l'envoie lui-même depuis sa messagerie.

### Construction des URLs (`emailService.ts`)

- **Destinataire :** constante `CONTACT_EMAIL = 'contact@faceel-it.com'` (la même adresse que le footer).
- **Encodage :** objet et corps passent par `encodeURIComponent`.
- **Contact** (`buildContactMailto`) : l'objet est le sujet choisi dans la liste. Le corps contient nom, prénom, entreprise, email, téléphone puis le message.
- **Candidature** (`buildApplicationMailto`) :
  - objet `[Candidature] <titre du poste>` pour une offre, `[Candidature spontanée] <Prénom Nom>` sinon ;
  - corps : rappel de joindre le CV, coordonnées, lien LinkedIn / portfolio, informations complémentaires, motivation.
- Les champs vides sont omis du corps (`line()`).

### Troncature à 1 800 caractères

Au-delà de ~2 000 caractères, certains navigateurs et clients mail tronquent ou ignorent l'URL. `MAX_MAILTO_LENGTH = 1800` (URL complète, encodage compris) laisse une marge.

Seul le **champ libre** (message en Contact, motivation en Candidature) est raccourci, par paliers de 15 %, avec la marque `[...]` en fin de texte. Les coordonnées arrivent toujours entières. Les caractères accentués pèsent 6 caractères une fois encodés : la longueur est donc mesurée sur l'URL finale, pas sur le texte saisi.

### Confirmation affichée à l'utilisateur

Après la soumission, un encart remplace le formulaire (Contact) ou la colonne de droite (Candidature). Il indique que la messagerie va s'ouvrir avec le mail pré-rempli et propose un lien de secours `Cliquez ici pour ouvrir le mail` (`<a :href="mailtoHref">`), pour les navigateurs qui bloquent l'ouverture automatique.

Limite connue : l'encart s'affiche dès le clic, même si le visiteur annule ensuite dans sa messagerie. `mailto:` ne permet pas de savoir si le mail est parti.

## 2. Pièce jointe (CV) en V1

Un lien `mailto:` ne peut pas joindre un fichier choisi dans le navigateur. En V1, la zone d'upload « CV * » est donc **masquée, pas supprimée** :

- `isCvUploadEnabled = false` dans `ApplicationView.vue` ; le bloc a un `v-if="isCvUploadEnabled"` ;
- le markup, les refs (`cvFile`, `cvDragOver`) et les handlers (`onCvFileInput`, `onCvDrop`) restent en place ;
- la validation n'exige le CV que si le flag est à `true` (`isCvUploadEnabled && !cvFile.value`), donc le bouton s'active dès que les autres champs obligatoires sont remplis.

Le candidat est guidé à deux endroits :

- un encart au-dessus du bouton « Envoyer ma candidature » : la messagerie va s'ouvrir, il doit joindre son CV en PDF dans l'email avant de l'envoyer ;
- le corps du mail commence par `IMPORTANT : pensez à joindre votre CV (PDF) en pièce jointe...`, et l'encart de confirmation le répète.

## 3. Bascule vers le back-end (V2)

À faire le jour où l'API Spring Boot reçoit les formulaires :

1. **`ApplicationView.vue`** : passer `isCvUploadEnabled` à `true`. La zone d'upload réapparaît, l'encart « joignez votre CV » disparaît (`v-if="!isCvUploadEnabled"`) et la validation du CV redevient obligatoire (`isFormValid`).
2. **Validation du PDF** : `onCvFileInput` et `onCvDrop` n'acceptent déjà que `application/pdf`. À la réactivation, ajouter une taille maximale (côté client et côté serveur) et ne pas se fier au seul type MIME déclaré par le navigateur.
3. **`emailService.ts`** : remplacer `buildContactMailto` / `buildApplicationMailto` par des appels HTTP via l'instance Axios `client/src/services/http.ts` (jamais d'import direct d'`axios`) :
   - Contact : requête JSON ;
   - Candidature : `multipart/form-data` (champs texte + fichier `cv`).
   Les routes et contrats ne sont pas définis à ce jour : à fixer dans le contrat OpenAPI avant le branchement (TODO). Supprimer ensuite `CONTACT_EMAIL`, `MAX_MAILTO_LENGTH` et la troncature, devenues inutiles.
4. **`handleSubmit`** (Contact et Candidature) : remplacer `window.location.href = ...` par un `await` sur l'appel, avec un état de chargement (bouton désactivé), un état d'erreur utilisateur (`role="alert"`) et `submitted = true` seulement en cas de succès. Retirer `mailtoHref` et le lien de secours dans les encarts de confirmation, et réécrire leurs textes (« messagerie va s'ouvrir » ne s'applique plus).
5. **Mocks et sécurité** : ajouter les handlers MSW correspondants, et faire auditer l'endpoint côté serveur (taille et type du fichier, limitation de débit, RGPD : durée de conservation des CV et mention dans la politique de confidentialité).

## 4. Changer l'adresse destinataire

Une seule constante à modifier : `CONTACT_EMAIL` en tête de `client/src/services/emailService.ts` (ex. `recrutement@faceel-it.fr` ou `contact@faceel-it.fr`). Elle sert aux deux formulaires.

Pour une adresse différente par formulaire (ex. recrutement pour les candidatures, contact pour le reste), ajouter un paramètre destinataire à `mailtoUrl()` et passer une constante dédiée depuis `buildApplicationMailto`.

L'adresse est aussi écrite en dur ailleurs (footer, mentions légales, politiques, `useSeo.ts`, `footerNav.ts`, etc.) : si l'adresse officielle change, la retrouver avec `grep -rn "contact@faceel" client/src`.
