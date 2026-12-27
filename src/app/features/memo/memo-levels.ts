export type Language = 'es' | 'en';
export type Translation = Readonly<Record<Language, string>>;
const t = (es: string, en: string): Translation => ({ es, en });

interface Face {
  name: Translation;
  art: string;
  line: Translation;
}
export interface Pair {
  monster: Face;
  item: Face;
  clue: Translation;
}

function pair(monster: [string, string, string], item: [string, string, string],
  monsterLine: Translation, itemLine: Translation, clue: Translation): Pair {
  return {
    monster: { name: t(monster[0], monster[1]), art: monster[2], line: monsterLine },
    item: { name: t(item[0], item[1]), art: item[2], line: itemLine },
    clue
  };
}

export const PAIRS: readonly Pair[] = [
  pair(['Vampiro', 'Vampire', 'vampire'], ['Luz del sol', 'Sunlight', 'sunlight'],
    t('¡Cinco minutitos más!', 'Five more minutes!'), t('¡Ya amaneció!', 'Rise and shine!'),
    t('El vampiro se esconde del sol bajo su capa.', 'The vampire hides from the sun under his cape.')),
  pair(['Fantasma', 'Ghost', 'sheet-ghost'], ['Plancha de ropa', 'Clothes Iron', 'clothes-iron'],
    t('¡Buuu! ¡Qué arrugas!', 'Boo! So many wrinkles!'), t('¡Ni una arruga!', 'Smooth as silk!'),
    t('La plancha deja al fantasma plano como una sábana.', 'The iron flattens the ghost like a sheet.')),
  pair(['Hombre lobo', 'Werewolf', 'werewolf'], ['Bozal', 'Muzzle', 'pet-muzzle'],
    t('¡Auuuu! ¡Mirá mis colmillos!', 'Awooo! Look at my fangs!'), t('¡Nada de mordiscos!', 'No biting!'),
    t('Con el bozal, el hombre lobo ya no puede morder.', 'The muzzle stops the werewolf from biting.')),
  pair(['Momia', 'Mummy', 'mummy'], ['Tijeras mágicas', 'Magic Scissors', 'magic-scissors'],
    t('¡Uy, se me soltó una venda!', 'Oops, my bandage came loose!'), t('¡Clic, clac! ¡Una venda menos!', 'Snip, snap! One less bandage!'), t('Al cortar una venda, la momia se enreda.', 'Snipping a bandage gets the mummy all tangled up.')),
  pair(['Cíclope', 'Cyclops', 'cyclops'], ['Cebolla', 'Onion', 'onion'],
    t('¡Te tengo en la mira!', 'I’ve got my eye on you!'), t('¿Quién me cortó por la mitad?', 'Who cut me in half?'),
    t('La cebolla hace llorar al cíclope por su único ojo.', 'The onion makes the cyclops’s only eye water.')),
  pair(['Esqueleto', 'Skeleton', 'skeleton'], ['Perro travieso', 'Cheeky Dog', 'bone-dog'],
    t('¡Devolveme la pierna!', 'Give me back my leg!'), t('¡Guau! ¡Qué huesazo!', 'Woof! What a bone!'),
    t('El perro le roba una pierna al esqueleto y sale corriendo.', 'The dog steals the skeleton’s leg and runs off.')),
  pair(['Minotauro', 'Minotaur', 'minotaur'], ['Laberinto', 'Labyrinth', 'labyrinth'],
    t('¡Otra vez por acá!', 'Back here again!'), t('¿Derecha o izquierda?', 'Right or left?'),
    t('El minotauro se pierde entre los muros del laberinto.', 'The minotaur gets lost in the labyrinth.')),
  pair(['Duende', 'Goblin', 'goblin'], ['Campana', 'Bell', 'bell'],
    t('¿Quién se anima a bailar conmigo?', 'Who wants to dance with me?'), t('¡Tilín, tilín! ¡A bailar!', 'Ding, ding! Let’s dance!'), t('La campana hace bailar al duende.', 'The bell gets the goblin dancing.')),
  pair(['Slime', 'Slime', 'slime'], ['Sal encantada', 'Enchanted Salt', 'enchanted-salt'],
    t('¡Plop! ¡Me gusta rebotar!', 'Plop! I love to bounce!'), t('¡Una pizquita de magia!', 'A tiny pinch of magic!'), t('La sal convierte al slime en gelatina.', 'The salt turns the slime into jelly.'))
];

