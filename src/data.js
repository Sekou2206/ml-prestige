export const CONFIG = {
  booking: 'https://mlprestige.simplybook.it/v2/',
  whatsapp: '33660916548',
  instagram: 'https://www.instagram.com/ml.prestige/',
  instagramHandle: '@ml.prestige',
  email: 'mlprestigee@yahoo.fr',
  phones: ['07 64 05 54 03', '06 60 91 65 48'],
  address: ['9 rue Denis Papin', '77680 Roissy-en-Brie'],
  maps: 'https://www.google.com/maps/search/?api=1&query=9+rue+Denis+Papin+77680+Roissy-en-Brie'
};

export const BRANCHES = {
  location: {
    index: '01',
    key: 'location',
    slug: 'location',
    title: 'Location',
    kicker: 'Véhicules de luxe',
    line: '',
    stats: []
  },
  atelier: {
    index: '02',
    key: 'atelier',
    slug: 'atelier',
    title: 'Atelier',
    kicker: 'Garage automobile',
    line: 'Vidange, freinage, pneus, diagnostic. Spécialiste du filtre à particules.',
    stats: [
      { v: '13', u: '', l: 'Prestations' },
      { v: '360', u: '°', l: 'Diagnostic' },
      { v: '1', u: '', l: 'Devis détaillé' }
    ]
  }
};

