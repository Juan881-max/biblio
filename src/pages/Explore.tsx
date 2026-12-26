import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { BookOpen, Star, Sparkles, ChevronRight, BookMarked, ArrowRight } from 'lucide-react';
import { Book } from '../types';

// ─── Static curated recommendations per genre / theme ───────────────────────
interface Recommendation {
  title: string;
  author: string;
  reason: string;
  coverQuery: string; // ISBN or title to build a cover URL
  coverUrl?: string;
}

function getRecommendations(lastBook: Book): Recommendation[] {
  const titleLower = lastBook.title.toLowerCase();
  const authorLower = lastBook.author.toLowerCase();

  // James Clear / Hábitos atómicos / Habits, Psychology & Personal Philosophy
  if (
    authorLower.includes('clear') ||
    titleLower.includes('hábitos') ||
    titleLower.includes('habitos')
  ) {
    return [
      {
        title: 'Cómo hacer que te pasen cosas buenas',
        author: 'Marian Rojas Estapé',
        reason: 'Explora cómo influyen nuestros pensamientos, la atención, el estrés y las experiencias pasadas en nuestro bienestar, ayudándote a comprender cómo gestionar tus emociones y circunstancias cotidianas.',
        coverUrl: 'https://covers.openlibrary.org/b/id/12015208-L.jpg',
        coverQuery: '',
      },
      {
        title: 'El hombre en busca de sentido',
        author: 'Viktor Frankl',
        reason: 'Una obra breve e inolvidable que invita a replantearse qué es verdaderamente importante, qué depende de nosotros y cómo encontrar propósito y fortaleza ante cualquier dificultad.',
        coverUrl: 'https://covers.openlibrary.org/b/id/11203708-L.jpg',
        coverQuery: '',
      },
      {
        title: 'Meditaciones',
        author: 'Marco Aurelio',
        reason: 'Reflexiones personales de un emperador romano sobre el carácter, el deber y el control de uno mismo: filosofía práctica de hace casi dos mil años para distinguir entre lo que está en nuestra mano y lo que no.',
        coverUrl: 'https://covers.openlibrary.org/b/id/10469464-L.jpg',
        coverQuery: '',
      },
    ];
  }

  // Mario Puzo / Los Borgia / Renaissance Rome, Papal Intrigue & Machiavelli
  if (
    authorLower.includes('puzo') ||
    titleLower.includes('borgia')
  ) {
    return [
      {
        title: 'Sangre y belleza',
        author: 'Sarah Dunant',
        reason: 'Novela histórica fascinante centrada en Rodrigo, César y Lucrecia Borgia desde dentro del Vaticano renacentista, destacando el lado humano, político y familiar de la dinastía.',
        coverUrl: 'https://covers.openlibrary.org/b/id/12944653-L.jpg',
        coverQuery: '',
      },
      {
        title: 'Los Borgia y sus enemigos',
        author: 'Christopher Hibbert',
        reason: 'Un apasionante ensayo histórico riguroso sobre el papado de Alejandro VI, las campañas de César Borgia en la Romaña, el papel de Lucrecia y las rivalidades con los Médici, Francia y España.',
        coverUrl: 'https://covers.openlibrary.org/b/id/8624636-L.jpg',
        coverQuery: '',
      },
      {
        title: 'El príncipe',
        author: 'Nicolás Maquiavelo',
        reason: 'La obra cumbre de la filosofía política del Renacimiento, inspirada directamente en las tácticas, el liderazgo implacable y el ascenso y caída de César Borgia que conociste en la novela.',
        coverUrl: 'https://covers.openlibrary.org/b/id/14083564-L.jpg',
        coverQuery: '',
      },
    ];
  }

  // Fiódor Dostoyevsky / Noches blancas / 19th-Century Russian Literature
  if (
    authorLower.includes('dostoyevsk') ||
    authorLower.includes('dostoievsk') ||
    titleLower.includes('noches blancas')
  ) {
    return [
      {
        title: 'Crimen y castigo',
        author: 'Fiódor Dostoyevski',
        reason: 'La gran obra maestra de Dostoyevski en las calles y canales de San Petersburgo: un viaje incomparable al abismo moral, la culpa y la redención tras las obras de juventud.',
        coverUrl: '/covers/crimen-y-castigo.jpg',
        coverQuery: '',
      },
      {
        title: 'Primer amor',
        author: 'Iván Turguénev',
        reason: 'Una joya lírica de la literatura rusa del siglo XIX sobre el despertar sentimental de un adolescente en una finca veraniega, directamente hermanada en tono y sensibilidad con El pequeño héroe y Noches blancas.',
        coverUrl: '/covers/primer-amor.jpg',
        coverQuery: '',
      },
      {
        title: 'Taras Bulba',
        author: 'Nikolai Gogol',
        reason: 'Ya en tu biblioteca de literatura rusa: la fuerza telúrica y los relatos decimonónicos del maestro de Poltava que abrió el camino a Dostoyevski y Pushkin.',
        coverUrl: '/covers/taras-bulba.jpg',
        coverQuery: '',
      },
    ];
  }

  // Nikolai Gogol / Taras Bulba / Cossack Epics & Russian-Ukrainian Folklore
  if (
    authorLower.includes('gogol') ||
    authorLower.includes('gógol') ||
    titleLower.includes('taras bulba')
  ) {
    return [
      {
        title: 'La hija del capitán',
        author: 'Aleksandr Pushkin',
        reason: 'La gran novela histórica rusa sobre los levantamientos cosacos de Pugachov en la frontera imperial, repleta de honor, lealtad y aventura épica en la línea de Taras Bulba.',
        coverUrl: '/covers/la-hija-del-capitan.jpg',
        coverQuery: '',
      },
      {
        title: 'Almas muertas',
        author: 'Nikolai Gogol',
        reason: 'La obra cumbre de Nikolái Gógol. Una sátira inmortal de la Rusia profunda, donde su ironía mordaz, su retrato costumbrista y su prodigiosa galería de personajes alcanzan la perfección.',
        coverUrl: 'https://covers.openlibrary.org/b/id/13935891-L.jpg',
        coverQuery: '',
      },
      {
        title: 'Dubrovski, Los relatos de Belkin',
        author: 'Aleksandr Serguéievich Pushkin',
        reason: 'Ya presente en tu biblioteca: relatos clásicos rusos con bandoleros nobles, pasiones y crítica social en la época en que Pushkin y Gógol forjaron la literatura rusa moderna.',
        coverUrl: '/covers/dubrovski-los-relatos-de-belkin.png',
        coverQuery: '',
      },
    ];
  }

  // Lindsey Davis / La venus de cobre / Ancient Rome Detective & Everyday Life
  if (
    authorLower.includes('davis') ||
    titleLower.includes('venus de cobre') ||
    titleLower.includes('falco')
  ) {
    return [
      {
        title: 'La plata de Britania',
        author: 'Lindsey Davis',
        reason: 'La primera aventura del detective Marco Didio Falco, donde se inicia la serie explorando la corrupción imperial, las minas de plata y las intrigas políticas del siglo I d. C.',
        coverUrl: 'https://covers.openlibrary.org/b/id/13119360-L.jpg',
        coverQuery: '',
      },
      {
        title: 'Sangre romana (Roma Sub Rosa)',
        author: 'Steven Saylor',
        reason: 'Un aclamado misterio detectivesco en la Roma clásica protagonizado por Gordiano el Sabueso, con una reconstrucción histórica insuperable de los bajos fondos y el Foro romano.',
        coverUrl: 'https://covers.openlibrary.org/b/id/905543-L.jpg',
        coverQuery: '',
      },
      {
        title: 'Yo, Claudio',
        author: 'Robert Graves',
        reason: 'La cumbre indiscutible de la novela sobre la Roma imperial. Graves recrea con enorme maestría e ironía la vida cotidiana, las intrigas palaciegas y la corrupción de la dinastía Julio-Claudia.',
        coverUrl: '/covers/yo-claudio.jpg',
        coverQuery: '',
      },
    ];
  }

  // Leon Uris / Mila 18 / Warsaw Ghetto & WWII Resistance
  if (
    authorLower.includes('uris') ||
    titleLower.includes('mila 18') ||
    titleLower.includes('mila')
  ) {
    return [
      {
        title: 'Éxodo (Exodus)',
        author: 'Leon Uris',
        reason: 'La monumental obra cumbre de Leon Uris. Una epopeya histórica apasionante sobre los supervivientes del Holocausto y el nacimiento de una nación, con el mismo aliento épico y humano de Mila 18.',
        coverUrl: '/covers/exodo.jpg',
        coverQuery: '',
      },
      {
        title: 'El pianista del gueto de Varsovia',
        author: 'Władysław Szpilman',
        reason: 'El estremecedor testimonio autobiográfico de supervivencia en el corazón del gueto de Varsovia y sus ruinas. Un relato directo, desgarrador e imprescindible que complementa la vivencia histórica de Mila 18.',
        coverUrl: '/covers/el-pianista-del-gueto-de-varsovia.jpg',
        coverQuery: '',
      },
      {
        title: 'La lista de Schindler',
        author: 'Thomas Keneally',
        reason: 'Un sobrecogedor relato documental sobre la dignidad, la valentía y el rescate de vidas frente a la barbarie nazi en la Polonia ocupada durante la Segunda Guerra Mundial.',
        coverUrl: '/covers/la-lista-de-schindler.jpg',
        coverQuery: '',
      },
    ];
  }

  // John le Carré / El espía que surgió del frío / Cold War Espionage
  if (
    authorLower.includes('carre') ||
    authorLower.includes('carré') ||
    authorLower.includes('lecarre') ||
    authorLower.includes('lecarré') ||
    titleLower.includes('espia que surgio') ||
    titleLower.includes('espía que surgió')
  ) {
    return [
      {
        title: 'El topo',
        author: 'John le Carré',
        reason: 'La obra cumbre de George Smiley investigando a un topo soviético en lo más alto del servicio secreto británico. Comparte el realismo gris, la hondura psicológica y el rigor documental de El espía que surgió del frío.',
        coverUrl: '/covers/el-topo.jpg',
        coverQuery: '',
      },
      {
        title: 'El factor humano',
        author: 'Graham Greene',
        reason: 'Un retrato magistral sobre los dilemas morales, el deber y la amoralidad de las agencias de inteligencia durante la Guerra Fría, narrado por uno de los gigantes de las letras británicas.',
        coverUrl: '/covers/el-factor-humano.jpg',
        coverQuery: '',
      },
      {
        title: 'La isla de las tormentas',
        author: 'Ken Follett',
        reason: 'Una de tus lecturas de cabecera: intriga de espionaje, persecución contrarreloj y el fascinante juego psicológico entre agentes secretos.',
        coverUrl: '/covers/la-isla-de-las-tormentas.png',
        coverQuery: '',
      },
    ];
  }

  // Jack Higgins / Ha llegado el águila / WWII Commando Operations & Military Suspense
  if (
    authorLower.includes('higgins') ||
    titleLower.includes('aguila') ||
    titleLower.includes('águila')
  ) {
    return [
      {
        title: 'La isla de las tormentas',
        author: 'Ken Follett',
        reason: 'La primera obra de tu serie de lecturas de la Segunda Guerra Mundial: espías alemanes en suelo británico, tensión contrarreloj y el protagonismo de Donald Sutherland.',
        coverUrl: '/covers/la-isla-de-las-tormentas.png',
        coverQuery: '',
      },
      {
        title: 'Enigma',
        author: 'Robert Harris',
        reason: 'El apasionante thriller de criptografía, códigos secretos e inteligencia en Bletchley Park que completa la trilogía de tus lecturas bélicas.',
        coverUrl: '/covers/enigma.png',
        coverQuery: '',
      },
      {
        title: 'Los cañones de Navarone',
        author: 'Alistair MacLean',
        reason: 'La gran obra maestra de comandos especiales e infiltración tras las líneas enemigas en la Segunda Guerra Mundial, con un suspense heroico e incesante.',
        coverUrl: '/covers/los-canones-de-navarone.jpg',
        coverQuery: '',
      },
    ];
  }

  // Robert Harris / Enigma / Bletchley Park & WWII Intelligence
  if (
    authorLower.includes('harris') ||
    titleLower === 'enigma' ||
    (titleLower.includes('enigma') && (authorLower.includes('robert') || authorLower.includes('harris')))
  ) {
    return [
      {
        title: 'Ha llegado el águila',
        author: 'Jack Higgins',
        reason: 'El gran clásico de operaciones de comandos e inteligencia militar en suelo británico durante la Segunda Guerra Mundial, directamente vinculado a tu serie de lecturas.',
        coverUrl: '/covers/ha-llegado-el-aguila.png',
        coverQuery: '',
      },
      {
        title: 'Patria (Fatherland)',
        author: 'Robert Harris',
        reason: 'La cumbre del suspense y la conspiración histórica de Robert Harris. Una investigación implacable en el corazón del Tercer Reich con el mismo rigor documental y pulso tenso de Enigma.',
        coverUrl: 'https://covers.openlibrary.org/b/isbn/9788466332514-L.jpg',
        coverQuery: '',
      },
      {
        title: 'La isla de las tormentas',
        author: 'Ken Follett',
        reason: 'La célebre novela de agentes encubiertos, contraespionaje e intriga militar británica que abre tu serie de lecturas bélicas.',
        coverUrl: '/covers/la-isla-de-las-tormentas.png',
        coverQuery: '',
      },
    ];
  }

  // Ken Follett / El hombre de San Petersburgo / 1914 Pre-WWI & Anarchism Suspense
  if (
    titleLower.includes('san petersburgo') ||
    titleLower.includes('hombre de san')
  ) {
    return [
      {
        title: 'La caída de los gigantes',
        author: 'Ken Follett',
        reason: 'El monumental fresco histórico de Ken Follett sobre el estallido de la Primera Guerra Mundial en 1914, la agitación social, la lucha de las sufragistas y la diplomacia secreta entre las potencias.',
        coverUrl: 'https://covers.openlibrary.org/b/isbn/9788401337635-L.jpg',
        coverQuery: '',
      },
      {
        title: 'El agente secreto',
        author: 'Joseph Conrad',
        reason: 'La novela clásica por excelencia sobre el anarquismo, el terrorismo político y la intriga diplomática en el Londres de comienzos del siglo XX, explorando el lado oscuro de la conspiración.',
        coverUrl: 'https://covers.openlibrary.org/b/id/8239401-L.jpg',
        coverQuery: '',
      },
      {
        title: 'La isla de las tormentas',
        author: 'Ken Follett',
        reason: 'Otra de las grandes cumbres de intriga y ritmo vertiginoso de Ken Follett en tu biblioteca, con espías, suspense implacable y carreras contrarreloj.',
        coverUrl: '/covers/la-isla-de-las-tormentas.png',
        coverQuery: '',
      },
    ];
  }

  // Ken Follet / La isla de las tormentas / WWII Espionage & Suspense
  if (
    titleLower.includes('isla de las tormentas') ||
    titleLower.includes('ojo de la aguja') ||
    authorLower.includes('follet')
  ) {
    return [
      {
        title: 'El espía que surgió del frío',
        author: 'John le Carré',
        reason: 'La cumbre indiscutible de la novela de espionaje. Comparte con la obra de Follett la tensión implacable, la psicología de agentes dobles y las intrigas de alta inteligencia en plena confrontación bélica.',
        coverUrl: '/covers/el-espia-que-surgio-del-frio.png',
        coverQuery: '',
      },
      {
        title: 'Los cañones de Navarone',
        author: 'Alistair MacLean',
        reason: 'Un hito del suspense militar ambientado en la Segunda Guerra Mundial. Un grupo selecto debe infiltrarse en una fortaleza enemiga en una carrera contra el reloj cargada de adrenalina.',
        coverUrl: '/covers/los-canones-de-navarone.jpg',
        coverQuery: '',
      },
      {
        title: 'Vuelo final',
        author: 'Ken Follett',
        reason: 'Otra obra maestra de intriga bélica de Ken Follett ambientada en 1941. Relata la desesperada misión clandestina para interceptar un radar secreto de los nazis con un ritmo vertiginoso.',
        coverUrl: '/covers/vuelo-final.jpg',
        coverQuery: '',
      },
    ];
  }

  // Stephen King / La tormenta del siglo / Island Isolation & Moral Dilemma Horror
  if (
    authorLower.includes('king') ||
    titleLower.includes('tormenta del siglo')
  ) {
    return [
      {
        title: 'La niebla (The Mist)',
        author: 'Stephen King',
        reason: 'Una de las cumbres de King sobre una comunidad confinada por una tormenta inexplicable. Explora con maestría cómo el verdadero monstruo surge de la histeria colectiva y el quiebre moral de los vecinos.',
        coverUrl: 'https://covers.openlibrary.org/b/id/9330636-L.jpg',
        coverQuery: '',
      },
      {
        title: 'El terror (The Terror)',
        author: 'Dan Simmons',
        reason: 'Una expedición atrapada en el hielo polar ártico enfrentándose a una entidad sobrenatural implacable y al frío glacial. Aislamiento extremo, tensión atmosférica y lucha psicológica por la supervivencia.',
        coverUrl: '/covers/el-terror.jpg',
        coverQuery: '',
      },
      {
        title: 'Fantasmas (Ghost Story)',
        author: 'Peter Straub',
        reason: 'En un pequeño pueblo aislado bajo una implacable ventisca de nieve, un grupo de ancianos oculta un secreto oscuro del pasado que regresa para cobrar venganza. Atmósfera gélida y terror psicológico magistral.',
        coverUrl: 'https://covers.openlibrary.org/b/id/4437893-L.jpg',
        coverQuery: '',
      },
    ];
  }

  // Horror / Psychological Suspense / Faith & Exorcism (El exorcista)
  if (
    authorLower.includes('blatty') ||
    titleLower.includes('exorcista') ||
    titleLower.includes('demonio') ||
    titleLower.includes('posesión') ||
    titleLower.includes('terror')
  ) {
    return [
      {
        title: 'La semilla del diablo (Rosemary\'s Baby)',
        author: 'Ira Levin',
        reason: 'El gran hito contemporáneo del terror psicológico junto a El exorcista. Retrata con maestría la vulnerabilidad, la duda y el horror que se oculta tras la aparente normalidad cotidiana.',
        coverUrl: 'https://covers.openlibrary.org/b/id/9159026-L.jpg',
        coverQuery: '',
      },
      {
        title: 'El resplandor',
        author: 'Stephen King',
        reason: 'Un sobrecogedor estudio sobre el aislamiento, la fragilidad psicológica y las fuerzas oscuras del pasado en el hotel Overlook, combinando drama humano profundo y terror visceral.',
        coverUrl: 'https://covers.openlibrary.org/b/isbn/9788497593793-L.jpg',
        coverQuery: '',
      },
      {
        title: 'Drácula',
        author: 'Bram Stoker',
        reason: 'El duelo supremo entre el bien y el mal, la fe y la oscuridad. Una atmósfera gótica inolvidable que sentó las bases eternas del horror sobrenatural en la literatura occidental.',
        coverUrl: 'https://covers.openlibrary.org/b/id/12216503-L.jpg',
        coverQuery: '',
      },
    ];
  }

  // Dystopian / Totalitarianism / 1984 / Rebelión en la granja
  if (
    authorLower.includes('orwell') ||
    titleLower.includes('1984') ||
    titleLower.includes('rebelión') ||
    titleLower.includes('rebelion') ||
    titleLower.includes('granja')
  ) {
    return [
      {
        title: 'Un mundo feliz',
        author: 'Aldous Huxley',
        reason: `El contrapunto perfecto a la distopía orwelliana. Si Orwell advirtió contra la vigilancia violenta y la opresión estatal, Huxley anticipó la dominación a través del placer superficial, el entretenimiento vacío y el conformismo inducido.`,
        coverUrl: '/covers/un-mundo-feliz.jpg',
        coverQuery: '',
      },
      {
        title: 'Fahrenheit 451',
        author: 'Ray Bradbury',
        reason: `Una distopía clásica donde los libros están prohibidos y los bomberos se encargan de quemarlos. Comparte la resistencia por preservar el pensamiento libre y la memoria histórica frente al control ideológico.`,
        coverUrl: 'https://covers.openlibrary.org/b/id/12993656-L.jpg',
        coverQuery: '',
      },
      {
        title: 'Nosotros',
        author: 'Yevgueni Zamiatin',
        reason: `La obra pionera de la literatura distópica del siglo XX que inspiró directamente tanto a Orwell como a Huxley. Retrata con ironía y rigor poético el Gran Estado Unificado y el triunfo del colectivismo sobre el individuo.`,
        coverUrl: '/covers/nosotros.jpg',
        coverQuery: '',
      },
    ];
  }

  // Enigmas / Mysteries / Archaeology & Legends (Colección Paradigmas)
  if (
    authorLower.includes('frías') ||
    authorLower.includes('frias') ||
    titleLower.includes('paradigmas') ||
    titleLower.includes('tutankamón') ||
    titleLower.includes('tutankamon') ||
    titleLower.includes('bermudas') ||
    titleLower.includes('misterio') ||
    titleLower.includes('enigma')
  ) {
    return [
      {
        title: 'Tutankhamón. Los tesoros de la tumba',
        author: 'Zahi Hawass',
        reason: `El gran egiptólogo mundial desvela el fascinante hallazgo de Howard Carter, los tesoros de la tumba de Tutankamón y la realidad histórica tras la célebre maldición de los faraones.`,
        coverUrl: '/covers/tutankhamon-zahi-hawass.jpg',
        coverQuery: '',
      },
      {
        title: 'El triángulo de las Bermudas',
        author: 'Charles Berlitz',
        reason: `El gran clásico que documentó con mapas y testimonios las desapariciones inexplicables de barcos y aviones en esta mítica zona del océano Atlántico.`,
        coverUrl: '/covers/el-triangulo-de-las-bermudas.jpg',
        coverQuery: '',
      },
      {
        title: 'Grandes misterios de la arqueología',
        author: 'Jesús Callejo',
        reason: `Un exhaustivo y apasionante viaje por los mitos olvidados, civilizaciones perdidas, lugares sagrados y misterios arqueológicos más asombrosos del planeta.`,
        coverUrl: '/covers/grandes-misterios-arqueologia.jpg',
        coverQuery: '',
      },
    ];
  }

  // Pedro Jesús Fernández / Peón de Rey / Medieval Castilla, Camino de Santiago & Cathedrals
  if (
    authorLower.includes('pedro jesús') ||
    authorLower.includes('pedro jesus') ||
    titleLower.includes('peón de rey') ||
    titleLower.includes('peon de rey')
  ) {
    return [
      {
        title: 'El nombre de la rosa',
        author: 'Umberto Eco',
        reason: `Es probablemente la recomendación más cercana. Un fraile investiga una serie de crímenes en una abadía medieval. Mezcla misterio, filosofía, religión y suspense de forma magistral.`,
        coverUrl: '/covers/el-nombre-de-la-rosa.jpg',
        coverQuery: '',
      },
      {
        title: 'Los pilares de la Tierra',
        author: 'Ken Follett',
        reason: `Más centrada en la construcción de una catedral y en las luchas de poder de la Inglaterra medieval, pero con el mismo gusto por la recreación histórica, las conspiraciones y los personajes memorables.`,
        coverUrl: '/covers/los-pilares-de-la-tierra.jpg',
        coverQuery: '',
      },
      {
        title: 'La catedral del mar',
        author: 'Ildefonso Falcones',
        reason: `Ambientada en la Barcelona del siglo XIV. Combina aventuras, conflictos sociales, religión, justicia y una extraordinaria recreación de la vida medieval española.`,
        coverUrl: '/covers/la-catedral-del-mar.jpg',
        coverQuery: '',
      },
    ];
  }

  // Anthony Doerr / La luz que no puedes ver / WWII Empathy, Childhood & Occupied France
  if (
    authorLower.includes('doerr') ||
    titleLower.includes('luz que no puedes ver')
  ) {
    return [
      {
        title: 'El ruiseñor',
        author: 'Kristin Hannah',
        reason: `Una inolvidable historia de valentía, resistencia cotidiana y supervivencia en la Francia ocupada por los nazis durante la Segunda Guerra Mundial, con la misma intensidad humana que La luz que no puedes ver.`,
        coverUrl: '/covers/el-ruisenor.jpg',
        coverQuery: '',
      },
      {
        title: 'La ladrona de libros',
        author: 'Markus Zusak',
        reason: `Ambientada en la Alemania nazi, retrata con inmensa ternura y dolor la infancia frente a la guerra, el refugio en las palabras y la humanidad que resiste en medio de la barbarie.`,
        coverUrl: '/covers/la-ladrona-de-libros.jpg',
        coverQuery: '',
      },
      {
        title: 'Suite francesa',
        author: 'Irène Némirovsky',
        reason: `El extraordinario retrato literario de la ocupación alemana en Francia, escrito al filo de los hechos con una lucidez moral y una sensibilidad inolvidables sobre la gente común en tiempos de guerra.`,
        coverUrl: '/covers/suite-francesa.jpg',
        coverQuery: '',
      },
    ];
  }

  // Al-Ándalus / Córdoba / Jewish & Islamic Medieval World / El puente de Alcántara
  if (
    authorLower.includes('baer') ||
    titleLower.includes('alcántara') ||
    titleLower.includes('alcantara') ||
    authorLower.includes('guiladi') ||
    titleLower.includes('cipreses') ||
    titleLower.includes('córdoba') ||
    titleLower.includes('cordoba') ||
    titleLower.includes('ándalus') ||
    titleLower.includes('andalus')
  ) {
    const isAlcantara = titleLower.includes('alcántara') || titleLower.includes('alcantara') || authorLower.includes('baer');
    return [
      isAlcantara ? {
        title: 'Los cipreses de Córdoba',
        author: 'Yael Guiladi',
        reason: `Una extraordinaria saga familiar ambientada en el esplendor del Califato de Córdoba del siglo X, centrada en una estirpe de médicos y sabios judíos cercanos a la corte y el fascinante florecimiento científico andalusí.`,
        coverUrl: '/covers/los-cipreses-de-cordoba.png',
        coverQuery: '',
      } : {
        title: 'El puente de Alcántara',
        author: 'Frank Baer',
        reason: `La gran novela de las tres culturas en la España del siglo XI. Un poeta judío, un caballero cristiano y un médico andalusí cruzan sus destinos en un tapiz histórico de una riqueza y un detalle inolvidables.`,
        coverUrl: '/covers/el-puente-de-alcantara.png',
        coverQuery: '',
      },
      {
        title: 'El médico',
        author: 'Noah Gordon',
        reason: `La apasionante aventura de Rob Cole en su viaje hacia las grandes escuelas de medicina del mundo islámico medieval junto al maestro Avicena. Una lectura imprescindible sobre la vocación médica en la Edad Media.`,
        coverUrl: 'https://covers.openlibrary.org/b/id/13921776-L.jpg',
        coverQuery: '',
      },
      {
        title: 'La mano de Fátima',
        author: 'Ildefonso Falcones',
        reason: `Un fresco monumental sobre el amor, la fe y la tragedia de los moriscos en el sur de España. Recrea con maestría la lucha de un hombre atrapado entre dos mundos y dos religiones.`,
        coverUrl: 'https://covers.openlibrary.org/b/id/12339973-L.jpg',
        coverQuery: '',
      },
    ];
  }

  // 19th-Century Russian Literature / Pushkin / Classic Tales & Serfdom
  if (
    authorLower.includes('pushkin') ||
    titleLower.includes('dubrovski') ||
    titleLower.includes('belkin')
  ) {
    return [
      {
        title: 'La hija del capitán',
        author: 'Aleksandr Pushkin',
        reason: 'La cumbre de la narrativa histórica de Pushkin. Ambientada en la sangrienta rebelión campesina de Pugachov contra Catalina la Grande, combina una emocionante historia de amor, honor y lealtad con un retrato vívido de las contradicciones de la Rusia zarista.',
        coverUrl: '/covers/la-hija-del-capitan.jpg',
        coverQuery: '',
      },
      {
        title: 'Un héroe de nuestro tiempo',
        author: 'Mijaíl Lérmontov',
        reason: 'Publicada poco después de las obras de Pushkin, es la primera gran novela psicológica de las letras rusas. Su protagonista Pechorin encarna el desencanto, el orgullo y el dilema moral de la juventud aristocrática decimonónica en el Cáucaso.',
        coverUrl: '/covers/un-heroe-de-nuestro-tiempo.jpg',
        coverQuery: '',
      },
      {
        title: 'Relatos de San Petersburgo',
        author: 'Nikolái Gógol',
        reason: 'Contiene obras maestras como "El capote" y "La nariz". Heredero directo de la prosa ágil de Pushkin, Gógol retrata con humor corrosivo, compasión y fantasía la vida de los modestos funcionarios y las desigualdades de la sociedad rusa.',
        coverUrl: '/covers/relatos-de-san-petersburgo.jpg',
        coverQuery: '',
      },
    ];
  }

  // Emilio del Río / Calamares a la romana / Classical Culture & Rome
  if (
    authorLower.includes('emilio del r') ||
    titleLower.includes('calamares') ||
    titleLower.includes('latín') ||
    titleLower.includes('latin')
  ) {
    return [
      {
        title: 'Carpe Diem',
        author: 'Emilio del Río',
        reason: `Una guía amena y luminosa del propio Emilio del Río para aplicar la sabiduría práctica de los clásicos grecolatinos a los dilemas de la vida cotidiana.`,
        coverUrl: '/covers/carpe-diem.jpg',
        coverQuery: '',
      },
      {
        title: 'El infinito en un junco',
        author: 'Irene Vallejo',
        reason: `Un viaje apasionante por la historia de los libros en la Antigüedad clásica que comparte con Calamares a la romana el amor por Grecia, Roma y la divulgación viva.`,
        coverUrl: 'https://covers.openlibrary.org/b/id/9689877-L.jpg',
        coverQuery: '',
      },
      {
        title: 'SPQR: Una historia de la Antigua Roma',
        author: 'Mary Beard',
        reason: `La gran obra de divulgación histórica sobre cómo creció Roma y cómo vivían, pensaban y debatían sus ciudadanos desde la República hasta el Imperio.`,
        coverUrl: 'https://covers.openlibrary.org/b/id/7418788-L.jpg',
        coverQuery: '',
      },
    ];
  }

  // Arturo Pérez-Reverte / El caballero del jubón amarillo / Alatriste & Golden Age Capa y Espada
  if (
    authorLower.includes('pérez-reverte') ||
    authorLower.includes('perez-reverte') ||
    authorLower.includes('perez reverte') ||
    titleLower.includes('jubón amarillo') ||
    titleLower.includes('jubon amarillo') ||
    titleLower.includes('alatriste')
  ) {
    return [
      {
        title: 'El maestro de esgrima',
        author: 'Arturo Pérez-Reverte',
        reason: `Del mismo autor, ambientada en el Madrid de conspiraciones políticas, duelos de honor y secretos mortales, con la elegancia narrativa, el rigor histórico y la tensión constante de la saga de Alatriste.`,
        coverUrl: '/covers/el-maestro-de-esgrima.jpg',
        coverQuery: '',
      },
      {
        title: 'Los tres mosqueteros',
        author: 'Alexandre Dumas',
        reason: `El clásico inmortal de capa y espada del siglo XVII que inspiró a Pérez-Reverte: duelos al amanecer, lealtad entre camaradas, intrigas palaciegas y conspiraciones contra la Corona.`,
        coverUrl: '/covers/los-tres-mosqueteros.jpg',
        coverQuery: '',
      },
      {
        title: 'El conde de Montecristo',
        author: 'Alexandre Dumas',
        reason: `Una monumental historia de traición, injusticia, secretos de poder y venganza meticulosamente urdida que comparte el aliento clásico de aventura y la crítica a las élites corruptas.`,
        coverUrl: '/covers/el-conde-de-montecristo.jpg',
        coverQuery: '',
      },
    ];
  }

  // Agatha Christie / Muerte en la vicaría / Miss Marple & Classic British Mystery
  if (
    authorLower.includes('agatha') ||
    authorLower.includes('christie') ||
    titleLower.includes('vicaría') ||
    titleLower.includes('vicaria') ||
    titleLower.includes('marple')
  ) {
    return [
      {
        title: 'Un cadáver en la biblioteca',
        author: 'Agatha Christie',
        reason: `Otra inolvidable investigación de Miss Marple en un tranquilo pueblo inglés: mansiones rurales, múltiples sospechosos con secretos ocultos y el mismo encanto clásico de St. Mary Mead.`,
        coverUrl: '/covers/un-cadaver-en-la-biblioteca.jpg',
        coverQuery: '',
      },
      {
        title: 'El asesinato de Roger Ackroyd',
        author: 'Agatha Christie',
        reason: `Ambientada también en una pequeña aldea de la campiña inglesa llena de habladurías y apariencias, contiene uno de los enigmas y giros finales más célebres de toda la historia del género policiaco.`,
        coverUrl: '/covers/el-asesinato-de-roger-ackroyd.jpg',
        coverQuery: '',
      },
      {
        title: 'Asesinato en el Orient Express',
        author: 'Agatha Christie',
        reason: `La obra cumbre del misterio con múltiples sospechosos encerrados bajo un mismo techo, perfecta para seguir disfrutando de la agudeza psicológica y la elegancia narrativa de Agatha Christie.`,
        coverUrl: '/covers/asesinato-en-el-orient-express.jpg',
        coverQuery: '',
      },
    ];
  }

  // John Kennedy Toole / La conjura de los necios / Satire & Absurdist Cult Classics
  if (
    authorLower.includes('toole') ||
    titleLower.includes('conjura de los necios')
  ) {
    return [
      {
        title: 'Wilt',
        author: 'Tom Sharpe',
        reason: `Una sátira desternillante y absurda sobre la frustración cotidiana, los malentendidos disparatados y los antihéroes atrapados en una sociedad tan ridícula como implacable.`,
        coverUrl: '/covers/wilt.jpg',
        coverQuery: '',
      },
      {
        title: 'Trampa-22',
        author: 'Joseph Heller',
        reason: `Obra de culto del humor negro y el absurdo burocrático: diálogos delirantes, personajes excéntricos y una feroz crítica social que dialoga con la ironía de Toole.`,
        coverUrl: '/covers/trampa-22.jpg',
        coverQuery: '',
      },
      {
        title: 'Matadero cinco',
        author: 'Kurt Vonnegut',
        reason: `Un clásico irreverente e inclasificable que combina ironía mordaz, surrealismo y desencanto frente al absurdo del mundo moderno.`,
        coverUrl: '/covers/matadero-cinco.jpg',
        coverQuery: '',
      },
    ];
  }

  // Carlos Ruiz Zafón / El príncipe de la niebla / Gothic Mystery & Dark Bargains
  if (
    authorLower.includes('zafón') ||
    authorLower.includes('zafon') ||
    titleLower.includes('príncipe de la niebla') ||
    titleLower.includes('principe de la niebla')
  ) {
    return [
      {
        title: 'La sombra del viento',
        author: 'Carlos Ruiz Zafón',
        reason: `La obra cumbre del propio Zafón ya en clave adulta: una Barcelona gótica llena de secretos, libros malditos y misterio literario mucho más maduro e inolvidable.`,
        coverUrl: '/covers/la-sombra-del-viento.jpg',
        coverQuery: '',
      },
      {
        title: 'El océano al final del camino',
        author: 'Neil Gaiman',
        reason: `Fábula oscura y evocadora sobre la infancia, criaturas antiguas y pactos peligrosos en un entorno rural lleno de niebla y misterio, pero escrita con una hondura literaria para lectores adultos.`,
        coverUrl: '/covers/el-oceano-al-final-del-camino.jpg',
        coverQuery: '',
      },
      {
        title: 'Marina',
        author: 'Carlos Ruiz Zafón',
        reason: `Considerada por el propio autor su novela puente hacia su etapa adulta: combina la atmósfera inquietante y de suspense de El príncipe de la niebla con mayor carga emocional.`,
        coverUrl: '/covers/marina.jpg',
        coverQuery: '',
      },
    ];
  }

  // Antón Chéjov / La dama del perrito / Psychological Realism & Short Fiction
  if (
    authorLower.includes('chéjov') ||
    authorLower.includes('chejov') ||
    titleLower.includes('dama del perrito')
  ) {
    return [
      {
        title: 'Ana Karenina',
        author: 'Lev Tolstói',
        reason: `El gran monumento de la literatura rusa de finales del XIX sobre el amor prohibido, la hipocresía social y la fractura entre la vida íntima verdadera y las apariencias.`,
        coverUrl: '/covers/ana-karenina.jpg',
        coverQuery: '',
      },
      {
        title: 'De qué hablamos cuando hablamos de amor',
        author: 'Raymond Carver',
        reason: `Considerado el gran heredero contemporáneo de Chéjov: relatos breves y contenidos donde lo esencial queda sugerido bajo conversaciones aparentemente cotidianas.`,
        coverUrl: '/covers/de-que-hablamos-cuando-hablamos-de-amor.jpg',
        coverQuery: '',
      },
      {
        title: 'Primer amor',
        author: 'Iván Turguénev',
        reason: `Una joya breve de la narrativa rusa decimonónica que comparte la sutileza emocional, la melancolía y la mirada lúcida hacia el despertar del sentimiento amoroso.`,
        coverUrl: '/covers/primer-amor.jpg',
        coverQuery: '',
      },
    ];
  }

  // Anónimo / Las mil y una noches / Simbad el marino & Classic Wonder Voyages
  if (
    titleLower.includes('mil y una noches') ||
    titleLower.includes('simbad')
  ) {
    return [
      {
        title: 'La Odisea',
        author: 'Homero',
        reason: `El gran viaje marítimo de la Antigüedad: comparte con Simbad las islas prodigiosas, los naufragios, los monstruos —incluido el gigante cegado, paralelo directo del cíclope Polifemo— y el deseo constante de regresar a casa.`,
        coverUrl: '/covers/la-odisea.jpg',
        coverQuery: '',
      },
      {
        title: 'Los viajes de Gulliver',
        author: 'Jonathan Swift',
        reason: `Travesías imposibles hacia reinos extraordinarios, gigantes y seres fantásticos narradas con ingenio, humor y una mirada aguda sobre las costumbres humanas.`,
        coverUrl: '/covers/los-viajes-de-gulliver.jpg',
        coverQuery: '',
      },
      {
        title: 'Cuentos de la Alhambra',
        author: 'Washington Irving',
        reason: `Leyendas orientales y andalusíes de príncipes, tesoros ocultos y prodigios mágicos que respiran el mismo encanto narrativo de Las mil y una noches.`,
        coverUrl: '/covers/cuentos-de-la-alhambra.jpg',
        coverQuery: '',
      },
    ];
  }

  // Javier Reverte / Dios, el diablo y la aventura / Travel & Adventure Literature
  if (
    authorLower.includes('javier reverte') ||
    titleLower.includes('dios, el diablo') ||
    titleLower.includes('diablo y la aventura')
  ) {
    return [
      {
        title: 'En la Patagonia',
        author: 'Bruce Chatwin',
        reason: `Un clásico indiscutible de la literatura de viajes que mezcla exploración geográfica, historia fronteriza y encuentros inolvidables en el confín del mundo.`,
        coverUrl: 'https://covers.openlibrary.org/b/id/94640-L.jpg',
        coverQuery: '',
      },
      {
        title: 'En las antípodas',
        author: 'Bill Bryson',
        reason: `Una crónica viajera llena de ingenio, curiosidad histórica y anécdotas asombrosas recorriendo la inmensidad y los contrastes de Australia.`,
        coverUrl: 'https://covers.openlibrary.org/b/id/15101408-L.jpg',
        coverQuery: '',
      },
      {
        title: 'El corazón de las tinieblas',
        author: 'Joseph Conrad',
        reason: `La travesía literaria por antonomasia hacia lo más profundo del río Congo y de la condición humana, una influencia esencial en los grandes relatos de aventura y viaje.`,
        coverUrl: 'https://covers.openlibrary.org/b/id/12325082-L.jpg',
        coverQuery: '',
      },
    ];
  }

  // Luis Zueco / El escalón 33 / Historical Mystery & Adventure
  if (
    authorLower.includes('zueco') ||
    titleLower.includes('escalón') ||
    titleLower.includes('escalon')
  ) {
    return [
      {
        title: 'El último Catón',
        author: 'Matilde Asensi',
        reason: `Una apasionante aventura de enigmas históricos, pruebas iniciáticas y secretos ocultos entre archivos y monumentos en la misma línea de misterio que El escalón 33.`,
        coverUrl: 'https://covers.openlibrary.org/b/id/37258-L.jpg',
        coverQuery: '',
      },
      {
        title: 'El nombre de la rosa',
        author: 'Umberto Eco',
        reason: `La cumbre del misterio histórico medieval: una investigación apasionante tras los muros de una abadía repleta de enigmas, bibliotecas secretas y erudición.`,
        coverUrl: 'https://covers.openlibrary.org/b/isbn/9788408163435-L.jpg',
        coverQuery: '',
      },
      {
        title: 'La sombra del viento',
        author: 'Carlos Ruiz Zafón',
        reason: `Intriga literaria, secretos familiares y una búsqueda incansable tras la pista de un libro maldito que atrapa al lector desde la primera página.`,
        coverUrl: 'https://covers.openlibrary.org/b/id/10107644-L.jpg',
        coverQuery: '',
      },
    ];
  }

  // Classic literature / mythology (Dioses y héroes de la antigua Grecia - Robert Graves)
  if (
    titleLower.includes('mitolog') ||
    titleLower.includes('dioses') ||
    titleLower.includes('heroes') ||
    titleLower.includes('héroe') ||
    titleLower.includes('odisea') ||
    titleLower.includes('iliada') ||
    titleLower.includes('grecia') ||
    authorLower.includes('graves')
  ) {
    return [
      {
        title: 'El infinito en un junco',
        author: 'Irene Vallejo',
        reason: `Irene Vallejo narra con una prosa luminosa la historia de los libros en la Antigüedad grecorromana. Comparte con "${lastBook.title}" esa pasión por el mundo clásico y la transmisión del conocimiento a través de los siglos.`,
        coverUrl: 'https://covers.openlibrary.org/b/id/9689877-L.jpg',
        coverQuery: '',
      },
      {
        title: 'Circe',
        author: 'Madeline Miller',
        reason: `Una reescritura feminista y emocionalmente poderosa de la mitología griega. Si los dioses y héroes de "${lastBook.title}" te fascinaron, Circe te ofrecerá la misma magia desde una perspectiva completamente fresca y moderna.`,
        coverUrl: '/covers/circe.jpg',
        coverQuery: '',
      },
      {
        title: 'Pequeña historia de la mitología clásica',
        author: 'Emilio del Río',
        reason: `Un recorrido ágil y lleno de humor por los grandes mitos griegos y romanos. El estilo divulgativo de Emilio del Río conecta perfectamente con el espíritu de "${lastBook.title}" y hace que la cultura clásica resulte cercana e irresistible.`,
        coverUrl: '/covers/pequena-historia-mitologia.jpg',
        coverQuery: '',
      },
    ];
  }

  // Historical fiction / Castles / Ancient & Medieval world
  if (
    titleLower.includes('castillo') ||
    authorLower.includes('vandenberg') ||
    titleLower.includes('escarabajo') ||
    titleLower.includes('egipto') ||
    titleLower.includes('roma') ||
    titleLower.includes('clásic')
  ) {
    return [
      {
        title: 'El nombre de la rosa',
        author: 'Umberto Eco',
        reason: `Eco construye en esta novela una investigación medieval tan densa y apasionante como las tramas históricas que disfrutas. Si te cautivó "${lastBook.title}", este laberinto de misterio y erudición te atrapará desde la primera página.`,
        coverUrl: '/covers/el-nombre-de-la-rosa.jpg',
        coverQuery: '',
      },
      {
        title: 'Memorias de Adriano',
        author: 'Marguerite Yourcenar',
        reason: `Un retrato íntimo y magistral del mundo romano escrito en primera persona. La misma mirada hacia la Antigüedad que caracteriza la obra de "${lastBook.author}", pero desde una voz femenina de una lucidez extraordinaria.`,
        coverUrl: '/covers/memorias-de-adriano.jpg',
        coverQuery: '',
      },
      {
        title: 'Egipto, la gran civilización',
        author: 'Jean Vercoutter',
        reason: `Si el trasfondo histórico de "${lastBook.title}" te despertó la curiosidad por el mundo antiguo, esta obra de divulgación rigurosa y accesible te abrirá las puertas de Egipto como nunca antes lo habías visto.`,
        coverUrl: '/covers/egipto-gran-civilizacion.jpg',
        coverQuery: '',
      },
    ];
  }

  // Crime / thriller / mystery
  if (
    titleLower.includes('mentira') ||
    titleLower.includes('asistan') ||
    titleLower.includes('crimen') ||
    titleLower.includes('detective') ||
    titleLower.includes('misterio') ||
    titleLower.includes('thriller')
  ) {
    return [
      {
        title: 'La chica del tren',
        author: 'Paula Hawkins',
        reason: `Un thriller psicológico de narrativa adictiva y giros inesperados. Si "${lastBook.title}" te mantuvo en vilo, la voz rota y fascinante de su protagonista te enganchará desde el primer capítulo.`,
        coverUrl: 'https://covers.openlibrary.org/b/id/7350360-L.jpg',
        coverQuery: '',
      },
      {
        title: 'Verity',
        author: 'Colleen Hoover',
        reason: `Oscuro, perturbador y de una tensión sostenida hasta la última línea. Comparte con "${lastBook.title}" esa capacidad de poner en cuestión a todos los personajes y no soltar al lector bajo ningún concepto.`,
        coverUrl: 'https://covers.openlibrary.org/b/id/8747160-L.jpg',
        coverQuery: '',
      },
      {
        title: 'Stieg Larsson: Los hombres que no amaban a las mujeres',
        author: 'Stieg Larsson',
        reason: `Lisbeth Salander es uno de los personajes más brillantes del thriller contemporáneo. Si "${lastBook.title}" te despertó el apetito por la intriga, la trilogía Millennium es el siguiente paso obligado.`,
        coverUrl: 'https://covers.openlibrary.org/b/isbn/9788423340279-L.jpg',
        coverQuery: '',
      },
    ];
  }

  // Default: general quality literary fiction
  return [
    {
      title: 'El infinito en un junco',
      author: 'Irene Vallejo',
      reason: `Una joya de la literatura contemporánea en español que mezcla ensayo, memoria y narración histórica con una elegancia poco habitual. Si "${lastBook.title}" te dejó con ganas de más, este libro te recompensará con creces.`,
      coverUrl: 'https://covers.openlibrary.org/b/id/9689877-L.jpg',
      coverQuery: '',
    },
    {
      title: 'Las correcciones',
      author: 'Jonathan Franzen',
      reason: `Una gran novela familiar que examina la América contemporánea con una mirada tan precisa como compasiva. Perfecta para lectores exigentes que, como tú después de "${lastBook.title}", buscan algo de verdadero peso literario.`,
      coverUrl: 'https://covers.openlibrary.org/b/isbn/9788433975980-L.jpg',
      coverQuery: '',
    },
    {
      title: 'Hamnet',
      author: "Maggie O'Farrell",
      reason: `La ficción histórica llevada a su máxima expresión emocional. O'Farrell reconstruye la vida de Shakespeare desde la mirada de su familia con una prosa que deja sin aliento. Ideal como siguiente lectura tras "${lastBook.title}".`,
      coverUrl: 'https://covers.openlibrary.org/b/isbn/9788416358953-L.jpg',
      coverQuery: '',
    },
  ];
}

