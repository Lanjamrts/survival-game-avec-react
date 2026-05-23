// ══════════════════════════════════════════════
//  STORY DATA — Forêt Noire
//  Chaque scène a : id, title, text, image (emoji/css bg),
//  choices[], et optionnellement : ending (true/false), endingType
// ══════════════════════════════════════════════

export const SCENES = {
  // ─── INTRO ───────────────────────────────────
  start: {
    id: "start",
    title: "Réveil dans la forêt",
    text: "Tu reprends conscience. La lumière filtre à travers les pins. Ta tête tourne — tu ne sais pas comment tu es arrivé ici. Ton sac à dos est ouvert à tes pieds, la moitié du contenu éparpillé. Il fait froid. Le soleil commence à décliner.",
    bg: "dawn",
    choices: [
      { text: "🎒 Ramasser ce qui reste dans le sac", next: "pickup_bag", effect: { inventory: ["couverture", "briquet"] } },
      { text: "🗺️ Observer les alentours pour s'orienter", next: "look_around" },
      { text: "💧 Chercher de l'eau en urgence", next: "find_water_early" },
    ],
  },

  pickup_bag: {
    id: "pickup_bag",
    title: "Inventaire récupéré",
    text: "Tu fourres dans ton sac une couverture de survie froissée et un briquet à moitié vide. Plus loin, tu aperçois une boîte d'allumettes trempées — inutilisable. Le sac est léger. Il te reste peut-être 2 heures avant la nuit.",
    bg: "forest_ground",
    choices: [
      { text: "🌲 Partir vers les arbres denses pour un abri", next: "build_shelter" },
      { text: "🔊 Crier pour appeler à l'aide", next: "call_for_help" },
      { text: "🏞️ Suivre la pente vers le bas (rivière possible)", next: "follow_slope" },
    ],
  },

  look_around: {
    id: "look_around",
    title: "Le panorama",
    text: "Tu grimpes sur un rocher. Au nord, une montagne escarpée. À l'est, une colonne de fumée lointaine — un feu de camp, ou un village ? Au sud, la forêt s'épaissit. À l'ouest, tu entends le murmure d'un ruisseau.",
    bg: "panorama",
    choices: [
      { text: "🔥 Marcher vers la fumée à l'est", next: "toward_smoke" },
      { text: "💧 Aller vers le ruisseau à l'ouest", next: "find_water" },
      { text: "🌲 S'enfoncer dans la forêt au sud pour un abri", next: "build_shelter" },
    ],
  },

  find_water_early: {
    id: "find_water_early",
    title: "La soif d'abord",
    text: "Tu pars à l'aveugle. Après 20 minutes d'errance, tu trouves un ruisseau mais tu te rends compte que tu t'es éloigné de ton point de départ. La nuit tombe vite ici. Tu n'as pas d'abri.",
    bg: "creek",
    choices: [
      { text: "💧 Boire quand même l'eau non filtrée (risqué)", next: "drink_raw", effect: { health: -20 } },
      { text: "🌿 Chercher des plantes pour filtrer l'eau", next: "filter_water", effect: { inventory: ["eau filtrée"] } },
      { text: "🏃 Revenir en arrière construire un abri d'abord", next: "build_shelter" },
    ],
  },

  // ─── ABRI ────────────────────────────────────
  build_shelter: {
    id: "build_shelter",
    title: "Construire un abri",
    text: "Tu ramasses des branches et des feuilles. Après une heure d'effort, tu as un lean-to rudimentaire contre un gros chêne. C'est fragile, mais ça bloquera le vent. La nuit est tombée. Les bruits de la forêt s'intensifient.",
    bg: "shelter_night",
    choices: [
      { text: "🔥 Allumer un feu devant l'abri", next: "light_fire" },
      { text: "😴 Dormir sans feu pour rester discret", next: "sleep_no_fire" },
      { text: "🐾 Investiguer un bruit suspect près de toi", next: "investigate_noise" },
    ],
  },

  light_fire: {
    id: "light_fire",
    title: "Le feu de camp",
    text: "Les flammes prennent. La chaleur est immédiate, rassurante. Tu alimentes le feu avec du bois sec. Au loin, tu vois deux points lumineux — des yeux dans l'obscurité. Ils s'approchent lentement, puis s'arrêtent. Un loup. Il te observe.",
    bg: "campfire",
    choices: [
      { text: "🪨 Lancer une pierre pour l'effrayer", next: "scare_wolf" },
      { text: "🔥 Agrandir le feu et rester immobile", next: "big_fire" },
      { text: "🌿 Lui lancer un peu de nourriture si tu en as", next: "feed_wolf" },
    ],
  },

  sleep_no_fire: {
    id: "sleep_no_fire",
    title: "Nuit froide",
    text: "Tu t'enroules dans la couverture de survie. Le froid est mordant — tu frissonneras toute la nuit. Au matin, tu te réveilles épuisé, les articulations douloureuses. Mais tu as survécu. La forêt révèle ses secrets à la lumière du jour.",
    bg: "cold_night",
    effect: { health: -15, stamina: -20 },
    choices: [
      { text: "🍄 Chercher de la nourriture dans la forêt", next: "forage_food" },
      { text: "🏃 Marcher vers la civilisation sans tarder", next: "toward_smoke" },
      { text: "💧 Trouver de l'eau d'abord", next: "find_water" },
    ],
  },

  investigate_noise: {
    id: "investigate_noise",
    title: "Le bruit dans l'obscurité",
    text: "Tu t'approches prudemment. C'est un renard pris dans un vieux piège rouillé. Il te regarde avec des yeux terrifiés. Tu peux le libérer — ou profiter de la situation.",
    bg: "dark_forest",
    choices: [
      { text: "🦊 Le libérer sans rien attendre en retour", next: "free_fox" },
      { text: "🍖 Le garder comme nourriture (dur mais réaliste)", next: "fox_food", effect: { food: +40 } },
      { text: "🔙 Retourner à l'abri, ce n'est pas ton problème", next: "build_shelter" },
    ],
  },

  // ─── EAU ─────────────────────────────────────
  find_water: {
    id: "find_water",
    title: "Le ruisseau",
    text: "Tu trouves un ruisseau clair qui dévale la pente. L'eau est froide et paraît propre. En amont, tu ne vois rien de suspect. Mais boire de l'eau non traitée en forêt est toujours un risque.",
    bg: "creek",
    choices: [
      { text: "💧 Boire directement (vite, t'as soif)", next: "drink_raw", effect: { thirst: -40, health: -10 } },
      { text: "🔥 Faire bouillir l'eau si tu as du feu", next: "boil_water", effect: { inventory: ["eau propre"] } },
      { text: "🌿 Suivre le ruisseau vers l'aval", next: "follow_stream" },
    ],
  },

  boil_water: {
    id: "boil_water",
    title: "Eau purifiée",
    text: "Tu utilises une canette trouvée près du ruisseau pour faire bouillir l'eau. Ça prend du temps, mais l'eau est maintenant sûre. Tu bois à satiété. Tes forces reviennent légèrement.",
    bg: "campfire",
    effect: { thirst: -60, health: +10 },
    choices: [
      { text: "🍄 Partir chercher à manger", next: "forage_food" },
      { text: "🏃 Suivre le ruisseau vers la civilisation", next: "follow_stream" },
      { text: "🗺️ Grimper un arbre pour s'orienter", next: "climb_tree" },
    ],
  },

  filter_water: {
    id: "filter_water",
    title: "Filtration naturelle",
    text: "Tu construis un filtre rudimentaire avec du sable, des cailloux et du charbon de bois d'un vieux tronc calciné. L'eau sort trouble mais meilleure. Ton ventre gargouille mais tu tiens le coup.",
    bg: "creek",
    effect: { thirst: -30, inventory: ["eau filtrée"] },
    choices: [
      { text: "🌲 Construire un abri avant la nuit", next: "build_shelter" },
      { text: "🏃 Partir immédiatement chercher de l'aide", next: "toward_smoke" },
    ],
  },

  drink_raw: {
    id: "drink_raw",
    title: "L'eau du risque",
    text: "L'eau est froide et délicieuse sur le moment. Mais 3 heures plus tard, des crampes violentes te terrassent. Tu perds du temps, de l'énergie, et tu dois rester immobile le temps que ça passe.",
    bg: "sick",
    effect: { health: -25, stamina: -30 },
    choices: [
      { text: "😴 Te reposer et espérer que ça passe", next: "rest_sick" },
      { text: "🌿 Chercher des plantes médicinales (charbon végétal)", next: "find_medicine" },
    ],
  },

  // ─── NOURRITURE ──────────────────────────────
  forage_food: {
    id: "forage_food",
    title: "La cueillette",
    text: "Tu fouilles la forêt. Tu trouves des mûres sauvages (sûres), ce qui ressemble à des champignons — difficile à identifier — et des racines d'ortie. Un écureuil mort gît sous un arbre, probablement tué par un rapace récemment.",
    bg: "forest_floor",
    choices: [
      { text: "🫐 Manger les mûres (sûr, peu calorique)", next: "eat_berries", effect: { food: +15 } },
      { text: "🍄 Risquer les champignons inconnus", next: "eat_mushrooms" },
      { text: "🐿️ Cuisiner l'écureuil si tu as du feu", next: "cook_squirrel", effect: { food: +40 } },
    ],
  },

  eat_berries: {
    id: "eat_berries",
    title: "Mûres sauvages",
    text: "Les mûres sont acidulées, sucrées. Pas assez pour calmer ta faim, mais ça aide. Tu en remplis tes poches pour plus tard. Tu te sens un peu mieux.",
    bg: "berries",
    effect: { food: +15 },
    choices: [
      { text: "🏃 Continuer vers la fumée au loin", next: "toward_smoke" },
      { text: "💧 Chercher de l'eau maintenant", next: "find_water" },
      { text: "🌲 Construire un abri pour la nuit", next: "build_shelter" },
    ],
  },

  eat_mushrooms: {
    id: "eat_mushrooms",
    title: "Le pari des champignons",
    text: "Tu hésites longtemps. Tu manges prudemment un petit morceau. Une heure plus tard... rien. Ils étaient comestibles ! Tu manges le reste avec soulagement. Ou peut-être que tu commences juste à te sentir bizarre...",
    bg: "mushrooms",
    effect: { food: +30, health: -15 },
    choices: [
      { text: "😰 T'allonger, tu te sens vraiment mal", next: "poisoned" },
      { text: "💪 Ignorer les symptômes et continuer", next: "toward_smoke" },
    ],
  },

  // ─── VERS LA CIVILISATION ────────────────────
  toward_smoke: {
    id: "toward_smoke",
    title: "Vers la fumée",
    text: "Tu marches pendant deux heures en direction de la fumée. La forêt se densifie, puis s'éclaircit. Tu arrives à une bifurcation : un chemin bien tracé à gauche, un sentier à peine visible à droite qui semble plus direct.",
    bg: "trail",
    choices: [
      { text: "⬅️ Prendre le chemin balisé (plus sûr)", next: "main_trail" },
      { text: "➡️ Couper par le sentier direct (plus rapide)", next: "shortcut" },
      { text: "🧭 Grimper voir d'où vient vraiment la fumée", next: "climb_tree" },
    ],
  },

  main_trail: {
    id: "main_trail",
    title: "Le chemin balisé",
    text: "Le chemin est bien tracé. Tu croises une vieille pancarte : 'Refuge forestier — 3km'. Ton cœur s'emballe. Mais le sol est humide, glissant. Tu trébuches sur une racine et tu te tords la cheville.",
    bg: "trail",
    effect: { health: -10, stamina: -20 },
    choices: [
      { text: "😤 Continuer malgré la douleur vers le refuge", next: "reach_refuge" },
      { text: "🌿 Faire une attelle avec des branches", next: "make_splint" },
    ],
  },

  shortcut: {
    id: "shortcut",
    title: "Le raccourci dangereux",
    text: "Le sentier disparaît rapidement. Tu te retrouves dans des broussailles épaisses. Soudain, le sol cède sous tes pieds — tu glisses dans un ravin peu profond. Tu t'en sors avec des égratignures, mais tu as perdu ton briquet.",
    bg: "ravine",
    effect: { health: -20, inventory_remove: ["briquet"] },
    choices: [
      { text: "🆘 Rester sur place et appeler à l'aide", next: "call_for_help" },
      { text: "🧗 Remonter et trouver un autre chemin", next: "main_trail" },
    ],
  },

  follow_stream: {
    id: "follow_stream",
    title: "Suivre le courant",
    text: "Tu suis le ruisseau vers l'aval. La règle de survie dit que l'eau mène toujours à la civilisation. Après une heure, le ruisseau rejoint une rivière plus large. Sur l'autre rive, tu vois une cabane en bois.",
    bg: "river",
    choices: [
      { text: "🏊 Traverser la rivière à la nage", next: "swim_river" },
      { text: "🌉 Chercher un pont ou un gué en aval", next: "find_crossing" },
      { text: "📣 Crier depuis ta rive", next: "shout_cabin" },
    ],
  },

  // ─── INTERACTIONS SPÉCIALES ──────────────────
  scare_wolf: {
    id: "scare_wolf",
    title: "Face au loup",
    text: "Tu lances une pierre qui manque de peu le loup. Il grogne, fait un pas en arrière, puis s'en va dans l'obscurité. Le cœur battant, tu réalises que tu t'en es bien sorti. Le feu a probablement joué un rôle.",
    bg: "campfire",
    choices: [
      { text: "😴 Dormir avec le feu allumé toute la nuit", next: "survive_night" },
      { text: "🚶 Partir immédiatement, trop dangereux ici", next: "toward_smoke" },
    ],
  },

  big_fire: {
    id: "big_fire",
    title: "Le grand feu",
    text: "Tu alimentes le feu jusqu'à ce qu'il flamboie haut. Le loup recule, disparaît dans la nuit. Mais le feu attire aussi autre chose — une lumière au loin se met à bouger vers toi. Une torche. Un garde forestier !",
    bg: "campfire",
    choices: [
      { text: "📣 Appeler à l'aide de toutes tes forces", next: "rescued_by_ranger" },
    ],
  },

  free_fox: {
    id: "free_fox",
    title: "Le renard libre",
    text: "Tu libères le renard. Il te regarde un instant, puis détale. Un peu plus loin, tu remarques qu'il s'arrête, se retourne, comme s'il t'invitait à le suivre. Peut-être une superstition... ou peut-être pas.",
    bg: "forest_night",
    choices: [
      { text: "🦊 Suivre le renard", next: "follow_fox" },
      { text: "🌲 Retourner à ton abri", next: "survive_night" },
    ],
  },

  follow_fox: {
    id: "follow_fox",
    title: "Le guide inattendu",
    text: "Le renard te guide pendant 20 minutes à travers la forêt. Il s'arrête devant une vieille cabane de bûcheron, à moitié cachée par la végétation. À l'intérieur : une réserve de nourriture sèche, des allumettes, et une radio.",
    bg: "cabin",
    effect: { food: +60, health: +20, inventory: ["radio", "allumettes"] },
    choices: [
      { text: "📻 Utiliser la radio pour appeler les secours", next: "radio_rescue" },
      { text: "🏠 Passer la nuit ici en sécurité", next: "safe_cabin_night" },
    ],
  },

  climb_tree: {
    id: "climb_tree",
    title: "Vue depuis le sommet",
    text: "Tu grimpes à un grand pin. De là-haut, tu vois clairement : la fumée vient d'une ferme isolée à environ 4 km au nord-est. Tu vois aussi une route goudronnée à 2 km au sud. Deux options claires.",
    bg: "treetop",
    choices: [
      { text: "🏡 Aller vers la ferme (plus proche, aide humaine)", next: "reach_farm" },
      { text: "🛣️ Aller vers la route (civilisation garantie)", next: "reach_road" },
    ],
  },

  // ─── FINS ────────────────────────────────────
  reach_refuge: {
    id: "reach_refuge",
    title: "Le refuge forestier",
    text: "Malgré la douleur, tu arrives au refuge. Un couple de randonneurs t'y attend. Ils appellent les secours sur leur téléphone satellite. Une heure plus tard, tu es dans une ambulance, chaud, en sécurité.",
    bg: "rescue",
    ending: true,
    endingType: "good",
    endingTitle: "🏕️ Survivant",
    endingText: "Tu as survécu grâce à ta détermination et tes bons choix. La forêt t'a éprouvé, mais ne t'a pas brisé.",
  },

  reach_farm: {
    id: "reach_farm",
    title: "La ferme",
    text: "Une vieille fermière ouvre sa porte. Elle ne parle pas beaucoup mais ses actes parlent pour elle : soupe chaude, lit de paille, téléphone. Le lendemain matin, ta famille vient te chercher.",
    bg: "farm",
    ending: true,
    endingType: "good",
    endingTitle: "🌾 L'hospitalité sauvage",
    endingText: "La gentillesse d'une étrangère t'a sauvé. Parfois, la meilleure survie c'est de faire confiance aux autres.",
  },

  reach_road: {
    id: "reach_road",
    title: "La route",
    text: "Tu atteins la route. La première voiture s'arrête — une famille en vacances. Ils t'emmènent au village le plus proche. Simple. Efficace. Tu es sauf.",
    bg: "road",
    ending: true,
    endingType: "good",
    endingTitle: "🛣️ Le retour à la civilisation",
    endingText: "Parfois la meilleure stratégie de survie c'est la plus directe. Tu as bien joué.",
  },

  rescued_by_ranger: {
    id: "rescued_by_ranger",
    title: "Secouru !",
    text: "Le garde forestier arrive. Il t'a vu depuis son poste de surveillance. Une heure après, tu es au chaud dans sa cabine, avec un thé chaud entre les mains. Il dit que tu as eu de la chance. Tu sais que ce n'était pas que de la chance.",
    bg: "rescue",
    ending: true,
    endingType: "good",
    endingTitle: "🔥 Le feu qui sauve",
    endingText: "Ton instinct de signalisation t'a sauvé la vie. Le feu est l'outil de survie le plus ancien de l'humanité.",
  },

  radio_rescue: {
    id: "radio_rescue",
    title: "Le signal radio",
    text: "Tu allumes la radio et cherches une fréquence d'urgence. Une voix répond. Les secours arrivent deux heures plus tard, guidés par tes coordonnées approximatives. Tu ressors de la forêt avec une histoire incroyable à raconter.",
    bg: "rescue",
    ending: true,
    endingType: "perfect",
    endingTitle: "📻 Le renard et la radio",
    endingText: "Tu as fait confiance à ton instinct et à un renard. Fin parfaite — tu n'as pas seulement survécu, tu as aidé.",
  },

  safe_cabin_night: {
    id: "safe_cabin_night",
    title: "Nuit en sécurité",
    text: "Tu passes une nuit réparatrice dans la cabane. Au matin, reposé et nourri, tu prends la radio et appelles les secours. Ils arrivent en 45 minutes. Ton aventure est terminée.",
    bg: "cabin",
    ending: true,
    endingType: "good",
    endingTitle: "🏠 La cabane providentielle",
    endingText: "La patience et la prudence t'ont récompensé. Bien joué.",
  },

  poisoned: {
    id: "poisoned",
    title: "Intoxication",
    text: "Les crampes empirent. Tu perds connaissance plusieurs heures. Quand tu te réveilles, il fait nuit. Tu es désorienté, affaibli. Tu n'as plus de forces pour partir ce soir.",
    bg: "sick",
    effect: { health: -40 },
    ending: true,
    endingType: "bad",
    endingTitle: "☠️ Les champignons menteurs",
    endingText: "En forêt, ne jamais manger un champignon non identifié avec certitude. Cette règle existe pour une raison.",
  },

  rest_sick: {
    id: "rest_sick",
    title: "Attendre que ça passe",
    text: "Tu attends. Ça passe en partie. Mais tu as perdu toute la journée. La nuit arrive, tu n'as pas d'abri, pas de feu. L'hypothermie te guette. Dans un dernier effort, tu creuses dans les feuilles mortes pour te réchauffer.",
    bg: "cold_night",
    effect: { health: -30 },
    ending: true,
    endingType: "neutral",
    endingTitle: "🍂 Survie minimale",
    endingText: "Tu as survécu de justesse. Les secouristes te trouvent au matin, hypothermique mais vivant. La prochaine fois, filtre ton eau.",
  },

  call_for_help: {
    id: "call_for_help",
    title: "Les cris dans la forêt",
    text: "Tu cries. Encore. La forêt avale tes appels. Mais au bout de longues minutes, une voix répond au loin. Un randonneur t'a entendu. Il sort son téléphone et appelle les secours.",
    bg: "forest_day",
    ending: true,
    endingType: "good",
    endingTitle: "📣 La voix qui porte",
    endingText: "Parfois la meilleure stratégie c'est la plus simple. N'aie jamais honte d'appeler à l'aide.",
  },

  find_medicine: {
    id: "find_medicine",
    title: "Remède naturel",
    text: "Tu trouves du charbon de bois dans les cendres d'un arbre foudroyé. Tu l'ingères — remède primitif contre les empoisonnements. Ça marche partiellement. Tu te remets lentement.",
    bg: "forest_floor",
    effect: { health: +15 },
    choices: [
      { text: "🏃 Repartir vers la civilisation", next: "toward_smoke" },
      { text: "😴 Te reposer encore avant de partir", next: "survive_night" },
    ],
  },

  survive_night: {
    id: "survive_night",
    title: "L'aube",
    text: "Tu as passé la nuit. Le soleil se lève, orange et prometteur. Tu te sens épuisé mais vivant. La forêt semble moins menaçante à la lumière du matin. Tu dois maintenant trouver une sortie.",
    bg: "dawn",
    choices: [
      { text: "🏃 Marcher vers la fumée", next: "toward_smoke" },
      { text: "🗺️ Monter dans un arbre pour s'orienter", next: "climb_tree" },
      { text: "💧 Trouver de l'eau d'abord", next: "find_water" },
    ],
  },

  make_splint: {
    id: "make_splint",
    title: "L'attelle de fortune",
    text: "Tu attaches deux branches solides autour de ta cheville avec des lacets. C'est douloureux mais ça stabilise. Tu peux marcher lentement. La pancarte indique encore 2km.",
    bg: "forest_ground",
    effect: { stamina: +10 },
    choices: [
      { text: "🦶 Continuer vers le refuge lentement", next: "reach_refuge" },
      { text: "🆘 Rester ici et allumer un feu de détresse", next: "signal_fire" },
    ],
  },

  signal_fire: {
    id: "signal_fire",
    title: "Feu de détresse",
    text: "Tu allumes un grand feu avec des feuilles vertes pour faire de la fumée noire — le signal universel de détresse. Deux heures plus tard, un hélicoptère passe. Il t'a vu.",
    bg: "rescue",
    ending: true,
    endingType: "good",
    endingTitle: "🚁 Évacuation aérienne",
    endingText: "Connaître les signaux de détresse t'a sauvé la vie. La fumée noire = urgence. Tu t'en souviendras.",
  },

  swim_river: {
    id: "swim_river",
    title: "La traversée",
    text: "Le courant est plus fort que tu ne le pensais. Tu luttes, tu perds ton sac. Tu atteins l'autre rive épuisé, trempé, sans équipement. La cabane est là, mais tu es en hypothermie.",
    bg: "river",
    effect: { health: -35, inventory_remove: ["couverture", "briquet"] },
    ending: true,
    endingType: "bad",
    endingTitle: "🌊 La rivière impitoyable",
    endingText: "Ne jamais surestimer sa capacité à nager dans un courant froid. L'hypothermie tue en minutes.",
  },

  find_crossing: {
    id: "find_crossing",
    title: "Le gué",
    text: "Tu marches 15 minutes en aval et trouves des rochers qui permettent de traverser à sec. De l'autre côté, la cabane est habitée. Un bûcheron t'accueille et appelle les secours.",
    bg: "cabin",
    ending: true,
    endingType: "good",
    endingTitle: "🪨 La patience récompensée",
    endingText: "Prendre le temps de chercher le bon passage t'a évité un risque inutile. La survie c'est aussi savoir attendre.",
  },

  shout_cabin: {
    id: "shout_cabin",
    title: "La cabane en face",
    text: "Tu cries. Une silhouette sort sur le porche. Elle t'entend. Elle fait signe. Dix minutes plus tard, elle arrive avec une barque. Tu es sauvé.",
    bg: "river",
    ending: true,
    endingType: "good",
    endingTitle: "⛵ La voix qui traverse l'eau",
    endingText: "Simple et efficace. Quand tu peux éviter le risque physique, fais-le.",
  },

  fox_food: {
    id: "fox_food",
    title: "La réalité de la survie",
    text: "Tu prépares le renard sur un feu. C'est brutal, mais c'est de la survie réelle. Tu manges, tu récupères des forces. Aucun jugement — dans les vraies situations d'urgence, ces décisions sauvent des vies.",
    bg: "campfire",
    effect: { food: +40 },
    choices: [
      { text: "🏃 Partir vers la fumée avec tes forces retrouvées", next: "toward_smoke" },
      { text: "😴 Passer la nuit ici et partir au matin", next: "survive_night" },
    ],
  },
}

export const STARTING_STATS = {
  health: 100,
  thirst: 70,
  food: 60,
  stamina: 80,
}

export const ENDING_TYPES = {
  perfect: { color: "#fbbf24", label: "Fin Parfaite ✨" },
  good:    { color: "#10b981", label: "Survie réussie 🏕️" },
  neutral: { color: "#6366f1", label: "Survie de justesse 😮‍💨" },
  bad:     { color: "#ef4444", label: "Fin tragique 💀" },
}
