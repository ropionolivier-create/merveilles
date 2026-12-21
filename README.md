# Merveilles V2.7 — GitHub Pages et Android

Messagerie familiale de fiction, installable comme application web (PWA). Ne nécessite ni clé API, ni compte pour fonctionner après publication.

## Nouveauté V2.7 — IA CPU expérimentale sur smartphone

La simulation V2.6 est conservée. Le moteur Wllama 2.3.7 exécute un modèle neuronal Qwen2.5 0.5B Instruct GGUF, quantifié Q4_0, via WebAssembly sur le processeur (un thread, contexte 1024). Aucun WebGPU, Ollama ou PC n'est nécessaire pour l'inférence. Les poids (429 Mo) et le moteur ne sont pas inclus dans le ZIP : ils sont téléchargés au premier usage depuis Hugging Face et jsDelivr. Prévois du Wi-Fi, au moins 1 à 2 Go de stockage libre et garde l'application visible pendant le test. La mémoire vive et la vitesse dépendent du téléphone.

### Activer l'IA

1. Décompresse le ZIP et remplace les fichiers à la racine du **même dépôt** GitHub Pages, sans changer l'URL.
2. Attends la publication ; ouvre Chrome ou Merveilles et accepte la mise à jour si elle est proposée.
3. Va dans **Réglages → Intelligence artificielle sur le téléphone → Télécharger et activer l'IA**.
4. Le programme charge le modèle et lance une courte génération test. Si elle aboutit, il active automatiquement le mode IA local. Une erreur laisse la simulation sélectionnée lors de la première tentative ; si le mode IA était déjà actif, un échec est indiqué sans remplacer la réponse par une simulation.
5. Écris un message ou appelle un personnage. Le renne continue à produire des bruits. Les échanges écrits en appel passent par le modèle, et la voix par la synthèse locale du téléphone. En mode IA, le standard du Père Noël choisit aléatoirement le décrocheur ou l'absence de réponse ; en démonstration le standard historique complet reste accessible.
6. Tu peux reprendre la simulation à tout moment depuis les réglages. Les données de conversation sont conservées. Pour le fonctionnement hors connexion, laisse le premier chargement se terminer, puis teste en mode avion : le moteur et le modèle sont prévus pour être mis en cache mais Android ou Chrome peuvent les évincer. Si le téléchargement échoue, vérifie la connexion et l'espace libre, et réessaie.

**Important :** cette version est expérimentale. Le modèle très compact peut se tromper ou produire des réponses incohérentes et les filtres locaux ne suffisent pas à garantir une utilisation sans supervision. Utilisation familiale accompagnée. Les messages ne sont pas envoyés à une API de génération ; les téléchargements du moteur et du modèle nécessitent cependant la connexion aux fournisseurs de fichiers.

Sources :
- https://www.npmjs.com/package/@wllama/wllama/v/2.3.7
- https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF (fichier qwen2.5-0.5b-instruct-q4_0.gguf, licence Apache 2.0 selon la fiche).

## 1. Publier sur GitHub Pages

1. Crée un dépôt GitHub nommé par exemple `merveilles`. Avec la formule gratuite, utilise un dépôt public destiné exclusivement aux fichiers de l'application. Ne mets aucun historique, sauvegarde JSON, photo personnelle ou renseignement familial dans le dépôt.
2. Décompresse **Merveilles-V2.7-GitHub.zip**.
3. Dans le dépôt, utilise **Add file → Upload files**. Envoie **le contenu décompressé** à la racine du dépôt, en conservant le dossier `icons/` et le fichier caché `.nojekyll`. Ne téléverse pas le ZIP à la place du contenu. Valide les fichiers sur la branche `main`.
4. Dans **Settings → Pages**, sous **Build and deployment**, sélectionne **Deploy from a branch**, puis `main` et `/(root)`, et enregistre.
5. Attends que GitHub affiche l'URL de ton site. Exemple (adresse fictive à adapter) : `https://TON-PSEUDO.github.io/merveilles/`.
6. Active **Enforce HTTPS** si GitHub le propose. Ouvre l'adresse du site, pas l'adresse de l'éditeur de code GitHub.

Documentation officielle : https://docs.github.com/fr/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## 2. Installer sur un Samsung / Android

- Ouvre l'adresse publiée dans **Google Chrome**, pas dans le navigateur intégré d'une application de messagerie.
- Attends le premier chargement. Le bouton **Installer** ouvre les options d'installation ; le dialogue indique également l'état de téléchargement hors connexion. Si Chrome propose « Installer maintenant », utilise-le. Sinon, menu **⋮ → Installer l'application** ou **Ajouter à l'écran d'accueil**, puis confirme selon les options du téléphone.
- Une icône **Merveilles** apparaît sur l'écran d'accueil. Lance-la : l'application est configurée pour s'ouvrir en mode autonome, sans barre d'adresse.
- Teste ensuite en activant le mode avion et en relançant Merveilles. Les ressources et portraits ont été prévus pour fonctionner sans connexion dès que le service worker a terminé son installation. Android peut supprimer les caches si l'espace est insuffisant.
- La voix française est facultative : installe les données vocales françaises hors connexion dans les réglages de synthèse vocale d'Android. En l'absence de voix locale, le texte s'affiche.
- Les autorisations de caméra sont demandées seulement si tu l'actives. La caméra ne transmet aucun flux et n'est pas nécessaire pour appeler un personnage.