export const SPACE_PAIRS: readonly Pair[] = [
  pair(['Piroide de fuego', 'Fire Pyroid', 'fire-pyroid'], ['Extintor', 'Fire Extinguisher', 'extinguisher'],
    t('¡Ardo como una fogata!', 'I’m on fire!'), t('¡Lluvia de espuma!', 'Foam shower!'),
    t('La espuma del extintor apaga al piroide.', 'The extinguisher smothers the pyroid’s flames with foam.')),
  pair(['Medusa de agua', 'Water Jellyfish', 'water-jellyfish'], ['Congelador', 'Freezer', 'freezer'],
    t('¡Glup! ¡Mi burbuja!', 'Gulp! My bubble!'), t('¡A hacer cubitos!', 'Time to make ice cubes!'),
    t('El congelador atrapa a la medusa en un cubito de hielo.', 'The freezer traps the jellyfish in an ice cube.')),
  pair(['Yeti de hielo', 'Ice Yeti', 'ice-yeti'], ['Secador de pelo', 'Hair Dryer', 'hair-dryer'],
    t('¡Me encanta el frío!', 'I love the cold!'), t('¡Aire calentito!', 'Here comes the hot air!'),
    t('El secador derrite la armadura de hielo del yeti.', 'The hair dryer melts the yeti’s ice armor.')),
  pair(['Chispa de rayo', 'Spark Sprite', 'lightning-spark'], ['Batería descargada', 'Empty Battery', 'battery'],
    t('¡Zas! ¡Mirá mis chispas!', 'Zap! Look at my sparks!'), t('¡Necesito una recarga!', 'I need a recharge!'),
    t('La batería absorbe toda la energía de Chispa.', 'The battery drains all the spark sprite’s energy.')),
  pair(['Gólem de roca', 'Rock Golem', 'rock-golem'], ['Pico espacial', 'Space Pickaxe', 'space-pickaxe'],
    t('¡Soy duro como una roca!', 'I’m rock solid!'), t('¡Pim, pam!', 'Chip, chip!'),
    t('El pico espacial convierte al gólem en piedritas.', 'The space pickaxe breaks the golem into pebbles.')),
  pair(['Remolino de viento', 'Wind Whirl', 'wind-whirl'], ['Aspiradora espacial', 'Space Vacuum', 'space-vacuum'],
    t('¡Giro y no me mareo!', 'I never get dizzy!'), t('¡A limpiar el espacio!', 'Time to clean up space!'),
    t('La aspiradora se traga el remolino entero.', 'The vacuum sucks up the whole whirlwind.')),
  pair(['Espectro de sombra', 'Shadow Specter', 'shadow-specter'], ['Linterna', 'Flashlight', 'flashlight'],
    t('¡Shhh! Me escondo en lo oscuro.', 'Shhh! I hide in the dark.'), t('¡Te encontré!', 'Found you!'),
    t('La luz de la linterna disipa al espectro.', 'The flashlight makes the shadow specter vanish.')),
  pair(['Lucero de luz', 'Shiny Star', 'light-star'], ['Luna', 'Moon', 'moon'],
    t('¡Brillo más que un farol!', 'I outshine any lantern!'), t('¡Hora del eclipse!', 'Eclipse time!'),
    t('La Luna tapa al lucero y provoca un eclipse.', 'The moon hides the star in an eclipse.')),
  pair(['Titán de gravedad', 'Gravity Titan', 'gravity-titan'],
    ['Globos de helio', 'Helium Balloons', 'helium-balloons'],
    t('¡Conmigo todo pesa!', 'I make everything heavy!'), t('¡Arriba, arriba!', 'Up, up and away!'),
    t('Los globos de helio levantan hasta al titán.', 'The helium balloons lift even the mighty titan.'))
];