export const FLEET = [
  {
    id: 'urus', short: 'URUS', name: 'Lamborghini Urus', cat: 'SUV de prestige', img: './img/fleet/urus.jpg', model: './models/fleet/urus.glb',
    text: 'Un SUV au caractère de supercar. Le V8 biturbo délivre une accélération franche, l’habitacle reste confortable à chaque kilomètre.',
    specs: [['Moteur', 'V8 biturbo'], ['Places', '5'], ['Boîte', 'Automatique']]
  },
  {
    id: 'f8', short: 'F8', name: 'Ferrari F8 Spider', cat: 'Cabriolet', img: './img/fleet/f8-spider.jpg', model: './models/fleet/f8.glb',
    text: 'Le toit s’efface, les 720 chevaux restent. Une Ferrari faite pour l’émotion, agile et parfaitement équilibrée.',
    specs: [['Moteur', 'V8 720 ch'], ['Places', '2'], ['Boîte', 'Automatique']]
  },
  {
    id: 'huracan', short: 'HURACÁN', name: 'Lamborghini Huracán EVO Spyder', cat: 'Cabriolet', img: './img/fleet/huracan-photo.jpg', alt: './img/fleet/huracan.jpg', model: './models/fleet/huracan.glb',
    text: 'Un V10 atmosphérique de 5,2 litres, un toit qui s’ouvre en quelques secondes et une robe jaune qui ne passe pas inaperçue. La Lamborghini à vivre cheveux au vent.',
    specs: [['Moteur', 'V10 640 ch'], ['Places', '2'], ['Boîte', 'Automatique']]
  },
  {
    id: 'g63', short: 'G63', name: 'Mercedes Classe G63', cat: 'Tout terrain de luxe', img: './img/fleet/g63.jpg', model: './models/fleet/g63.glb',
    text: 'Silhouette iconique, V8 biturbo et finitions haut de gamme. Une présence unique, en ville comme sur la route.',
    specs: [['Moteur', 'V8 biturbo'], ['Places', '5'], ['Boîte', 'Automatique']]
  },
  {
    id: 'rs6', short: 'RS6', name: 'Audi RS6', cat: 'Break sportif', img: './img/fleet/rs6.jpg', model: './models/fleet/rs6.glb',
    text: 'L’espace d’un break, la puissance d’une sportive. Le choix idéal pour voyager vite et bien.',
    specs: [['Moteur', 'V8 biturbo'], ['Places', '5'], ['Boîte', 'Automatique']]
  },
  {
    id: 'rs3', short: 'RS3', name: 'Audi RS3', cat: 'Compacte sportive', img: './img/fleet/rs3.jpg', model: './models/fleet/rs3.glb',
    text: 'Cinq cylindres 2,5 TFSI de 400 chevaux, transmission quattro et 0 à 100 km/h en 3,8 secondes.',
    specs: [['Moteur', '2,5 TFSI 400 ch'], ['0 à 100', '3,8 s'], ['Places', '5']]
  },
  {
    id: 'classev', short: 'CLASSE V', name: 'Mercedes Classe V', cat: 'Van de prestige', img: './img/fleet/classev-photo.jpg', alt: './img/fleet/classev.jpg', model: './models/fleet/classev.glb',
    text: 'Le salon roulant pour vos transferts, mariages et déplacements en groupe. Sièges cuir, vitres teintées et confort de première classe.',
    specs: [['Places', '7'], ['Boîte', 'Automatique'], ['Chauffeur', 'En option']]
  },
  {
    id: 'sprinter', short: 'VAN VIP', name: 'Mercedes Sprinter VIP', cat: 'Van VIP', img: './img/fleet/sprinter-photo.jpg', model: './models/fleet/sprinter.glb',
    gallery: ['./img/fleet/sprinter-photo.jpg', './img/fleet/sprinter-nuit.jpg', './img/fleet/sprinter-int1.jpg', './img/fleet/sprinter-int2.jpg', './img/fleet/sprinter.jpg'],
    text: 'Un salon privé sur roues : fauteuils en cuir capitonné, grand écran, ciel étoilé et éclairage d’ambiance. Idéal pour vos soirées, transferts et événements, avec chauffeur.',
    specs: [['Sièges', 'Cuir capitonné'], ['Écran', 'TV intégrée'], ['Chauffeur', 'En option']]
  },
  {
    id: 'golf', short: 'GOLF', name: 'Volkswagen Golf', cat: 'Citadine', img: './img/fleet/golf-photo.jpg', alt: './img/fleet/golf.jpg', model: './models/fleet/golf.glb',
    text: 'La compacte de référence, agile en ville et confortable sur autoroute.',
    specs: [['Places', '5'], ['Portes', '5'], ['Permis', 'B']]
  },
  {
    id: 'p308', short: '308', name: 'Peugeot 308', cat: 'Citadine', img: './img/fleet/p308-photo.jpg', alt: './img/fleet/p308.jpg', model: './models/fleet/p308.glb',
    text: 'Design affûté et habitacle soigné. La citadine élégante pour tous les jours.',
    specs: [['Places', '5'], ['Portes', '5'], ['Permis', 'B']]
  },
  {
    id: 'clio', short: 'CLIO', name: 'Renault Clio 6', cat: 'Citadine', img: './img/fleet/clio-photo.jpg', alt: './img/fleet/clio.jpg', model: './models/fleet/clio.glb',
    text: 'La toute nouvelle Clio, compacte et économique, idéale pour vos trajets en ville.',
    specs: [['Places', '5'], ['Portes', '5'], ['Permis', 'B']]
  }
];

export const PRESTATIONS = [
  { id: 'seule', label: 'Location seule' },
  { id: 'chauffeur', label: 'Avec chauffeur' },
  { id: 'clip', label: 'Clip et tournage' }
];

export const LOC_SERVICES = [
  { title: 'Service avec chauffeur', text: 'Un chauffeur en tenue prend le volant pour vos déplacements, vos soirées, vos transferts aéroport et vos mariages. Vous profitez du trajet, nous gérons la route.' },
  { title: 'Prestation clip et tournage', text: 'Véhicules mis à disposition pour vos clips, shootings et tournages, livrés propres et préparés, avec un référent ML Prestige sur le plateau.' }
];

export const FORMULAS = [
  { id: 'jour', label: 'Journée' },
  { id: 'weekend', label: 'Weekend' },
  { id: 'semaine', label: 'Semaine' },
  { id: 'evenement', label: 'Événement' }
];

