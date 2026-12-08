/**
 * NPC Forge — Symmetric Internationalization & Generator Data (es / en)
 * Zero hardcoded UI strings. Auto-detects language from <html lang="..."> or data-lang.
 */
(function (global) {
  'use strict';

  const DICT = {
    es: {
      ui: {
        modeLabel: 'Modo',
        modeRandom: 'Full Random',
        modeCustom: 'Personalizada',
        generateBtn: 'Generar aldeano',
        anotherBtn: 'Otro aldeano',
        copyBtn: 'Copiar ficha',
        exportPdfBtn: 'Exportar PDF (D&D)',
        copiedToast: 'Ficha copiada al portapapeles',
        copyErrorToast: 'No se pudo copiar al portapapeles',
        ageLabel: 'Edad',
        agePlaceholder: 'Aleatoria',
        speciesLabel: 'Especie o subespecie',
        genderLabel: 'Género',
        jobLabel: 'Profesión',
        anyOption: 'Aleatoria',
        anyGenderOption: 'Aleatorio',
        kicker: 'Aldeano · CR 0 · pulsa cualquier campo para editarlo',
        ageSuffix: 'años',
        apprenticePrefix: 'Aprendiz de ',
        personaHeading: 'Persona y Trasfondo',
        sheetHeading: 'Ficha D&D 2024',
        statsAria: 'Puntuaciones de característica',
        lookLabel: 'Apariencia',
        traitLabel: 'Rasgo',
        idealLabel: 'Ideal',
        bondLabel: 'Vínculo',
        flawLabel: 'Defecto',
        voiceLabel: 'Tono de voz',
        hookLabel: 'Gancho',
        acLabel: 'CA',
        hpLabel: 'PG',
        speedLabel: 'Velocidad',
        alignmentLabel: 'Alineamiento',
        langLabel: 'Idiomas',
        gearLabel: 'Equipo',
        profNote: 'Bonificador de competencia +2.',
        attackTypes: {
          melee: 'Tirada de ataque cuerpo a cuerpo:',
          ranged: 'Tirada de ataque a distancia:',
          both: 'Tirada de ataque cuerpo a cuerpo o a distancia:'
        },
        hitLabel: 'Impacto:',
        damageWord: 'de daño',
        reachPrefix: 'alcance',
        rangePrefix: 'alcance',
        orRange: 'o alcance',
        ftUnit: 'pies',
        commonLang: 'Común',
        langJoin: ' y ',
        gearClothes: 'Ropa común',
        gearTool: 'herramienta de oficio',
        speedUnit: 'pies',
        statKeys: { STR: 'FUE', DEX: 'DES', CON: 'CON', INT: 'INT', WIS: 'SAB', CHA: 'CAR' }
      },
      data: {
        genders: [
          { id: 'masc', label: 'Hombre' },
          { id: 'fem', label: 'Mujer' },
          { id: 'nb', label: 'No binario' }
        ],
        species: [
          { id: 'human', name: 'Humano', adult: [16, 80], child: [8, 15], speed: 30, lang: null },
          { id: 'human_var', name: 'Humano — variante', adult: [16, 80], child: [8, 15], speed: 30, lang: null },
          { id: 'elf_high', name: 'Elfo alto', adult: [100, 700], child: [20, 99], speed: 30, lang: 'Élfico' },
          { id: 'elf_wood', name: 'Elfo del bosque', adult: [100, 700], child: [20, 99], speed: 35, lang: 'Élfico' },
          { id: 'elf_drow', name: 'Elfo drow', adult: [100, 700], child: [20, 99], speed: 30, lang: 'Élfico' },
          { id: 'dwarf_hill', name: 'Enano de las colinas', adult: [50, 350], child: [15, 49], speed: 25, lang: 'Enano' },
          { id: 'dwarf_mtn', name: 'Enano de las montañas', adult: [50, 350], child: [15, 49], speed: 25, lang: 'Enano' },
          { id: 'halfling_light', name: 'Mediano piesligeros', adult: [20, 150], child: [10, 19], speed: 25, lang: 'Mediano' },
          { id: 'halfling_stout', name: 'Mediano robusto', adult: [20, 150], child: [10, 19], speed: 25, lang: 'Mediano' },
          { id: 'gnome_forest', name: 'Gnomo de los bosques', adult: [40, 400], child: [12, 39], speed: 25, lang: 'Gnomo' },
          { id: 'gnome_rock', name: 'Gnomo de las rocas', adult: [40, 400], child: [12, 39], speed: 25, lang: 'Gnomo' },
          { id: 'orc', name: 'Orco', adult: [14, 60], child: [8, 13], speed: 30, lang: 'Orco' },
          { id: 'tiefling', name: 'Tiefling', adult: [18, 90], child: [8, 17], speed: 30, lang: 'Infernal' },
          { id: 'dragonborn', name: 'Dracónido', adult: [15, 80], child: [8, 14], speed: 30, lang: 'Dracónico' },
          { id: 'goliath', name: 'Goliath', adult: [18, 90], child: [10, 17], speed: 35, lang: 'Gigante' },
          { id: 'aasimar', name: 'Aasimar', adult: [18, 120], child: [10, 17], speed: 30, lang: 'Celestial' }
        ],
        jobs: [
          'Panadero', 'Herrero', 'Tabernero', 'Granjero', 'Pescador',
          'Carpintero', 'Tejedor', 'Mercader de plaza', 'Guardia de aldea',
          'Molinero', 'Curandero de hierbas', 'Pastor', 'Alfarero',
          'Escriba menor', 'Establero'
        ],
        alignments: [
          'Legal bueno', 'Neutral bueno', 'Caótico bueno',
          'Legal neutral', 'Neutral', 'Caótico neutral'
        ],
        traits: [
          'hablador', 'desconfiado', 'generoso', 'cotilla', 'valiente a ratos',
          'supersticioso', 'práctico', 'tímido', 'orgulloso', 'curioso',
          'paciente', 'testarudo', 'servicial', 'sarcástico', 'melancólico',
          'optimista', 'meticuloso', 'impaciente', 'observador', 'hospitalario',
          'reservado', 'bromista', 'devoto', 'pragmático'
        ],
        ideals: [
          'proteger a la familia', 'un día de paz', 'un buen trato',
          'la tradición del pueblo', 'no deber nada a nadie',
          'ganarse el pan con honestidad', 'mantener unido al vecindario',
          'ahorrar para un futuro mejor', 'respetar la palabra dada',
          'ayudar al viajero cansado', 'evitar problemas con la ley',
          'aprender un oficio nuevo', 'defender la cosecha a toda costa',
          'dejar un buen nombre tras de sí', 'vivir sin llamar la atención',
          'compartir lo poco que se tiene'
        ],
        bonds: [
          'un hijo en la milicia', 'la taberna del pueblo',
          'una reliquia de la abuela', 'el campo heredado', 'un perro viejo',
          'la deuda con el herrero', 'una promesa hecha en el lecho de muerte',
          'el santuario local', 'su viejo carro de madera', 'una hermana en la capital',
          'el pozo comunal del barrio', 'un diario lleno de cuentas pendientes',
          'un caballo cojo pero fiel', 'la tumba de sus padres',
          'un aprendiz algo torpe', 'una llave oxidada sin cerradura conocida'
        ],
        flaws: [
          'bebe de más', 'no sabe guardar un secreto', 'teme a la magia',
          'es tacaño', 'se deja llevar por rumores',
          'guarda rencor durante años', 'miente para parecer importante',
          'apuesta lo que no tiene', 'desconfía de cualquier forastero',
          'cede rápido ante el miedo', 'presume de hazañas inventadas',
          'se mete donde no le llaman', 'es incapaz de decir que no',
          'roba pequeños objetos sin valor', 'pierde los estribos si le contradicen',
          'cree en cualquier presagio de mala suerte'
        ],
        hooks: [
          'sabe un rumor sobre bandidos', 'tiene un paquete que entregar',
          'debe dinero al señor local', 'vio luces en el bosque', 'busca un aprendiz',
          'perdió ganado cerca de las ruinas', 'escuchó golpes bajo su sótano',
          'necesita escolta para ir al mercado vecino', 'encontró una moneda antigua en el arado',
          'sospecha que el recaudador oculta algo', 'busca hierbas raras para un familiar enfermo',
          'vio a alguien encapuchado rondando el cementerio', 'tiene un mapa medio borrado en el desván',
          'juraría que el río cambió de color anoche', 'ofrece cama y comida a cambio de un recado',
          'busca a un primo que no regresó de la feria', 'guarda una carta sellada que nunca abrió',
          'dice haber oído cantar a alguien en el pozo seco'
        ],
        hair: [
          'castaño oscuro', 'negro azabache', 'rubio paja', 'pelirrojo apagado',
          'canoso temprano', 'castaño claro con mechas grises', 'negro rizado', 'rubio sucio',
          'calvo con coronilla brillante', 'rapado al ras', 'largo y recogido en trenza',
          'blanco como la tiza', 'cobrizo despeinado', 'gris acero y barba espesa',
          'castaño ondulado con flequillo', 'oscuro con entradas marcadas',
          'rubio ceniza atado con cordel', 'entrecano y revuelto'
        ],
        build: [
          'de complexión delgada y hombros estrechos', 'de cuerpo recio por el trabajo',
          'bajo y compacto', 'alto y huesudo', 'con barriga de taberna',
          'de brazos fuertes y postura cansada', 'fibroso y ágil',
          'espalda ligeramente encorvada de cargar sacos', 'anchote de hombros y paso firme',
          'menudo y nervioso', 'corpulento con manos llenas de callos',
          'alto y desgarbado', 'robusto como un roble joven',
          'enjuto y de movimientos rápidos'
        ],
        face: [
          'rostro surcado por el sol', 'mejillas llenas y pecas',
          'nariz rota y cejas espesas', 'ojos claros y ojeras',
          'boca fina y mandíbula cuadrada', 'cicatriz pálida en la sien',
          'mirada serena y sonrisa fácil', 'bigote poblado y dientes mellados',
          'arrugas profundas alrededor de los ojos', 'lunar oscuro junto al labio',
          'oreja derecha ligeramente mordida', 'barba de varios días y mirada alerta',
          'piel curtida por el viento', 'ceño fruncido permanente',
          'ojos pequeños pero muy vivos', 'mejillas sonrojadas por el frío'
        ],
        clothes: [
          'túnica de lana remendada', 'delantal de cuero manchado',
          'capa corta de paño marrón', 'camisa de lino y chaleco raído',
          'jubón gastado con botones de hueso', 'sayo gris con capucha caída',
          'botas altas cubiertas de barro seco', 'sombrero de paja deshilachado',
          'chal de lana gruesa sobre los hombros', 'cinturón ancho con varias bolsas vacías',
          'blusa manchada de harina y pañuelo al cuello', 'gabán oscuro con codos reforzados',
          'sandalias de cuero y calzas viejas', 'camisa abierta y brazaletes de tela'
        ],
        voices: [
          'Habla despacio, con pausas de campesino. Tono grave y cálido, como alguien que cuenta el día al fuego.',
          'Habla rápido y se come las palabras. Tono agudo y nervioso, casi un susurro cuando hay extraños.',
          'Habla claro, con frases cortas. Tono seco y práctico, sin florituras.',
          'Habla arrastrando las eses. Tono ronco de taberna, con una risa fácil al final.',
          'Habla en voz baja y mira al suelo. Tono suave, casi tímido, que se quiebra si se enfada.',
          'Habla con muletillas del pueblo. Tono medio, cantarín, como pregonero de mercado.',
          'Habla poco y elige cada palabra. Tono grave y nasal, de alguien acostumbrado al frío.',
          'Habla demasiado y se pierde. Tono alegre y nasal, con un deje burlón.',
          'Habla con autoridad doméstica. Tono firme y algo chillón, acostumbrado a dar órdenes en casa.',
          'Habla entre dientes mientras trabaja. Tono apagado y monótono, pero atento.',
          'Habla con entusiasmo exagerado. Tono vibrante, gesticulando mucho con las manos.',
          'Habla con acento marcado de la comarca. Tono pausado, amistoso y lleno de refranes.',
          'Habla como si siempre tuviera prisa. Tono seco, entrecortado, mirando hacia la puerta.',
          'Habla con voz cascada por los años. Tono tembloroso pero sorprendentemente claro.',
          'Habla con calma imperturbable. Tono neutro, casi sin subir ni bajar el volumen.',
          'Habla con tono conspirativo, acercándose demasiado. Voz rasposa y llena de silencios.',
          'Habla con risa nerviosa antes de cada frase. Tono ligero y algo inseguro.',
          'Habla con voz potente de campo abierto. Tono resonante que se oye al otro lado de la plaza.'
        ],
        coinTypes: ['monedas de cobre', 'monedas de plata', 'monedas de oro'],
        weapons: {
          common: [
            { id: 'sling', name: 'Honda', mode: 'ranged', ability: 'dex', range: '30/120', dice: '1d4', avg: 2.5, dmgType: 'contundente' },
            { id: 'club', name: 'Garrote', mode: 'melee', ability: 'str', reach: '5', dice: '1d4', avg: 2.5, dmgType: 'contundente' },
            { id: 'unarmed', name: 'Puño', mode: 'melee', ability: 'str', reach: '5', dice: null, avg: 1, dmgType: 'contundente' },
            { id: 'dagger', name: 'Daga', mode: 'both', ability: 'finesse', reach: '5', range: '20/60', dice: '1d4', avg: 2.5, dmgType: 'perforante' }
          ],
          rare: [
            { id: 'shortsword', name: 'Espada corta', mode: 'melee', ability: 'finesse', reach: '5', dice: '1d6', avg: 3.5, dmgType: 'perforante' },
            { id: 'hand_crossbow', name: 'Ballesta de mano', mode: 'ranged', ability: 'dex', range: '30/120', dice: '1d6', avg: 3.5, dmgType: 'perforante' },
            { id: 'quarterstaff', name: 'Bastón', mode: 'melee', ability: 'str', reach: '5', dice: '1d6', avg: 3.5, dmgType: 'contundente' }
          ]
        },
        trinkets: [
          'un dado de hueso que siempre cae en uno',
          'una llave de latón que se siente tibia al tacto',
          'un botón de plata con el blasón de una casa olvidada',
          'un frasquito con arena negra que brilla a la luz de la luna',
          'una pluma de cuervo que nunca se moja',
          'una moneda extranjera mordida por la mitad',
          'un dedal de cobre grabado con runas diminutas',
          'una piedra lisa que zumba levemente durante las tormentas',
          'un trozo de tiza azul que no se gasta al escribir',
          'una cuchara de madera tallada con forma de pez',
          'un relicario vacío que huele a lavanda seca',
          'una aguja de brújula que siempre apunta al oeste',
          'un diente de lobo envuelto en hilo rojo',
          'un cascabel de bronce que no produce sonido alguno',
          'una canica de vidrio con una chispa atrapada en su interior',
          'un trozo de pergamino con tres nombres tachados',
          'una pipa tallada que desprende olor a pino sin estar encendida',
          'un anillo de hierro frío demasiado grande para su dedo'
        ],
        formatLook: function (hair, build, face, clothes) {
          return 'Cabello ' + hair + '; ' + build + '; ' + face + '. Lleva ' + clothes + '.';
        },
        formatBlurb: function (first, last, genderId, job, speciesName, age, look, hook) {
          const art = genderId === 'fem' ? 'una' : 'un';
          return first + ' ' + last + ' es ' + art + ' ' + job.toLowerCase() + ' ' +
            speciesName.toLowerCase() + ' de ' + age + ' años. ' + look + ' En la mesa: ' + hook + '.';
        }
      }
    },

    en: {
      ui: {
        modeLabel: 'Mode',
        modeRandom: 'Full Random',
        modeCustom: 'Custom',
        generateBtn: 'Generate Villager',
        anotherBtn: 'Another Villager',
        copyBtn: 'Copy Sheet',
        exportPdfBtn: 'Export D&D PDF',
        copiedToast: 'Sheet copied to clipboard',
        copyErrorToast: 'Could not copy to clipboard',
        ageLabel: 'Age',
        agePlaceholder: 'Random',
        speciesLabel: 'Species or Subspecies',
        genderLabel: 'Gender',
        jobLabel: 'Profession',
        anyOption: 'Random',
        anyGenderOption: 'Random',
        kicker: 'Commoner · CR 0 · click any field to edit',
        ageSuffix: 'years old',
        apprenticePrefix: 'Apprentice ',
        personaHeading: 'Persona & Background',
        sheetHeading: 'D&D 2024 Stat Block',
        statsAria: 'Ability scores',
        lookLabel: 'Appearance',
        traitLabel: 'Trait',
        idealLabel: 'Ideal',
        bondLabel: 'Bond',
        flawLabel: 'Flaw',
        voiceLabel: 'Voice & Manner',
        hookLabel: 'Plot Hook',
        acLabel: 'AC',
        hpLabel: 'HP',
        speedLabel: 'Speed',
        alignmentLabel: 'Alignment',
        langLabel: 'Languages',
        gearLabel: 'Equipment',
        profNote: 'Proficiency Bonus +2.',
        attackTypes: {
          melee: 'Melee Attack Roll:',
          ranged: 'Ranged Attack Roll:',
          both: 'Melee or Ranged Attack Roll:'
        },
        hitLabel: 'Hit:',
        damageWord: 'damage',
        reachPrefix: 'reach',
        rangePrefix: 'range',
        orRange: 'or range',
        ftUnit: 'ft.',
        commonLang: 'Common',
        langJoin: ' and ',
        gearClothes: 'Common clothes',
        gearTool: 'artisan tool',
        speedUnit: 'ft.',
        statKeys: { STR: 'STR', DEX: 'DEX', CON: 'CON', INT: 'INT', WIS: 'WIS', CHA: 'CHA' }
      },
      data: {
        genders: [
          { id: 'masc', label: 'Male' },
          { id: 'fem', label: 'Female' },
          { id: 'nb', label: 'Non-binary' }
        ],
        species: [
          { id: 'human', name: 'Human', adult: [16, 80], child: [8, 15], speed: 30, lang: null },
          { id: 'human_var', name: 'Human — Variant', adult: [16, 80], child: [8, 15], speed: 30, lang: null },
          { id: 'elf_high', name: 'High Elf', adult: [100, 700], child: [20, 99], speed: 30, lang: 'Elvish' },
          { id: 'elf_wood', name: 'Wood Elf', adult: [100, 700], child: [20, 99], speed: 35, lang: 'Elvish' },
          { id: 'elf_drow', name: 'Drow Elf', adult: [100, 700], child: [20, 99], speed: 30, lang: 'Elvish' },
          { id: 'dwarf_hill', name: 'Hill Dwarf', adult: [50, 350], child: [15, 49], speed: 25, lang: 'Dwarvish' },
          { id: 'dwarf_mtn', name: 'Mountain Dwarf', adult: [50, 350], child: [15, 49], speed: 25, lang: 'Dwarvish' },
          { id: 'halfling_light', name: 'Lightfoot Halfling', adult: [20, 150], child: [10, 19], speed: 25, lang: 'Halfling' },
          { id: 'halfling_stout', name: 'Stout Halfling', adult: [20, 150], child: [10, 19], speed: 25, lang: 'Halfling' },
          { id: 'gnome_forest', name: 'Forest Gnome', adult: [40, 400], child: [12, 39], speed: 25, lang: 'Gnomish' },
          { id: 'gnome_rock', name: 'Rock Gnome', adult: [40, 400], child: [12, 39], speed: 25, lang: 'Gnomish' },
          { id: 'orc', name: 'Orc', adult: [14, 60], child: [8, 13], speed: 30, lang: 'Orc' },
          { id: 'tiefling', name: 'Tiefling', adult: [18, 90], child: [8, 17], speed: 30, lang: 'Infernal' },
          { id: 'dragonborn', name: 'Dragonborn', adult: [15, 80], child: [8, 14], speed: 30, lang: 'Draconic' },
          { id: 'goliath', name: 'Goliath', adult: [18, 90], child: [10, 17], speed: 35, lang: 'Giant' },
          { id: 'aasimar', name: 'Aasimar', adult: [18, 120], child: [10, 17], speed: 30, lang: 'Celestial' }
        ],
        jobs: [
          'Baker', 'Blacksmith', 'Tavernkeeper', 'Farmer', 'Fisher',
          'Carpenter', 'Weaver', 'Market Merchant', 'Village Guard',
          'Miller', 'Herbalist', 'Shepherd', 'Potter',
          'Junior Scribe', 'Stablehand'
        ],
        alignments: [
          'Lawful Good', 'Neutral Good', 'Chaotic Good',
          'Lawful Neutral', 'Neutral', 'Chaotic Neutral'
        ],
        traits: [
          'talkative', 'suspicious', 'generous', 'gossipy', 'occasionally brave',
          'superstitious', 'practical', 'shy', 'proud', 'curious',
          'patient', 'stubborn', 'helpful', 'sarcastic', 'melancholic',
          'optimistic', 'meticulous', 'impatient', 'observant', 'hospitable',
          'reserved', 'jocular', 'devout', 'pragmatic'
        ],
        ideals: [
          'protecting family', 'a peaceful day', 'a fair bargain',
          'village tradition', 'owing nothing to anyone',
          'earning an honest living', 'keeping the neighborhood united',
          'saving for a better tomorrow', 'keeping one’s word',
          'helping weary travelers', 'staying out of trouble with the law',
          'mastering a new trade', 'defending the harvest at all costs',
          'leaving behind a good name', 'living quietly without drawing notice',
          'sharing what little one has'
        ],
        bonds: [
          'a child in the militia', 'the village tavern',
          'a grandmother’s heirloom', 'the inherited field', 'an old hound',
          'a debt owed to the blacksmith', 'a deathbed promise',
          'the local shrine', 'an old wooden cart', 'a sister in the capital',
          'the shared village well', 'a ledger full of unpaid tabs',
          'a lame yet loyal horse', 'their parents’ grave',
          'a clumsy apprentice', 'a rusted key with no known lock'
        ],
        flaws: [
          'drinks too much', 'cannot keep a secret', 'fears all magic',
          'is tight-fisted', 'believes every rumor',
          'holds grudges for years', 'lies to seem important',
          'gambles away coin they do not have', 'distrusts every stranger',
          'folds quickly when threatened', 'boasts of invented deeds',
          'meddles in everyone’s business', 'cannot say no to a request',
          'pilfers small worthless trinkets', 'loses their temper when contradicted',
          'treats every omen as doom'
        ],
        hooks: [
          'knows a rumor about local bandits', 'has a parcel that needs delivery',
          'owes coin to the local lord', 'saw strange lights in the woods', 'is looking for an apprentice',
          'lost livestock near the old ruins', 'heard knocking beneath their cellar',
          'needs an escort to the next market town', 'plowed up an ancient coin in the field',
          'suspects the tax collector is hiding something', 'needs rare herbs for a sick relative',
          'saw a hooded figure skulking by the graveyard', 'keeps a half-faded map in the attic',
          'swears the river changed color last night', 'offers bed and stew in exchange for an errand',
          'is searching for a cousin who never returned from the fair', 'guards a sealed letter never opened',
          'claims to hear singing from the dry well'
        ],
        hair: [
          'dark brown', 'jet black', 'straw blond', 'muted auburn',
          'prematurely gray', 'light brown with silver streaks', 'curly black', 'sandy blond',
          'bald with a shiny crown', 'buzzed short', 'long and tied in a braid',
          'chalk white', 'tousled copper', 'steel gray with a thick beard',
          'wavy brown with bangs', 'dark with a receding hairline',
          'ash blond tied with twine', 'salt-and-pepper and unruly'
        ],
        build: [
          'slender with narrow shoulders', 'sturdy from hard labor',
          'short and compact', 'tall and bony', 'with a tavern belly',
          'strong-armed with a weary posture', 'wiry and nimble',
          'slightly hunched from hauling sacks', 'broad-shouldered with a heavy stride',
          'small and restless', 'stocky with calloused hands',
          'tall and lanky', 'solid as a young oak',
          'lean and quick-moving'
        ],
        face: [
          'sun-weathered face', 'full cheeks and freckles',
          'crooked nose and thick brows', 'pale eyes with dark circles',
          'thin mouth and square jaw', 'faint scar across the temple',
          'calm gaze and easy smile', 'bushy mustache and chipped teeth',
          'deep crow’s-feet around the eyes', 'dark mole beside the lip',
          'notched right ear', 'several days’ stubble and watchful eyes',
          'wind-chapped skin', 'permanent frown',
          'small, sharp eyes', 'cheeks flushed from the cold'
        ],
        clothes: [
          'a mended wool tunic', 'a stained leather apron',
          'a short brown cloth cloak', 'a linen shirt and frayed vest',
          'a worn doublet with bone buttons', 'a gray smock with a drooping hood',
          'tall boots caked in dried mud', 'a frayed straw hat',
          'a thick wool shawl over the shoulders', 'a wide belt with empty pouches',
          'a flour-dusted blouse and neckerchief', 'a dark coat with patched elbows',
          'leather sandals and worn hose', 'an open-collar shirt and cloth wrist-wraps'
        ],
        voices: [
          'Speaks slowly, with rustic pauses. Deep, warm tone like someone telling tales by the hearth.',
          'Speaks fast and clips words. High, nervous pitch, dropping to a whisper around strangers.',
          'Speaks plainly in short sentences. Dry, practical tone without flourishes.',
          'Draws out sibilants. Hoarse tavern rasp with an easy laugh at the end.',
          'Speaks softly while looking at the floor. Gentle, almost shy tone that cracks when angry.',
          'Uses local village catchphrases. Mid-range, singsong cadence like a market crier.',
          'Speaks little and weighs every word. Low, nasal tone of someone used to cold weather.',
          'Talks too much and loses the thread. Cheerful, nasal voice with a teasing edge.',
          'Speaks with household authority. Firm, slightly shrill tone used to ordering chores.',
          'Mutters under their breath while working. Flat, quiet tone, yet misses nothing.',
          'Speaks with exaggerated enthusiasm. Bright, animated voice paired with broad gestures.',
          'Speaks with a thick local drawl. Unhurried, friendly cadence full of old proverbs.',
          'Sounds perpetually rushed. Crisp, clipped delivery while glancing toward the door.',
          'Speaks with an age-cracked voice. Quavering yet surprisingly clear.',
          'Speaks with unshakable calm. Even, level volume that rarely rises or falls.',
          'Speaks in a conspiratorial hush, leaning in close. Raspy voice full of loaded pauses.',
          'Lets out a nervous laugh before every sentence. Light, hesitant tone.',
          'Projects like someone used to open fields. Booming voice that carries across the square.'
        ],
        coinTypes: ['copper pieces', 'silver pieces', 'gold pieces'],
        weapons: {
          common: [
            { id: 'sling', name: 'Sling', mode: 'ranged', ability: 'dex', range: '30/120', dice: '1d4', avg: 2.5, dmgType: 'bludgeoning' },
            { id: 'club', name: 'Club', mode: 'melee', ability: 'str', reach: '5', dice: '1d4', avg: 2.5, dmgType: 'bludgeoning' },
            { id: 'unarmed', name: 'Unarmed Strike', mode: 'melee', ability: 'str', reach: '5', dice: null, avg: 1, dmgType: 'bludgeoning' },
            { id: 'dagger', name: 'Dagger', mode: 'both', ability: 'finesse', reach: '5', range: '20/60', dice: '1d4', avg: 2.5, dmgType: 'piercing' }
          ],
          rare: [
            { id: 'shortsword', name: 'Shortsword', mode: 'melee', ability: 'finesse', reach: '5', dice: '1d6', avg: 3.5, dmgType: 'piercing' },
            { id: 'hand_crossbow', name: 'Hand Crossbow', mode: 'ranged', ability: 'dex', range: '30/120', dice: '1d6', avg: 3.5, dmgType: 'piercing' },
            { id: 'quarterstaff', name: 'Quarterstaff', mode: 'melee', ability: 'str', reach: '5', dice: '1d6', avg: 3.5, dmgType: 'bludgeoning' }
          ]
        },
        trinkets: [
          'a bone die that always lands on one',
          'a brass key that feels faintly warm to the touch',
          'a silver button stamped with a forgotten house crest',
          'a tiny vial of black sand that shimmers under moonlight',
          'a raven feather that never gets wet',
          'a foreign coin bitten cleanly in half',
          'a copper thimble etched with minuscule runes',
          'a smooth river stone that hums softly during storms',
          'a stick of blue chalk that never wears down',
          'a wooden spoon carved in the shape of a trout',
          'an empty locket that still smells of dried lavender',
          'a compass needle that always points due west',
          'a wolf fang wrapped tightly in red thread',
          'a bronze jingle bell that makes no sound at all',
          'a glass marble with a tiny spark trapped inside',
          'a scrap of parchment bearing three crossed-out names',
          'a carved pipe that smells of pine even when unlit',
          'a cold iron ring far too large for their finger'
        ],
        formatLook: function (hair, build, face, clothes) {
          return 'Hair: ' + hair + '; ' + build + '; ' + face + '. Wears ' + clothes + '.';
        },
        formatBlurb: function (first, last, _genderId, job, speciesName, age, look, hook) {
          return first + ' ' + last + ' is a ' + age + '-year-old ' + speciesName.toLowerCase() +
            ' ' + job.toLowerCase() + '. ' + look + ' At the table: ' + hook + '.';
        }
      }
    }
  };

  const langAttr = (document.documentElement.dataset.lang || document.documentElement.lang || 'es').slice(0, 2);
  const currentLang = DICT[langAttr] ? langAttr : 'es';

  global.NPC_I18N = {
    lang: currentLang,
    t: DICT[currentLang]
  };
})(window);
