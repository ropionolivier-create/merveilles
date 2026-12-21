# Merveilles V3.3 — GitHub Pages et Android

Messagerie familiale de fiction, installable comme application web (PWA). Ne nécessite ni clé API, ni compte pour fonctionner après publication.

## Nouveauté V3.3 — Retour caméra agrandi

- La caméra personnelle retrouve les proportions de la V3.1 : largeur adaptative de 83 à 155 pixels CSS, environ 26 % de la ligne des commandes, avec un format 3:4.
- Elle reste à gauche des boutons, sous le portrait et les sous-titres, sans cacher le visage. La largeur est adaptée aux écrans courts et au paysage.
- Aucun changement des scénarios, des voix, du moteur neuronal ou de ses données. Les fichiers du même dépôt peuvent être remplacés sans effacer les données du site.

## Nouveauté V3.2 — Visages dégagés pendant les appels

- Les dix appels directs réservent un petit bandeau au-dessus de la zone vidéo pour les événements et un espace sous l'image pour les sous-titres défilables. La notification, le bouton d'accusé de réception et la transcription ne se superposent plus au portrait.
- Le retour de caméra personnelle se trouve près des boutons de raccrochage et de caméra. Les commandes de saisie momentanément désactivées sont compactées pendant la réflexion du modèle, puis reviennent automatiquement.
- Le cadre conserve le haut de l'image ainsi que le visage et le cou des portraits intégrés, avec un recadrage inférieur limité seulement si nécessaire. Les photos personnalisées sont affichées en entier, avec des marges si nécessaire. La bouche, les yeux et les mouvements animés ne sont pas modifiés.
- L'effet de brouillage reste volontairement sur l'image seulement pendant la scène de réparation. Les autres scènes gardent le visage dégagé. Le mode paysage répartit portrait et commandes dans deux colonnes lorsque l'écran est très bas.
- Le modèle IA, la bibliothèque, la mémoire et l'historique restent inchangés. Aucun nouveau téléchargement neuronal nécessaire. Le standard classique séparé reste inchangé.

Mise à jour : remplacer les fichiers du même dépôt GitHub Pages par le contenu de l'archive GitHub V3.2, puis rouvrir l'application sur le smartphone et accepter la mise à jour si elle est proposée. Conserver la même URL pour garder les données locales. Ne pas effacer les données du site. Les tests de structure, de cadrage calculé et de comportement simulé sont inclus dans les sources ; il reste à valider le rendu visuel sur le téléphone réel.

## Nouveauté V3.1 — Appels vivants et mémoire de réponses

La V3.1 garde le moteur local Qwen CPU, les profils, les voix et les conversations de la V3.0. Aucun nouveau modèle ni clé API n'est nécessaire.

### Scènes pendant les calculs
- Dès environ **1,1 seconde** après le lancement d'une génération neuronale, une courte séquence se déclenche. Au premier long calcul avec le Père Noël, il se plaint du chat de Noël qui a grignoté les câbles, puis l'image se brouille (effet de flou et bandes lentes, sans flash rapide). On entend des bruits de bricolage, l'image revient, et il demande si on l'entend. Le bouton « Oui, je t’entends » permet d'accuser réception sans lancer une nouvelle génération ; la question initiale reste en attente.
- Six types d'incidents par personnage : connexion, colis, autre appel, visite, animal espiègle, objet égaré. Les répliques, les objets et les interlocuteurs sont adaptés aux univers de chaque personnage. Les scènes enchaînent plusieurs étapes, avec voix locale, mouvements du portrait, bruitages WebAudio originaux et restauration de l'image. Chaque nouvelle scène est différente de la précédente ; les six types tournent tant que le calcul continue.
- L'arrivée de la réponse réelle, une erreur, le raccrochage ou le passage en arrière-plan coupent l'animation et les bruitages. Si l'application revient au premier plan pendant le calcul, les scènes reprennent. Le réseau neuronal continue de calculer en parallèle ; une scène ne prolonge volontairement pas la latence. Les effets ne représentent pas une vraie panne de connexion ou un vrai appel externe.
- Dans la messagerie, une bulle d'événement change pendant l'attente, sans polluer l'historique. Dans les nouveaux appels, les rennes gardent leurs seuls bruits : ils ne sollicitent pas le neurone pour leurs grognements. Le standard historique reste inchangé.
- Les portraits demeurent animés en 2D : les objets hors champ et les interventions sont suggérés par le dialogue, les sons et les effets visuels, pas par une vidéo photoréaliste avec des mains animées.

