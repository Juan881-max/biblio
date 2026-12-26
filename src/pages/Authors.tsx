import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Book as BookIcon, Calendar, User, ChevronDown, ChevronUp, Loader2, Sparkles } from 'lucide-react';
import { Book } from '../types';
import { searchAuthor, getAuthorWorks, getAuthorPhotoUrl, formatAuthorName } from '../services/openLibraryApi';

interface AuthorInfo {
  name: string;
  key?: string;
  birth_date?: string;
  death_date?: string;
  bio?: string;
  photoUrl?: string;
  work_count?: number;
  top_works?: string[];
  booksInLibrary: Book[];
  isLoading: boolean;
}

interface AuthorsProps {
  books: Book[];
}

const CUSTOM_AUTHORS: Record<string, Partial<AuthorInfo>> = {
  'James Clear': {
    bio: 'James Clear (Hamilton, Ohio, 1986) es un escritor, conferenciante y especialista estadounidense en formación de hábitos, toma de decisiones y mejora continua, mundialmente célebre como autor de Hábitos atómicos.\n\n📚 Biografía y obra\n\n- Jugador universitario de béisbol en la Universidad de Denison, sufrió una grave lesión facial que lo llevó a desarrollar un riguroso método de recuperación y disciplina diaria basado en pequeñas mejoras constantes.\n- En 2012 comenzó a publicar ensayos sobre psicología del comportamiento y productividad que reunieron millones de lectores en todo el mundo y dieron origen a la Academia de Hábitos (The Habits Academy).\n- En 2018 publicó Hábitos atómicos (Atomic Habits), convertido en uno de los mayores fenómenos editoriales contemporáneos con más de veinte millones de ejemplares vendidos, donde sintetiza las cuatro leyes del cambio de conducta: hacerlo obvio, atractivo, sencillo y satisfactorio.\n\n👉 En resumen: Un divulgador claro y eminentemente práctico que ha revolucionado la comprensión cotidiana de cómo los pequeños sistemas diarios transforman nuestra identidad y nuestros resultados a largo plazo.',
    top_works: [
      'Hábitos atómicos (Atomic Habits)',
      'The Clear Habit Journal'
    ],
    birth_date: '1986'
  },
  'Mario Puzo': {
    bio: 'Mario Gianluigi Puzo (Nueva York, 1920 - Bay Shore, 1999) fue un célebre novelista y guionista estadounidense de ascendencia italiana, mundialmente conocido como el gran cronista literario de las dinastías familiares, el poder y la intriga.\n\n📚 Biografía y obra\n\n- Hijo de inmigrantes italianos en el barrio neoyorquino de Hell\'s Kitchen, sirvió en las Fuerzas Aéreas durante la Segunda Guerra Mundial antes de formarse en literatura creativa en The New School y la Universidad de Columbia.\n- En 1969 alcanzó un éxito arrollador e imperecedero con El Padrino (The Godfather), obra maestra sobre la familia Corleone por cuyo guion cinematográfico —coescrito con Francis Ford Coppola— obtuvo dos premios Óscar.\n- En sus últimos años volcó su fascinación por los clanes de poder hacia el Renacimiento italiano con Los Borgia (The Family, publicada póstumamente en 2001 con la colaboración de Carol Gino), donde retrata a Rodrigo Borgia (Alejandro VI), César y Lucrecia como «la primera gran familia del crimen».\n- Autor también de novelas como El siciliano, El último don y Omertà.\n\n👉 En resumen: Maestro indiscutible de las sagas de poder y lealtad familiar, capaz de trasladar la épica dramática de El Padrino tanto al Nueva York del siglo XX como a la Roma renacentista.',
    top_works: [
      'Los Borgia',
      'El Padrino',
      'El siciliano',
      'El último don',
      'Omertà'
    ],
    birth_date: '1920',
    death_date: '1999'
  },
  'Fiódor Dostoyevsky': {
    bio: 'Fiódor Mijáilovich Dostoyevski (Moscú, 1821 - San Petersburgo, 1881) es uno de los más grandes escritores de la literatura universal y un pilar fundamental de la narrativa psicológica y filosófica rusa del siglo XIX.\n\n📚 Biografía y obra\n\n- Ingeniero militar de formación en San Petersburgo, abandonó pronto la carrera para consagrarse a las letras, logrando un temprano reconocimiento con Pobres gentes (1846) y la lírica novela breve Noches blancas (1848).\n- En 1849 fue arrestado por su pertenencia al círculo intelectual de Petrashevski; durante su reclusión en la fortaleza de San Pedro y San Pablo escribió el luminoso relato El pequeño héroe, antes de sufrir un simulacro de fusilamiento y cuatro años de trabajos forzados en Siberia.\n- Tras regresar del destierro combinó la sátira mordaz de relatos como El cocodrilo: un incidente extraordinario (1865) con una penetración inigualable en las profundidades del alma humana, la culpa, la fe y la redención en obras maestras como Memorias del subsuelo, Crimen y castigo (1866), El idiota, Los demonios, el relato espiritual El sueño de un hombre ridículo (1877) y Los hermanos Karamázov (1880).\n\n👉 En resumen: Un explorador genial de la conciencia humana que supo combinar la ternura melancólica de su juventud petersburguesa con la sátira social y los grandes dilemas morales de la literatura rusa.',
    top_works: [
      'Noches blancas y otros relatos',
      'Crimen y castigo',
      'Los hermanos Karamázov',
      'El idiota',
      'Memorias del subsuelo'
    ],
    birth_date: '1821',
    death_date: '1881'
  },
  'Nikolai Gogol': {
    bio: 'Nikolái Vasílievich Gógol (Soróchintsi, gobernación de Poltava, actual Ucrania, 1809 - Moscú, 1852) fue un genial dramaturgo, novelista y cuentista en lengua rusa de origen ucraniano, considerado uno de los grandes fundadores de la narrativa realista y satírica rusa del siglo XIX.\n\n📚 Biografía y obra\n\n- Criado en el corazón de la estepa ucraniana, absorbió desde niño las tradiciones cosacas, el folclore popular y las leyendas rurales que luego brillarían con fuerza en Veladas en un caserío cerca de Dikanka (1831–1832), donde destacan relatos como Nochebuena y La noche de mayo o la ahogada.\n- En la colección Mírgorod (1835) publicó Taras Bulba, su célebre epopeya histórica sobre la vida guerrero-cosaca de la Sich zaporoga y los conflictos con Polonia, combinando lirismo telúrico, honor y crudeza épica.\n- Alcanzó la cima de la sátira social y el grotesco con la comedia El inspector (1836), los Relatos de Petersburgo (El capote, La nariz) y la inmortal novela Almas muertas (1842), obras que marcaron profundamente a Dostoievski, Chéjov y Bulgákov.\n\n👉 En resumen: Maestro indiscutible que tendió un puente único entre el folclore épico ucraniano y la gran literatura rusa moderna, uniendo humor, lirismo y crítica moral.',
    top_works: [
      'Taras Bulba',
      'Veladas en un caserío cerca de Dikanka',
      'Almas muertas',
      'El capote y otros relatos de Petersburgo',
      'El inspector'
    ],
    birth_date: '1809',
    death_date: '1852'
  },
  'Lindsey Davis': {
    bio: 'Lindsey Davis (Birmingham, 1949) es una reconocida escritora británica de novela policiaca e histórica, universalmente célebre por haber creado al detective de la Roma clásica Marco Didio Falco.\n\n📚 Biografía y obra\n\n- Graduada en Arqueología e Historia por la Universidad de Oxford (Lady Margaret Hall), trabajó en la administración pública británica antes de dedicarse por entero a la literatura.\n- En 1989 publicó La plata de Britania (The Silver Pigs), primera entrega de la célebre serie de Marco Didio Falco ambientada en la época de Vespasiano (siglo I d. C.), seguida de títulos como La Venus de cobre (Shadows in Bronze) y Una conspiración en Hispania.\n- Su estilo combina el tono desenfadado y cínico de la novela negra tradicional con un rigor arqueológico y sensorial sobre la vida cotidiana romana: los bloques de pisos (insulae), las termas públicas, los prestamistas de la Subura, el cuerpo de los vigiles y las tensiones sociopolíticas del Imperio.\n- Ha recibido prestigiosos galardones como el Dagger in the Library de la Crime Writers\' Association y el Premio de Novela Histórica de Zaragoza.\n\n👉 En resumen: Una de las autoras más destacadas del misterio histórico ambientado en la Antigüedad clásica, pionera en trasladar las pesquisas del detective privado a las calles de la Roma imperial.',
    top_works: [
      'La Venus de cobre',
      'La plata de Britania',
      'Una conspiración en Hispania',
      'El oráculo de Delphos',
      'Tres manadas de lobos'
    ],
    birth_date: '1949'
  },
  'Leon Uris': {
    bio: 'Leon Marcus Uris (Baltimore, Maryland, 1924 - Shelter Island, Nueva York, 2003) fue un célebre novelista y guionista estadounidense, reconocido internacionalmente por sus monumentales novelas épicas históricas basadas en rigurosas investigaciones y en los acontecimientos más trascendentales del siglo XX.\n\n📚 Biografía y obra\n\n- Hijo de un inmigrante judío polaco que huyó de los pogromos zaristas, se alistó en el Cuerpo de Marines a los diecisiete años tras el ataque a Pearl Harbor, combatiendo como operador de radio en el Pacífico (Guadalcanal y Tarawa).\n- Su experiencia militar inspiró su primera novela, Más allá de las lágrimas (Battle Cry, 1953), que se convirtió en un éxito rotundo. En 1958 alcanzó consagración mundial absoluta con Éxodo (Exodus), fenómeno editorial que retrató el nacimiento del Estado de Israel y la epopeya de los refugiados del Holocausto.\n- En 1961 publicó Mila 18, fruto de minuciosas entrevistas e investigaciones sobre el heroico levantamiento del gueto de Varsovia en 1943, donde el búnker de la calle Miła 18 sirvió de cuartel general a la Organización Judía de Combate (ŻOB).\n- Autor de otros grandes títulos como Topaz (adaptada al cine por Alfred Hitchcock), QB VII y Trinidad.\n\n👉 En resumen: Maestro indiscutible de la novela histórica monumental y apasionada, capaz de plasmar el dolor, la dignidad y el coraje frente a la opresión con un ritmo conmovedor e inolvidable.',
    top_works: [
      'Mila 18',
      'Éxodo (Exodus)',
      'Más allá de las lágrimas (Battle Cry)',
      'Topaz',
      'Trinidad'
    ],
    birth_date: '1924',
    death_date: '2003'
  },
  'John le Carré': {
    bio: 'John le Carré (seudónimo literario de David John Moore Cornwell, Poole, Dorset, 1931 - Truro, Cornualles, 2020) es unánimemente aclamado como el gran maestro indiscutible de la novela de espionaje del siglo XX y uno de los escritores británicos más influyentes de la literatura contemporánea.\n\n📚 Biografía y obra\n\n- Tras estudiar filología alemana en la Universidad de Berna y graduarse en la Universidad de Oxford, impartió clases en el prestigioso colegio Eton.\n- Durante las décadas de 1950 y 1960 formó parte activa de los servicios secretos británicos: primero en el servicio de seguridad interna (MI5) y posteriormente en el servicio de inteligencia exterior (MI6), destinado en Alemania bajo cobertura diplomática en pleno apogeo de la Guerra Fría y el levantamiento del Muro de Berlín.\n- Su tercera novela, El espía que surgió del frío (The Spy Who Came in from the Cold, 1963), supuso una auténtica revolución literaria mundial. Desmitificó radicalmente la visión glamurosa y fantástica de espías tipo James Bond para mostrar un universo desgarrador, claustrofóbico, burocrático y amoral, donde los peones individuales son sacrificados con frialdad por las maquinarias del poder de ambos bandos (inmortalizada en el cine en 1965 con Richard Burton).\n- Consagró su maestría con la trilogía de George Smiley (El topo, El honorable colegial, La gente de Smiley), El sastre de Panamá, El jardinero fiel y Un espía perfecto.\n\n👉 En resumen: El autor definitivo de espionaje psicológico y político, caracterizado por su realismo implacable, dilemas éticos y una honda mirada a la condición humana bajo la tensión de los secretos de Estado.',
    top_works: [
      'El espía que surgió del frío',
      'El topo (Tinker Tailor Soldier Spy)',
      'Un espía perfecto',
      'El jardinero fiel',
      'La gente de Smiley'
    ],
    birth_date: '1931',
    death_date: '2020'
  },
  'John Lecarré': {
    bio: 'John le Carré (seudónimo literario de David John Moore Cornwell, Poole, Dorset, 1931 - Truro, Cornualles, 2020) es unánimemente aclamado como el gran maestro indiscutible de la novela de espionaje del siglo XX y uno de los escritores británicos más influyentes de la literatura contemporánea.\n\n📚 Biografía y obra\n\n- Tras estudiar filología alemana en la Universidad de Berna y graduarse en la Universidad de Oxford, impartió clases en el prestigioso colegio Eton.\n- Durante las décadas de 1950 y 1960 formó parte activa de los servicios secretos británicos: primero en el servicio de seguridad interna (MI5) y posteriormente en el servicio de inteligencia exterior (MI6), destinado en Alemania bajo cobertura diplomática en pleno apogeo de la Guerra Fría y el levantamiento del Muro de Berlín.\n- Su tercera novela, El espía que surgió del frío (The Spy Who Came in from the Cold, 1963), supuso una auténtica revolución literaria mundial. Desmitificó radicalmente la visión glamurosa y fantástica de espías tipo James Bond para mostrar un universo desgarrador, claustrofóbico, burocrático y amoral, donde los peones individuales son sacrificados con frialdad por las maquinarias del poder de ambos bandos (inmortalizada en el cine en 1965 con Richard Burton).\n- Consagró su maestría con la trilogía de George Smiley (El topo, El honorable colegial, La gente de Smiley), El sastre de Panamá, El jardinero fiel y Un espía perfecto.\n\n👉 En resumen: El autor definitivo de espionaje psicológico y político, caracterizado por su realismo implacable, dilemas éticos y una honda mirada a la condición humana bajo la tensión de los secretos de Estado.',
    top_works: [
      'El espía que surgió del frío',
      'El topo (Tinker Tailor Soldier Spy)',
      'Un espía perfecto',
      'El jardinero fiel',
      'La gente de Smiley'
    ],
    birth_date: '1931',
    death_date: '2020'
  },
  'Jack Higgins': {
    bio: 'Jack Higgins (seudónimo de Harry Patterson, Newcastle upon Tyne, 1929 - Jersey, 2022) fue uno de los autores británicos de thrillers militares, espionaje y suspense de mayor éxito y reconocimiento mundial, con más de 80 novelas traducidas a decenas de idiomas y más de 250 millones de ejemplares vendidos.\n\n📚 Biografía y obra\n\n- Tras prestar servicio militar en el regimiento de élite Horse Guards en la frontera alemana y graduarse en Sociología por la London School of Economics, ejerció como docente universitario antes de volcarse por completo en la escritura.\n- En 1975 alcanzó consagración mundial indiscutible con Ha llegado el águila (The Eagle Has Landed), hito de la novela bélica que revitalizó el género al presentar un comando de paracaidistas alemanes con un profundo sentido del honor enfrentados a una misión casi suicida en suelo inglés (magistralmente adaptada al cine en 1976 con Michael Caine, Donald Sutherland y Robert Duvall).\n- Creador de personajes legendarios como el exagente Liam Devlin y el implacable Sean Dillon, destacó por su prodigioso manejo del suspense, atmósferas desoladas y dilemas morales bajo el fuego de la guerra y la inteligencia.\n\n👉 En resumen: Maestro indiscutible del thriller militar y de infiltración bélica, con narrativas directas, personajes con alma y tramas electrizantes.',
    top_works: [
      'Ha llegado el águila (The Eagle Has Landed)',
      'El águila ha volado',
      'El toque del diablo',
      'Confesional',
      'El día del juicio'
    ],
    birth_date: '1929'
  },
  'Robert Harris': {
    bio: 'Robert Dennis Harris (Nottingham, 1957) es un prestigioso novelista, historiador y periodista británico, célebre mundialmente por sus thrillers históricos de rigurosa base documental sobre el poder político, la Segunda Guerra Mundial y el espionaje de inteligencia.\n\n📚 Biografía y obra\n\n- Graduado en Literatura Inglesa por la Universidad de Cambridge, trabajó como reportero para la BBC y columnista en The Sunday Times y The Daily Telegraph antes de consagrarse a la narrativa.\n- Su novela Enigma (1995) recrea con maestría técnica y humana la atmósfera claustrofóbica de Bletchley Park, los desafíos matemáticos de la máquina de cifrado nazi y la trascendencia de la información en el desenlace del conflicto bélico (adaptada al cine en 2001 con guion de Tom Stoppard).\n- Es autor de grandes éxitos internacionales como Patria (Fatherland), El escritor fantasma (The Ghost Writer), Múnich y su aclamada trilogía sobre Cicerón en la Roma republicana (Imperium, Lustrum, Dictator).\n\n👉 En resumen: Un referente indiscutible del thriller histórico inteligente, caracterizado por su precisión histórica, tramas envolventes y lúcida reflexión sobre los secretos de Estado.',
    top_works: [
      'Enigma',
      'Patria (Fatherland)',
      'El escritor fantasma',
      'Múnich',
      'Imperium'
    ],
    birth_date: '1957'
  },
  'Frank Baer': {
    bio: 'Frank Baer (Dresde, 1938) es un novelista, ensayista y periodista alemán, reconocido internacionalmente por su monumental reconstrucción de la España medieval en "El puente de Alcántara", una de las cumbres absolutas de la novela histórica sobre la Península Ibérica en el siglo XI.\n\n📚 Biografía y obra\n\n- Trabajó durante años como redactor y corresponsal antes de dedicarse a la investigación histórica exhaustiva sobre la convivencia y el choque de las tres culturas en la Edad Media peninsular.\n- Su obra maestra, El puente de Alcántara (Die Brücke von Alcántara, 1988), fruto de años de rigurosa investigación documental, ofrece un tapiz coral inigualable a través de tres destinos cruzados en el año 1064: un poeta y cortesano andalusí, un joven escudero cristiano y un médico sabio judío.\n- La novela destaca por su lucidez histórica al desmitificar las visiones maniqueas, mostrando con crudeza el asedio de Barbastro, la sofisticación del sur andalusí, la rudeza de los reinos del norte y el advenimiento del fanatismo religioso.\n\n👉 En resumen: Una de las lecturas más ricas, documentadas e imprescindibles sobre la España medieval, las tres religiones y la búsqueda del conocimiento.',
    top_works: [
      'El puente de Alcántara',
      'La cruzada de los niños'
    ],
    birth_date: '1938'
  },
  'Ken Follett': {
    bio: 'Ken Follett (Cardiff, Gales, 1949) es uno de los autores de suspense, espionaje y novela histórica más leídos y aclamados del mundo, con más de 170 millones de ejemplares vendidos en más de 80 países.\n\n📚 Biografía y obra\n\n- Graduado en Filosofía por el University College de Londres, ejerció como reportero antes de dedicarse por completo a la literatura de intriga.\n- Saltó al éxito internacional fulgurante en 1978 con La isla de las tormentas (Eye of the Needle), galardonada con el prestigioso Premio Edgar al Mejor Thriller y adaptada magistralmente al cine en 1981 con el título El ojo de la aguja, protagonizada por Donald Sutherland.\n- Es mundialmente célebre por su ritmo trepidante, rigor en la ambientación histórica y capacidad insuperable para enganchar al lector, con obras maestras de suspense como El hombre de San Petersburgo (ambientada en el Londres convulso previo a la Primera Guerra Mundial), Vuelo final y sus monumentales sagas históricas (Los pilares de la Tierra, Un mundo sin fin, La caída de los gigantes).\n\n👉 En resumen: Maestro absoluto del suspense narrativo de alta tensión, donde la meticulosa reconstrucción histórica y política se entrelaza con personajes apasionantes y carreras contrarreloj.',
    top_works: [
      'El hombre de San Petersburgo',
      'La isla de las tormentas (El ojo de la aguja)',
      'Los pilares de la Tierra',
      'La caída de los gigantes',
      'Vuelo final'
    ],
    birth_date: '1949'
  },
  'Ken Follet': {
    bio: 'Ken Follett (Cardiff, Gales, 1949) es uno de los autores de suspense, espionaje y novela histórica más leídos y aclamados del mundo, con más de 170 millones de ejemplares vendidos en más de 80 países.\n\n📚 Biografía y obra\n\n- Graduado en Filosofía por el University College de Londres, ejerció como reportero antes de dedicarse por completo a la literatura de intriga.\n- Saltó al éxito internacional fulgurante en 1978 con La isla de las tormentas (Eye of the Needle), galardonada con el prestigioso Premio Edgar al Mejor Thriller y adaptada magistralmente al cine en 1981 con el título El ojo de la aguja, protagonizada por Donald Sutherland.\n- Es mundialmente célebre por su ritmo trepidante, rigor en la ambientación histórica y capacidad insuperable para enganchar al lector, con obras maestras de suspense como El hombre de San Petersburgo (ambientada en el Londres convulso previo a la Primera Guerra Mundial), Vuelo final y sus monumentales sagas históricas (Los pilares de la Tierra, Un mundo sin fin, La caída de los gigantes).\n\n👉 En resumen: Maestro absoluto del suspense narrativo de alta tensión, donde la meticulosa reconstrucción histórica y política se entrelaza con personajes apasionantes y carreras contrarreloj.',
    top_works: [
      'El hombre de San Petersburgo',
      'La isla de las tormentas (El ojo de la aguja)',
      'Los pilares de la Tierra',
      'La caída de los gigantes',
      'Vuelo final'
    ],
    birth_date: '1949'
  },
  'Stephen King': {
    bio: 'Stephen Edwin King (Portland, Maine, 1947) es el indiscutible maestro contemporáneo del terror, el suspense sobrenatural y la ficción psicológica, con más de 350 millones de ejemplares vendidos en todo el mundo.\n\n📚 Biografía y obra\n\n- Graduado en Filología Inglesa por la Universidad de Maine, saltó a la fama internacional en 1974 con Carrie, dando inicio a una carrera literaria prolífica sin precedentes.\n- Autor de hitos universales de la literatura como El resplandor, It, Misery, Apocalipsis (The Stand), Cementerio de animales y la monumental saga de La Torre Oscura.\n- Con La tormenta del siglo (1999), King demostró su dominio del formato guion original escrito expresamente para la televisión, creando una de sus atmósferas más inquietantes, frías y asfixiantes en la ficticia Little Tall Island (Maine), poniendo a prueba los límites morales de toda una comunidad frente al enigma de Andre Linoge.\n- Ha recibido prestigiosos galardones como la Medalla de la National Book Foundation por su destacada contribución a las letras estadounidenses y la National Medal of Arts.\n\n👉 En resumen: Una de las plumas más influyentes y leídas del último siglo, célebre por su portentosa habilidad para indagar en la psique humana, los secretos colectivos y la irrupción del mal en la vida cotidiana.',
    top_works: [
      'La tormenta del siglo',
      'El resplandor',
      'It',
      'Misery',
      'La milla verde',
      'Cementerio de animales'
    ],
    birth_date: '1947'
  },
  'Pushkin': {
    bio: 'Aleksandr Serguéievich Pushkin (Moscú, 1799 - San Petersburgo, 1837) es universalmente reconocido como el padre de la literatura rusa moderna y su más célebre poeta y narrador.\n\n📚 Biografía y obra\n\n- Revolucionó la literatura eslava al forjar el idioma literario ruso contemporáneo, fundiendo la espontaneidad del lenguaje popular con la elegancia culta y superando el afrancesamiento de la nobleza.\n- Su genialidad abarcó la lírica, el drama histórico (Boris Godunov), la novela en verso (Eugenio Oneguin) y la prosa narrativa de ficción y relatos históricos (Dubrovski, Los relatos de Belkin, La hija del capitán, La dama de picas).\n- Tras las guerras napoleónicas y el contacto con Europa occidental, sus relatos reflejan con aguda perspicacia el choque entre el honor aristocrático y la injusticia de la servidumbre feudal, así como las transformaciones en la mentalidad popular.\n- Murió trágicamente a los 37 años como consecuencia de un duelo en defensa del honor de su esposa, Natalia Goncharova.\n\n👉 En resumen: La cumbre indiscutible de las letras rusas, cuya maestría narrativa, agilidad y profundidad abrieron el camino a Gógol, Turguénev, Tolstói y Dostoievski.',
    top_works: [
      'Dubrovski',
      'Los relatos de Belkin',
      'Eugenio Oneguin',
      'La hija del capitán',
      'La dama de picas'
    ],
    birth_date: '1799',
    death_date: '1837'
  },
  'William Peter Blatty': {
    bio: 'William Peter Blatty (Nueva York, 1928 - Bethesda, Maryland, 2017) fue un célebre escritor, guionista y cineasta estadounidense, inmortalizado por su obra maestra de terror psicológico y religioso "El exorcista" (1971), así como por su adaptación cinematográfica galardonada con el Premio Óscar al Mejor Guion Adaptado.\n\n📚 Biografía y obra\n\n- Graduado en Literatura Inglesa por la Universidad de Georgetown y máster por George Washington University, trabajó como especialista en guerra psicológica antes de consolidarse en Hollywood como guionista de comedia (colaborando con Blake Edwards).\n- En 1971 conmocionó al mundo literario con El exorcista, inspirada en hechos reales acontecidos en Maryland en 1949. La novela se mantuvo en el número uno de las listas de superventas durante más de un año consecutivo.\n- Continuó profundizando en el misterio de la fe, el remordimiento y la redención con obras como Legión (adaptada al cine como El exorcista III), El noveno misterio (The Ninth Configuration) y Dimiter.\n- Su narrativa destaca por formular preguntas trascendentales sobre la naturaleza del mal, el sufrimiento de los inocentes y la fe en medio de la adversidad.\n\n👉 En resumen: Un maestro del suspense sobrenatural y el drama teológico, con una capacidad narrativa absorbente que trasciende las fronteras del género de terror.',
    top_works: [
      'El exorcista',
      'Legión (El exorcista III)',
      'El noveno misterio',
      'Dimiter'
    ],
    birth_date: '1928',
    death_date: '2017'
  },
  'Gustavo Frías': {
    bio: 'Gustavo Frías es un escritor, periodista y divulgador argentino, reconocido por sus investigaciones y publicaciones sobre enigmas históricos, folclore popular, mitología y misterios sin resolver de todo el mundo.\n\n📚 Biografía y obra\n\n- Es autor de la popular Colección Paradigmas, una serie de volúmenes dedicados a explorar con enfoque documental y testimonios fenómenos como civilizaciones desaparecidas, enigmas arqueológicos y leyendas folclóricas.\n- Ha dedicado especial atención a las tradiciones orales y leyendas del norte argentino y Sudamérica, rescatando figuras populares como La Telesita y otros mitos locales.\n- Su estilo combina el relato ameno y accesible con datos históricos y crónicas periodísticas que despiertan la curiosidad del lector.\n\n👉 En resumen: Divulgador ideal para los apasionados de los grandes misterios del planeta, la arqueología insólita y las leyendas universales.',
    top_works: [
      'Paradigmas 1',
      'Paradigmas: Mitos y enigmas',
      'Leyendas y misterios del mundo'
    ]
  },
  'Yael Guiladi': {
    bio: 'Yael Guiladi es una escritora, historiadora y periodista británica-israelí, especializada en la historia del judaísmo sefardí y la convivencia intercultural en la España medieval de Al-Ándalus.\n\n📚 Biografía y obra\n\n- Su novela más célebre y traducida internacionalmente es Los cipreses de Córdoba, una extensa saga familiar que retrata con minuciosidad la vida cotidiana, la medicina y las intrigas cortesanas de los médicos judíos en el Califato omeya de Abderramán III y Alhakén II.\n- Ha dedicado gran parte de su labor investigadora a visibilizar el papel de la mujer y de las minorías judías ("dhimmis") en el mundo islámico y mediterráneo medieval.\n- Su estilo combina el rigor en la ambientación histórica con relatos corales que exploran las contradicciones entre la lealtad al poder y la preservación de la identidad comunitaria.\n\n👉 En resumen: Una autora de referencia para quienes buscan adentrarse en el esplendor cultural, científico y médico de la Córdoba califal y la historia de los sefardíes.',
    top_works: [
      'Los cipreses de Córdoba',
      'Mujeres en la historia judía',
      'Sagas sefardíes del Mediterráneo'
    ],
  },
  'Luis Zueco': {
    bio: 'Luis Zueco (Borja, Zaragoza, 1979) es un novelista, historiador y divulgador español, considerado uno de los grandes referentes actuales de la novela histórica y de intriga medieval en España.\n\n📚 Biografía y obra\n\n- Es licenciado en Historia del Arte por la Universidad de Zaragoza, ingeniero técnico y máster en Investigación Artística e Histórica.\n- Destaca especialmente por su conocimiento exhaustivo de la arquitectura militar medieval y los castillos de España, habiendo dirigido la restauración y conservación de varios monumentos históricos como el Castillo de Grisel y el Castillo-Palacio de Bulbuente.\n- Su famosa "Trilogía Medieval" (El castillo, La ciudad, El monasterio), así como obras como El mercader de libros, El cirujano de almas y El escalón 33, lo han consagrado como un autor superventas traducido a múltiples idiomas.\n\n👉 En resumen: Novelas históricas de lectura muy ágil y visual, ideales para los amantes del patrimonio medieval, la arquitectura y los misterios del pasado español.',
    top_works: [
      'El castillo',
      'El escalón 33',
      'El mercader de libros',
      'La ciudad',
      'El cirujano de almas'
    ],
    birth_date: '1979'
  },
  'George Orwell': {
    bio: 'George Orwell, seudónimo de Eric Arthur Blair (Motihari, India británica, 1903 - Londres, 1950), fue un novelista, ensayista, periodista y crítico británico, considerado una de las voces morales y políticas más lúcidas del siglo XX.\n\n📚 Biografía y obra\n\n- Participó activamente en la Guerra Civil española como miliciano del POUM, experiencia desgarradora que plasmó en Homenaje a Cataluña.\n- Sus dos obras cumbres, Rebelión en la granja (1945) y 1984 (1949), constituyen las mayores advertencias jamás escritas contra el totalitarismo, la manipulación del lenguaje (Neolengua) y la vigilancia masiva.\n- Su estilo literario se caracteriza por una claridad cristalina y un compromiso inquebrantable con la verdad y la dignidad del individuo.\n\n👉 En resumen: Un clásico fundamental de la literatura universal cuya clarividencia sobre el poder, el lenguaje y la verdad sigue estando más vigente que nunca.',
    top_works: [
      '1984',
      'Rebelión en la granja',
      'Homenaje a Cataluña',
      'Sin blanca en París y Londres',
      'Subir a por aire'
    ],
    birth_date: '1903',
    death_date: '1950'
  },
  'Philipp Vandenberg': {
    bio: 'Philipp Vandenberg fue un escritor, periodista e historiador alemán (nacido en 1941), muy conocido por sus novelas históricas y ensayos sobre la Antigüedad y el mundo religioso. En realidad, es el seudónimo de Hans Dietrich Hartel.\n\n📚 Breve descripción de su obra\n\nSu obra se caracteriza por:\n- Novela histórica con intriga: mezcla hechos reales con elementos de misterio y aventura.\n- Interés por la arqueología y el mundo antiguo: Egipto, Roma, Edad Media, cristianismo primitivo…\n- Toque de pseudohistoria: plantea teorías o reinterpretaciones de hechos históricos.\n- Estilo ágil y divulgativo, fácil de leer pero documentado.\n\n👉 En resumen: es un autor muy popular dentro de la novela histórica de entretenimiento, ideal si te gustan las tramas con secretos, conspiraciones y trasfondo histórico.',
    top_works: [
      'El escarabajo verde',
      'El quinto evangelio',
      'La conjura sixtina',
      'El inventor de espejos',
      'Nerón: el emperador artista'
    ],
    birth_date: '1941'
  },
  'Emilio del Río': {
    bio: 'Emilio del Río Sanz (Logroño, 1963) es un destacado filólogo, escritor, comunicador y profesor español, ampliamente reconocido por su labor de divulgación de las humanidades clásicas.\n\n📚 Biografía y obra\n\n- Es doctor en Filología Clásica por la Universidad Complutense de Madrid.\n- Destaca por su labor de divulgación de la cultura clásica en España a través de programas de radio (como "Verba Volant" en RNE) y su podcast "Locos por los clásicos".\n- Sus escritos se centran en hacer la cultura del Imperio Romano y las lenguas clásicas accesibles al público en general de una manera divertida y muy ágil.\n- Ha recibido múltiples premios por su trabajo divulgativo, como el Premio Nacional de la Sociedad Española de Estudios Clásicos.\n\n👉 En resumen: Si te gusta conocer los orígenes de las palabras, curiosidades del latín o la historia de Roma explicada con mucho sentido del humor, es el autor perfecto.',
    top_works: [
      'Carpe diem',
      'Pequeña historia de la mitología clásica',
      'Locos por los clásicos',
      'Calamares a la romana',
      'Latín lovers'
    ],
    birth_date: '1963',
    work_count: 5
  },
  'Robert Graves': {
    bio: 'Robert von Ranke Graves (Wimbledon, 1895 - Deià, Mallorca, 1985) fue un poeta, novelista e historiador británico afincado en España desde 1929. Conocido tanto por su poesía como por sus novelas históricas, alcanzó la fama internacional con su magistral recreación del mundo romano.\n\n📚 Descripción de su obra\n\n- Su obra más celebrada son las novelas históricas centradas en la Roma imperial, escritas con erudición y sentido del humor.\n- También destacó como poeta y ensayista, y como estudioso de la mitología con obras como La diosa blanca.\n- Vivió durante décadas en Deià, Mallorca, donde recibió a artistas e intelectuales de todo el mundo.\n\n👉 En resumen: un clásico imprescindible si te apasionan las novelas históricas ambientadas en la Antigüedad, narradas con ironía y una enorme profundidad histórica.',
    top_works: [
      'Dioses y héroes de la antigua Grecia',
      'Yo, Claudio',
      'Claudio el dios y su esposa Mesalina',
      'La diosa blanca',
      'El vellocino de oro',
      'Hércules, mi compañero de viaje'
    ],
    birth_date: '1895',
    death_date: '1985',
  },
  'Javier Reverte': {
    bio: 'Javier Martínez Reverte, conocido como Javier Reverte (Madrid, 1944 - 2020), fue un periodista y escritor español especializado en literatura de viajes. A lo largo de su carrera recorrió África, Asia y América Latina, convirtiendo sus experiencias en libros que mezclan historia, cultura y aventura personal.\n\n📚 Descripción de su obra\n\n- Sus libros de viajes destacan por su prosa ágil, el rigor histórico y la capacidad de hacer al lector sentirse partícipe del viaje.\n- El continente africano fue su gran pasión literaria, al que dedicó varios de sus títulos más conocidos.\n- También escribió novelas y ensayos sobre la Guerra Civil española y conflictos bélicos del siglo XX.\n\n👉 En resumen: lectura ideal para quienes disfrutan de la literatura de viajes con fondo histórico y una mirada periodística honesta y apasionada.',
    top_works: [
      'El sueño de África',
      'Vagabundo en África',
      'Dios, el diablo y la aventura',
      'El médico de Ifni',
      'La magia de Birmania'
    ],
    birth_date: '1944',
    death_date: '2020',
  },
  'Pedro Jesús Fernández': {
    bio: 'Pedro Jesús Fernández (Albacete, 1956 - Santiago de Chile, 2021) fue un escritor, historiador del arte, periodista y diplomático español, especialmente recordado por su aclamada novela histórica "Peón de rey" (1998).\n\n📚 Biografía y obra\n\n- Licenciado en Historia del Arte, ejerció la docencia en la Universidad Complutense de Madrid y fue subdirector general adjunto del Museo Nacional del Prado, además de responsable de exposiciones y museos en la Junta de Andalucía.\n- Su profundo conocimiento de la arquitectura medieval, las catedrales góticas, el simbolismo en piedra y el patrimonio monumental hispánico brilla con especial intensidad en Peón de rey, novela ambientada en la Castilla de Alfonso X el Sabio y el Camino de Santiago.\n- Como miembro del Cuerpo Superior de Administradores Civiles del Estado desarrolló una larga trayectoria diplomática y cultural en México, Roma, Buenos Aires y Santiago de Chile, colaborando también como cronista de viajes en el suplemento El Viajero de El País.\n- Publicó también la novela Tela de juicio (2000) y diversos estudios sobre Velázquez, Goya y pintura contemporánea.\n\n👉 En resumen: Un autor imprescindible que unió su erudición en historia del arte con el pulso de la novela de intriga medieval, revelando el significado oculto tras catedrales, pórticos y monumentos históricos.',
    top_works: [
      'Peón de rey',
      'Tela de juicio'
    ],
    birth_date: '1956',
    death_date: '2021',
  },
  'Anthony Doerr': {
    bio: 'Anthony Doerr (Cleveland, Ohio, 1973) es un escritor estadounidense de enorme prestigio internacional, galardonado con el Premio Pulitzer de Ficción en 2015 por su obra maestra "La luz que no puedes ver".\n\n📚 Biografía y obra\n\n- Graduado en Historia en el Bowdoin College de Maine y máster en Escritura Creativa por la Universidad Estatal de Bowling Green, debutó con el libro de relatos El rastreador de conchas (2002), seguido de Sobre Grace (2004), Un año en Roma (2007) y El muro de la memoria (2010).\n- Tras diez años de exhaustiva investigación histórica y documental publicó La luz que no puedes ver (2014), una conmovedora novela sobre Marie-Laure y Werner en la Europa de la Segunda Guerra Mundial, que obtuvo el Premio Pulitzer y superó los nueve millones de lectores en todo el mundo.\n- En 2021 reafirmó su talla literaria con Ciudad en las nubes (Cloud Cuckoo Land), nominada al National Book Award, un homenaje coral al poder de los libros a través de distintas épocas.\n- Su prosa se distingue por una extraordinaria sensibilidad sensorial, precisión histórica y una profunda humanidad frente a la barbarie de la guerra.\n\n👉 En resumen: Uno de los grandes narradores contemporáneos en lengua inglesa, capaz de iluminar con delicadeza y hondura moral la dignidad humana en los momentos más oscuros de la historia.',
    top_works: [
      'La luz que no puedes ver',
      'Ciudad en las nubes',
      'El rastreador de conchas',
      'Sobre Grace',
      'El muro de la memoria'
    ],
    birth_date: '1973',
  },
  'Arturo Pérez-Reverte': {
    bio: 'Arturo Pérez-Reverte Gutiérrez (Cartagena, 1951) es uno de los escritores españoles contemporáneos más leídos e influyentes, miembro de la Real Academia Española desde 2003 y antiguo reportero de guerra durante más de veinte años.\n\n📚 Biografía y obra\n\n- Licenciado en Ciencias Políticas y Periodismo, cubrió entre 1973 y 1994 conflictos internacionales en Chipre, Líbano, El Salvador, Nicaragua, el Golfo Pérsico y la antigua Yugoslavia, experiencia que marcó profundamente su mirada desencantada y lúcida sobre la condición humana y el poder.\n- Alcanzó un éxito literario arrollador con novelas de intriga histórica y cultural como El húsar (1986), El maestro de esgrima (1988), La tabla de Flandes (1990), El club Dumas (1993) y La Reina del Sur (2002).\n- En 1996 inició la célebre saga de Las aventuras del capitán Alatriste —El capitán Alatriste, Limpieza de sangre, El sol de Breda, El oro del rey, El caballero del jubón amarillo, Corsarios de Levante y El puente de los asesinos—, recreando con rigor léxico e histórico la España del Siglo de Oro, las intrigas de la corte de Felipe IV y la decadencia del Imperio.\n- Su prosa combina el pulso de la novela clásica de capa y espada con una profunda reflexión sobre el honor, la corrupción del poder y las luces y sombras de la historia de España.\n\n👉 En resumen: Maestro indiscutible de la novela histórica y de aventuras en lengua española, capaz de revivir el Siglo de Oro con una riqueza verbal extraordinaria y una tensión narrativa adictiva.',
    top_works: [
      'El capitán Alatriste',
      'El caballero del jubón amarillo',
      'El maestro de esgrima',
      'El club Dumas',
      'La tabla de Flandes',
      'La Reina del Sur'
    ],
    birth_date: '1951',
  },
  'Agatha Christie': {
    bio: 'Agatha Mary Clarissa Miller, mundialmente conocida como Agatha Christie (Torquay, Devon, 1890 - Wallingford, Oxfordshire, 1976), fue una escritora y dramaturga británica, reconocida como la «Reina del Crimen» y la novelista de misterio más vendida de la historia.\n\n📚 Biografía y obra\n\n- Durante la Primera Guerra Mundial trabajó como voluntaria en un hospital y posteriormente en una botica, donde adquirió un profundo conocimiento de los venenos que emplearía con maestría en sus novelas policíacas.\n- Publicó más de sesenta novelas de misterio y dio vida a dos de los detectives más célebres de la literatura universal: el meticuloso investigador belga Hércules Poirot (El asesinato de Roger Ackroyd, Asesinato en el Orient Express, Muerte en el Nilo) y la perspicaz anciana de St. Mary Mead, Miss Jane Marple, presentada en Muerte en la vicaría (1930).\n- Su estilo destaca por el ingenio de las tramas de enigma en entornos cerrados —casas señoriales, vicarías rurales, trenes o barcos—, el retrato irónico de la sociedad inglesa y su aguda comprensión de la psicología humana.\n- También escribió la obra teatral La ratonera (The Mousetrap), la representación ininterrumpida más longeva de la historia del teatro, y recibió en 1971 el título de Dama Comandante del Imperio Británico.\n\n👉 En resumen: Una leyenda indiscutible de la novela policíaca clásica cuyas historias siguen cautivando por su elegancia, atmósfera inglesa y giros finales inolvidables.',
    top_works: [
      'Muerte en la vicaría',
      'Asesinato en el Orient Express',
      'Diez negritos (Y no quedó ninguno)',
      'El asesinato de Roger Ackroyd',
      'Un cadáver en la biblioteca',
      'Muerte en el Nilo'
    ],
    birth_date: '1890',
    death_date: '1976',
  },
  'John Kennedy Toole': {
    bio: 'John Kennedy Toole (Nueva Orleans, Luisiana, 1937 - Biloxi, Misisipi, 1969) fue un escritor estadounidense célebre póstumamente por su obra maestra satírica "La conjura de los necios", galardonada con el Premio Pulitzer de Ficción en 1981.\n\n📚 Biografía y obra\n\n- Graduado en Literatura Inglesa en la Universidad Tulane y máster en la Universidad de Columbia, impartió clases universitarias y sirvió en el Ejército de Estados Unidos en Puerto Rico, etapa durante la cual escribió el grueso de La conjura de los necios.\n- Tras varios rechazos editoriales y sumido en una profunda depresión, Toole se quitó la vida en 1969 a los 31 años sin llegar a ver publicada su novela.\n- Gracias a la tenacidad inquebrantable de su madre, Thelma Ducoing Toole, quien convenció al escritor Walker Percy de leer el manuscrito, el libro vio la luz en 1980 y se convirtió en un fenómeno literario mundial.\n- Su otra novela juvenil, La biblia de neón (escrita a los 16 años), también fue publicada póstumamente en 1989.\n\n👉 En resumen: Una de las historias más conmovedoras de la literatura estadounidense del siglo XX, creador de uno de los antihéroes satíricos más excéntricos e inolvidables: Ignatius J. Reilly.',
    top_works: [
      'La conjura de los necios',
      'La biblia de neón'
    ],
    birth_date: '1937',
    death_date: '1969',
  },
  'Carlos Ruiz Zafón': {
    bio: 'Carlos Ruiz Zafón (Barcelona, 1964 - Los Ángeles, 2020) fue uno de los escritores españoles contemporáneos de mayor éxito internacional, autor de la célebre tetralogía de El Cementerio de los Libros Olvidados.\n\n📚 Biografía y obra\n\n- Tras trabajar en el ámbito de la publicidad en Barcelona, debutó en 1993 con la novela juvenil de misterio y fantasía El príncipe de la niebla, galardonada con el Premio Edebé de Literatura Juvenil e inicio de la Trilogía de la Niebla (junto a El palacio de la medianoche y Las luces de septiembre), seguida por Marina (1999).\n- En 2001 alcanzó consagración mundial absoluta con La sombra del viento, fenómeno literario traducido a más de cincuenta idiomas con decenas de millones de lectores en todo el mundo, continuado en El juego del ángel, El prisionero del cielo y El laberinto de los espíritus.\n- Su narrativa se caracteriza por atmósferas envolventes y góticas, secretos familiares, pactos oscuros y un profundo amor por los libros y la ciudad de Barcelona.\n\n👉 En resumen: Uno de los grandes narradores españoles de la época reciente, cuya evolución fue desde la fantasía juvenil de El príncipe de la niebla hasta la gran novela gótica y literaria de La sombra del viento.',
    top_works: [
      'La sombra del viento',
      'El juego del ángel',
      'Marina',
      'El príncipe de la niebla',
      'El prisionero del cielo',
      'El laberinto de los espíritus'
    ],
    birth_date: '1964',
    death_date: '2020',
  },
  'Antón Chéjov': {
    bio: 'Antón Pávlovich Chéjov (Taganrog, 1860 - Badenweiler, Alemania, 1904) fue un médico, escritor y dramaturgo ruso, universalmente reconocido como uno de los mayores maestros del cuento moderno y renovador absoluto del teatro contemporáneo.\n\n📚 Biografía y obra\n\n- Estudió Medicina en la Universidad de Moscú mientras publicaba relatos breves humorísticos en revistas para sostener a su familia, ejerciendo como médico rural y afirmando célebremente: «La medicina es mi esposa legítima y la literatura mi amante».\n- Su mirada clínica y objetiva revolucionó el relato corto: en lugar de moralizar o cerrar tramas con grandes golpes de efecto, expone con delicadeza los gestos cotidianos, los silencios y las contradicciones humanas para que el lector saque sus propias conclusiones.\n- Entre sus relatos inmortales destacan La dama del perrito (1899), El pabellón n.º 6, La tristeza, Mi vida y El monje negro, además de obras teatrales cumbres como La gaviota, Tío Vania, Las tres hermanas y El jardín de los cerezos.\n\n👉 En resumen: El padre indiscutible del relato moderno por su contención, humanidad y lucidez psicológica, admirado e imitado por generaciones de narradores posteriores desde Katherine Mansfield hasta Raymond Carver.',
    top_works: [
      'La dama del perrito y otros cuentos',
      'El pabellón n.º 6',
      'Tío Vania',
      'La gaviota',
      'El jardín de los cerezos',
      'Las tres hermanas'
    ],
    birth_date: '1860',
    death_date: '1904',
  },
  'Anónimo': {
    bio: 'Las mil y una noches (en árabe, Kitāb Alf Layla wa-Layla) es una recopilación anónima de cuentos tradicionales de Oriente Medio, reunidos a lo largo de varios siglos por narradores orales, traductores y copistas de tradiciones árabe, persa, india, egipcia y mesopotámica.\n\n📚 Historia y origen\n\n- El núcleo más antiguo se remonta al libro persa Hazār Afsān («Mil leyendas»), traducido y ampliado al árabe en Bagdad durante el apogeo del califato abasí, en la época de Harún al-Rashid (siglos VIII-IX).\n- La estructura de relatos enmarcados gira en torno a Sherezade, quien cautiva al sultán Shahriyar contándole cada noche una historia que deja inconclusa al amanecer para salvar su vida.\n- Entre sus relatos más célebres y universales se encuentran los Siete viajes de Simbad el marino —ciclo de aventuras marítimas originado en las travesías comerciales del océano Índico desde Basora—, Aladino y la lámpara maravillosa y Alí Babá y los cuarenta ladrones.\n- Introducida en Europa a comienzos del siglo XVIII por el orientalista francés Antoine Galland, ejerció una influencia inmensa en la literatura universal, desde Voltaire y Borges hasta la narrativa fantástica contemporánea.\n\n👉 En resumen: Una obra colectiva e inmortal que celebra el poder de la imaginación, el ingenio humano y el arte eterno de contar historias.',
    top_works: [
      'Las mil y una noches',
      'Los siete viajes de Simbad el marino',
      'Aladino y la lámpara maravillosa',
      'Alí Babá y los cuarenta ladrones',
      'Historia de la ciudad de bronce'
    ],
  }
};

