// Évolutions de carrière : du premier poste (niveau 1) au poste le plus élevé.
// Fiches de poste « types » : les missions réelles varient selon l'employeur.
export const CARRIERES=[
  {id:'medical',t:'Biologie médicale',ic:'🩸',where:'Hôpitaux et CHU, laboratoires privés, Établissement français du sang',
   note:'Le biologiste médical (qui valide et interprète les résultats) est forcément médecin ou pharmacien : ce poste n’est pas accessible avec le BUT.',
   steps:[
    {t:'Technicien·ne de laboratoire médical',lvl:'Premier poste',acces:'BUT BMB (diplôme exigé pour exercer)',
     missions:['Réceptionner les prélèvements et vérifier leur conformité (identité, tube, délai)','Lancer et surveiller les analyses sur automates en hématologie, biochimie, immunologie','Réaliser les examens manuels : frottis, ECBU, mise en culture, antibiogramme','Passer les contrôles qualité et assurer la maintenance des automates','Valider techniquement les résultats avant la validation par le biologiste'],
     skills:['Gestes techniques précis','Automates d’analyse','Hygiène et sécurité','Norme ISO 15189','Travail en équipe, gardes possibles']},
    {t:'Technicien·ne référent·e',lvl:'Après 2 à 5 ans',acces:'Expérience, formations internes ou diplôme universitaire spécialisé',
     missions:['Devenir la personne ressource d’un secteur (bactériologie, biologie moléculaire, hémostase…)','Mettre en place une nouvelle technique ou un nouvel automate','Rédiger et mettre à jour les procédures','Former les nouveaux techniciens et les stagiaires','Participer aux audits d’accréditation'],
     skills:['Expertise d’un secteur','Pédagogie','Rédaction de procédures','Démarche qualité']},
    {t:'Cadre de santé de laboratoire',lvl:'Après 4 ans d’exercice',acces:'Diplôme de cadre de santé : 10 mois en institut de formation des cadres de santé (IFCS)',
     missions:['Encadrer l’équipe technique : plannings, recrutements, entretiens annuels','Organiser le fonctionnement du laboratoire avec les biologistes','Gérer le budget, les équipements et les commandes','Piloter la démarche qualité et l’accréditation','Conduire les projets de réorganisation'],
     skills:['Management','Organisation','Gestion budgétaire','Communication']},
    {t:'Cadre supérieur·e de santé',lvl:'Après plusieurs années comme cadre',acces:'Concours, souvent complété par un master (management, qualité)',
     missions:['Coordonner plusieurs secteurs ou un pôle de biologie','Piloter les grands projets : nouveaux plateaux techniques, informatisation','Représenter le laboratoire auprès de la direction de l’hôpital','Accompagner les cadres de proximité'],
     skills:['Pilotage de projets','Stratégie','Gestion des ressources humaines']}
  ]},
  {id:'recherche',t:'Recherche',ic:'🔬',where:'Universités, CNRS, Inserm, Inrae, Institut Pasteur, laboratoires privés',
   note:'Dans la recherche publique, on progresse surtout par concours (catégories B puis A).',
   steps:[
    {t:'Technicien·ne de recherche',lvl:'Premier poste',acces:'BUT BMB, CDD/CDI ou concours de technicien (catégorie B)',
     missions:['Préparer solutions, tampons et milieux de culture','Réaliser les expériences selon le protocole : culture cellulaire, PCR, Western blot, ELISA','Entretenir les lignées cellulaires et les souches','Noter chaque résultat dans le cahier de laboratoire','Gérer les commandes et les stocks de l’équipe'],
     skills:['Biologie moléculaire et cellulaire','Rigueur et traçabilité','Autonomie','Anglais scientifique']},
    {t:'Assistant·e ingénieur',lvl:'Avec quelques années d’expérience',acces:'Concours d’assistant ingénieur (catégorie A) ouvert aux bac + 2 et plus',
     missions:['Mettre au point et optimiser des protocoles','Gérer un équipement ou une plateforme (cytométrie, séquençage, imagerie)','Analyser et mettre en forme les données','Former les utilisateurs de la plateforme'],
     skills:['Mise au point de méthodes','Analyse de données','Gestion d’équipement']},
    {t:'Ingénieur·e d’études',lvl:'Après concours ou master',acces:'Concours d’ingénieur d’études (niveau licence minimum) ou master',
     missions:['Conduire un projet technique de bout en bout','Développer une nouvelle méthode d’analyse','Encadrer des techniciens et des stagiaires','Rédiger des rapports et contribuer aux publications'],
     skills:['Gestion de projet','Encadrement','Rédaction scientifique']},
    {t:'Ingénieur·e de recherche',lvl:'Bac + 5 ou doctorat',acces:'Master ou école d’ingénieurs puis expérience, ou doctorat ; concours dans le public',
     missions:['Concevoir des programmes de recherche ou une plateforme','Gérer un budget et une équipe','Monter des collaborations et répondre à des appels à projets','Publier, déposer des brevets'],
     skills:['Expertise scientifique','Management','Recherche de financements']}
  ]},
  {id:'industrie',t:'Industrie pharma et biotech',ic:'🧪',where:'Laboratoires pharmaceutiques, biotechs, cosmétique, vaccins, diagnostics',
   note:'La libération des lots de médicaments est signée par un pharmacien responsable : les techniciens et ingénieurs préparent et contrôlent.',
   steps:[
    {t:'Technicien·ne de production ou de contrôle qualité',lvl:'Premier poste',acces:'BUT BMB, souvent en CDI après stage ou alternance',
     missions:['Contrôler matières premières et lots : HPLC, microbiologie, tests d’endotoxines','Conduire des étapes de production en salle propre : culture, purification, remplissage','Appliquer les bonnes pratiques de fabrication (BPF)','Documenter chaque opération selon les procédures','Signaler les anomalies (déviations)'],
     skills:['BPF','Techniques analytiques','Travail en salle propre','Rigueur documentaire']},
    {t:'Technicien·ne supérieur·e, validation ou analyste senior',lvl:'Après 2 à 5 ans',acces:'Expérience, parfois licence professionnelle',
     missions:['Valider les méthodes d’analyse et les équipements','Rédiger les procédures et protocoles de validation','Mener les investigations sur les déviations','Former les techniciens'],
     skills:['Validation de méthodes','Analyse de causes','Rédaction technique']},
    {t:'Chef·fe d’équipe ou superviseur·e',lvl:'Après 5 ans environ',acces:'Expérience, formation au management',
     missions:['Planifier l’activité d’une équipe de techniciens','Garantir le respect des BPF, de la sécurité et des délais','Être l’interlocuteur de l’assurance qualité','Animer l’amélioration continue'],
     skills:['Management d’équipe','Planification','Amélioration continue']},
    {t:'Ingénieur·e procédés, R&D ou assurance qualité',lvl:'Bac + 5',acces:'École d’ingénieurs ou master après le BUT',
     missions:['Développer et optimiser un procédé de production','Piloter des projets de R&D ou de transfert industriel','Organiser les audits et la conformité réglementaire','Encadrer des équipes et des projets'],
     skills:['Gestion de projet','Réglementaire','Statistiques','Anglais']}
  ]}
];