### Mémoire locale
Le mode hybride consulte, dans l'ordre : les contrôles de sécurité, les réponses écrites, la mémoire, puis le modèle neuronal. Une demande autonome nouvelle est générée sans l'ancien contexte de conversation pour que sa réponse puisse être réutilisée. Les questions dépendantes des échanges précédents gardent le contexte normal et ne sont pas mémorisées. L'apprentissage démarre en V3.1 ; les anciennes conversations sont conservées mais ne sont pas rétroactivement importées dans la mémoire, car leurs réponses peuvent dépendre d'un contexte différent.

Par exemple, une première demande « Raconte-moi une histoire de fusée » est générée par le modèle, puis « Peux-tu me raconter une histoire de fusée s'il te plaît ? » peut réutiliser sa réponse sans relancer le calcul. Une histoire de robot ne doit pas recevoir à tort l'histoire de fusée. La normalisation accepte des variations d'accents, de ponctuation, de politesse et quelques formulations équivalentes ; elle ne prétend pas faire une recherche sémantique complète. Les questions privées, sensibles, temporelles, ambiguës, les réponses de sécurité, erreurs et productions visiblement incomplètes ne sont pas mises en cache. Les contrôles existants ne garantissent pas la justesse des textes générés.

Chaque personnage a sa propre mémoire, invalidée pour un profil modifié. Jusqu'à 350 questions au total et trois variantes par question, stockage local, non chiffré, sans envoi à un serveur. Lorsqu'il existe plusieurs variantes, elles alternent. Les entrées les moins récentes sont évincées. Dans **Réglages → Intelligence artificielle sur le téléphone**, le compteur de mémoire, la case de mémorisation, et le bouton d'effacement sont disponibles. Effacer l'historique d'un personnage efface également sa mémoire de réponses. La mémoire n'est pas incluse dans l'export JSON des conversations. Les réponses déjà apprises sont identifiées « Mémoire locale » dans la messagerie. Désactiver les réponses rapides restaure le recours systématique au modèle, sauf sécurité.

### Bibliothèque enrichie
Plus de 230 nouvelles réponses rédigées en plus de la V3.0, et des répliques dynamiques simples (jours avant Noël, souhaits de cadeaux courants). Questions de la vie quotidienne des personnages : couleur, plat, amis, activité, jeu, météo, écoute, petits dessins, blagues, devinettes, rimes originales et contes par sujet (chat, lutin, renne, dragon, fée, lapin, souris, citrouille, ange, licorne, etc.). Les sujets plus complexes et non reconnus restent au réseau local. Les réponses écrites varient quand plusieurs formulations sont disponibles.

## Depuis la V3.0 — Moteur hybride et événements d'attente

Pour utiliser les deux moteurs, active l'IA locale dans **Réglages** comme depuis la V2.7. Si elle était déjà activée sur la version précédente, le mode hybride est sélectionné automatiquement lors de la mise à jour. Aucun nouveau poids neuronal n'est nécessaire : le modèle Qwen CPU existant est conservé.

- **Réponses rapides** : bibliothèque de formulations reconnues et de réponses variées, avec les salutations, l'identité, les activités, les histoires courtes et des sujets propres aux neuf personnages parlants. Les rennes gardent leurs bruits. Les contrôles de sécurité restent prioritaires.
- **Routage prudent** : seules les intentions complètes reconnues sont prises en charge par la bibliothèque. Une question originale, composée, ambiguë ou dépendante de la conversation est dirigée vers le réseau neuronal local. Si le réseau échoue, l'erreur est affichée : aucune réponse générique n'est substituée à une génération demandée.
- **Réponse neuronale plus courte** : plafond de 52 tokens pour les réponses ordinaires, 80 pour les contes (précédemment 90 pour toutes les demandes). Cela peut réduire le temps de génération, mais peut aussi raccourcir les réponses. Les limites matérielles du smartphone et le chargement du modèle subsistent.
- **Événements fictifs pendant l'attente** : dès un délai d'attente du réseau neuronal (en V3.1 : environ 1,1 seconde), un colis peut arriver, un autre appel peut sonner ou quelqu'un peut frapper à la porte. L'événement est thématique selon le personnage. En visio : animation de la carte d'événement sur le portrait, bruitage, mouvement de tête et courte réplique vocale si disponible. Dans la messagerie : une bulle temporaire. En V3.1, des scènes complètes et variées s'enchaînent tant que le calcul continue.
- **Pas de délai artificiel** : les minuteries et scènes sont annulées dès qu'une réponse est disponible, en cas d'erreur ou au raccrochage. Les scènes ne sont pas ajoutées à l'historique, ne sont pas de vrais colis/appels externes et ne sollicitent aucun service distant. Les animations restent des portraits animés, sans modélisation de bras ou de colis photoréaliste.
- **Réglages** : « Réponses rapides avant le réseau neuronal » et « Événements pendant les réponses longues » sont activés par défaut et désactivables séparément. Désactiver les réponses rapides en mode local restaure la génération neuronale systématique, sauf les contrôles de sécurité. Le mode démonstration demeure disponible sans modèle neuronal, avec les réponses préparées et les anciennes règles.

