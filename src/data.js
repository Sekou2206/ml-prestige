export const CONFIG = {
  booking: 'https://mlprestige.simplybook.it/v2/',
  instagram: 'https://www.instagram.com/ml.prestige/',
  instagramHandle: '@ml.prestige',
  email: ''
};

export const BRANCHES = {
  location: {
    index: '01',
    key: 'location',
    title: 'Location',
    kicker: 'Véhicules de luxe',
    line: 'Six véhicules d’exception, à essayer ou à louer.',
    stats: [
      { v: '6', u: '', l: 'Véhicules' },
      { v: '4', u: '', l: 'Formules' },
      { v: '20', u: 'min', l: 'Essai découverte' }
    ]
  },
  atelier: {
    index: '02',
    key: 'atelier',
    title: 'Atelier',
    kicker: 'Réparation et entretien',
    line: 'Douze points de contrôle, un seul interlocuteur.',
    stats: [
      { v: '12', u: '', l: 'Points de contrôle' },
      { v: '360', u: '°', l: 'Diagnostic' },
      { v: '1', u: '', l: 'Devis détaillé' }
    ]
  },
  connexion: {
    index: '03',
    key: 'connexion',
    title: 'Connexion',
    kicker: 'Marques, artistes, personnalités',
    line: 'Nous relions ceux qui font l’image et ceux qui la portent.',
    stats: [
      { v: '4', u: '', l: 'Pôles' },
      { v: '1', u: '', l: 'Interlocuteur' },
      { v: '100', u: '%', l: 'Discrétion' }
    ]
  }
};

export const FLEET = [
  {
    id: 'urus', short: 'URUS', name: 'Lamborghini Urus', cat: 'SUV de prestige', img: './img/fleet/urus.jpg', model: './models/fleet/urus.glb',
    text: 'Un SUV au caractère de supercar. Le V8 biturbo délivre une accélération franche, l’habitacle reste confortable à chaque kilomètre.',
    specs: [['Moteur', 'V8 biturbo'], ['Places', '5'], ['Essai', '20 min']]
  },
  {
    id: 'f8', short: 'F8', name: 'Ferrari F8 Spider', cat: 'Cabriolet', img: './img/fleet/f8-spider.jpg', model: './models/fleet/f8.glb',
    text: 'Le toit s’efface, les 720 chevaux restent. Une Ferrari faite pour l’émotion, agile et parfaitement équilibrée.',
    specs: [['Moteur', 'V8 720 ch'], ['Places', '2'], ['Essai', '20 min']]
  },
  {
    id: 'amggt', short: 'AMG GT', name: 'Mercedes AMG GT Coupé', cat: 'Coupé sport', img: './img/fleet/amg-gt.jpg', model: './models/fleet/amggt.glb',
    text: 'Un V8 biturbo de 4,0 litres, une direction précise et une ligne qui ne passe pas inaperçue. La performance sans renoncer au raffinement.',
    specs: [['Moteur', 'V8 4,0 L biturbo'], ['Places', '2'], ['Essai', '20 min']]
  },
  {
    id: 'g63', short: 'G63', name: 'Mercedes Classe G63', cat: 'Tout terrain de luxe', img: './img/fleet/g63.jpg', model: './models/fleet/g63.glb',
    text: 'Silhouette iconique, V8 biturbo et finitions haut de gamme. Une présence unique, en ville comme sur la route.',
    specs: [['Moteur', 'V8 biturbo'], ['Places', '5'], ['Essai', '20 min']]
  },
  {
    id: 'rs6', short: 'RS6', name: 'Audi RS6', cat: 'Break sportif', img: './img/fleet/rs6.jpg', model: './models/fleet/rs6.glb',
    text: 'L’espace d’un break, la puissance d’une sportive. Le choix idéal pour voyager vite et bien.',
    specs: [['Moteur', 'V8 biturbo'], ['Places', '5'], ['Essai', '20 min']]
  },
  {
    id: 'rs3', short: 'RS3', name: 'Audi RS3', cat: 'Compacte sportive', img: './img/fleet/rs3.jpg', model: './models/fleet/rs3.glb',
    text: 'Cinq cylindres 2,5 TFSI de 400 chevaux, transmission quattro et 0 à 100 km/h en 3,8 secondes.',
    specs: [['Moteur', '2,5 TFSI 400 ch'], ['0 à 100', '3,8 s'], ['Essai', '20 min']]
  }
];