// Mentions nationales de master accessibles après un BUT BMB (sur dossier, via Mon Master).
export const MASTERS=[
  ['Biologie-santé','Recherche biomédicale, physiopathologie, immunologie, cancérologie.','Ingénieur d’études, chargé de recherche clinique, doctorat'],
  ['Biotechnologies','Production de biomolécules, bioprocédés, biothérapies.','Ingénieur procédés, R&D en biotech'],
  ['Microbiologie','Bactériologie, virologie, microbiologie industrielle.','Ingénieur en microbiologie, contrôle qualité'],
  ['Biologie moléculaire et cellulaire','Génétique, épigénétique, signalisation cellulaire.','Ingénieur de plateforme, R&D'],
  ['Bio-informatique','Analyse de séquences et de données « omiques ».','Bio-informaticien'],
  ['Toxicologie et écotoxicologie','Sécurité des médicaments, des cosmétiques, de l’environnement.','Toxicologue, évaluateur de risques'],
  ['Ingénierie de la santé','Qualité, management, technologies de santé (ex. ILIS à Lille).','Responsable qualité, chef de projet santé'],
  ['Sciences du médicament et des produits de santé','Développement, affaires réglementaires, assurance qualité.','Chargé d’affaires réglementaires, assurance qualité']
];

// Écoles d'ingénieurs : admission sur titre (dossier, parfois entretien) vérifiée sur leur site ou une source publique.
export const ECOLES=[
  ['ENSTBB','Bordeaux INP · publique','Technologie des biomolécules. Admission sur titre en 1re ou 2e année, candidature sur eCandidat.'],
  ['Polytech Clermont','Université Clermont Auvergne · publique','Spécialité génie biologique. Recrute des étudiants issus de BUT au profil adapté.'],
  ['Bordeaux INP','Spécialité agroalimentaire et génie biologique · publique','Admission sur titre ouverte aux titulaires d’une licence ou d’un BUT.'],
  ['Sup’Biotech','Paris · privée','Entrée possible en 3e année avec un BUT selon le dossier.'],
  ['INSA Lyon et INSA Toulouse','Écoles publiques','Biosciences et génie biochimique : vérifie les voies d’admission parallèle sur leur site.']
];