// ─── Recommendation Card ─────────────────────────────────────────────────────
const RecommendationCard: React.FC<{ rec: Recommendation; index: number }> = ({ rec, index }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 + index * 0.1, duration: 0.5 }}
      className="flex flex-col sm:flex-row gap-5 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all group"
    >
      {/* Cover */}
      <div className="flex-shrink-0 w-24 h-36 rounded-lg overflow-hidden shadow-lg bg-slate-800 relative border border-white/10 flex items-center justify-center">
        {!imgError && rec.coverUrl ? (
          <img
            src={rec.coverUrl}
            alt={rec.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={() => setImgError(true)}
            onLoad={(e) => {
              if (e.currentTarget.naturalWidth < 10) setImgError(true);
            }}
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#2c3e6b] to-[#1a2540] flex flex-col items-center justify-center p-2 text-center">
            <BookOpen size={24} className="text-amber-300/80 mb-2" />
            <span className="text-[11px] font-serif font-bold text-white leading-tight line-clamp-3">{rec.title}</span>
            <span className="text-[9px] text-amber-300/70 mt-1 italic">{rec.author}</span>
          </div>
        )}
      </div>

      {/* Text */}
      <div className="flex-grow min-w-0 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400/90 bg-amber-400/10 px-2 py-0.5 rounded-full inline-block mb-1">
                Afinidad temática & estilo
              </span>
              <h3 className="font-serif text-xl font-bold text-white leading-snug group-hover:text-amber-300 transition-colors">
                {rec.title}
              </h3>
              <p className="text-sm text-white/60 italic mt-0.5 font-medium">{rec.author}</p>
            </div>
            <ChevronRight
              size={20}
              className="flex-shrink-0 text-white/20 group-hover:text-amber-300 group-hover:translate-x-1 transition-all mt-1"
            />
          </div>
          <p className="text-sm text-white/80 leading-relaxed mt-3">
            {rec.reason}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────
interface ExploreProps {
  books?: Book[];
}

export default function Explore({ books = [] }: ExploreProps) {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const bookIdParam = searchParams.get('bookId');

  // Sort books with the latest read date first (defaulting to the most recent book read)
  const sortedBooks = useMemo(() => {
    return [...books].sort((a, b) => {
      const dateA = a.readDate || (a.createdAt?.toDate ? a.createdAt.toDate().toISOString() : '') || '';
      const dateB = b.readDate || (b.createdAt?.toDate ? b.createdAt.toDate().toISOString() : '') || '';
      return dateB.localeCompare(dateA);
    });
  }, [books]);

  const [selectedBookId, setSelectedBookId] = useState<string>('');

  useEffect(() => {
    if (bookIdParam && sortedBooks.some(b => b.id === bookIdParam)) {
      setSelectedBookId(bookIdParam);
    } else if (sortedBooks.length > 0 && (!selectedBookId || !sortedBooks.some(b => b.id === selectedBookId))) {
      setSelectedBookId(sortedBooks[0].id);
    }
  }, [bookIdParam, sortedBooks, selectedBookId]);

  const activeBook = sortedBooks.find(b => b.id === selectedBookId) || sortedBooks[0] || null;
  const recommendations = useMemo(
    () => (activeBook ? getRecommendations(activeBook) : []),
    [activeBook]
  );

  const handleSelectBook = (id: string) => {
    setSelectedBookId(id);
    setSearchParams({ bookId: id });
  };

  return (
    <div className="min-h-screen bg-parchment pb-20">

      {/* ── Personalized Recommendation Module ────────────────────────── */}
      {activeBook && (
        <section className="relative overflow-hidden">
          {/* Deep layered background */}
          <div className="absolute inset-0 bg-[#2C2319]" />
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `url("https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=60&w=1600")`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#2C2319]/85 via-[#2C2319]/70 to-[#2C2319]" />
          {/* Subtle gold accent line at top */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-amber-400/80 to-transparent" />

          <div className="relative max-w-7xl mx-auto px-4 py-14">
            {/* Header Badge */}
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-wrap items-center justify-between gap-4 mb-4"
            >
              <div className="flex items-center gap-2 bg-amber-400/10 border border-amber-400/30 px-4 py-1.5 rounded-full">
                <Sparkles size={14} className="text-amber-400" />
                <span className="text-amber-400 text-xs font-semibold uppercase tracking-widest">
                  Tu próxima lectura • Recomendaciones afines
                </span>
              </div>

              {/* Selector dropdown */}
              {sortedBooks.length > 1 && (
                <div className="flex items-center gap-2">
                  <label htmlFor="book-select" className="text-white/60 text-xs uppercase tracking-wider font-medium hidden sm:inline">
                    Cambiar libro:
                  </label>
                  <select
                    id="book-select"
                    value={activeBook.id}
                    onChange={(e) => handleSelectBook(e.target.value)}
                    className="bg-slate-800/90 text-amber-300 text-sm font-medium border border-amber-400/40 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-amber-400 cursor-pointer shadow-md"
                  >
                    {sortedBooks.map((b) => (
                      <option key={b.id} value={b.id} className="bg-slate-900 text-white">
                        {b.title} — {b.author}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="text-4xl md:text-5xl font-serif text-white mb-2 leading-tight"
            >
              Recomendaciones para ti
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-white/60 text-sm md:text-base mb-6 max-w-3xl"
            >
              Libros afines por atmósfera, dilema moral y género basados en:&nbsp;
              <span className="text-amber-300 font-semibold">{activeBook.title}</span>
              &nbsp;de&nbsp;
              <span className="text-white/90 font-medium">{activeBook.author}</span>.
            </motion.p>

            {/* Book switcher pill tabs */}
            {sortedBooks.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
                <span className="text-white/40 text-xs uppercase tracking-wider font-semibold whitespace-nowrap mr-1">
                  Tus lecturas:
                </span>
                {sortedBooks.map((b) => {
                  const isSelected = b.id === activeBook.id;
                  return (
                    <button
                      key={b.id}
                      onClick={() => handleSelectBook(b.id)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border ${
                        isSelected
                          ? 'bg-amber-400 text-slate-950 font-bold border-amber-400 shadow-md shadow-amber-400/20'
                          : 'bg-white/5 text-white/70 hover:text-white hover:bg-white/10 border-white/10'
                      }`}
                    >
                      {b.title}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Last Book + Recommendations layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

              {/* Spotlight on selected book */}
              <motion.div
                key={activeBook.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="lg:col-span-4 flex flex-col items-center lg:items-start bg-white/5 border border-white/10 p-6 rounded-2xl"
              >
                <div className="relative w-44 max-w-[200px]">
                  {/* Glow behind cover */}
                  <div className="absolute -inset-4 bg-amber-400/10 blur-2xl rounded-full" />
                  <div className="relative rounded-xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.6)] border border-white/20">
                    <img
                      src={activeBook.coverUrl}
                      alt={activeBook.title}
                      className="w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <div className="mt-5 text-center lg:text-left w-full">
                  <span className="text-[10px] uppercase tracking-widest text-amber-400/90 font-semibold bg-amber-400/10 px-2.5 py-1 rounded-full inline-block">
                    Lectura de referencia
                  </span>
                  <p className="text-white font-serif text-xl font-bold leading-snug mt-3">{activeBook.title}</p>
                  <p className="text-white/60 text-sm italic">{activeBook.author}</p>
                  {/* Stars */}
                  <div className="flex gap-1 mt-2.5 justify-center lg:justify-start">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={15}
                        className={i < activeBook.rating ? 'fill-amber-400 text-amber-400' : 'text-white/20'}
                      />
                    ))}
                  </div>
                  {activeBook.readDate && (
                    <p className="text-white/40 text-xs mt-2">
                      Leído: {activeBook.readDate}
                    </p>
                  )}
                  {activeBook.summary && (
                    <p className="text-white/70 text-xs leading-relaxed mt-3 border-t border-white/10 pt-3 line-clamp-4">
                      {activeBook.summary}
                    </p>
                  )}
                </div>
              </motion.div>

              {/* Recommendation cards */}
              <div className="lg:col-span-8 space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-serif font-bold text-white flex items-center gap-2">
                    <Sparkles size={16} className="text-amber-400" />
                    3 Títulos seleccionados especialmente para ti
                  </h3>
                  <span className="text-xs text-white/50">
                    {recommendations.length} sugerencias
                  </span>
                </div>

                <div className="space-y-4">
                  {recommendations.map((rec, i) => (
                    <RecommendationCard key={rec.title + i} rec={rec} index={i} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom fade into parchment */}
          <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-b from-transparent to-parchment" />
        </section>
      )}

      {/* ── All Read Books Selection Grid ─────────────────────────────── */}
      {sortedBooks.length > 1 && (
        <main className="max-w-7xl mx-auto px-4 mt-12">
          <div className="border-b border-slate-200 pb-4 mb-8">
            <h2 className="text-2xl font-serif font-bold text-slate-800 flex items-center gap-2">
              <BookMarked size={22} className="text-library-blue" />
              Explorar recomendaciones por cada libro leído
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Selecciona cualquiera de tus libros leídos para descubrir 3 obras afines seleccionadas por temática, atmósfera y estilo:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {sortedBooks.map((b) => {
              const isCurrent = b.id === activeBook?.id;
              return (
                <div
                  key={b.id}
                  onClick={() => {
                    handleSelectBook(b.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                    isCurrent
                      ? 'bg-amber-50 border-amber-300 ring-2 ring-amber-400/40 shadow-md'
                      : 'bg-white hover:bg-slate-50 border-slate-200 hover:border-library-blue/30 hover:shadow-md'
                  }`}
                >
                  <div className="flex gap-3">
                    <div className="w-14 h-20 flex-shrink-0 rounded overflow-hidden shadow-sm border border-slate-200 bg-slate-100">
                      <img src={b.coverUrl} alt={b.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-serif font-bold text-slate-800 text-sm line-clamp-2 leading-snug">
                        {b.title}
                      </h3>
                      <p className="text-xs text-slate-500 italic mt-0.5">{b.author}</p>
                      <div className="flex gap-0.5 mt-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={10}
                            className={i < b.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className={isCurrent ? 'font-bold text-amber-700' : 'text-library-blue font-medium'}>
                      {isCurrent ? '● Recomendaciones activas' : 'Ver recomendaciones'}
                    </span>
                    <ArrowRight size={13} className={isCurrent ? 'text-amber-700' : 'text-library-blue'} />
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      )}
    </div>
  );
}