## 3. Personnages et appels

Dix contacts prédéfinis : Père Noël, Fripouille le lutin, Mère Noël, Les rennes (contact collectif), Lapin de Pâques, Petite Souris, Mister Jack, Potiron, Cupidon et Lucky. Crée d'autres personnages, avec une photo ou un emoji. Chaque discussion, chaque carte de personnage et l'onglet **Appels** proposent une visio.

- **Père Noël** : le standard V2.3 est conservé. Le Père Noël peut décrocher, faire intervenir un lutin, être remplacé par la Mère Noël ou un renne, ou ne pas répondre.
- **Autres contacts** : appel direct avec portrait animé ; écris tes répliques dans l'appel. Les réponses et le texte envoyé sont ajoutés à la discussion. La voix utilise seulement la synthèse vocale locale lorsque disponible.
- **Rennes** : bruits incompréhensibles et clochettes, sans voix humaine.
- **Lapin et souris** : portraits photoréalistes, mouvements de tête et animation du sourire naturel.
- **Halloween** : Mister Jack, un squelette gentleman original et bienveillant, et Potiron, un épouvantail à tête de citrouille souriant.
- **Autres fêtes** : Cupidon, petit ange aux ailes blanches, messager de la gentillesse et de l’amitié, et Lucky, un leprechaun sympathique pour la Saint-Patrick. Les quatre nouveaux personnages disposent de portraits originaux, de réponses thématiques, de visios et de mouvements de tête, du sourire et des paupières.
- **Personnage personnalisé** : animation légère de la photo ou de l'emoji. La déformation fine des lèvres et paupières est réservée aux portraits prédéfinis pour lesquels des repères sont fournis. Le Père Noël standard conserve ses portraits originaux.
- **Caméra** : facultative, auto-portrait local uniquement, arrêt des pistes au raccrochage. Aucun enregistrement ou appel vers une personne réelle.

Il s'agit d'avatars photographiques animés, de dialogues préparés ou générés sur le téléphone, pas d'une vidéoconférence réelle ni d'un moteur de compréhension vocale. Le mode GitHub Pages est statique : l'inférence s'effectue dans Chrome lorsque le moteur expérimental est activé. La version serveur PC antérieure reste distincte.

## 4. Données et évolutions

Les conversations et les photos choisies sont conservées dans le stockage local du navigateur ; elles ne sont pas incluses dans le dépôt et ne sont pas envoyées par l'application. Changer de domaine, de navigateur ou effacer les données du site peut faire disparaître les conversations. Exporte régulièrement les données dans Réglages ; l'import automatique de sauvegardes n'est pas encore implémenté. Le stockage des conversations n'est pas chiffré. L'application est destinée à une utilisation familiale accompagnée.

Une version précédemment installée sur la même origine conserve les conversations ; l'ajout des nouveaux contacts est réalisé une seule fois sans écraser un profil existant. Les images prédéfinies sont référencées dans le stockage plutôt que copiées dans chaque sauvegarde locale.

Pour publier une nouvelle version, remplace les fichiers du même dépôt et change la constante VERSION dans `sw.js` chaque fois que les fichiers précachés changent. Une mise à jour est proposée lorsque la nouvelle version du service worker est prête. Termine les appels et messages en cours avant de recharger. Ne change pas le nom de domaine ni le dossier du dépôt si tu souhaites conserver l'accès aux données locales.

## 5. Fichiers à publier

```
index.html
manifest.webmanifest
pwa.js
sw.js
icons/
  icon-192-v25.png
  icon-512-v25.png
  icon-maskable-512-v25.png
.nojekyll
README.md
```

Le module vidéo Hérité V2.3 et tous les portraits sont inclus dans index.html. Aucun CDN n'est nécessaire pour la simulation. Le mode IA télécharge la dépendance Wllama épinglée et le modèle GGUF au premier usage. Les nouvelles icônes de messagerie magique et les scripts d’installation sont inclus. Les noms des icônes ont été versionnés pour faciliter leur actualisation.

Pour une installation déjà existante, conserve la même URL, recharge la nouvelle version et relance Merveilles. Android peut continuer à afficher l’ancienne icône un certain temps. Avant toute réinstallation, sauvegarde tes données et ne les efface pas : la désinstallation ou un effacement peut compromettre la conservation de tes conversations.

## 6. Vérifications

Les tests Node ont vérifié le manifeste, les migrations de conversations, les appels directs, le service worker simulé, l'activation après une génération test (moteur mocké), la configuration CPU, le contexte de conversation et l'échec explicite sans réponse simulée substituée. Le shader graphique a été compilé et lié via EGL.

Le test d'intégration Chromium avec moteur simulé est fourni dans les sources, mais Chromium ne dispose pas ici de son exécutable. Le téléchargement réel du moteur et des poids, la génération réelle Qwen et la vitesse sur ton Galaxy A23 n'ont donc pas été vérifiés dans cet environnement. C'est l'objet du bouton d'activation et du test à effectuer sur le smartphone. Aucun succès de génération réelle n'est revendiqué.
