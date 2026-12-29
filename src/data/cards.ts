import { Card, CategoryId, Difficulty } from '../types/game';

/*
 * Mots à deviner, pensés pour des joueurs nés dans les années 2000.
 *
 * - facile    : tout le monde connaît, se décrit et se mime sans effort
 * - moyen     : on connaît forcément, mais il faut trouver le bon angle
 * - difficile : plus pointu ou plus abstrait, mais jamais du vocabulaire de spécialiste
 *
 * Un mot n'apparaît qu'une fois dans toute la base (vérifié par cards.test.ts).
 */

export interface Category {
  id: CategoryId;
  label: string;
  emoji: string;
  words: Record<Difficulty, string[]>;
}

export const CATEGORIES: Category[] = [
  {
    id: 'musique',
    label: 'Musique',
    emoji: '🎵',
    words: {
      facile: [
        'Beyoncé', 'Rihanna', 'Michael Jackson', 'Stromae', 'Aya Nakamura', 'Céline Dion', 'Jul', 'Daft Punk',
        'Justin Bieber', 'Taylor Swift', 'Lady Gaga', 'Maître Gims', 'Shakira', 'Eminem', 'David Guetta',
        'Billie Eilish', 'Johnny Hallyday', 'Karaoké', 'Guitare', 'Batterie', 'DJ', 'Concert', 'Micro', 'Casque audio',
      ],
      moyen: [
        'Angèle', 'Orelsan', 'PNL', 'Ninho', 'Soprano', 'Booba', 'Nekfeu', 'Black M', 'Sexion d\'Assaut', 'Bigflo et Oli',
        'Ariana Grande', 'Drake', 'The Weeknd', 'Dua Lipa', 'One Direction', 'BTS', 'Bad Bunny', 'Gangnam Style',
        'Despacito', 'Macarena', 'Libérée, délivrée', 'The Voice', 'Spotify', 'Playlist', 'Festival', 'Faire un pogo',
        'Autotune', 'Beatbox', 'Louane', 'Kendji Girac',
      ],
      difficile: [
        'Travis Scott', 'Kendrick Lamar', 'Rosalía', 'Damso', 'SCH', 'Clara Luciani', 'DJ Snake', 'Tomorrowland',
        'Bande organisée', 'Alors on danse', 'Freestyle', 'Featuring', 'Disque de diamant', 'Solo de guitare', 'Playback',
        'Chanson coincée dans la tête', 'Première partie de concert', 'Boîte à rythmes', 'Chef d\'orchestre', 'Clash de rappeurs',
      ],
    },
  },
  {
    id: 'ecran',
    label: 'Films & séries',
    emoji: '🎬',
    words: {
      facile: [
        'Harry Potter', 'Spider-Man', 'Batman', 'Titanic', 'Dark Vador', 'Shrek', 'Omar Sy', 'Leonardo DiCaprio',
        'Jurassic Park', 'Avatar', 'Hulk', 'Iron Man', 'Joker', 'Barbie', 'Les Minions', 'Intouchables', 'King Kong',
        'James Bond', 'Netflix', 'Popcorn', 'Zombie', 'Vampire', 'Pirates des Caraïbes', 'Yoda',
      ],
      moyen: [
        'Stranger Things', 'La Casa de Papel', 'Squid Game', 'Game of Thrones', 'Breaking Bad', 'Friends', 'Mercredi Addams',
        'Hunger Games', 'Twilight', 'Le Seigneur des Anneaux', 'Gollum', 'Dobby', 'Voldemort', 'Deadpool', 'Thanos',
        'Black Panther', 'Zendaya', 'Dwayne Johnson', 'Emma Watson', 'Kaamelott', 'Astérix : Mission Cléopâtre',
        'Bienvenue chez les Ch\'tis', 'Les Tuche', 'Matrix', 'Fast and Furious', 'Maman, j\'ai raté l\'avion !',
        'Jack Sparrow', 'Groot', 'Spoiler', 'Koh-Lanta',
      ],
      difficile: [
        'Inception', 'Interstellar', 'Lupin', 'Peaky Blinders', 'The Walking Dead', 'Black Mirror', 'Prison Break',
        'Timothée Chalamet', 'Margot Robbie', 'Christopher Nolan', 'Le Choixpeau magique', 'Moldu', 'OSS 117',
        'La Cité de la peur', 'Voyage dans le temps', 'Méchant de film', 'Scène post-générique', 'Voix off', 'Placement de produit',
        'Cascadeur', 'Bande-annonce', 'Film d\'horreur',
      ],
    },
  },
  {
    id: 'enfance',
    label: 'Dessins animés & mangas',
    emoji: '🧸',
    words: {
      facile: [
        'Bob l\'éponge', 'Mickey', 'Pikachu', 'Le Roi Lion', 'Nemo', 'Cendrillon', 'Aladdin', 'Naruto', 'Son Goku', 'Tom et Jerry',
        'Scooby-Doo', 'Homer Simpson', 'Totally Spies', 'Dora l\'exploratrice', 'Les Schtroumpfs', 'Astérix', 'Obélix', 'Titeuf',
        'Winnie l\'ourson', 'Peter Pan', 'Pinocchio', 'Blanche-Neige', 'Garfield', 'Hello Kitty',
      ],
      moyen: [
        'Luffy', 'One Piece', 'Death Note', 'L\'Attaque des titans', 'Kaméhaméha', 'Sacha du Bourg-Palette', 'Miraculous',
        'Patrick l\'étoile de mer', 'Oggy et les cafards', 'Code Lyoko', 'Foot 2 Rue', 'Phinéas et Ferb', 'Ratatouille',
        'Buzz l\'Éclair', 'Flash McQueen', 'Stitch', 'Vice-versa', 'Là-haut', 'Les Indestructibles', 'Kung Fu Panda',
        'Le Chat potté', 'Scrat', 'Olaf', 'Vaiana', 'Mulan', 'Inspecteur Gadget', 'Elsa', 'Peppa Pig',
        'Tchoupi', 'Les Zinzins de l\'espace',
      ],
      difficile: [
        'Demon Slayer', 'Jujutsu Kaisen', 'Hunter x Hunter', 'My Hero Academia', 'Mon voisin Totoro', 'Le Voyage de Chihiro',
        'Kakashi', 'Vegeta', 'Fruit du démon', 'Sharingan', 'Plankton', 'Doofenshmirtz', 'Kuzco', 'Rick et Morty', 'South Park',
        'BoJack Horseman', 'Avatar, le dernier maître de l\'air', 'Winx Club', 'Les Chevaliers du Zodiaque', 'Cosplay',
      ],
    },
  },
  {
    id: 'jeux',
    label: 'Jeux vidéo & jeux',
    emoji: '🎮',
    words: {
      facile: [
        'Mario', 'Minecraft', 'Fortnite', 'Pac-Man', 'Pokémon', 'Sonic', 'Tetris', 'Les Sims', 'FIFA', 'Mario Kart', 'Manette',
        'PlayStation', 'Nintendo Switch', 'Monopoly', 'Uno', 'Cache-cache', 'Puzzle', 'Lego', 'Échecs', 'Dés', 'Poker',
        'Twister', 'Baby-foot', 'Bowling',
      ],
      moyen: [
        'Among Us', 'Fall Guys', 'GTA', 'Call of Duty', 'League of Legends', 'Zelda', 'Luigi', 'Bowser', 'Donkey Kong', 'Yoshi',
        'Creeper', 'Clash of Clans', 'Clash Royale', 'Candy Crush', 'Subway Surfers', 'Flappy Bird', 'Angry Birds',
        'Pokémon Go', 'Just Dance', 'Wii Sports', 'Rocket League', 'Roblox', 'Loup-garou', 'Escape game', 'Action ou vérité',
        'Pierre-feuille-ciseaux', 'Beer pong', 'Laser game', 'Blind test', 'Carapace bleue',
      ],
      difficile: [
        'Assassin\'s Creed', 'Elden Ring', 'Dofus', 'Valorant', 'Animal Crossing', 'Les Lapins Crétins', 'Speedrun', 'Boss final',
        'Rage quit', 'Skin', 'Battle royale', 'Lag', 'Tutoriel', 'Code de triche', 'Partie sauvegardée', 'Dobble',
        'Carte +4', 'Jeu de rôle', 'Bluffer', 'Mauvais perdant',
      ],
    },
  },
  {
    id: 'internet',
    label: 'Internet & tendances',
    emoji: '📱',
    words: {
      facile: [
        'TikTok', 'Instagram', 'YouTube', 'Snapchat', 'WhatsApp', 'Google', 'Wi-Fi', 'Selfie', 'Emoji', 'Hashtag', 'Mot de passe',
        'Squeezie', 'Influenceur', 'Smartphone', 'Écouteurs', 'Chargeur', 'Uber', 'Amazon', 'Robot', 'Drone', 'Like',
        'Vidéo de chat', 'Abonné', 'Perche à selfie',
      ],
      moyen: [
        'McFly et Carlito', 'Cyprien', 'Natoo', 'Léna Situations', 'Inoxtag', 'Mister V', 'Amixem', 'Michou', 'MrBeast', 'Khaby Lame',
        'ChatGPT', 'Discord', 'Twitch', 'Tinder', 'BeReal', 'Vinted', 'Deliveroo', 'Leboncoin', 'Wikipédia', 'Mème', 'Story',
        'Filtre', 'Faire le buzz', 'Hater', 'Ghoster quelqu\'un', 'Message vocal', 'Publicité YouTube', 'Trottinette électrique',
        'Batterie faible', 'Liker par erreur',
      ],
      difficile: [
        'ZEvent', 'Elon Musk', 'Mark Zuckerberg', 'Bitcoin', 'Algorithme', 'Deepfake', 'Hacker', 'Influenceur à Dubaï',
        'Unboxing', 'ASMR', 'Rickroll', 'Cookies (sur un site)', 'Captcha', 'Mode avion', 'Capture d\'écran', 'Crush',
        'Red flag', 'Théorie du complot', 'Appel en visio', 'Conversation de groupe', 'Mettre un vu', 'Détox numérique',
      ],
    },
  },
  {
    id: 'nostalgie',
    label: 'Nostalgie 2000',
    emoji: '📼',
    words: {
      facile: [
        'Game Boy', 'Nintendo DS', 'Toupie Beyblade', 'Cartes Pokémon', 'Playmobil', 'Billes', 'Yo-yo', 'Corde à sauter', 'Trottinette',
        'Peluche', 'Trampoline', 'Toboggan', 'Marelle', 'Balançoire', 'Hand spinner', 'Pâte à modeler', 'Slime', 'Barbe à papa',
        'Malabar', 'Kinder Surprise', 'La petite souris', 'Père Noël', 'Cour de récré', 'Pistolet à eau',
      ],
      moyen: [
        'Tamagotchi', 'Furby', 'MSN', 'Skyblog', 'Clé USB', 'Lecteur MP3', 'DVD', 'Nokia 3310', 'Loom bands', 'Bracelet brésilien', 'Scoubidou',
        'Diabolo', 'Kapla', 'Petshop', 'Polly Pocket', 'Bakugan', 'Diddl', 'Gulli', 'C\'est pas sorcier', 'Fort Boyard',
        'Père Fouras', 'Ice Bucket Challenge', 'Mannequin Challenge', 'Dab', 'Pokédex', 'Cahier de vacances', 'Stylo quatre couleurs',
        'Chat perché', 'Boum', 'Cassette vidéo',
      ],
      difficile: [
        'Adibou', 'Bratz', 'Club Penguin', 'Habbo Hotel', 'Hannah Montana', 'High School Musical', 'Disney Channel',
        'Les frères Bogdanoff', 'Mister Freeze', 'Tecktonik', 'Harlem Shake', 'Vuvuzela', 'Bottle flip', 'Agenda décoré', 'Photo de classe',
        'Journal intime', 'Carnet de correspondance', 'Heure de colle', 'Colonie de vacances', 'Fin du monde 2012',
      ],
    },
  },
  {
    id: 'sport',
    label: 'Sport',
    emoji: '⚽',
    words: {
      facile: [
        'Kylian Mbappé', 'Zinédine Zidane', 'Cristiano Ronaldo', 'Lionel Messi', 'Teddy Riner', 'Tony Parker', 'Usain Bolt',
        'Football', 'Basket', 'Tennis', 'Rugby', 'Boxe', 'Judo', 'Natation', 'Ski', 'Surf', 'Skateboard', 'Vélo', 'Escalade',
        'Penalty', 'Arbitre', 'Tour de France', 'Jeux olympiques', 'Pompes',
      ],
      moyen: [
        'Antoine Dupont', 'Léon Marchand', 'Antoine Griezmann', 'N\'Golo Kanté', 'Didier Deschamps', 'Neymar', 'Karim Benzema',
        'Victor Wembanyama', 'LeBron James', 'Michael Jordan', 'Rafael Nadal', 'Serena Williams', 'Lewis Hamilton', 'Coupe du monde',
        'Coup de boule', 'Carton rouge', 'Tir à la corde', 'Marathon', 'Saut en parachute', 'Saut à la perche', 'Panier à trois points',
        'Haka', 'Gardien de but', 'Vestiaire', 'Supporter', 'La ola', 'Breakdance', 'Salle de muscu', 'Pierre de curling', 'Accrobranche',
      ],
      difficile: [
        'Simone Biles', 'Kobe Bryant', 'Zlatan Ibrahimović', 'Roger Federer', 'Tony Hawk', 'Les Phryges', 'Ballon d\'or',
        'Prolongations', 'Mercato', 'Main de Dieu', 'Photo-finish', 'Course de relais', 'Natation synchronisée', 'Escrime', 'Padel', 'Crossfit',
        'VAR', 'Petit pont', 'Médaille en chocolat', 'Lancer de marteau',
      ],
    },
  },
  {
    id: 'miam',
    label: 'Miam',
    emoji: '🍕',
    words: {
      facile: [
        'Pizza', 'Burger', 'Sushi', 'Kebab', 'Raclette', 'Crêpe', 'Nutella', 'Frites', 'Croissant', 'Baguette', 'Glace', 'Spaghetti',
        'Chewing-gum', 'Banane', 'Ananas', 'Pastèque', 'Citron', 'Carotte', 'Oignon', 'Champignon', 'Coca-Cola', 'Chocolat chaud',
        'McDonald\'s', 'Gâteau d\'anniversaire',
      ],
      moyen: [
        'Tacos français', 'Bubble tea', 'Avocado toast', 'Guacamole', 'Ramen', 'Couscous', 'Chocolatine', 'Fondue savoyarde',
        'Croque-monsieur', 'Escargots de Bourgogne', 'Galette des rois', 'Bûche de Noël', 'Tiramisu', 'Macaron', 'Marshmallow', 'Ketchup', 'Wasabi',
        'Red Bull', 'Capri-Sun', 'Sauce samouraï', 'Fraise Tagada', 'Carambar', 'Pâtes au beurre', 'Barbecue', 'Buffet à volonté',
        'Cantine', 'Pique-nique', 'Food truck', 'Starbucks', 'Baguettes chinoises',
      ],
      difficile: [
        'Pizza à l\'ananas', 'Steak tartare', 'Cordon bleu', 'Pad thaï', 'Poke bowl', 'Falafel', 'Mochi', 'Kinder Bueno',
        'Philippe Etchebest', 'Top Chef', 'Sans gluten', 'Végan', 'Étoile Michelin', 'Repas de famille', 'Fringale nocturne',
        'Date de péremption', 'Gueule de bois', 'Cuisson al dente', 'Demander l\'addition', 'Coriandre',
      ],
    },
  },
  {
    id: 'quotidien',
    label: 'Situations & actions',
    emoji: '🤪',
    words: {
      facile: [
        'Dormir', 'Se brosser les dents', 'Prendre une douche', 'Danser', 'Pleurer', 'Éternuer', 'Ronfler', 'Conduire', 'Passer l\'aspirateur',
        'Faire du shopping', 'Se maquiller', 'Tomber amoureux', 'Avoir peur', 'Se marier', 'Bronzer', 'Pêcher', 'Applaudir',
        'Prendre une photo', 'Faire la vaisselle', 'Porter un bébé', 'Chatouiller', 'Bâiller', 'Rater son bus', 'Avoir le hoquet',
      ],
      moyen: [
        'Passer le permis', 'Passer le bac', 'Appartement en coloc', 'Premier rendez-vous', 'Mettre un râteau', 'Se faire larguer',
        'Marcher sur un Lego', 'Oublier son code', 'Rater son réveil', 'Procrastiner', 'Tricher à un examen', 'Monter un meuble IKEA',
        'Se coincer dans un ascenseur', 'Perdre ses clés', 'Promener son chien', 'Changer une couche', 'Mettre des lentilles',
        'Faire du stop', 'Demande en mariage', 'Entretien d\'embauche', 'Soirée pyjama', 'Soirée déguisée', 'Faire une grasse matinée',
        'Se cogner le petit orteil', 'Chanter sous la douche', 'Avoir un fou rire', 'Parler à son chat', 'Faire la queue',
        'Tenir la chandelle', 'Moonwalk',
      ],
      difficile: [
        'Avoir le seum', 'Gros malaise', 'Syndrome du dimanche soir', 'Parcoursup', 'Déclaration d\'impôts', 'Télétravail', 'Burn-out',
        'Déjà-vu', 'Coup de foudre', 'Friendzone', 'Karma', 'Ironie', 'Jalousie', 'Mauvaise foi', 'Faire semblant de travailler',
        'Se tromper de prénom', 'Dire « toi aussi » au serveur', 'Croiser son ex', 'Arriver en avance', 'Enterrement de vie de garçon',
        'Poser un lapin', 'Avoir un mot sur le bout de la langue',
      ],
    },
  },
  {
    id: 'monde',
    label: 'Lieux & culture',
    emoji: '🌍',
    words: {
      facile: [
        'Tour Eiffel', 'New York', 'Plage', 'Pyramide', 'Statue de la Liberté', 'Paris', 'Disneyland', 'Pôle Nord', 'Volcan', 'Désert',
        'Château', 'Zoo', 'Cinéma', 'Hôpital', 'Aéroport', 'Piscine', 'Lune', 'Napoléon', 'Cléopâtre', 'La Joconde', 'Chevalier',
        'Dinosaure', 'Pirate', 'Albert Einstein',
      ],
      moyen: [
        'Dubaï', 'Tokyo', 'Las Vegas', 'Ibiza', 'Hollywood', 'Grande Muraille de Chine', 'Colisée', 'Tour de Pise', 'Big Ben',
        'Mont Saint-Michel', 'Triangle des Bermudes', 'Zone 51', 'Marseille', 'Bretagne', 'Parc Astérix', 'Métro parisien', 'IKEA',
        'Aire d\'autoroute', 'Greta Thunberg', 'Barack Obama', 'Emmanuel Macron', 'Reine Elizabeth II', 'Thomas Pesquet',
        'Jeanne d\'Arc', 'Louis XIV', 'Toutankhamon', 'Astronaute', 'Extraterrestre', 'Confinement', 'Tatouage',
      ],
      difficile: [
        'Tchernobyl', 'Atlantide', 'Machu Picchu', 'Silicon Valley', 'Wall Street', 'Catacombes', 'Camping sauvage', 'Trou noir',
        'Aurore boréale', 'Réchauffement climatique', 'Intelligence artificielle', 'Révolution française', 'Guerre froide',
        'Vincent van Gogh', 'Banksy', 'Marie Curie', 'Nelson Mandela', 'Effet papillon', 'Décalage horaire', 'Auberge de jeunesse',
        'Tour du monde', 'Cheval de Troie',
      ],
    },
  },
  {
    id: 'animaux',
    label: 'Animaux & objets',
    emoji: '🦥',
    words: {
      facile: [
        'Lion', 'Éléphant', 'Girafe', 'Kangourou', 'Pingouin', 'Requin', 'Serpent', 'Singe', 'Licorne', 'Dragon', 'Panda', 'Crocodile',
        'Grenouille', 'Araignée', 'Moustique', 'Poule', 'Parapluie', 'Papier toilette', 'Lunettes de soleil', 'Ballon', 'Brosse à dents',
        'Échelle', 'Télécommande', 'Valise',
      ],
      moyen: [
        'Paresseux', 'Lama', 'Hippocampe', 'Caméléon', 'Raton laveur', 'Flamant rose', 'Autruche', 'Chauve-souris', 'Méduse', 'Pieuvre',
        'Mante religieuse', 'Husky', 'Chihuahua', 'Golden retriever', 'Pigeon parisien', 'T-Rex', 'Crocs', 'Claquettes-chaussettes', 'Banane (le sac)',
        'Tapis de course', 'Fer à lisser', 'Friteuse sans huile', 'Aspirateur robot', 'Machine à laver', 'Canapé convertible',
        'Appareil dentaire', 'Couette', 'Casque de réalité virtuelle', 'Enceinte Bluetooth', 'Boîte à meuh',
      ],
      difficile: [
        'Capybara', 'Axolotl', 'Ornithorynque', 'Suricate', 'Blobfish', 'Panda roux', 'Tardigrade', 'Loutre', 'Dodo', 'Phasme',
        'Chat noir', 'Punaise de lit', 'Boule à neige', 'Boule à facettes', 'Détecteur de mensonges', 'Tapis volant',
        'Couteau suisse', 'Attrape-rêves', 'Gilet jaune', 'Chaussette orpheline',
      ],
    },
  },
];

const LEVELS: Difficulty[] = ['facile', 'moyen', 'difficile'];

/** Cartes d'un niveau, limitées aux thèmes demandés. */
export function cardsFor(difficulty: Difficulty, categories: CategoryId[]): Card[] {
  return CATEGORIES.filter((c) => categories.includes(c.id)).flatMap((c) =>
    c.words[difficulty].map((word) => ({ word, category: c.id }))
  );
}

export const ALL_CATEGORY_IDS: CategoryId[] = CATEGORIES.map((c) => c.id);

export const getCategory = (id: CategoryId): Category => CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];

export const TOTAL_CARDS = LEVELS.reduce((n, d) => n + cardsFor(d, ALL_CATEGORY_IDS).length, 0);
