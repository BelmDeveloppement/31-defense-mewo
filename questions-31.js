/* © 2026 SAS BELM DEVELOPPEMENT. Tous droits réservés.
   Questions des trois supports (Jour 1 v3, Jour 2 v3, Jour 3 v2), rappels de cours et étiquettes de page. Aucune clé de réponse (règles 33 et 42). */
AC.QUESTIONS = {
 "DEF31J1": {
  "titre": "Jour 1 · Flux et pare-feu",
  "pages": {
   "7": "QJ1-1",
   "8": "QJ1-1:c",
   "9": "QJ1-2",
   "10": "QJ1-2:c",
   "17": "QJ1-3",
   "18": "QJ1-3:c",
   "21": "QJ1-4",
   "22": "QJ1-4:c",
   "28": "QJ1-5",
   "29": "QJ1-5:c",
   "34": "QJ1-6",
   "35": "QJ1-6:c",
   "39": "QJ1-7",
   "40": "QJ1-7:c",
   "46": "QJ1-8",
   "47": "QJ1-8:c",
   "51": "QJ1-9",
   "52": "QJ1-9:c",
   "59": "QJ1-10",
   "60": "QJ1-10:c",
   "65": "QJ1-11",
   "66": "QJ1-11:c",
   "69": "ex1",
   "76": "QJ1-12",
   "77": "QJ1-12:c",
   "81": "QJ1-13",
   "82": "QJ1-13:c",
   "89": "QJ1-14",
   "90": "QJ1-14:c",
   "98": "QJ1-15",
   "99": "QJ1-15:c",
   "101": "QJ1-16",
   "102": "QJ1-16:c",
   "106": "QJ1-17",
   "107": "QJ1-17:c",
   "108": "QJ1-18",
   "109": "QJ1-18:c",
   "114": "QJ1-19",
   "115": "QJ1-19:c",
   "120": "QJ1-20",
   "121": "QJ1-20:c",
   "123": "QJ1-21",
   "124": "QJ1-21:c",
   "128": "ex2"
  },
  "qs": [
   {
    "num": "J1-1",
    "p": 7,
    "q": "Constat d'audit : le port 80 du portail reste ouvert sans redirection. Vous apprenez que d'anciens capteurs, non modifiables avant trois mois, n'envoient leurs mesures qu'en HTTP. Que proposez-vous ?",
    "o": [
     "Rediriger tout le trafic du port 80 vers 443, les anciens capteurs suivront la redirection",
     "Fermer le port 80 immédiatement pour tous, car la conformité à la PSSI passe avant le suivi des mesures",
     "Rediriger les navigateurs vers 443 et donner aux capteurs une entrée dédiée, filtrée et datée",
     "Garder le port 80 ouvert à tous jusqu'au remplacement des capteurs, en journalisant davantage"
    ],
    "rap": "Une exception de sécurité se définit par sa source, sa durée et son responsable. Un vieil appareil ne sait pas toujours suivre une consigne envoyée par le serveur."
   },
   {
    "num": "J1-2",
    "p": 9,
    "q": "On vous annonce que le VLAN 80 (DMZ) est « segmenté ». Quelles observations le prouvent réellement ? (plusieurs réponses)",
    "o": [
     "Le portail répond normalement depuis Internet et depuis le réseau des soignants",
     "Depuis srv-lb01, seuls les flux de la matrice aboutissent lors d'un essai port par port autorisé",
     "Depuis srv-lb01, l'essai vers srv-db01 en 5432 échoue et laisse une trace au pare-feu",
     "Le VLAN 80 existe sur les commutateurs et porte ses propres adresses en 10.20.80.0/24",
     "La règle d'interdiction figure dans le dossier d'architecture validé"
    ],
    "multi": true,
    "k": 2,
    "rap": "Conçu, réalisé, prouvé : ce sont trois niveaux différents. Demandez-vous ce que chaque observation démontre vraiment."
   },
   {
    "num": "J1-3",
    "p": 17,
    "q": "srv-labo a reçu une session venue de l'automate biomédical 10.20.50.8, alors que fw-central ne montre aucune connexion de cette adresse ce jour-là (toute connexion y est journalisée). Quelle hypothèse vérifier d'abord ?",
    "o": [
     "Un autre chemin relie l'automate au réseau sans passer par fw-central",
     "Le serveur invente l'adresse source, il n'y a donc rien à vérifier côté réseau",
     "Une règle trop large de fw-central a laissé passer la session sans que cela se voie dans le journal",
     "La traduction d'adresses a remplacé l'origine et efface la connexion des journaux internes"
    ],
    "rap": "Un point de contrôle ne journalise que ce qui le traverse."
   },
   {
    "num": "J1-4",
    "p": 21,
    "q": "Politique sortante proposée : « VLAN 20 (serveurs) vers Internet, TCP 443 : accepter ; tout autre sortant : refuser ». Quelles critiques sont fondées ? (plusieurs réponses)",
    "o": [
     "Les réponses des sites joints seront refusées faute de règle en entrée",
     "Un logiciel malveillant peut sortir en HTTPS vers n'importe quelle destination",
     "La règle permet aussi à Internet d'ouvrir des connexions vers les serveurs",
     "Les bases obtiennent un accès à Internet dont elles n'ont pas besoin",
     "La règle bloque les mises à jour qui passent par HTTPS"
    ],
    "multi": true,
    "k": 2,
    "rap": "Une règle se lit par ses critères : source, destination, service. Le suivi d'état gère le retour d'une connexion autorisée."
   },
   {
    "num": "J1-5",
    "p": 28,
    "q": "Une faille de la passerelle VPN était exploitée depuis dix jours quand le correctif est sorti. La vôtre était exposée. Quelles actions sont nécessaires ? (plusieurs réponses)",
    "o": [
     "Restaurer la sauvegarde de configuration d'hier et considérer l'état comme sain",
     "Appliquer le correctif puis redémarrer, ce qui suffit à écarter un attaquant déjà entré",
     "Renouveler les secrets et fermer les sessions que la passerelle manipulait, selon l'enquête",
     "Attendre la fin de l'enquête avant d'appliquer le correctif",
     "Chercher des traces sur la période antérieure au correctif, sur la passerelle et derrière elle"
    ],
    "multi": true,
    "k": 2,
    "rap": "Un correctif ferme une faille. Il ne dit rien de ce qui s'est passé avant lui."
   },
   {
    "num": "J1-6",
    "p": 34,
    "q": "Poste administratif piégé, appel vers l'attaquant en HTTPS via un proxy qui accepte toute destination, puis accès à la base. Quelles mesures coupent réellement la chaîne ? (plusieurs réponses)",
    "o": [
     "Chiffrer par TLS la liaison entre les postes et la base de données",
     "Refuser en entrée depuis Internet le port utilisé par l'attaquant",
     "Refuser le port des bases à tout ce qui n'est pas serveur applicatif",
     "Faire refuser par le proxy les destinations inconnues ou signalées",
     "Ajouter une traduction d'adresses entre les postes et les serveurs"
    ],
    "multi": true,
    "k": 2,
    "rap": "Pour chaque étape, cherchez qui ouvre la connexion et vers où."
   },
   {
    "num": "J1-7",
    "p": 39,
    "q": "L'équipe applicative demande : « Ouvrez TCP 1024 à 65535 des serveurs applicatifs vers srv-db01, le port de la base est dynamique. » Quelle réponse est la meilleure ?",
    "o": [
     "Accepter la plage, mais seulement depuis les deux serveurs applicatifs, car cela limite déjà assez le risque",
     "Accepter la plage pendant un mois avec journalisation, et décider plus tard de la suite",
     "Ouvrir le port 5432 dans les deux sens, pour que la base puisse répondre aux applications",
     "Vérifier sur le serveur le port réellement écouté, puis n'ouvrir que celui-là aux deux serveurs applicatifs"
    ],
    "rap": "Une demande d'ouverture décrit un besoin supposé. Comment le constater sur la machine ?"
   },
   {
    "num": "J1-8",
    "p": 46,
    "q": "Vous revoyez l'architecture. Quels placements respectent les principes vus ? (plusieurs réponses)",
    "o": [
     "Le relais qui reçoit les courriels d'Internet en DMZ",
     "Le poste d'administration dans le réseau bureautique, avec un antivirus renforcé",
     "Le serveur de sauvegarde dans une zone distincte de la production",
     "La base de TéléSuivi en DMZ, pour raccourcir le chemin du répartiteur",
     "Le serveur de collecte des journaux dans une zone d'administration isolée"
    ],
    "multi": true,
    "k": 3,
    "rap": "La DMZ (zone démilitarisée) reçoit ce qui doit être joint depuis Internet. Les fonctions sensibles ont leurs propres zones."
   },
   {
    "num": "J1-9",
    "p": 51,
    "q": "Après une intrusion, la direction veut des journaux exploitables comme éléments de preuve sur six mois. Quelles mesures y contribuent ? (plusieurs réponses)",
    "o": [
     "Conserver les événements dans leur format d'origine jusqu'à la collecte",
     "Agrandir la rotation locale du pare-feu pour garder six mois sur l'équipement",
     "Ne conserver qu'un résumé quotidien des refus, plus rapide à lire",
     "Synchroniser les horloges de tous les équipements sur des sources cohérentes",
     "Envoyer les journaux vers un serveur dédié à l'accès restreint"
    ],
    "multi": true,
    "k": 3,
    "rap": "Une preuve doit être datée, protégée contre la modification et rester complète."
   },
   {
    "num": "J1-10",
    "p": 59,
    "q": "Le Centre d'imagerie, sans informaticien sur place, veut publier un portail de résultats pour les médecins de ville. Quelle évolution est la plus proportionnée ?",
    "o": [
     "Déployer d'abord le Zero Trust sur tout l'établissement, puis publier",
     "Héberger le portail en DMZ au site central, le site y déposant ses résultats par le lien protégé",
     "Publier le portail depuis le réseau interne du site, par une redirection de port sur la box",
     "Installer sur le site deux pare-feux de marques différentes encadrant une DMZ locale pour le portail"
    ],
    "rap": "Une architecture n'est sûre que si quelqu'un peut l'exploiter tous les jours."
   },
   {
    "num": "J1-11",
    "p": 65,
    "q": "Quatre constats à traiter. Dans quel ordre ?",
    "o": [
     "2, puis 4, puis 3, puis 1",
     "2, puis 1, puis 3, puis 4",
     "1, puis 2, puis 3, puis 4",
     "4, puis 2, puis 1, puis 3"
    ],
    "code": "1  Journaux du pare-feu conservés 7 jours\n2  Base de santé joignable depuis Internet\n3  Aucune alerte sur les échecs de connexion\n4  Règles jamais revues depuis trois ans",
    "rap": "Comparez pour chaque constat le dommage possible dès aujourd'hui et ce qui serait perdu en attendant."
   },
   {
    "num": "J1-12",
    "p": 76,
    "q": "Lisez la table de suivi de fw-central. Quelles lectures sont justes ? (plusieurs réponses)",
    "o": [
     "Les lignes SYN_RECV sont des connexions établies et légitimes",
     "SYN_SENT prouve que des données de la base ont déjà été transmises",
     "La base 10.20.20.31 tente de sortir vers une adresse externe : à traiter",
     "La première ligne montre que le serveur a ouvert la connexion vers le soignant",
     "La masse de SYN_RECV évoque une inondation de SYN contre le portail"
    ],
    "code": "tcp ESTABLISHED 10.20.30.15:51514 -> 10.20.80.20:443\ntcp SYN_SENT    10.20.20.31:40110 -> 198.51.100.201:443\ntcp SYN_RECV    198.51.100.9:3001 -> 10.20.80.20:443\n... 4 000 lignes SYN_RECV, ports sources variés",
    "multi": true,
    "k": 2,
    "rap": "SYN_SENT : demande envoyée, sans réponse encore. SYN_RECV : demande reçue, ouverture non terminée."
   },
   {
    "num": "J1-13",
    "p": 81,
    "q": "Le portail ne répond plus depuis Internet après cette modification de fw-central. Pourquoi ?",
    "o": [
     "Il manque la règle de retour du serveur vers Internet pour le port 443",
     "La politique « drop » s'applique avant la traduction et rejette le paquet",
     "La traduction de destination devrait avoir lieu après le filtrage, au point postrouting",
     "La règle de transit vise l'adresse publique, déjà remplacée par 10.20.80.20"
    ],
    "code": "chain pre  { type nat hook prerouting priority dstnat;\n  iifname \"wan0\" tcp dport 443 dnat ip to 10.20.80.20 }\nchain transit { type filter hook forward priority filter; policy drop;\n  ct state established,related accept\n  iifname \"wan0\" ip daddr 203.0.113.10 tcp dport 443 accept }",
    "rap": "Retrouvez l'ordre des points de passage d'un paquet : prerouting, routage, forward, postrouting."
   },
   {
    "num": "J1-14",
    "p": 89,
    "q": "Une injection dans le formulaire du portail arrive en HTTPS sur le port 443. Quelles affirmations sont justes ? (plusieurs réponses)",
    "o": [
     "Un pare-feu à états l'accepte : le flux correspond à une règle légitime",
     "La correction du code reste nécessaire même avec un WAF",
     "Un équipement nouvelle génération la bloque toujours, sans déchiffrer",
     "Un WAF ne peut l'analyser que s'il voit la requête déchiffrée",
     "Un filtre sans état sur le port 443 la détecte mieux qu'un pare-feu à états"
    ],
    "multi": true,
    "k": 3,
    "rap": "Sans déchiffrement, un équipement voit les adresses et les ports, pas le contenu de la requête."
   },
   {
    "num": "J1-15",
    "p": 98,
    "q": "Un collègue a ajouté la ligne repérée « + » avant la règle finale. Quelles conséquences sont exactes ?",
    "o": [
     "La DMZ peut ouvrir tout flux à travers le pare-feu, sans trace de refus",
     "Rien ne change pour les bases, protégées par la politique par défaut",
     "La DMZ peut répondre aux patients, ce qui lui était impossible auparavant",
     "Seul le port 443 de la DMZ est concerné, comme pour la règle du dessus"
    ],
    "code": "  ct state established,related accept\n  iifname \"wan0\"   ip daddr 10.20.80.20 tcp dport 443 accept\n+ iifname \"vlan80\" ct state new accept\n  log prefix \"REFUS \" counter drop",
    "rap": "Lisez ce que la ligne ajoutée ne précise pas."
   },
   {
    "num": "J1-16",
    "p": 101,
    "q": "Un métier a besoin que le VLAN 10 joigne « tous les serveurs ». La règle « VLAN 10 vers toute destination : accepter » est placée en tête, avant la protection du pare-feu. Quel est l'effet le plus grave ?",
    "o": [
     "Le pare-feu rejette la politique, deux règles ne pouvant se contredire",
     "Les autres VLAN profitent eux aussi de l'ouverture, car la règle est la première",
     "Le VLAN 10 atteint aussi le pare-feu et sa protection n'est jamais lue pour lui",
     "La journalisation de la règle finale cesse pour toutes les zones du réseau"
    ],
    "rap": "Les règles sont lues de haut en bas ; la première qui correspond décide."
   },
   {
    "num": "J1-17",
    "p": 106,
    "q": "Dans cette politique, quelles règles ne produiront jamais d'effet ? (plusieurs réponses)",
    "o": [
     "La règle 4 : le refus du VLAN 40",
     "La règle 2 : le refus vers la base",
     "La règle 1 : l'ouverture du VLAN 30",
     "La règle 3 : l'accès à l'application",
     "La règle 5 : l'exception d'un poste"
    ],
    "code": "1 accepter  VLAN 30 -> VLAN 20          tout\n2 refuser   VLAN 30 -> srv-db01         TCP 5432\n3 accepter  VLAN 30 -> srv-app01        TCP 443\n4 refuser   VLAN 40 -> VLAN 20          tout\n5 accepter  poste 10.20.40.10 -> srv-app01  TCP 443",
    "multi": true,
    "k": 3,
    "rap": "Pour chaque règle, cherchez plus haut une règle qui couvre déjà les mêmes paquets."
   },
   {
    "num": "J1-18",
    "p": 108,
    "q": "Revue d'un jeu de règles TéléSuivi proposé par un prestataire. Quelles lignes sont des anomalies à corriger avant mise en service ? (plusieurs réponses)",
    "o": [
     "Ligne A : publication du portail",
     "Ligne D : applications vers les bases",
     "Ligne E : sorties libres des serveurs",
     "Ligne C : tout le réseau serveurs vers la sauvegarde",
     "Ligne B : administration ouverte à Internet"
    ],
    "code": "A accepter Internet      -> srv-lb01     TCP 443\nB accepter Internet      -> VLAN 80      TCP 22\nC accepter VLAN 20       -> VLAN 90      tout\nD accepter srv-app01/02  -> srv-db01/02  TCP 5432\nE accepter VLAN 20       -> Internet     tout",
    "multi": true,
    "k": 3,
    "rap": "Pour chaque ligne : la source est-elle précise, la destination aussi, et le service est-il justifié par la matrice ?"
   },
   {
    "num": "J1-19",
    "p": 114,
    "q": "La règle « serveur de reprise vers bases » n'a aucun passage depuis six mois. Elle servirait à l'exercice annuel de reprise. Quelles actions sont adaptées ? (plusieurs réponses)",
    "o": [
     "Vérifier que la règle journalise bien, sans quoi l'absence de trace ne prouve rien",
     "La supprimer, puisque six mois sans trafic démontrent qu'elle est morte",
     "L'élargir à tout le réseau serveurs pour éviter un échec le jour de l'exercice",
     "Confirmer l'usage avec le responsable et inscrire dans le commentaire l'échéance de revue",
     "La remonter en tête de politique pour observer si elle reçoit enfin du trafic"
    ],
    "multi": true,
    "k": 2,
    "rap": "Un compteur à zéro peut avoir plusieurs causes. Lesquelles ?"
   },
   {
    "num": "J1-20",
    "p": 120,
    "q": "Quelle ligne impose d'agir en premier ?",
    "o": [
     "09:31 : un poste administratif a cherché à joindre la base de données",
     "02:14 : une adresse d'Internet a essayé le port d'administration",
     "09:32 : un invité a tenté d'atteindre l'annuaire des comptes",
     "03:02 : une base a réussi à sortir vers une adresse externe"
    ],
    "code": "02:14 DROP   IN=wan0   SRC=198.51.100.45 DST=203.0.113.10 DPT=22\n03:02 ACCEPT IN=vlan20 SRC=10.20.20.31   DST=203.0.113.91 DPT=443\n09:31 DROP   IN=vlan40 SRC=10.20.40.77   DST=10.20.20.31  DPT=5432\n09:32 DROP   IN=vlan70 SRC=10.20.70.12   DST=10.20.20.11  DPT=445",
    "rap": "Distinguez une tentative arrêtée d'une connexion aboutie."
   },
   {
    "num": "J1-21",
    "p": 123,
    "q": "Lisez la protection du pare-feu. Quels défauts relevez-vous ? (plusieurs réponses)",
    "o": [
     "Le refus du port 23 empêche l'administration chiffrée",
     "La politique « accept » ouvrirait tout si la ligne « drop » était retirée",
     "La journalisation placée après « drop » ne sera jamais exécutée",
     "SSH est accepté depuis n'importe quelle source",
     "Accepter « established » permet à un inconnu d'ouvrir une session"
    ],
    "code": "chain entree { type filter hook input priority filter; policy accept;\n  ct state established,related accept\n  tcp dport 22 accept\n  tcp dport 23 drop\n  drop\n  log prefix \"REFUS-FW \" }",
    "multi": true,
    "k": 3,
    "rap": "Regardez trois choses : la politique par défaut, la source acceptée, et l'ordre entre journal et refus."
   }
  ]
 },
 "DEF31J2": {
  "titre": "Jour 2 · Filtrage, proxy, VPN",
  "pages": {
   "6": "QJ2-1",
   "7": "QJ2-1:c",
   "8": "QJ2-2",
   "9": "QJ2-2:c",
   "15": "QJ2-3",
   "16": "QJ2-3:c",
   "19": "QJ2-4",
   "20": "QJ2-4:c",
   "22": "QJ2-5",
   "23": "QJ2-5:c",
   "27": "QJ2-6",
   "28": "QJ2-6:c",
   "32": "QJ2-7",
   "33": "QJ2-7:c",
   "36": "QJ2-8",
   "37": "QJ2-8:c",
   "42": "QJ2-9",
   "43": "QJ2-9:c",
   "45": "QJ2-10",
   "46": "QJ2-10:c",
   "51": "QJ2-11",
   "52": "QJ2-11:c",
   "56": "QJ2-12",
   "57": "QJ2-12:c",
   "58": "QJ2-13",
   "59": "QJ2-13:c",
   "62": "ex3",
   "66": "QJ2-14",
   "67": "QJ2-14:c",
   "71": "QJ2-15",
   "72": "QJ2-15:c",
   "76": "QJ2-16",
   "77": "QJ2-16:c",
   "82": "QJ2-17",
   "83": "QJ2-17:c",
   "87": "QJ2-18",
   "88": "QJ2-18:c",
   "89": "QJ2-19",
   "90": "QJ2-19:c",
   "94": "QJ2-20",
   "95": "QJ2-20:c",
   "97": "QJ2-21",
   "98": "QJ2-21:c",
   "103": "QJ2-22",
   "104": "QJ2-22:c",
   "107": "ex4"
  },
  "qs": [
   {
    "num": "J2-1",
    "p": 6,
    "q": "Un administrateur ajoute la règle 3 pour fermer RDP (bureau à distance) depuis Internet. Les connexions passent toujours. Pourquoi ?",
    "o": [
     "nftables applique toujours en premier les règles « accept », puis seulement les règles « drop ».",
     "La règle 2 accepte déjà ces paquets : la chaîne s'arrête à la première acceptation.",
     "Le port 3389 utilise surtout UDP, et une règle écrite avec « tcp dport » ne peut donc jamais arrêter ces connexions.",
     "La politique « drop » de la chaîne annule la règle 3, qui ferait double emploi avec elle."
    ],
    "code": "chain forward { type filter hook forward priority 0; policy drop;\n  1: ct state established,related accept\n  2: ip daddr 10.20.80.20 meta l4proto tcp accept\n  3: iifname \"wan0\" tcp dport 3389 drop\n}",
    "rap": "Dans une chaîne, « accept » et « drop » sont des verdicts : que devient un paquet qui en a reçu un ?"
   },
   {
    "num": "J2-2",
    "p": 8,
    "q": "L'équipe veut savoir demain qui a tenté de joindre les bases depuis le VLAN invités. Quelle règle répond au besoin ?",
    "o": [
     "ip saddr 10.20.70.0/24 ip daddr 10.20.20.0/24 drop log prefix \"INV-SRV \" counter",
     "ip saddr 10.20.70.0/24 ip daddr 10.20.20.0/24 counter accept",
     "ip saddr 10.20.70.0/24 ip daddr 10.20.20.0/24 drop",
     "ip saddr 10.20.70.0/24 ip daddr 10.20.20.0/24 log prefix \"INV-SRV \" drop"
    ],
    "rap": "Une règle s'exécute de gauche à droite. Un verdict termine sa lecture."
   },
   {
    "num": "J2-3",
    "p": 15,
    "q": "Un filtre SANS état n'a que la règle ci-dessous, puis refuse tout. Le poste envoie sa demande vers le web, mais rien ne revient. Quelle correction est la plus sûre ?",
    "o": [
     "Passer la politique par défaut à « accept » en entrée, pour laisser revenir les réponses.",
     "Ajouter un suivi d'état qui accepte les paquets « established, related ».",
     "Accepter tout ce qui vient d'Internet depuis le port source 443, quel que soit le port visé.",
     "Ajouter une règle sortante sur le port 80, car la réponse emprunte ce port."
    ],
    "code": "chain forward { type filter hook forward priority 0; policy drop;\n  iifname \"vlan30\" oifname \"wan0\" tcp dport 443 accept\n}",
    "rap": "Le port source est choisi par l'émetteur. Le suivi d'état, lui, se souvient de la demande."
   },
   {
    "num": "J2-4",
    "p": 19,
    "q": "Sur l'interface Internet de fw-central, quels paquets entrants doivent être refusés d'office ?",
    "o": [
     "Tout paquet portant le drapeau SYN.",
     "Source 127.0.0.1 (boucle locale).",
     "Source 198.51.100.25 (client public) vers le portail 203.0.113.10, port de destination 443, drapeau SYN seul.",
     "Source 10.20.20.11 (adresse de l'annuaire interne).",
     "Source 192.168.1.15 (plage privée)."
    ],
    "multi": true,
    "k": 3,
    "rap": "Certaines adresses ne peuvent pas exister comme source sur Internet."
   },
   {
    "num": "J2-5",
    "p": 22,
    "q": "Après un durcissement, les soignants voient la page de TéléSuivi mais l'envoi d'une imagerie jointe reste bloqué. La règle ajoutée refuse tout ICMP. Quelle est l'explication la plus probable ?",
    "o": [
     "Les messages ICMP signalant un paquet trop grand sont perdus : l'émetteur ne s'adapte pas.",
     "Le suivi d'état oublie la connexion dès que le volume transféré dépasse celui de la première page affichée.",
     "Les images passent en UDP, que la règle ICMP bloque par la même occasion.",
     "Le port 443 est saturé par les images, et le pare-feu abandonne la connexion."
    ],
    "rap": "MTU : taille maximale d'un paquet sur un lien. Qui prévient l'émetteur quand un paquet est trop grand ?"
   },
   {
    "num": "J2-6",
    "p": 27,
    "q": "Sans déchiffrement, un salarié visite https://forum.exemple.example/sante/mon-dossier?id=12 via le proxy explicite. Qu'est-ce que le proxy peut journaliser ?",
    "o": [
     "Le nom forum.exemple.example et le port 443.",
     "Le contenu de la page renvoyée par le serveur.",
     "Le chemin /sante/mon-dossier consulté sur ce site.",
     "La valeur du paramètre id=12 de l'adresse.",
     "L'heure, l'identité authentifiée et le volume échangé."
    ],
    "multi": true,
    "k": 2,
    "rap": "Avec la méthode CONNECT, le client demande un tunnel vers un nom et un port, puis chiffre."
   },
   {
    "num": "J2-7",
    "p": 32,
    "q": "Après la mise en place du proxy inverse, les journaux de l'application ne montrent plus qu'une seule adresse source : 10.20.80.20. Que faire ?",
    "o": [
     "Supprimer le proxy inverse, qui rend désormais impossible toute enquête sur les accès.",
     "Ouvrir le port 443 des serveurs d'application directement depuis Internet.",
     "Transmettre l'adresse cliente dans X-Forwarded-For et ne la croire que venant du proxy.",
     "Faire confiance à l'en-tête X-Forwarded-For quelle que soit l'origine de la requête reçue."
    ],
    "rap": "Un proxy inverse ouvre sa propre connexion vers l'application. Un en-tête peut être écrit par n'importe quel client."
   },
   {
    "num": "J2-8",
    "p": 36,
    "q": "Lisez cet extrait Squid. Un poste administratif (10.20.40.8) demande un site qui n'est dans aucune liste. Que se passe-t-il ?",
    "o": [
     "La demande est acceptée : sans correspondance, Squid applique l'inverse de la dernière ligne.",
     "Squid refuse de démarrer, car la liste des accès n'est pas terminée par « all ».",
     "La demande est refusée : Squid, comme tout pare-feu, refuse toujours ce qui n'est pas explicitement autorisé.",
     "La demande est refusée par la dernière ligne, qui s'applique à tout ce qui reste."
    ],
    "code": "acl soin src 10.20.30.0/24\nacl editeur dstdomain .editeur.example\nacl bloques dstdomain .malveillant.example\nhttp_access allow soin editeur\nhttp_access deny bloques",
    "rap": "Rappelez-vous ce que fait Squid quand aucune ligne http_access ne correspond."
   },
   {
    "num": "J2-9",
    "p": 42,
    "q": "Voici le journal du proxy (fictif). Quelles lectures sont justes ?",
    "o": [
     "La ligne TCP_TUNNEL/200 prouve que le fichier transféré était sain.",
     "Les refus montrent que l'incident est terminé, puisque rien n'est sorti.",
     "Le poste 10.20.40.77 insiste vers une destination refusée à intervalle régulier.",
     "Le serveur de base 10.20.20.31 qui demande un site externe est anormal."
    ],
    "code": "10:00:05 10.20.40.77 TCP_DENIED/403 CONNECT maj-rapide.example:443\n10:01:05 10.20.40.77 TCP_DENIED/403 CONNECT maj-rapide.example:443\n10:02:05 10.20.40.77 TCP_DENIED/403 CONNECT maj-rapide.example:443\n10:02:11 10.20.20.31 TCP_DENIED/403 CONNECT depot.partage.example:443\n10:03:40 10.20.30.10 TCP_TUNNEL/200 CONNECT labo.editeur.example:443",
    "multi": true,
    "k": 2,
    "rap": "Regardez la régularité des heures, puis le rôle de chaque machine."
   },
   {
    "num": "J2-10",
    "p": 45,
    "q": "Le proxy filtre, mais un programme malveillant atteint toujours Internet depuis un poste soignant. Quelle cause faut-il vérifier en premier ?",
    "o": [
     "Le poste utilise un certificat expiré, qui désactive le filtrage de sortie.",
     "Le proxy n'inspecte pas le chiffrement, ce qui laisse le programme passer librement.",
     "La liste de blocage du proxy est trop courte et doit être complétée avec de nouveaux noms.",
     "Une règle du pare-feu laisse le poste sortir directement, sans passer par le proxy."
    ],
    "rap": "Un contrôle ne vaut que si le trafic est obligé de passer par lui."
   },
   {
    "num": "J2-11",
    "p": 51,
    "q": "NOVARIA veut activer le déchiffrement HTTPS sur le proxy. Quelles mesures doivent figurer dans le projet ?",
    "o": [
     "Conserver le contenu de toutes les pages pendant un an, pour les enquêtes.",
     "Informer chaque salarié et décrire le fonctionnement du dispositif.",
     "Limiter et tracer l'accès des administrateurs aux journaux, avec MFA.",
     "Exclure du déchiffrement les banques et les sites de santé.",
     "Ne rien annoncer, pour que les attaquants internes ne se méfient pas."
    ],
    "multi": true,
    "k": 3,
    "rap": "Déchiffrer donne accès à des données personnelles : pensez information, proportion et accès."
   },
   {
    "num": "J2-12",
    "p": 56,
    "q": "Un faux courriel part d'un domaine ressemblant, « n0varia.example ». SPF, DKIM et DMARC de ce faux domaine sont corrects. Que faut-il conclure ?",
    "o": [
     "Le message est légitime, puisque les trois vérifications réussissent toutes pour lui.",
     "La politique DMARC de NOVARIA aurait dû le rejeter automatiquement à la réception.",
     "Les contrôles disent que le message vient bien de ce faux domaine, rien de plus.",
     "SPF est mal réglé chez NOVARIA et doit être durci pour bloquer les imitations."
    ],
    "rap": "SPF, DKIM et DMARC répondent à la question « ce message vient-il bien de ce domaine ? »."
   },
   {
    "num": "J2-13",
    "p": 58,
    "q": "Le laboratoire doit joindre un seul portail éditeur depuis trois serveurs. Quelle solution est la mieux adaptée ?",
    "o": [
     "Mettre en place un proxy inverse devant ces trois serveurs pour contrôler leurs sorties.",
     "Autoriser ces trois serveurs, via le proxy, vers ce seul nom, et journaliser le reste.",
     "Autoriser dans le pare-feu l'adresse IP actuelle du portail depuis tout le réseau.",
     "Ouvrir le port 443 sortant depuis tout le VLAN serveurs, puis surveiller les volumes."
    ],
    "rap": "Appliquez le moindre privilège aux deux bouts : qui sort, et vers quoi."
   },
   {
    "num": "J2-14",
    "p": 66,
    "q": "Un tunnel IPsec relie l'imagerie au site central. Qu'est-ce qu'un observateur placé sur Internet peut apprendre ?",
    "o": [
     "Le nom des patients contenu dans les fichiers transférés.",
     "Les heures et le volume des échanges.",
     "Les adresses privées des postes et des serveurs.",
     "Les adresses publiques des deux passerelles.",
     "Le port du service interne appelé, par exemple 443."
    ],
    "multi": true,
    "k": 2,
    "rap": "En mode tunnel, le paquet d'origine est placé, chiffré, dans un nouveau paquet."
   },
   {
    "num": "J2-15",
    "p": 71,
    "q": "Un prestataire propose « un tunnel IPsec en AH, plus rapide ». Que répondez-vous ?",
    "o": [
     "Refuser : avec AH les données des patients circuleraient en clair ; demander ESP avec intégrité.",
     "Refuser AH et demander ESP sans contrôle d'intégrité, afin de conserver toute la vitesse que le prestataire annonce.",
     "Accepter en mode transport, car le mode apporte à lui seul la confidentialité attendue.",
     "Accepter : AH chiffre les données et ajoute la protection des adresses, ce qui est préférable."
    ],
    "rap": "AH signifie « Authentication Header » : relisez ce que ce nom promet, et ce qu'il ne promet pas."
   },
   {
    "num": "J2-16",
    "p": 76,
    "q": "Un attaquant a enregistré des mois de trafic chiffré, puis vole la clé privée du certificat de la passerelle. Avec IKEv2 et la confidentialité persistante, que peut-il faire ?",
    "o": [
     "Déchiffrer tout l'historique, car la clé du certificat chiffre les données échangées.",
     "Déchiffrer uniquement les échanges effectués avant le premier renouvellement des clés.",
     "Rien du tout, ni aujourd'hui ni demain, puisque le tunnel utilise la confidentialité persistante.",
     "Se faire passer pour la passerelle tant que le certificat n'est pas révoqué."
    ],
    "rap": "Le certificat sert à prouver une identité. Les clés de session viennent d'un échange éphémère."
   },
   {
    "num": "J2-17",
    "p": 82,
    "q": "Un radiologue doit consulter, de chez lui, une seule application web de l'hôpital, depuis le poste fourni par NOVARIA. Quelle solution respecte le mieux le moindre privilège ?",
    "o": [
     "Un VPN d'accès distant donnant le même accès réseau que s'il était à son bureau.",
     "Un tunnel site à site entre la passerelle de son domicile et fw-central, permanent.",
     "Un accès limité à cette application, avec authentification multifacteur et journalisation.",
     "La publication directe de l'application sur Internet, protégée par un mot de passe robuste."
    ],
    "rap": "Demandez-vous ce que l'utilisateur pourrait atteindre d'autre avec chaque solution."
   },
   {
    "num": "J2-18",
    "p": 87,
    "q": "Lisez le journal du tunnel. Où chercher en premier ?",
    "o": [
     "Le certificat de fw-central, probablement expiré depuis la dernière mise à jour.",
     "La règle de pare-feu bloquant le port UDP 500 entre les deux sites.",
     "Les listes d'algorithmes proposées et acceptées par les deux passerelles.",
     "La liste des réseaux protégés déclarée des deux côtés du tunnel."
    ],
    "code": "[IKE] initiating IKE_SA central[1] to 203.0.113.2\n[NET] sending packet: from 198.51.100.10[500] to 203.0.113.2[500]\n[NET] received packet: from 203.0.113.2[500] to 198.51.100.10[500]\n[ENC] parsed IKE_SA_INIT response 0 [ N(NO_PROP) ]\n[IKE] received NO_PROPOSAL_CHOSEN notify error",
    "rap": "Une réponse reçue prouve que le chemin fonctionne. Lisez ensuite le motif du refus."
   },
   {
    "num": "J2-19",
    "p": 89,
    "q": "Le tunnel est « établi » (IKE SA), mais le tunnel de données est refusé avec TS_UNACCEPTABLE. Côté rt-site : 10.22.30.0/24 ↔ 10.20.20.0/24. Côté fw-central : 10.20.20.0/24 ↔ 10.22.40.0/24. Quelle correction ?",
    "o": [
     "Changer les algorithmes ESP, car ce message signale un désaccord de chiffrement.",
     "Corriger sur fw-central le réseau distant en 10.22.30.0/24, miroir de rt-site.",
     "Élargir des deux côtés à 10.0.0.0/8, pour que toute combinaison soit acceptée.",
     "Redémarrer les deux passerelles jusqu'à ce que la négociation réussisse enfin."
    ],
    "rap": "Les sélecteurs de trafic décrivent les réseaux autorisés dans le tunnel, vus de chaque côté."
   },
   {
    "num": "J2-20",
    "p": 94,
    "q": "Après la mise en service du tunnel, un poste infecté du site distant chiffre des fichiers sur un serveur central. Quelle mesure aurait le mieux limité cela ?",
    "o": [
     "Le passage en mode transport, qui laisse voir au pare-feu central les adresses d'origine des postes du site distant.",
     "Une clé pré-partagée plus longue et renouvelée chaque mois sur les deux passerelles.",
     "Un algorithme de chiffrement plus fort entre les deux passerelles du tunnel IPsec.",
     "Un filtrage à la sortie du tunnel n'autorisant que les services nécessaires au laboratoire."
    ],
    "rap": "Un tunnel protège le transport. Qui contrôle ce qui en sort ?"
   },
   {
    "num": "J2-21",
    "p": 97,
    "q": "La direction veut autoriser le tunnel partagé « pour que les visioconférences soient fluides ». Quelle réponse est la plus juste ?",
    "o": [
     "Expliquer le risque, mesurer le besoin, et préférer augmenter la capacité du tunnel.",
     "Accepter pour les administrateurs seulement, qui savent reconnaître les sites dangereux.",
     "Refuser sans discussion, car aucune organisation ne peut techniquement autoriser ce réglage.",
     "Accepter, car le chiffrement du tunnel protège aussi le trafic qui sort directement vers Internet."
    ],
    "rap": "Tunnel partagé : une partie du trafic sort sans passer par l'entreprise. Quel est le besoin réel ?"
   },
   {
    "num": "J2-22",
    "p": 103,
    "q": "Lisez la supervision (fictive). Quel est le premier geste ?",
    "o": [
     "Ignorer, car les données passent dans un tunnel chiffré et sont donc protégées.",
     "Alerter, identifier la machine qui envoie, et vérifier avec le métier ce transfert.",
     "Augmenter le seuil d'alerte pour éviter que ce message ne se reproduise chaque nuit.",
     "Couper définitivement le tunnel et attendre la réunion hebdomadaire de sécurité."
    ],
    "code": "02:00-03:00  tunnel central  sortant 41 Go   (moyenne 0,8 Go)\n02:00-03:00  source dominante 10.22.30.44\n02:00-03:00  destination      10.20.20.21\n02:14        compte           maint-imagerie",
    "rap": "Comparez le volume à l'habitude, puis demandez-vous qui peut confirmer ce transfert."
   }
  ]
 },
 "DEF31J3": {
  "titre": "Jour 3 · Accès distants et détection",
  "pages": {
   "6": "QJ3-1",
   "7": "QJ3-1:c",
   "8": "QJ3-2",
   "9": "QJ3-2:c",
   "15": "QJ3-3",
   "16": "QJ3-3:c",
   "21": "QJ3-4",
   "22": "QJ3-4:c",
   "25": "QJ3-5",
   "26": "QJ3-5:c",
   "32": "QJ3-6",
   "33": "QJ3-6:c",
   "35": "QJ3-7",
   "36": "QJ3-7:c",
   "39": "QJ3-8",
   "40": "QJ3-8:c",
   "44": "QJ3-9",
   "45": "QJ3-9:c",
   "47": "QJ3-10",
   "48": "QJ3-10:c",
   "51": "ex5",
   "57": "QJ3-11",
   "58": "QJ3-11:c",
   "62": "QJ3-12",
   "63": "QJ3-12:c",
   "68": "QJ3-13",
   "69": "QJ3-13:c",
   "70": "QJ3-14",
   "71": "QJ3-14:c",
   "77": "QJ3-15",
   "78": "QJ3-15:c",
   "83": "QJ3-16",
   "84": "QJ3-16:c",
   "86": "QJ3-17",
   "87": "QJ3-17:c",
   "90": "ex6",
   "93": "QJ3-18",
   "94": "QJ3-18:c",
   "98": "TEST",
   "99": "TEST:c"
  },
  "qs": [
   {
    "num": "J3-1",
    "p": 6,
    "q": "Un tunnel site à site est établi et les compteurs montent. Quelle preuve montre que les flux interdits sont bien bloqués ?",
    "o": [
     "La liste des associations de sécurité affichée par la commande swanctl sur les deux passerelles.",
     "La copie du fichier de règles, commentée ligne par ligne et datée.",
     "La capture entre les passerelles, sur laquelle on ne voit que des paquets ESP chiffrés.",
     "Un essai d'accès interdit qui échoue, et la ligne de refus correspondante dans le journal."
    ],
    "rap": "Une configuration décrit une intention. Qu'est-ce qui montre un effet ?"
   },
   {
    "num": "J3-2",
    "p": 8,
    "q": "Le proxy journalise « CONNECT partage.example:443 » depuis un poste du laboratoire, sans déchiffrement. Qu'ignore-t-on ?",
    "o": [
     "L'heure de la demande.",
     "La destination demandée par le poste.",
     "La page précise consultée sur le site.",
     "L'adresse du poste à l'origine.",
     "Le nom des fichiers envoyés."
    ],
    "multi": true,
    "k": 2,
    "rap": "Distinguez l'enveloppe de la demande et ce qui circule une fois le tunnel ouvert."
   },
   {
    "num": "J3-3",
    "p": 15,
    "q": "Un éditeur dispose d'un compte « maintenance » permanent, au mot de passe connu de cinq techniciens, avec accès à tout le VLAN serveurs. Quels défauts relevez-vous ?",
    "o": [
     "Le prestataire ne devrait jamais avoir d'accès distant, quel que soit le contrat.",
     "Le compte est partagé : on ne sait pas qui a agi.",
     "L'accès est permanent alors que le besoin est ponctuel.",
     "La portée dépasse le besoin : tout le VLAN au lieu d'un serveur.",
     "Le mot de passe est connu de techniciens et non d'administrateurs de l'hôpital."
    ],
    "multi": true,
    "k": 3,
    "rap": "Passez l'accès au crible : qui, combien de temps, jusqu'où."
   },
   {
    "num": "J3-4",
    "p": 21,
    "q": "Les soignants reçoivent des notifications de connexion la nuit, et l'un d'eux finit par « Accepter ». Quelle réponse est la meilleure ?",
    "o": [
     "Bloquer toutes les connexions nocturnes depuis l'extérieur jusqu'à nouvel ordre de la direction générale.",
     "Couper la session, changer le mot de passe, enquêter, puis exiger une saisie de code affiché.",
     "Rappeler par courriel qu'il faut rester vigilant, sans toucher à la configuration.",
     "Désactiver le second facteur pour les soignants de nuit, qui sont trop sollicités."
    ],
    "rap": "Quand une demande frauduleuse a été acceptée, l'attaquant est peut-être déjà connecté."
   },
   {
    "num": "J3-5",
    "p": 25,
    "q": "Le service informatique veut fixer la règle pour les télétravailleurs du service administratif. Quel ensemble est cohérent ?",
    "o": [
     "Poste personnel avec antivirus, VPN ouvrant tout le réseau, code par courriel.",
     "Poste fourni, bureau à distance ouvert directement sur Internet, mot de passe long.",
     "Poste fourni, chiffré, tunnel complet, authentification multifacteur.",
     "Poste personnel libre, tunnel partagé, mot de passe changé chaque mois."
    ],
    "rap": "Vérifiez trois éléments pour chaque proposition : le poste, le chemin, l'identité."
   },
   {
    "num": "J3-6",
    "p": 32,
    "q": "Dans une politique, laquelle de ces règles est vérifiable telle quelle ?",
    "o": [
     "Une session éditeur expire après 4 heures et toute prolongation exige un ticket.",
     "Les utilisateurs distants font preuve de prudence quand ils se connectent aux outils.",
     "Les accès des prestataires sont sécurisés conformément à l'état de l'art du moment.",
     "Les connexions à risque sont surveillées attentivement par les équipes concernées."
    ],
    "rap": "Cherchez un nombre, un moyen ou une trace."
   },
   {
    "num": "J3-7",
    "p": 35,
    "q": "Un médecin perd son ordinateur fourni par l'hôpital un vendredi soir. Que doit permettre la politique ?",
    "o": [
     "S'appuyer sur un disque chiffré, dont l'état est connu à l'inventaire.",
     "Sanctionner la perte, afin que les déclarations deviennent moins fréquentes.",
     "Signaler à toute heure et révoquer sans attendre l'accès du poste.",
     "Attendre le lundi pour vérifier que le poste n'a pas simplement été oublié.",
     "Demander au médecin de changer lui-même son mot de passe dès son retour."
    ],
    "multi": true,
    "k": 2,
    "rap": "Pensez aux heures qui suivent la perte, et aux données restées sur le disque."
   },
   {
    "num": "J3-8",
    "p": 39,
    "q": "Un technicien a quitté l'éditeur il y a six mois. Son compte VPN nominatif fonctionne encore. Quelle action traite la cause, pas seulement le cas ?",
    "o": [
     "Créer un compte commun à l'éditeur, plus simple à fermer en fin de contrat.",
     "Imposer à tous les prestataires de changer leur mot de passe chaque mois.",
     "Prévoir au contrat la déclaration des départs, une expiration par défaut et une revue.",
     "Désactiver ce compte aujourd'hui et archiver la demande de fermeture dans la messagerie du service informatique."
    ],
    "rap": "Séparez la correction du cas présent et ce qui évitera le suivant."
   },
   {
    "num": "J3-9",
    "p": 44,
    "q": "Lisez le journal (fictif). Quelles anomalies justifient une action immédiate ?",
    "o": [
     "La connexion du compte a.petit à 08:12 depuis son adresse habituelle.",
     "Le compte m.duval réussit après des échecs répétés depuis la même adresse.",
     "Le même compte est connecté au même moment depuis deux adresses différentes.",
     "La présence du mot VPN sur chacune des lignes du journal."
    ],
    "code": "02:11:05 vpn m.duval ECHEC 198.51.100.77  (x 38 en 4 min)\n02:15:40 vpn m.duval SUCCES 198.51.100.77\n02:16:02 vpn m.duval SUCCES 203.0.113.20   (session ouverte)\n08:12:00 vpn a.petit SUCCES 198.51.100.25",
    "multi": true,
    "k": 2,
    "rap": "Comparez les heures, les adresses et la suite échec puis succès."
   },
   {
    "num": "J3-10",
    "p": 47,
    "q": "Une session éditeur suspecte est en cours sur un serveur. Que faites-vous en premier ?",
    "o": [
     "Effacer les journaux du bastion pour éviter qu'ils soient altérés par l'intrus.",
     "Éteindre le serveur sur le champ, pour être certain que l'attaquant perde tout accès.",
     "Attendre la fin de la session pour observer tout ce que fait la personne.",
     "Couper la session au bastion et bloquer le compte, puis préserver les journaux."
    ],
    "rap": "Tant que la session est ouverte, l'intrus peut agir. Pensez aussi à ce qui servira de preuve."
   },
   {
    "num": "J3-11",
    "p": 57,
    "q": "La sonde écoute entre fw-central et le commutateur. Quelles activités risquent de lui échapper ?",
    "o": [
     "Le contenu d'une requête HTTPS vers le portail.",
     "Une série de SYN venant d'Internet vers la DMZ.",
     "L'ouverture d'une connexion depuis un serveur vers Internet.",
     "Un échange entre deux serveurs du même VLAN.",
     "La destination IP d'un flux sortant chiffré."
    ],
    "multi": true,
    "k": 2,
    "rap": "Pour chaque activité : le trafic passe-t-il devant la sonde, et est-il lisible ?"
   },
   {
    "num": "J3-12",
    "p": 62,
    "q": "HOME_NET vaut 192.168.0.0/16 alors que l'hôpital utilise 10.20.0.0/16. Quel effet sur une règle « $EXTERNAL_NET any -> $HOME_NET 3389 » ?",
    "o": [
     "Elle reste muette : la destination réelle ne correspond plus au réseau déclaré.",
     "Elle fonctionne normalement, car les variables ne servent qu'à la documentation.",
     "Suricata détecte l'incohérence au démarrage et corrige la variable de lui-même.",
     "La règle alerte deux fois plus, car tous les réseaux sont désormais considérés comme externes."
    ],
    "rap": "HOME_NET doit décrire vos vrais réseaux. Que se passe-t-il si aucun paquet n'y correspond ?"
   },
   {
    "num": "J3-13",
    "p": 68,
    "q": "Que détecte cette règle (fictive) ?",
    "o": [
     "Une connexion chiffrée vers l'interface d'administration du portail, contenu compris.",
     "Une demande HTTP venant de l'extérieur vers un serveur protégé, dont l'adresse contient /admin.",
     "Toute page dont l'adresse contient « admin », demandée par un serveur interne de l'hôpital vers un site situé sur Internet.",
     "Le blocage immédiat de toute tentative d'accès à la page d'administration."
    ],
    "code": "alert http $EXTERNAL_NET any -> $HOME_NET any\n(msg:\"Acces admin depuis l'exterieur\";\n flow:established,to_server;\n http.uri; content:\"/admin\"; nocase;\n sid:1000003; rev:1;)",
    "rap": "Lisez dans l'ordre : l'action, le sens de la flèche, puis le motif cherché."
   },
   {
    "num": "J3-14",
    "p": 70,
    "q": "La politique interdit aux invités (10.20.70.0/24) tout accès à l'annuaire 10.20.20.11 sur le port 445. Quelle règle la traduit correctement ?",
    "o": [
     "alert tcp 10.20.20.11 445 -> 10.20.70.0/24 any (msg:\"Invite vers AD\"; flags:S; sid:1000010;)",
     "alert udp 10.20.70.0/24 any -> 10.20.20.11 445 (msg:\"Invite vers AD en datagrammes\"; sid:1000010;)",
     "drop tcp any any -> any 445 (msg:\"Tout acces au port 445 du reseau\"; flags:S; sid:1000010;)",
     "alert tcp 10.20.70.0/24 any -> 10.20.20.11 445 (msg:\"Invite vers AD\"; flags:S; sid:1000010;)"
    ],
    "rap": "Traduisez la phrase de la politique : qui, vers quoi, dans quel sens, quel protocole."
   },
   {
    "num": "J3-15",
    "p": 77,
    "q": "Une règle « balayage » se déclenche chaque nuit à 01:00 depuis 10.20.20.42, le serveur de supervision qui teste les services. Que faire ?",
    "o": [
     "Laisser l'alerte se produire, les équipes finiront par reconnaître son caractère habituel.",
     "Créer une exception limitée à cette source et à cette activité, datée et justifiée.",
     "Désactiver la règle de balayage pour tout le réseau, puisqu'elle produit du bruit chaque nuit.",
     "Bloquer le serveur de supervision, dont le comportement ressemble à celui d'un attaquant."
    ],
    "rap": "Une alerte habituelle peut cacher une vraie attaque. Quelle est la plus petite exception utile ?"
   },
   {
    "num": "J3-16",
    "p": 83,
    "q": "Quelles conditions rendent les journaux centralisés utilisables après un incident ?",
    "o": [
     "Le stockage sur la même machine que celle qui produit les journaux.",
     "Une durée de conservation décidée et respectée.",
     "Des horloges synchronisées entre les équipements.",
     "Un accès restreint et tracé à la plateforme.",
     "La collecte de tout ce qui est possible, gardé sans limite de durée."
    ],
    "multi": true,
    "k": 3,
    "rap": "Imaginez l'enquête trois mois plus tard : de quoi aurez-vous besoin ?"
   },
   {
    "num": "J3-17",
    "p": 86,
    "q": "La direction demande d'activer le mode blocage dès demain. Quelle réponse est la plus professionnelle ?",
    "o": [
     "Refuser définitivement, puisqu'une sonde ne doit jamais bloquer le trafic d'un hôpital.",
     "Accepter immédiatement, car bloquer est toujours plus sûr que d'observer une attaque.",
     "Bloquer d'abord quelques règles éprouvées, avec retour arrière et suivi.",
     "Activer le blocage de toutes les signatures publiques, les plus complètes disponibles."
    ],
    "rap": "Une sonde qui se trompe en détection fait du bruit. Que fait-elle en blocage ?"
   },
   {
    "num": "J3-18",
    "p": 93,
    "q": "Votre dossier affirme « la base ne peut pas sortir sur Internet ». Quelles preuves le soutiennent réellement ?",
    "o": [
     "La règle recopiée dans le dossier, avec un commentaire expliquant son but.",
     "Une alerte de la sonde lors de ce même essai.",
     "Un essai de sortie depuis la base, refusé, avec la ligne du journal.",
     "Le schéma d'architecture montrant la base placée derrière le pare-feu.",
     "L'absence de toute alerte sur ce serveur depuis la mise en service."
    ],
    "multi": true,
    "k": 2,
    "rap": "Séparez ce que vous avez écrit, ce que vous avez constaté, et ce que vous supposez."
   }
  ]
 }
};
