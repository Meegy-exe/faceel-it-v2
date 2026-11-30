# Sécurité des formulaires publics

Complète `FORMS_MAILTO.md`. Périmètre : `ContactView.vue`, `ApplicationView.vue` (offre et spontanée), `services/emailService.ts` et les usages de `v-html`.

## 1. Périmètre de risque (front pur, sans back-end)

En V1, rien n'est stocké ni traité côté serveur : le formulaire construit un lien `mailto:` et le navigateur ouvre la messagerie du visiteur.

- **Pas d'injection SQL ni serveur** : aucune requête, aucun endpoint, aucune base alimentée par ces formulaires.
- **Pas de données hébergées** : les saisies ne quittent le navigateur que dans le mail que le visiteur envoie lui-même.

Les risques réels restent côté client :

| Risque | Où |
|---|---|
| XSS (HTML ou script injecté dans la page) | `v-html`, `:href`, `innerHTML` |
| Injection de paramètres `mailto:` (`cc`, `bcc`, faux en-têtes) | `emailService.ts` |
| URI trop longue (mail tronqué ou lien ignoré) | `emailService.ts` |
| Liens malveillants (`javascript:`, `data:`) | champ LinkedIn, `:href` |
| Spam / abus | non couvert en V1 : aucune limitation possible sans serveur |

## 2. Audit (état actuel)

### XSS et `v-html`
- Aucune saisie utilisateur, paramètre de route ou de query n'est injectée dans un `v-html`, un `innerHTML` ou un `href` dynamique de formulaire. Vue échappe par défaut tout `{{ ... }}`.
- Les `v-html` du projet (6 warnings `vue/no-v-html`) ne portent que sur des chaînes statiques écrites dans le code :
  - `DataIaView.vue` : `boldify(...)` sur `offer.headline`, `offer.description`, `card.title`, `card.description`. `boldify` ne remplace que `**x**` par `<strong>x</strong>`, sur des données de contenu internes ;
  - `archive/IaView.vue` : `step.description` et `TABS[key].description`, textes constants.
- Rappel : si un de ces contenus vient un jour de l'API ou d'un CMS, il faudra l'assainir (DOMPurify ou liste blanche de balises) avant `v-html`.
- `useSeo.ts` utilise `innerHTML` pour le JSON-LD : contenu constant passé par `JSON.stringify`.
- L'identifiant d'offre de `/offres/:id/postuler` n'est utilisé que pour une comparaison (`OFFERS.find(o => String(o.id) === ...)`), jamais rendu en HTML. Un `id` inconnu retombe sur la première offre (comportement existant, sans risque de sécurité).
- Les `:href` dynamiques pointent vers des constantes internes, `offer.linkedinUrl` (données internes), `mailtoHref` (préfixe `mailto:` fixe) ou les URLs du flux du chatbot.

### URLs `mailto:` (`emailService.ts`)
- `subject` et `body` passent **toujours** par `encodeURIComponent` (`mailtoUrl()`). Un `&cc=...`, un `?` ou un saut de ligne saisi dans un champ est encodé (`%26`, `%3F`, `%0D%0A`) : il ne peut ni ajouter un paramètre `cc` ou `bcc`, ni injecter un en-tête.
- Le destinataire est la constante `CONTACT_EMAIL`, jamais une saisie.
- La troncature à `MAX_MAILTO_LENGTH = 1800` s'applique à l'URL encodée, sur le seul champ libre.
- Limite connue : si les champs de coordonnées sont tous au maximum et pleins de caractères accentués (6 caractères chacun une fois encodés), l'URL peut dépasser 1 800 caractères même avec le champ libre vidé. Les `maxlength` rendent ce cas improbable ; la conséquence serait un mail tronqué par le client, pas une faille.
- Le chatbot (`ChatbotView.vue`) construit lui aussi un `mailto:` avec `encodeURIComponent`, mais sans troncature : un projet très long peut dépasser la limite.

### Validation et contraintes de champs
Garde-fous ajoutés lors de cet audit :

| Champ | Contrainte |
|---|---|
| Prénom, nom | `maxlength` 80 |
| Société (contact) | `maxlength` 120 |
| Email | `type="email"`, `maxlength` 254 |
| Téléphone (contact) | `maxlength` 30, `pattern` chiffres / espaces / `+ ( ) . -` (6 à 30 caractères) |
| LinkedIn (candidature) | `maxlength` 200, `pattern="https://.*"`, et contrôle `new URL()` en `https:` dans `isFormValid` (le formulaire a `novalidate`, le `pattern` seul ne suffit pas) ; message d'erreur affiché |
| Message (contact) | `maxlength` 1500 |
| Motivation, informations complémentaires | `maxlength` 1500 et 1000 |

Le formulaire de contact utilise la validation native du navigateur ; celui de candidature, `novalidate`, repose sur `isFormValid` (champs obligatoires, email par expression régulière, LinkedIn https, cases à cocher).

## 3. Contrôles obligatoires côté serveur (V2, API Spring Boot)

Les contrôles du navigateur sont contournables : le serveur doit tout revalider.

1. **Validation des DTO** : Bean Validation (`@NotBlank`, `@Size`, `@Email`, `@Pattern`) avec les mêmes limites qu'en section 2, réponses d'erreur normalisées (`ApiProblem`).
2. **Assainissement** : traiter toute saisie comme du texte brut, échapper à l'affichage (back-office, emails), ne jamais concaténer de saisie dans une requête (JPA / paramètres liés) ni dans des en-têtes d'email (rejeter `\r` et `\n` dans objet et adresses).
3. **Lien LinkedIn** : revalider le schéma `https` et, si possible, le domaine.
4. **Fichiers PDF (CV)** :
   - taille maximale stricte ;
   - contrôle du type réel par signature (`%PDF-`), pas seulement le MIME ou l'extension fournis par le client ;
   - nom de fichier régénéré côté serveur (jamais le nom d'origine pour le chemin de stockage) ;
   - stockage hors racine web, accès non public ;
   - analyse antivirus si possible ;
   - durée de conservation définie (RGPD) et mention dans la politique de confidentialité.
5. **Anti-spam / rate limiting** : limitation par IP et par adresse email (Nginx `limit_req` et/ou côté Spring), champ piège (honeypot) ou captcha respectueux de la vie privée, taille maximale de requête.
6. **CORS et en-têtes** : origines restreintes à `https://faceel-it.fr`, en-têtes de sécurité conservés (`client/security-headers.conf`).
7. **Journalisation** : ne pas écrire de données personnelles (contenu des messages, CV) dans les logs.
8. **Revue** : faire auditer l'endpoint par le rôle sécurité avant mise en production.