// Sub-component to render bio with expand/collapse (hooks must live in a component)
function BioRenderer({ bio }: { bio: string }) {
  const MAX_LINES = 18;
  const lines = bio.split('\n').filter(l => l.trim());
  const isLong = lines.length > MAX_LINES;
  const [expanded, setExpanded] = useState(false);
  const visibleLines = !isLong || expanded ? lines : lines.slice(0, MAX_LINES);

  return (
    <div className="text-slate-700 leading-relaxed space-y-2">
      {visibleLines.map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return null;
        if (trimmed.startsWith('📚')) {
          return (
            <p key={i} className="font-semibold text-library-blue mt-4 mb-1 text-sm uppercase tracking-wide">
              {trimmed}
            </p>
          );
        }
        if (trimmed.startsWith('-')) {
          return (
            <p key={i} className="ml-3 pl-3 border-l-2 border-library-light text-sm">
              {trimmed}
            </p>
          );
        }
        return <p key={i} className="text-sm">{trimmed}</p>;
      })}
      {isLong && (
        <button
          onClick={e => { e.stopPropagation(); setExpanded(!expanded); }}
          className="text-library-blue text-sm font-medium mt-2 hover:underline"
        >
          {expanded ? '▲ Leer menos' : '▼ Leer más'}
        </button>
      )}
    </div>
  );
}