export const ATELIER_SPOTS = [
  { id: 'fap', img: './img/atelier/fap.jpg', title: 'Filtre à particules', text: 'Notre spécialité. Diagnostic, nettoyage, régénération et remplacement du FAP, contrôle de la vanne EGR.' },
  { id: 'meca', img: './img/atelier/meca.jpg', title: 'Garage moteur', text: 'Vidange, courroie de distribution, révision constructeur et embrayage, avec pièces d’origine ou équivalentes.' },
  { id: 'optiques', img: './img/atelier/optiques.jpg', title: 'Optiques', text: 'Rénovation des phares, remplacement des ampoules et réglage du faisceau.' },
  { id: 'freins', img: './img/atelier/freins.jpg', title: 'Freinage', text: 'Plaquettes, disques, liquide et étriers, contrôlés et remplacés à la cote constructeur.' },
  { id: 'pneus', img: './img/atelier/pneus.jpg', title: 'Pneumatiques', text: 'Pneus haute performance, montage sur jantes de grand diamètre, équilibrage et géométrie.' },
  { id: 'suspension', img: './img/atelier/suspension.jpg', title: 'Suspension', text: 'Amortisseurs, silentblocs et trains roulants pour retrouver une tenue de route précise.' },
  { id: 'carrosserie', img: './img/atelier/carrosserie.jpg', title: 'Carrosserie', text: 'Débosselage sans peinture, retouches, peinture complète et réparation des chocs.' },
  { id: 'vitrage', img: './img/atelier/vitrage.jpg', title: 'Vitrage', text: 'Réparation d’impacts, remplacement de vitrage et pose de films teintés.' },
  { id: 'interieur', img: './img/atelier/interieur.jpg', title: 'Sellerie et intérieur', text: 'Nettoyage en profondeur, soin et rénovation des cuirs, alcantara et plastiques.' },
  { id: 'clim', img: './img/atelier/clim.jpg', title: 'Climatisation', text: 'Recharge, désinfection du circuit et contrôle d’étanchéité.' },
  { id: 'diagnostic', img: './img/atelier/diagnostic.jpg', title: 'Diagnostic électronique', text: 'Lecture des calculateurs, effacement des défauts et mises à jour logicielles.' },
  { id: 'echappement', img: './img/atelier/echappement.jpg', title: 'Échappement', text: 'Contrôle de ligne, silencieux, sondes et catalyseur.' },
  { id: 'esthetique', img: './img/atelier/esthetique.jpg', title: 'Préparation esthétique', text: 'Polissage, correction de vernis, protection céramique et film de protection.' }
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

export const CREDITS = 'Modèles 3D sous licence CC BY 4.0 : Ddiaz Design (Urus, Huracán EVO Spyder), tonielpro520 (F8 Spider, RS6, RS3, Clio, Sprinter), Black Snow (G63), kevin (308), ItsDiyor (Golf), Mona x Supercars (Classe V). Photos : Pexels (atelier) et Wikimedia Commons sous CC BY-SA 4.0 par Alexander Migl (Clio), A.BourgeoisP (308), Vauxford (Golf), Calreyn88 (Classe V), détourées, plaques floutées.';

export const GALLERY = [
  { type: 'video', src: './video/v1.mp4', poster: './video/v1.jpg' },
  { type: 'img', src: './img/partners/p1.jpg' },
  { type: 'img', src: './img/partners/p2.jpg' },
  { type: 'img', src: './img/partners/p3.jpg' },
  { type: 'video', src: './video/v2.mp4', poster: './video/v2.jpg' },
  { type: 'img', src: './img/partners/p5.jpg' },
  { type: 'img', src: './img/partners/p4.jpg' },
  { type: 'img', src: './img/partners/p6.jpg' },
  { type: 'video', src: './video/v3.mp4', poster: './video/v3.jpg' },
  { type: 'img', src: './img/partners/p7.jpg' },
  { type: 'img', src: './img/partners/p8.jpg' },
  { type: 'img', src: './img/partners/p9.jpg' }
];