Exemples pour le Père Noël :
- « Bonjour Père Noël », « Comment vont les rennes ? », « Que font tes lutins ? », « Raconte-moi une histoire de Noël » → bibliothèque, sans appel au modèle.
- « Raconte-moi une histoire de Noël avec un dragon » → réseau neuronal local, scène possible si l'attente se prolonge.

Le type de réponse (Réponse rapide / Mémoire locale / IA locale / Simulation) est visible dans la messagerie. Les réglages de voix, la dictée, les profils et les historiques existants restent conservés. Toujours aucune clé API.

## Depuis la V2.9 — Profils vocaux réglables

Chaque personnage utilise désormais un profil distinct dans les nouveaux appels vidéo et pour la lecture des messages : voix grave et lente du Père Noël, lutin aigu et rapide, Mère Noël douce, lapin dynamique, Petite Souris fine, Mister Jack grave et théâtral, Potiron tendre, Cupidon léger et Lucky vif. Le renne conserve ses sons non parlés, désormais réglables eux aussi.

**Personnages → Modifier → Voix du personnage** :
- Choisir une voix française locale proposée par Android, ou laisser le choix automatique ;
- Ajuster la hauteur (grave/aiguë) et le rythme ;
- Écouter un échantillon avant d'enregistrer ;
- Restaurer le profil initial avec **Voix d’origine** ;
- Enregistrer pour appliquer les réglages au personnage.

La sélection automatique favorise les voix françaises locales ; si leurs noms suggèrent un timbre approprié, elle privilégie ces voix, sans prétendre identifier leur âge ou leur genre. Si une seule voix locale existe, la différenciation repose sur les paramètres de synthèse. Aucun nouveau modèle à télécharger, aucune API de synthèse distante, aucune clé API. La synthèse native n'expose pas le signal audio brut : il s'agit d'une modulation de hauteur et de débit dans le moteur vocal, non d'un filtre après synthèse. Le timbre et l'effet perceptible dépendent des voix Android installées, dont certaines limitent la modulation. Les réglages sont conservés sur l'appareil et n'écrasent pas les conversations. Le standard historique reste inchangé ; les appels par défaut bénéficient des nouveaux profils.

Le mode vocal V2.8, sa transcription et le modèle CPU expérimental sont conservés.

## Depuis la V2.8 — Parler aux personnages et voir la transcription

1. Appelle un personnage et attends le décroché.
2. Appuie sur **Parler hors ligne** si le navigateur prend en charge la reconnaissance locale en français. Si le bouton propose **Installer la voix FR**, télécharge le pack, puis appuie à nouveau pour parler.
3. Sinon, **Micro (Internet)** utilise la reconnaissance standard du navigateur, uniquement après confirmation explicite. Le service peut transmettre l'audio hors du téléphone et demander Internet. Il n'est pas nécessaire de posséder une clé API. Autorise le microphone lorsque Chrome le demande.
4. Parle : la zone **Transcription en direct** montre les hypothèses reçues du navigateur. Marque une pause ou appuie sur **Terminer**. La zone **Phrase comprise** affiche le texte final réellement envoyé au personnage ; sa réponse apparaît dans les sous-titres.
5. Le texte de la phrase et la réponse sont conservés dans la discussion lorsque le moteur répond. Aucune piste audio n'est enregistrée par Merveilles. Le micro ne s'active que sur action explicite et s'arrête au raccrochage, à la mise en arrière-plan ou à la fin de la dictée.
6. Si la reconnaissance est indisponible ou refusée, écris dans l'appel. La dictée Android du clavier peut aussi servir de solution de secours selon tes réglages.