export const FORMULAS = [
  { id: 'jour', label: 'Journée' },
  { id: 'weekend', label: 'Weekend' },
  { id: 'semaine', label: 'Semaine' },
  { id: 'evenement', label: 'Événement' }
];

export const ATELIER_SPOTS = [
  { id: 'meca', title: 'Mécanique moteur', text: 'Révision constructeur, vidange, distribution et embrayage, avec pièces d’origine ou équivalentes.' },
  { id: 'optiques', title: 'Optiques', text: 'Rénovation des phares, remplacement des ampoules et réglage du faisceau.' },
  { id: 'freins', title: 'Freinage', text: 'Disques, plaquettes, liquide et étriers, contrôlés et remplacés à la cote constructeur.' },
  { id: 'pneus', title: 'Pneumatiques', text: 'Pneus haute performance, montage sur jantes de grand diamètre, équilibrage et géométrie.' },
  { id: 'suspension', title: 'Suspension', text: 'Amortisseurs, silentblocs et trains roulants pour retrouver une tenue de route précise.' },
  { id: 'carrosserie', title: 'Carrosserie', text: 'Débosselage sans peinture, retouches, peinture complète et réparation des chocs.' },
  { id: 'vitrage', title: 'Vitrage', text: 'Réparation d’impacts, remplacement de vitrage et pose de films teintés.' },
  { id: 'interieur', title: 'Sellerie et intérieur', text: 'Nettoyage en profondeur, soin et rénovation des cuirs, alcantara et plastiques.' },
  { id: 'clim', title: 'Climatisation', text: 'Recharge, désinfection du circuit et contrôle d’étanchéité.' },
  { id: 'diagnostic', title: 'Diagnostic électronique', text: 'Lecture des calculateurs, effacement des défauts et mises à jour logicielles.' },
  { id: 'echappement', title: 'Échappement', text: 'Contrôle de ligne, silencieux, sondes et catalyseur.' },
  { id: 'esthetique', title: 'Préparation esthétique', text: 'Polissage, correction de vernis, protection céramique et film de protection.' }
];

export const CONNEXION_NODES = [
  { id: 'marques', label: 'Marques', text: 'Lancements, campagnes, collaborations produit.' },
  { id: 'artistes', label: 'Artistes', text: 'Clips, tournages, scènes et tournées.' },
  { id: 'personnalites', label: 'Personnalités', text: 'Apparitions, accueil, transport discret.' },
  { id: 'evenements', label: 'Événements', text: 'Soirées privées, tapis rouges, mariages.' }
];

export const CONNEXION_SERVICES = [
  { title: 'Tournages et clips', text: 'Véhicules d’exception mis à disposition pour vos productions, avec un référent sur le plateau.' },
  { title: 'Collaborations de marque', text: 'Nous identifions l’artiste ou la personnalité qui porte votre message, et nous cadrons l’échange.' },
  { title: 'Événements privés', text: 'Arrivées remarquées, flotte coordonnée, chauffeurs en tenue. Votre soirée commence dans la voiture.' },
  { title: 'Accueil VIP', text: 'Prise en charge à l’aéroport, déplacements sur place, confidentialité totale.' }
];

export const CREDITS = 'Modèles 3D sous licence CC BY 4.0 : Ddiaz Design (Urus), tonielpro520 (F8 Spider, RS6, RS3), Márcio Meireles (AMG GT), Black Snow (G63).';