export interface MemoLevel {
  title: Translation;
  world: 'earth' | 'space' | 'super';
  tier: 1 | 2 | 3;
  pairs: readonly Pair[];
  turnMs: number;
  scanMs: number;
}

const asteroid = pair(['Gólem de asteroide', 'Asteroid Golem', 'asteroid-golem'],
  ['Cohete espacial', 'Space Rocket', 'rocket'],
  t('¡Nadie me mueve de acá!', 'Nobody can move me!'), t('¡Tres, dos, uno…!', 'Three, two, one…!'),
  t('El gólem se agarra al cohete y sale disparado.', 'The golem grabs the rocket and blasts off.'));
const nebula = pair(['Titán de la nebulosa', 'Nebula Titan', 'nebula-titan'],
  ['Agujero negro', 'Black Hole', 'black-hole'],
  t('¡Soy enorme!', 'I’m enormous!'), t('¡Tengo un hambre cósmica!', 'I’m hungry enough to eat a galaxy!'),
  t('El agujero negro estira al titán como un espagueti.', 'The black hole stretches the titan like spaghetti.'));

const medusa = pair(['Medusa', 'Medusa', 'medusa'], ['Espejo petrificante', 'Petrifying Mirror', 'petrifying-mirror'],
  t('¡Mirá a mis ojos!', 'Look into my eyes!'), t('¡Te devuelvo la mirada!', 'Right back at you!'),
  t('El espejo refleja la mirada de Medusa y la convierte en piedra.',
    'The mirror reflects Medusa’s gaze and turns her to stone.'));
const kraken = pair(['Kraken', 'Kraken', 'kraken'], ['Ancla encantada', 'Enchanted Anchor', 'enchanted-anchor'],
  t('¡Todos al agua!', 'Everyone overboard!'), t('¡Echen el ancla!', 'Drop anchor!'),
  t('La cadena del ancla encantada atrapa los tentáculos del kraken.',
    'The enchanted anchor’s chain traps the kraken’s tentacles.'));

const cryptPairs = PAIRS.map(entry => entry.monster.art === 'mummy' ? medusa : entry);
const krakenPairs = cryptPairs.map(entry => entry.monster.art === 'minotaur' ? kraken : entry);

export const LEVELS: readonly MemoLevel[] = [
  { title: t('La mansión encantada', 'The Haunted Mansion'), world: 'earth', tier: 1, pairs: PAIRS, turnMs: 1700, scanMs: 0 },
  { title: t('La cripta lunar', 'The Moonlit Crypt'), world: 'earth', tier: 2,
    pairs: cryptPairs, turnMs: 1600, scanMs: 0 },
  { title: t('La torre del kraken', 'The Kraken’s Tower'), world: 'earth', tier: 3,
    pairs: krakenPairs, turnMs: 1500, scanMs: 0 },
  { title: t('Órbita de la Tierra', 'Earth Orbit'), world: 'space', tier: 1, pairs: SPACE_PAIRS, turnMs: 1700, scanMs: 5000 },
  { title: t('Cinturón de asteroides', 'Asteroid Belt'), world: 'space', tier: 2,
    pairs: SPACE_PAIRS.map(p => p.monster.art === 'rock-golem' ? asteroid : p), turnMs: 1600, scanMs: 4500 },
  { title: t('La nebulosa final', 'The Final Nebula'), world: 'space', tier: 3,
    pairs: SPACE_PAIRS.map(p => p.monster.art === 'gravity-titan' ? nebula : p), turnMs: 1500, scanMs: 4000 }
];

export const SUPER_LEVEL: MemoLevel = {
  title: t('Súper Memotest', 'Super Memory Quest'), world: 'super', tier: 3,
  pairs: [...krakenPairs, ...SPACE_PAIRS], turnMs: 1700, scanMs: 0
};