Le nouveau mode d'appel s'applique à tous les personnages, y compris au Père Noël et aux interlocuteurs de remplacement. Le standard historique reste accessible depuis **Appels → Standard classique (scènes préparées)** ; il n'intègre pas cette dictée. La reconnaissance et la synthèse vocale sont deux fonctions distinctes ; le modèle neuronal textuel reste celui de V2.7. Le mode local vocal est privilégié, sans bascule silencieuse vers un service distant. La disponibilité du français hors connexion et les résultats intermédiaires dépendent de la version de Chrome et de l'appareil.

Documentation : https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition

## Depuis la V2.7 — IA CPU expérimentale sur smartphone

La simulation V2.6 est conservée. Le moteur Wllama 2.3.7 exécute un modèle neuronal Qwen2.5 0.5B Instruct GGUF, quantifié Q4_0, via WebAssembly sur le processeur (un thread, contexte 1024). Aucun WebGPU, Ollama ou PC n'est nécessaire pour l'inférence. Les poids (429 Mo) et le moteur ne sont pas inclus dans le ZIP : ils sont téléchargés au premier usage depuis Hugging Face et jsDelivr. Prévois du Wi-Fi, au moins 1 à 2 Go de stockage libre et garde l'application visible pendant le test. La mémoire vive et la vitesse dépendent du téléphone.

### Activer l'IA

1. Décompresse le ZIP et remplace les fichiers à la racine du **même dépôt** GitHub Pages, sans changer l'URL.
2. Attends la publication ; ouvre Chrome ou Merveilles et accepte la mise à jour si elle est proposée.
3. Va dans **Réglages → Intelligence artificielle sur le téléphone → Télécharger et activer l'IA**.
4. Le programme charge le modèle et lance une courte génération test. Si elle aboutit, il active automatiquement le mode IA local. Une erreur laisse la simulation sélectionnée lors de la première tentative ; si le mode IA était déjà actif, un échec est indiqué sans remplacer la réponse par une simulation.
5. Écris un message ou appelle un personnage. Le renne continue à produire des bruits. Les échanges écrits ou retranscrits en appel passent par le modèle, et la voix du personnage par la synthèse locale du téléphone. Le nouvel appel du Père Noël choisit aléatoirement le décrocheur ou l’absence de réponse dans les deux modes.
6. Tu peux reprendre la simulation à tout moment depuis les réglages. Les données de conversation sont conservées. Pour le fonctionnement hors connexion, laisse le premier chargement se terminer, puis teste en mode avion : le moteur et le modèle sont prévus pour être mis en cache mais Android ou Chrome peuvent les évincer. Si le téléchargement échoue, vérifie la connexion et l'espace libre, et réessaie.

**Important :** cette version est expérimentale. Le modèle très compact peut se tromper ou produire des réponses incohérentes et les filtres locaux ne suffisent pas à garantir une utilisation sans supervision. Utilisation familiale accompagnée. Les messages ne sont pas envoyés à une API de génération ; les téléchargements du moteur et du modèle nécessitent cependant la connexion aux fournisseurs de fichiers.

Sources :
- https://www.npmjs.com/package/@wllama/wllama/v/2.3.7
- https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF (fichier qwen2.5-0.5b-instruct-q4_0.gguf, licence Apache 2.0 selon la fiche).

## 1. Publier sur GitHub Pages

1. Crée un dépôt GitHub nommé par exemple `merveilles`. Avec la formule gratuite, utilise un dépôt public destiné exclusivement aux fichiers de l'application. Ne mets aucun historique, sauvegarde JSON, photo personnelle ou renseignement familial dans le dépôt.
2. Décompresse **Merveilles-V3.3-GitHub.zip**.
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