export default function Authors({ books }: AuthorsProps) {
  const [authors, setAuthors] = useState<AuthorInfo[]>([]);
  const [expandedAuthor, setExpandedAuthor] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchAuthors() {
      // Get unique authors from books
      const authorMap = new Map<string, Book[]>();
      books.forEach(book => {
        const existingBooks = authorMap.get(book.author) || [];
        existingBooks.push(book);
        authorMap.set(book.author, existingBooks);
      });

      // Fetch author info from Open Library
      const authorInfos: AuthorInfo[] = [];

      for (const [authorName, authorBooks] of authorMap) {
        const initialInfo: AuthorInfo = {
          name: authorName,
          booksInLibrary: authorBooks,
          isLoading: true,
        };
        authorInfos.push(initialInfo);
      }

      // Set initial state with loading authors
      setAuthors(authorInfos);
      setIsLoading(false);

      authorInfos.forEach(async (info) => {
        const authorName = info.name;
        try {
          const normalizedName = authorName.trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
          let customData: Partial<AuthorInfo> = {};
          for (const [key, value] of Object.entries(CUSTOM_AUTHORS)) {
            const normalizedKey = key.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
            if (normalizedName.includes(normalizedKey)) {
              customData = value;
              break;
            }
          }

          const authorData = await searchAuthor(authorName);

          // If top_works is missing, fetch works directly from the author's endpoint
          let resolvedWorks: string[] | undefined = customData.top_works;
          if (!resolvedWorks) {
            const apiWorks = authorData?.top_works?.slice(0, 5);
            if (apiWorks && apiWorks.length > 0) {
              resolvedWorks = apiWorks;
            } else if (authorData?.key && authorData.key.startsWith('/authors/')) {
              try {
                const worksData = await getAuthorWorks(authorData.key, 10);
                resolvedWorks = worksData.slice(0, 5).map(w => w.title);
              } catch {
                // ignore
              }
            }
          }

          setAuthors(prev => prev.map(a => {
            if (a.name !== authorName) return a;

            if (authorData) {
              return {
                ...a,
                key: authorData.key,
                birth_date: customData.birth_date || authorData.birth_date,
                death_date: customData.death_date || authorData.death_date,
                bio: customData.bio || authorData.bio,
                work_count: customData.work_count || authorData.work_count,
                top_works: resolvedWorks,
                photoUrl: customData.photoUrl || (authorData.photos?.[0] ? getAuthorPhotoUrl(authorData.photos[0]) || undefined : undefined),
                isLoading: false,
              };
            } else if (customData.bio) {
              return {
                ...a,
                ...customData,
                top_works: resolvedWorks || customData.top_works,
                isLoading: false,
              };
            }
            return { ...a, isLoading: false };
          }));
        } catch {
          setAuthors(prev => prev.map(a =>
            a.name === authorName ? { ...a, isLoading: false } : a
          ));
        }
      });
    }

    fetchAuthors();
  }, [books]);

  const toggleAuthor = (authorName: string) => {
    setExpandedAuthor(expandedAuthor === authorName ? null : authorName);
  };

  if (isLoading && books.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-parchment">
        <div className="text-2xl font-serif text-library-blue">Cargando autores...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-parchment pb-20 relative">
      {/* Subtle library watermark across the whole page */}
      <div
        className="fixed inset-0 pointer-events-none z-0 bg-cover bg-center opacity-[0.035]"
        style={{ backgroundImage: 'url("/images/biblioteca-autores.png")' }}
      />

      {/* Hero Section styled like the Home page */}
      <section className="relative h-[340px] md:h-[380px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: 'url("/images/biblioteca-autores.png")' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-library-dark/80 via-library-blue/70 to-library-dark/90 z-10" />

        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-4"
          >
            <Sparkles size={14} />
            Tu biblioteca & autores
          </motion.div>

          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-serif text-white mb-4 drop-shadow-lg"
          >
            Autores
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-base sm:text-xl text-library-light max-w-2xl mx-auto font-light italic"
          >
            Descubre a los autores de tu biblioteca personal, sus biografías y grandes obras.
          </motion.p>
        </div>
      </section>

      {/* Authors List */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 mt-12">
        {authors.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200">
            <User size={48} className="mx-auto text-slate-300 mb-4" />
            <p className="text-slate-500 font-serif text-xl">
              Aún no hay autores en tu biblioteca.
            </p>
            <p className="text-slate-400 mt-2">
              Añade libros para ver información de sus autores.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {authors.map((author, index) => (
              <motion.div
                key={author.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden"
              >
                <button
                  onClick={() => toggleAuthor(author.name)}
                  className="w-full p-6 flex items-center gap-6 text-left hover:bg-slate-50 transition-colors"
                >
                  {/* Author Photo */}
                  <div className="w-20 h-20 rounded-full bg-library-light flex items-center justify-center overflow-hidden flex-shrink-0">
                    {author.photoUrl ? (
                      <img
                        src={author.photoUrl}
                        alt={author.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <User size={32} className="text-library-blue" />
                    )}
                  </div>

                  {/* Author Info */}
                  <div className="flex-grow">
                    <div className="flex items-center gap-3">
                      <h2 className="text-2xl font-serif text-library-dark">{author.name}</h2>
                      {author.isLoading && <Loader2 size={20} className="animate-spin text-library-blue" />}
                    </div>
                    <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
                      {author.birth_date && (
                        <span className="flex items-center gap-1">
                          <Calendar size={14} />
                          {author.birth_date}
                          {author.death_date && ` - ${author.death_date}`}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <BookIcon size={14} />
                        {author.booksInLibrary.length} libro{author.booksInLibrary.length !== 1 ? 's' : ''} en tu biblioteca
                      </span>
                      {author.work_count && (
                        <span className="text-library-blue">
                          {author.work_count.toLocaleString()} obras en Open Library
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Expand Icon */}
                  <div className="text-slate-400">
                    {expandedAuthor === author.name ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
                  </div>
                </button>

                {/* Expanded Content */}
                {expandedAuthor === author.name && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="border-t border-slate-100"
                  >
                    <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
                      {/* Bio */}
                      <div>
                        <h3 className="text-xs uppercase tracking-widest font-semibold text-library-blue mb-3">
                          Biografía
                        </h3>
                        {author.bio ? (
                          <BioRenderer bio={author.bio} />
                        ) : (
                          <p className="text-slate-400 italic">
                            {author.isLoading ? 'Cargando...' : 'Información no disponible'}
                          </p>
                        )}

                        {/* Top Works */}
                        {author.top_works && author.top_works.length > 0 && (
                          <div className="mt-6">
                            <h3 className="text-xs uppercase tracking-widest font-semibold text-library-blue mb-3">
                              Obras Destacadas
                            </h3>
                            <ul className="space-y-2">
                              {author.top_works.map((work, i) => (
                                <li key={i} className="text-slate-600 flex items-center gap-2">
                                  <BookIcon size={14} className="text-library-blue" />
                                  {work}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      {/* Books in Library */}
                      <div>
                        <h3 className="text-xs uppercase tracking-widest font-semibold text-library-blue mb-3">
                          En tu Biblioteca
                        </h3>
                        <div className="space-y-4">
                          {author.booksInLibrary.map(book => (
                            <div key={book.id} className="flex items-center gap-4">
                              <div className="w-12 h-16 rounded overflow-hidden flex-shrink-0 book-parchment">
                                <img
                                  src={book.coverUrl}
                                  alt={book.title}
                                  className="w-full h-full object-cover"
                                  referrerPolicy="no-referrer"
                                />
                              </div>
                              <div>
                                <p className="font-medium text-slate-800">{book.title}</p>
                                <div className="flex items-center gap-1 mt-1">
                                  {[...Array(5)].map((_, i) => (
                                    <span key={i} className={i < book.rating ? 'text-amber-400' : 'text-slate-200'}>
                                      ★
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}