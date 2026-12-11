// Informations complémentaires sur un IUT, affichées dans sa fiche (clé : identifiant de IUTS dans data.js).
// Chaque bloc est facultatif ; un IUT absent d'ici n'affiche que les chiffres Parcoursup.
//   note        : encadré d'information sous les chiffres
//   vie         : « Vivre et étudier sur place », lignes [intitulé, valeur, précision]
//   contraintes : « Contraintes à connaître »
//   sources     : ligne de sources sous ces blocs
export const IUT_EXTRA={
  lille:{
    note:'En 2026 : 50 places et 3 935 vœux confirmés. Alternance possible en 3e année.',
    vie:[
      ['Loyer moyen d’un studio','539 € / mois','Métropole lilloise, mai 2024 à mai 2025.'],
      ['Abonnement transports 4-25 ans','32,45 € / mois au plus','Réseau ilévia, grille 2025-2026 ; moins selon le quotient familial.'],
      ['Depuis la gare Lille Flandres','13 min de métro','Ligne 1 jusqu’à Cité Scientifique, puis environ 5 min à pied.'],
      ['Droits d’inscription','178 € / an','0 € pour les boursiers, plus la CVEC.']
    ],
    contraintes:[
      'Vaccinations exigées : tuberculose, hépatite B, DTP, typhoïde.',
      'Manipulations sur animaux de laboratoire.',
      'Assiduité obligatoire, évaluation en contrôle continu.',
      'Alternance en 3e année seulement : 16 semaines à l’IUT, 36 en entreprise.'
    ],
    sources:'Sources : LocService via l’Etudiant (loyer), ilévia (transports), fiche Parcoursup et IUT de Lille. Les tarifs changent chaque année.'
  },
  tours:{
    note:'En 2026 : 50 places et 2 813 vœux confirmés. Alternance possible en 3e année.',
    vie:[
      ['Loyer moyen d’un studio','454 € / mois','Unité urbaine de Tours, mai 2024 à mai 2025.'],
      ['Abonnement transports 19-25 ans','23 € / mois','Réseau Fil Bleu, tarifs au 1er août 2026 ; Pass Étudiant annuel à 230 €.'],
      ['Depuis la gare de Tours','7 min de bus','Ligne 2 (direction Tours Nord), de l’arrêt Gare de Tours à l’arrêt IUT.'],
      ['Droits d’inscription','178 € / an','0 € pour les boursiers, plus la CVEC.']
    ],
    contraintes:[
      'Manipulation d’animaux morts ou vivants anesthésiés, obligatoire.',
      'Agents pathogènes de classe 2 : voir son médecin avant l’inscription en cas de pathologie.',
      'Évaluation en contrôle continu sur les 6 semestres.',
      '24 semaines de stage sur 3 ans ; alternance en 3e année seulement.'
    ],
    sources:'Sources : LocService via l’Etudiant (loyer), Fil Bleu (transports et trajet), fiche Parcoursup. Les tarifs changent chaque année.'
  },
  quimper:{
    note:'En 2026 : 63 places et 1 920 vœux confirmés. Alternance possible en 3e année.',
    vie:[
      ['Loyer moyen d’un studio','412 € / mois','Quimper, charges comprises, juin 2024 à juin 2025.'],
      ['Abonnement transports moins de 25 ans','10 € / mois','Réseau QUB, tarif Jeune depuis septembre 2026 ; 120 € à l’année.'],
      ['Depuis la gare de Quimper','10 min de bus','Ligne P20 (le matin en période scolaire), de l’arrêt Pont Firmin Gare à l’arrêt IUT - RdPt Kerustum.'],
      ['Droits d’inscription','178 € / an','0 € pour les boursiers, plus la CVEC.']
    ],
    contraintes:[
      'Vaccinations exigées pour les professionnels de santé, dès l’inscription.',
      'Stages obligatoires en 2e et 3e année, facultatifs en 1re année.',
      'Option anatomie et cytologie pathologiques en 3e année : alternance obligatoire.'
    ],
    sources:'Sources : étude LocService Bretagne 2025 (loyer), QUB (transports et trajet), fiche Parcoursup. Les tarifs changent chaque année.'
  },
  montpellier:{
    note:'En 2026 : 52 places et 4 890 vœux confirmés. Alternance possible en 2e ou 3e année.',
    vie:[
      ['Loyer moyen d’un studio','550 € / mois','Unité urbaine de Montpellier, mai 2024 à mai 2025.'],
      ['Abonnement transports TaM','Gratuit','Pass gratuité réservé aux habitants de la Métropole ; sinon 30 € les 31 jours avant 26 ans.'],
      ['Depuis la gare Saint-Roch','20 min de tram','Ligne 1 direction Mosson jusqu’à Occitanie Hôpitaux - Facultés, puis environ 6 min à pied.'],
      ['Droits d’inscription','178 € / an','0 € pour les boursiers, plus la CVEC.']
    ],
    contraintes:[
      'Vaccinations obligatoires : hépatite B, diphtérie, tétanos, polio.',
      'Évaluation en contrôle continu.',
      '22 à 26 semaines de stage, réparties sur la 2e et la 3e année.',
      'Alternance possible en 2e ou 3e année (18 ou 24 mois), selon le calendrier du CFA.'
    ],
    sources:'Sources : LocService via l’Etudiant (loyer), TaM (transports), fiche Parcoursup, IUT de Montpellier-Sète et son département Génie biologique. Les tarifs changent chaque année.'
  },
  laval:{
    note:'En 2026 : 72 places et 2 821 vœux confirmés. Alternance possible en 3e année.',
    vie:[
      ['Loyer moyen d’un studio','295 € / mois','Laval, charges comprises, juin 2024 à juin 2025.'],
      ['Abonnement transports moins de 26 ans','16,25 € / mois','Réseau TUL, abonnement Jeune ; 128 € à l’année (1er septembre au 31 août).'],
      ['Depuis la gare de Laval','10 min à pied','Ou bus TUL ligne B jusqu’à l’arrêt Centre universitaire.'],
      ['Droits d’inscription','178 € / an','0 € pour les boursiers, plus la CVEC.']
    ],
    contraintes:[
      'Vaccinations exigées : diphtérie, tétanos, poliomyélite, hépatite B.',
      'Travail sur modèle animal dans un bloc de compétences obligatoire.',
      'Assiduité obligatoire, évaluation en contrôle continu.',
      'Stage long d’au moins 14 semaines en 3e année.'
    ],
    sources:'Sources : étude LocService Pays de la Loire 2025 (loyer), IUT de Laval et TUL (transports et trajet), fiche Parcoursup. Les tarifs changent chaque année.'
  },
  angers:{
    note:'En 2026 : 42 places et 2 648 vœux confirmés. Alternance possible en 3e année.',
    vie:[
      ['Loyer moyen d’un studio','477 € / mois','Unité urbaine d’Angers, mai 2024 à mai 2025.'],
      ['Abonnement transports 6-25 ans','31,60 € / mois','Réseau irigo, plein tarif ; 264 € à l’année, tarif réduit à 7,30 € sur justificatifs.'],
      ['Depuis la gare Saint-Laud','22 min de tram','Ligne C de l’arrêt Les Gares au terminus Belle-Beille Campus, puis moins de 500 m à pied.'],
      ['Droits d’inscription','178 € / an','0 € pour les boursiers, plus la CVEC.']
    ],
    contraintes:[
      'Présence obligatoire, évaluation en contrôle continu.',
      '25 à 30 h de cours par semaine, hors travail personnel.',
      'Alternance en 3e année : l’entreprise d’accueil est à trouver soi-même.'
    ],
    sources:'Sources : LocService via l’Etudiant (loyer), irigo (transports), Université d’Angers et Transit (trajet), fiche Parcoursup. Les tarifs changent chaque année.'
  },
  creteil:{
    note:'En 2026 : 52 places et 5 090 vœux confirmés. Alternance possible en 2e ou 3e année.',
    vie:[
      ['Loyer moyen d’un studio','798 € / mois','Créteil, studio charges comprises, mai 2024 à mai 2025.'],
      ['Abonnement Imagine R étudiant','401,30 € / an','Moins de 26 ans, zones 1 à 5, frais de dossier inclus ; saison 2026-2027, payable en 9 fois.'],
      ['Depuis Paris Gare de Lyon','29 min','RER D jusqu’au Vert de Maisons (8 min), puis 20 min à pied ; ou métros 1 et 8 jusqu’à Créteil-Université, puis 10 min à pied.'],
      ['Droits d’inscription','178 € / an','0 € pour les boursiers, plus la CVEC.']
    ],
    contraintes:[
      'Immunisation exigée contre l’hépatite B, la diphtérie, le tétanos et la poliomyélite.',
      'Travaux pratiques sur animaux vivants obligatoires.',
      'Projets tutorés et stages, avec possibilité de stage à l’étranger.'
    ],
    sources:'Sources : LocService (loyer), Île-de-France Mobilités (transports et itinéraire), fiche Parcoursup et IUT de Créteil-Vitry. Les tarifs changent chaque année.'
  },
  aubiere:{
    note:'En 2026 : 112 places et 3 111 vœux confirmés. Alternance possible en 3e année.',
    vie:[
      ['Loyer moyen d’un studio','461 € / mois','Chiffre de Clermont-Ferrand (unité urbaine), mai 2024 à mai 2025.'],
      ['Abonnement transports moins de 26 ans','28,80 € / mois','Réseau T2C ; 280 € l’abonnement annuel, moins selon les ressources (Solid’Air).'],
      ['Depuis la gare de Clermont-Ferrand','29 min en bus et tram','Bus B jusqu’à Jaude, puis tram A direction La Pardieu Gare jusqu’à Cézeaux Pellez, 1 min à pied.'],
      ['Droits d’inscription','178 € / an','0 € pour les boursiers, plus la CVEC.']
    ],
    contraintes:[
      'Manipulations obligatoires sur rongeurs vivants (anesthésie, chirurgie).',
      'Évaluation en contrôle continu sur les 6 semestres.',
      '2 stages, 22 à 26 semaines au total, en France ou à l’étranger.',
      'Alternance en 3e année seulement.'
    ],
    sources:'Sources : LocService via l’Etudiant (loyer), T2C (transports), fiche Parcoursup et IUT Clermont Auvergne. Les tarifs changent chaque année.'
  },
  bobigny:{
    note:'En 2026 : 28 places et 2 916 vœux confirmés. La 3e année se fait en alternance.',
    vie:[
      ['Loyer moyen d’un studio','722 € / mois','Chiffre de Saint-Denis, Bobigny n’étant pas détaillé ; studio charges comprises, mai 2024 à mai 2025.'],
      ['Abonnement Imagine R étudiant','401,30 € / an','Moins de 26 ans, zones 1 à 5, frais de dossier inclus ; saison 2026-2027, payable en 9 fois.'],
      ['Depuis Paris Gare du Nord','35 min','Métros 5 et 7 jusqu’à Fort d’Aubervilliers (11 min), puis 19 min à pied ou bus 134 ou 234.'],
      ['Droits d’inscription','178 € / an','0 € pour les boursiers, plus la CVEC.']
    ],
    contraintes:[
      'Épreuve écrite de sélection pour les candidats convoqués (le 13 mai en 2026).',
      'Deux premières années en formation initiale, 3e année en apprentissage.'
    ],
    sources:'Sources : LocService (loyer), Île-de-France Mobilités (transports et itinéraire), fiche Parcoursup et Université Sorbonne Paris Nord. Les tarifs changent chaque année.'
  },
  brest:{
    note:'En 2026 : 56 places et 2 152 vœux confirmés. 3e année en alternance uniquement.',
    vie:[
      ['Loyer moyen d’un studio','433 € / mois','Unité urbaine de Brest, mai 2024 à mai 2025.'],
      ['Abonnement transports moins de 26 ans','22,50 € / mois','Réseau Bibus, rentrée 2025, chiffre de l’Etudiant (270 € sur un an).'],
      ['Depuis la gare de Brest','11 min de tram','Ligne B, de la station Gares à la station Kergoat, indiquée par l’UBO pour l’IUT.'],
      ['Droits d’inscription','178 € / an','0 € pour les boursiers, plus la CVEC.']
    ],
    contraintes:[
      'Sérologie positive pour l’hépatite B exigée dès la rentrée.',
      'Évaluation en contrôle continu.',
      '3e année exclusivement en apprentissage.',
      '26 semaines de stage sur 3 ans, ou alternance pour une partie de la formation.'
    ],
    sources:'Sources : LocService via l’Etudiant (loyer et transports), UBO et Transit (trajet), fiche Parcoursup. Les tarifs changent chaque année.'
  },
  larochelle:{
    note:'En 2026 : 58 places et 2 289 vœux confirmés. Alternance possible en 3e année.',
    vie:[
      ['Loyer moyen d’un studio','591 € / mois','Unité urbaine de La Rochelle, mai 2024 à mai 2025.'],
      ['Abonnement jeune moins de 26 ans','100 € / an','Réseau Yélo, rentrée 2026 : bus, Passeur, Bus de Mer et TER dans l’agglo ; 70 € pour les boursiers échelons 5 à 7.'],
      ['Depuis la gare de La Rochelle','6 min de bus','Illico 3 ou 4 de Gare La Rochelle - De Gaulle à Le Lac ; ou 25 min à pied (1,7 km).'],
      ['Droits d’inscription','178 € / an','0 € pour les boursiers, plus la CVEC.']
    ],
    contraintes:[
      'Vaccinations exigées : diphtérie, tétanos, poliomyélite, hépatite B, tuberculose.',
      'Assiduité obligatoire à tous les enseignements, évaluation en contrôle continu.',
      'Environ 33 h par semaine, dont la moitié en pratique et en projets.',
      'Alternance en 3e année seulement : 14 semaines à l’IUT, 36 en entreprise.'
    ],
    sources:'Sources : LocService via l’Etudiant (loyer), Yélo (transports et horaires), fiche Parcoursup et IUT de La Rochelle. Les tarifs changent chaque année.'
  },
  lagarde:{
    note:'En 2026 : 55 places et 2 022 vœux confirmés. Alternance possible en 3e année.',
    vie:[
      ['Loyer moyen d’un studio','543 € / mois','Chiffre de Toulon (unité urbaine), mai 2024 à mai 2025.'],
      ['Abonnement transports moins de 26 ans','14,50 € / mois','Réseau Mistral, abonnement 12 mois (174 €) pour les habitants de la Métropole, hors frais.'],
      ['Depuis la gare de Toulon','21 à 29 min de bus','Ligne 103 de l’arrêt Gare routière (correspondance SNCF) jusqu’à Campus La Garde/La Valette.'],
      ['Droits d’inscription','178 € / an','0 € pour les boursiers, plus la CVEC.']
    ],
    contraintes:[
      'Vaccinations obligatoires : diphtérie, tétanos, polio et hépatite B.',
      'Stages : 8 semaines en 2e année, 16 semaines en 3e année.',
      'Alternance en 3e année : entreprise à trouver soi-même, avec l’aide des enseignants.'
    ],
    sources:'Sources : LocService via l’Etudiant (loyer), Réseau Mistral (transports), fiche Parcoursup et Université de Toulon. Les tarifs changent chaque année.'
  },
  dijon:{
    note:'En 2026 : 55 places et 3 058 vœux confirmés. Alternance possible en 3e année.',
    vie:[
      ['Loyer moyen d’un studio','466 € / mois','Unité urbaine de Dijon, mai 2024 à mai 2025.'],
      ['Abonnement transports 18-25 ans','26 € / mois au plus','Réseau Divia, Pass Mensuel 18/25 : de 6 € à 26 € selon conditions ; 260 € l’année.'],
      ['Depuis la gare de Dijon','19 min de tram','Tram T1 direction Quetigny jusqu’à Université, puis environ 6 min à pied.'],
      ['Droits d’inscription','178 € / an','0 € pour les boursiers, plus la CVEC.']
    ],
    contraintes:[
      'Vaccins DTP et hépatite B obligatoires pour le laboratoire médical, test tuberculinique à l’entrée.',
      'Stages en 2e année (mai à juillet) et en 3e année (mars à juin).',
      'Alternance en 3e année seulement.',
      'Projet de formation : la qualité de la rédaction est jugée essentielle.'
    ],
    sources:'Sources : LocService via l’Etudiant (loyer), Divia (transports), fiche Parcoursup et IUT de Dijon-Auxerre-Nevers. Les tarifs changent chaque année.'
  },
  limoges:{
    vie:[
      ['Loyer moyen d’un studio','403 € / mois','Unité urbaine de Limoges, mai 2024 à mai 2025.'],
      ['Abonnement transports moins de 26 ans','20 € / mois','Réseau STCL, tarifs depuis le 1er juillet 2025 ; 95 € / an en abonnement annuel.'],
      ['Depuis la gare de Limoges-Bénédictins','17 min de bus','Ligne 6 de Gare des Bénédictins à A. Dutreix, arrêt le plus proche du site de Limoges de l’IUT.'],
      ['Droits d’inscription','178 € / an','0 € pour les boursiers, plus la CVEC.']
    ],
    sources:'Sources : LocService via l’Etudiant (loyer), STCL (transports et horaires) et IUT du Limousin. Les tarifs changent chaque année.'
  },
  caen:{
    note:'En 2026 : 40 places et 2 195 vœux confirmés. Alternance possible en 2e ou 3e année.',
    vie:[
      ['Loyer moyen d’un studio','426 € / mois','Unité urbaine de Caen, mai 2024 à mai 2025.'],
      ['Abonnement transports 18-25 ans','27 € / mois','Réseau Twisto ; 220 € en abonnement annuel.'],
      ['Depuis la gare de Caen','25 min de tram','6 min à pied jusqu’à Gare - Rives de l’Orne, tram T2 jusqu’à Campus 2, puis 2 min à pied.'],
      ['Droits d’inscription','178 € / an','0 € pour les boursiers, plus la CVEC.']
    ],
    contraintes:[
      'Stages obligatoires : 7 à 10 semaines en fin de 2e année, 13 à 16 semaines en 3e année.',
      'Évaluation en contrôle continu, semestre par semestre.'
    ],
    sources:'Sources : LocService via l’Etudiant (loyer), Twisto (transports et itinéraire), fiche Parcoursup et IUT Grand Ouest Normandie. Les tarifs changent chaque année.'
  },
  villeurbanne:{
    note:'En 2026 : 45 places et 4 202 vœux confirmés. Alternance possible en 3e année.',
    vie:[
      ['Loyer moyen d’un studio','644 € / mois','Chiffre de Lyon (unité urbaine), mai 2024 à mai 2025.'],
      ['Abonnement transports 18-25 ans','26 € / mois','Réseau TCL, zones 1 et 2 (Lyon et Villeurbanne) ; 11 € pour les étudiants boursiers.'],
      ['Depuis la gare Part-Dieu','17 min en métro et tram','Métro B jusqu’à Charpennes, puis tram T4 jusqu’au terminus IUT Feyssine, moins de 1 min à pied.'],
      ['Droits d’inscription','178 € / an','0 € pour les boursiers, plus la CVEC.']
    ],
    contraintes:[
      'Stages obligatoires : 22 à 32 semaines au total en parcours BMB.',
      'Alternance possible en 3e année, avec aide à la recherche du contrat et un tuteur.',
      'Entretien oral à distance pour certains dossiers (avril-mai en 2026).'
    ],
    sources:'Sources : LocService via l’Etudiant (loyer), TCL (transports), fiche Parcoursup et IUT Lyon 1. Les tarifs changent chaque année.'
  },
  nancy:{
    note:'En 2026 : 54 places et 1 824 vœux confirmés. Alternance possible en 2e ou 3e année.',
    vie:[
      ['Loyer moyen d’un studio','460 € / mois','Unité urbaine de Nancy, mai 2024 à mai 2025.'],
      ['Abonnement transports 18-25 ans ou étudiant','22 € / mois','Réseau Stan, tarifs au 1er août 2026, formule à prélèvement mensuel (29 € au mois par mois) ; 17 € pour les boursiers.'],
      ['Depuis la gare de Nancy','20 min de bus','Ligne T1 de Gare - Pierre Semard à Notre-Dame-des-Pauvres, puis à pied par le Château du Montet.'],
      ['Droits d’inscription','178 € / an','0 € pour les boursiers, plus la CVEC.']
    ],
    contraintes:[
      'Évaluation en contrôle continu, avec une large part de travaux pratiques.',
      '22 à 26 semaines de stage et 600 h de projets tutorés sur les 3 années.',
      'Alternance : trouver soi-même un laboratoire d’accueil pour un projet lié à BMB.'
    ],
    sources:'Sources : LocService via l’Etudiant (loyer), Stan (transports et horaires), fiche Parcoursup et IUT Nancy-Brabois. Les tarifs changent chaque année.'
  },
  cergy:{
    note:'En 2026 : 54 places et 2 493 vœux confirmés. Alternance possible en 2e année, obligatoire en 3e année.',
    vie:[
      ['Loyer moyen d’un studio','670 € / mois','Chiffre de Cergy, voisine de Pontoise ; studio charges comprises, mai 2024 à mai 2025.'],
      ['Abonnement Imagine R étudiant','401,30 € / an','Moins de 26 ans, zones 1 à 5, frais de dossier inclus ; saison 2026-2027, payable en 9 fois.'],
      ['Depuis la gare de Pontoise','10 min à pied','Gare SNCF à 39 min de Paris-Nord par la ligne H ; le site est aussi à 10 min de la gare RER Cergy-Préfecture.'],
      ['Droits d’inscription','178 € / an','0 € pour les boursiers, plus la CVEC.']
    ],
    contraintes:[
      'Vaccins DTP à jour et immunisation contre l’hépatite B, contrôlés par la médecine universitaire.',
      'Aptitude à réaliser des expérimentations animales.',
      'Alternance obligatoire en 3e année (CFA LEEM), possible en 2e année sur volontariat.',
      'Assiduité et ponctualité ; ordinateur portable et connexion internet cellulaire exigés.'
    ],
    sources:'Sources : LocService (loyer), Île-de-France Mobilités (transports et itinéraire), fiche Parcoursup et CY IUT. Les tarifs changent chaque année.'
  },
  yutz:{
    note:'En 2026 : 14 places et 1 098 vœux confirmés. Alternance possible en 3e année.',
    vie:[
      ['Loyer moyen d’un studio','486 € / mois','Chiffre de Metz (unité urbaine), Thionville n’étant pas couverte ; mai 2024 à mai 2025.'],
      ['Abonnement transports moins de 26 ans','26 € / mois','Réseau Temo’b, ou 260 € / an ; gratuit pour les étudiants domiciliés à Thionville (carte à 5 €).'],
      ['Depuis la gare de Thionville','6 min à pied','Par le pont Alcide-de-Gasperi ; des bus Temo’b relient aussi la gare au campus.'],
      ['Droits d’inscription','178 € / an','0 € pour les boursiers, plus la CVEC.']
    ],
    contraintes:[
      'Attestation vaccinale exigée : DTP, hépatite B (avec dosage d’anticorps) et intradermoréaction (IDR).',
      'Manipulation de produits biologiques et d’animaux.',
      'Assiduité obligatoire et contrôlée, contrôle continu intégral.',
      'Spécialités SVT, physique-chimie et mathématiques nécessaires au lycée.'
    ],
    sources:'Sources : LocService via l’Etudiant (loyer), Temo’b (transports), fiche Parcoursup et IUT de Thionville-Yutz. Les tarifs changent chaque année.'
  },
  evreux:{
    note:'En 2026 : 28 places et 1 201 vœux confirmés. Alternance possible en 3e année.',
    vie:[
      ['Loyer moyen d’un studio','434 € / mois','Évreux, studio étudiant charges comprises, juin 2024 à juin 2025.'],
      ['Abonnement transports moins de 26 ans','31,60 € / mois','Réseau Transurbain, mensuel jeune ; 316 € à l’année, moins selon le quotient familial.'],
      ['Depuis la gare d’Évreux-Normandie','5 min de bus','3 min à pied jusqu’à Pôle SNCF, ligne T5 jusqu’à Cadran, puis 6 min à pied ; ou 18 min à pied.'],
      ['Droits d’inscription','178 € / an','0 € pour les boursiers, plus la CVEC.']
    ],
    contraintes:[
      'Entretien de motivation pour les candidats convoqués, sur place ou en visio (avril-mai en 2026).',
      'En formation initiale, deux stages : 8 à 10 semaines en 2e année, 14 à 16 semaines en 3e année.',
      'Alternance en 3e année seulement, choisie au cours de la 2e année.'
    ],
    sources:'Sources : LocService (loyer), Transurbain (transports et itinéraire), fiche Parcoursup et Université de Rouen Normandie. Les tarifs changent chaque année.'
  }
};