- **Père Noël** : le nouveau standard vocal est proposé par défaut, le standard classique V2.3 reste accessible séparément. Le Père Noël peut décrocher, faire intervenir un lutin, être remplacé par la Mère Noël ou un renne, ou ne pas répondre.
- **Autres contacts** : appel direct avec portrait animé ; parle avec le bouton du micro ou écris tes répliques dans l’appel. Les réponses et le texte envoyé sont ajoutés à la discussion. La voix utilise seulement la synthèse vocale locale lorsque disponible.
- **Rennes** : bruits incompréhensibles et clochettes, sans voix humaine.
- **Lapin et souris** : portraits photoréalistes, mouvements de tête et animation du sourire naturel.
- **Halloween** : Mister Jack, un squelette gentleman original et bienveillant, et Potiron, un épouvantail à tête de citrouille souriant.
- **Autres fêtes** : Cupidon, petit ange aux ailes blanches, messager de la gentillesse et de l’amitié, et Lucky, un leprechaun sympathique pour la Saint-Patrick. Les quatre nouveaux personnages disposent de portraits originaux, de réponses thématiques, de visios et de mouvements de tête, du sourire et des paupières.
- **Personnage personnalisé** : animation légère de la photo ou de l'emoji. La déformation fine des lèvres et paupières est réservée aux portraits prédéfinis pour lesquels des repères sont fournis. Le Père Noël standard conserve ses portraits originaux.
- **Caméra** : facultative, auto-portrait local uniquement, arrêt des pistes au raccrochage. Aucun enregistrement ou appel vers une personne réelle.

Il s'agit d'avatars photographiques animés, de dialogues préparés ou générés sur le téléphone, pas d’une vidéoconférence réelle. Le navigateur convertit les paroles en texte, sans analyse directe de l’audio par le modèle neuronal. Le mode GitHub Pages est statique : l'inférence s'effectue dans Chrome lorsque le moteur expérimental est activé. La version serveur PC antérieure reste distincte.

## 4. Données et évolutions

Les conversations et les photos choisies sont conservées dans le stockage local du navigateur ; elles ne sont pas incluses dans le dépôt et ne sont pas envoyées au moteur de génération par l’application. La reconnaissance vocale Internet, explicitement autorisée, peut envoyer l’audio au service vocal du navigateur. Changer de domaine, de navigateur ou effacer les données du site peut faire disparaître les conversations. Exporte régulièrement les données dans Réglages ; l'import automatique de sauvegardes n'est pas encore implémenté. Le stockage des conversations n'est pas chiffré. L'application est destinée à une utilisation familiale accompagnée.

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

Les tests Node ont vérifié le manifeste, les migrations de conversations, les appels directs, le service worker simulé, l'activation après une génération test (moteur mocké), la configuration CPU, le contexte de conversation et l'échec explicite sans réponse simulée substituée. Le shader graphique a été compilé et lié via EGL. Les tests Node V2.8 vérifient également la dictée avec une API simulée : français, mode local imposé, consentement réseau, transcription intermédiaire et finale, transmission à la réponse, refus des permissions, arrêt après fermeture et changement de visibilité. Le microphone réel sur Android reste à tester. En V2.9, les tests simulés vérifient les dix profils vocaux distincts, le filtrage des voix françaises locales, les paramètres de synthèse, leur sauvegarde individuelle, le bouton d’écoute et l’arrêt des sons du renne. Le rendu acoustique réel dépend des voix Android et n’a pas été vérifié ici. La V3.0 a été vérifiée par tests simulés du routeur, du non-recours au modèle en cas de réponse connue, du transfert des demandes complexes, des limites de génération, de l’annulation des scènes, des réglages et de la non-régression des appels. La V3.1 vérifie en plus la persistance et l’effacement de la mémoire, la séparation entre profils, les questions équivalentes et les exclusions, la bibliothèque enrichie, le cycle des six scènes, le brouillage et le retour, le bouton d’accusé de réception, l’annulation au milieu d’un brouillage, et la reprise après arrière-plan. Aucun benchmark réel sur le Galaxy A23 n’a été réalisé.

Le test d'intégration Chromium avec moteur simulé est fourni dans les sources, mais Chromium ne dispose pas ici de son exécutable. Le téléchargement réel du moteur et des poids, la génération réelle Qwen et la vitesse sur ton Galaxy A23 n'ont donc pas été vérifiés dans cet environnement. C'est l'objet du bouton d'activation et du test à effectuer sur le smartphone. Aucun succès de génération réelle n'est revendiqué.
