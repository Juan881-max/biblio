import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Book as BookIcon, LogIn, LogOut, User } from 'lucide-react';
import { signInWithPopup, signOut, onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { collection, addDoc, updateDoc, doc, onSnapshot, query, orderBy, Timestamp } from 'firebase/firestore';
import Home from './pages/Home';
import BookDetail from './pages/BookDetail';
import Authors from './pages/Authors';
import Explore from './pages/Explore';
import { Book } from './types';
import { auth, googleProvider, db } from './firebase';

const SEEDED_BOOKS: Book[] = [
  {
    id: '1984-george-orwell',
    title: '1984',
    author: 'George Orwell',
    coverUrl: '/covers/1984.png',
    readDate: '2026-06-01',
    summary: '1984 (1949) narra la vida de Winston Smith, un funcionario de Londres, en Oceanía, un Estado totalitario dominado por el Gran Hermano, que vigila a todos mediante telepantallas y reescribe el pasado a su conveniencia. Winston empieza a dudar del sistema y trata de recuperar la verdad y la libertad individual frente a un poder que controla hasta el pensamiento. Es una advertencia sobre el totalitarismo, la manipulación de la información y la vigilancia masiva.',
    review: `La he leido en vacaciones y creo que tengo que volver a leerla, con lapiz y subrayando algunas cosas. Me parece un libro fantastico, aunque muy duro.

Realmente es un grito contra los totalitarismos en general, muy interesante ya que hoy dia, parece que la derecha y la ultraderecha cada vez tienen mas poder. Al gunos jovenes incluso claman por la vuelta de un lider fuerte o un dictador.

¿Que habria escrito Orwell hoy vieno el control que ejercen sobre nosotros las redes sociales, con su forma especial de ver la verdad, o por mejor decir de mentir descaradamente?.

Me parece que la inclusion en la novela de esa jerga, con esas extrañas palabras, ese extraño lenguage destinado sin duda a recortar la libertad y hacerlos todavia mas parecidos a maquinas que a personas, es extraordinario.

La idea de que la guerra es un negocio, que juegan con nuestras ideas basicas de patriotismo, el uso de millones de dolares para tirarlos caundo se podrian arreglar tantas cosas en el mundo, parece orweliano.

En fin tengo que volver a leerla, 1984 es una obra maravillosa.

Es de esos libros que cambian según el momento vital en que los lees. La primera lectura es la historia, el impacto emocional. La segunda es cuando empiezas a ver la arquitectura, cómo cada detalle estaba colocado con una precisión casi cruel.

Orwell entendió algo que los lingüistas tardarían décadas en formalizar: el lenguaje no solo describe la realidad, la construye. Si no tienes palabras para expresar un concepto, ese concepto se vuelve prácticamente impensable.

Hoy lo vemos de otra manera: no nos quitan palabras, nos las saturan. "Fake news", "posverdad", "hecho alternativo"... términos que no aclaran sino que enturbian, que hacen que todo parezca relativo y que nada pueda afirmarse con certeza. Es Neolengua invertida, pero con el mismo efecto.

Creo que le habría fascinado y aterrado a partes iguales el hecho de que el Gran Hermano ya no necesita vigilarte: te vigilas tú solo y encima lo publicas. El Ministerio del Amor no necesita arrancarte la verdad, porque tú mismo la entregas voluntariamente a cambio de likes.

Las redes sociales han conseguido algo que Orwell no imaginó del todo: que la vigilancia sea deseable. Que la gente compita por ser más visible, más expuesta.

Es uno de los fenómenos más inquietantes del momento. Orwell lo explicaría así: cuando el sistema democrático lleva décadas prometiendo cosas que no cumple, cuando la complejidad del mundo real no cabe en un tuit, la figura del hombre fuerte y simple se vuelve emocionalmente atractiva. No es estupidez, es agotamiento.

En la novela los tres superestados se necesitan mutuamente para mantener el sistema. La guerra no pretende ganarse, pretende perpetuarse. Hoy el complejo militar-industrial funciona con una lógica parecida, aunque más sofisticada y menos confesable.`,
    rating: 5,
    userId: 'bibliotheca',
    createdAt: Timestamp.fromDate(new Date('2026-06-01T12:00:00Z'))
  },
  {
    id: 'el-escalon-33-luis-zueco',
    title: 'El escalón 33',
    author: 'Luis Zueco',
    coverUrl: '/covers/el-escalon-33.png',
    readDate: '2026-05-10',
    summary: 'El escalón 33 de Luis Zueco es una novela de aventuras e intriga ambientada en el mundo de los castillos medievales. Dos jóvenes aventureros viajan de castillo en castillo tras unos enigmas ocultos en sus muros y en las marcas de los canteros. Combina acción y acertijos con divulgación histórica, en la línea de El código Da Vinci.',
    review: `Si quieres un libro que aporte infornacion sobre castillos, este es el libro.

Este es un libro de aventuras que narra como una joven que trabaja en el Archivo Nacional descubre un antiguo manuscrito por accidente. 
Ese manuscrito codiciado por un extraño personaje da las claves para hallar algo de inmenso valor, y esto hara que nuestros protagonistas hagan un increible viaje de castillo en castillo por toda España buscando huellas de cantero y diferentes simbolos.

Como el autor es historiador, se ve que domina el tema de los castillos, nos lleva de la mano a conocer fantasticos castillos, nos habla de sus constructores, de las marcas de canteros, de ordenes religiosas.

Sin ser algo maravilloso, se hace entretenido. El autor es aragones y nos lleva de lamano por Zaragoza, por el Tubo, por la plaza del Pilar, por Huesca, por Aguero y Riglos, para terminar en el Castillo de Mora de Rubielos(un lugar para visitar).

No es literatura desde luego y parece que los siguientes son algo mejores, pero si tegunstan los castillos, hay que leerlo.`,
    rating: 3,
    userId: 'bibliotheca',
    createdAt: Timestamp.fromDate(new Date('2026-05-10T12:00:00Z'))
  },
  {
    id: 'los-cipreses-de-cordoba-yael-guiladi',
    title: 'Los cipreses de Córdoba',
    author: 'Yael Guiladi',
    coverUrl: '/covers/los-cipreses-de-cordoba.png',
    readDate: '2026-10-01',
    summary: 'Se habla de la historia de tres generaciones judías en la Córdoba del siglo X. Familia dotada de gran inteligencia y que ejerció la medicina, estando así cerca de la corte, con sus lujos y también sus intrigas.',
    review: `Libro histórico de la colección Planeta DeAgostini, ya tengo varios de la misma colección.

Estoy leyéndolo todavía, por el momento bastante interesante.
El libro situado históricamente en el Siglo X transcurre casi en su totalidad en Córdoba (España) y nos habla de toda una saga familiar de un médico y confidente judío en la corte del califa de Córdoba.

Terminado el libro. Al final se me ha hecho bola. Largo.

En el libro se habla de una saga familiar, tres generaciones de judíos, de sus vidas, de sus familias, de sus éxitos y sus fracasos. Familia de médicos muy cercanos al poder, al califato de Córdoba. Compleja situación para unos judíos ya que suscitaban envidias y rencores. Personas inteligentes que daban un gran valor a la familia y al estudio, una ambición desmedida por aprender y servir a los demás, curar.

Cabe destacar la impresión que se da de lo adelantada que estaba la vida en esa zona musulmana (Córdoba) en relación con la España cristiana. Allí resurgían las artes, la construcción de palacios alcanzaba niveles maravillosos, en el campo de la medicina también estaban mucho más adelantados que los cristianos. En fin, una rica cultura musulmana que recuerda los maravillosos relatos de Las mil y una noches.

Los judíos no eran tratados como iguales ('dhimmis' o gente del Libro), tenían que pagar un impuesto especial y vivían bajo restricciones.

No ha sido un libro con el nivel de detalle de otros de esta colección, como El puente de Alcántara, por ejemplo.`,
    rating: 3,
    userId: 'bibliotheca',
    createdAt: Timestamp.fromDate(new Date('2026-10-01T12:00:00Z'))
  },
  {
    id: 'paradigmas-1-gustavo-frias',
    title: 'Paradigmas 1',
    author: 'Gustavo Frías',
    coverUrl: '/covers/paradigmas-1.png',
    readDate: '2026-10-25',
    summary: 'En esta colección de libros vemos misterios a lo largo y ancho del planeta. Con pruebas y datos reales.',
    review: `Libro de la Colección Paradigmas. Este es el número 1 y contiene 4 historias:

Tutankamón:
Nos habla de la posible maldición de la tumba, historia que ha creado no pocas películas y libros.

La Telesita:
Habla de una joven del norte argentino, ¿hechicera o santa?. Todavía hoy en día se le hacen ofrendas en busca de curación o "por mal de amores". Interesante la invocación que se le hace con el baile y alcohol, recuerda a otras invocaciones haitianas.

Triángulo de las Bermudas:
Nos da información sobre dónde está el Triángulo de las Bermudas y las inexplicables desapariciones que allí han tenido lugar.

Los Gigantes:
Gigantes que en otras épocas han habitado la tierra, lectura más que interesante.

Este libro documental trata estos 4 temas, es un volumen corto y no se profundiza mucho, pero sí resulta muy interesante. Aporta comentarios, leyendas y datos reales, así que resulta una grata lectura. Recuerdo haber comprado otro volumen de la misma colección cuando era mucho más joven, y siempre me parecieron muy interesantes todas estas historias.`,
    rating: 3,
    userId: 'bibliotheca',
    createdAt: Timestamp.fromDate(new Date('2026-10-25T12:00:00Z'))
  },
  {
    id: 'el-exorcista-william-peter-blatty',
    title: 'El exorcista',
    author: 'William Peter Blatty',
    coverUrl: '/covers/el-exorcista.png',
    readDate: '2026-08-02',
    summary: '‘El exorcista’ es una novela escrita en 1971 que relata la posesión demoníaca de Reagan MacNeil, una niña de 12 años que es hija de una famosa actriz. Reagan contrae una repentina y extraña enfermedad y, tras varios tratamientos médicos infructuosos, su madre decide recurrir a un sacerdote para que la ayude.',
    review: `Hoy Domingo 2 de Agosto comienzo a leer el exorcista. Lo tengo en la estanteria desde hace mucho, y al empezarlo a leer me parece fantastico, a pesar de haber visto la pelicula varias veces.

Libro terminado el 6 de Agosto. Con el sol radiante queriendo entrar por la ventana, el calor que todo lo inunda, parece que el libro sea algo extraño entanto alli era el frio y la lluvia los que dominaban el ambiente.

Este es uno de los libros que se debe leer, un libro que te hace pensar en muchas cosas importantes de la vida como: el remordimiento, Dios, el demonio, la culpa, la entrega, la fe, el trabajo ... son muchas cosas.

En si el libro habla de una niña inocente aquejada de una terrible enfermedad con la que los medicos no tienen cura, finalmente parece que un demonio o demonios han entrado en ella y dos sacerdotes tratan de exorcizarla, finalmente y con un inesperado final la niña sobrevive, y eso parece ser lo mas importante, el bien ha triunfado sobre el mal.

Buscando informacion sobre exorcismos, parece que en el Vaticano, hay decenas sino centenares de sacerdotes que son exorcistas ¿Quien lo hubiera creido?`,
    rating: 5,
    userId: 'bibliotheca',
    createdAt: Timestamp.fromDate(new Date('2026-08-02T12:00:00Z'))
  },
  {
    id: 'rebelion-en-la-granja-george-orwell',
    title: 'Rebelión en la granja',
    author: 'George Orwell',
    coverUrl: '/covers/rebelion-en-la-granja.png',
    readDate: '2026-06-15',
    summary: 'Un grupo de animales de una granja expulsa a los humanos tiranos y crean un sistema de gobierno propio que acaba convirtiéndose en otra tiranía brutal.',
    review: `Tras leer '1984' en Vacaciones decido comprar 'Rebelion en la granja' por el mismo autor.

Si '1984' ha sido un gran libro, un libro que no te deja indiferente y te hace pensar, 'Rebelion en la granja' es mas de lo mismo.

Critica absoluta a los totalitarismos. Critica feroz al sistema comunista de la URSS.
En el libro se muestra que aunque las ideas son buenas, la idea de igualdad, la idea de 'rememos todos hacia el mismo sentido y todos saldremos beneficiados' no funciona, el hombre (en este caso los cerdos), tras luchar contra la clase superior, tras intentar abolir las clases, se convierten ellos mismos en la clase superior. Todo esto ha pasado, esta pasndo y pasara mientras el hombre sea hombre.

Tras leer 2 libros de este magnifico autor me queda ese poso de ver como en la decada de los 40 se aprecia un hombre valiente que escribe claramente contra los abusos del totalitarismo, el era de izquierdas, pero veia claramente que la direccion que estaba tomando la politica en la URSS no era lo que debia ser. Se habia creado una nueva clase social, y la manipulacion de la informacion, las mentiras, la coaccion, corrompian todo un sistema.

El fue quien escribio: "todos los animales son iguales pero unos son las iguales que otros". En fin un libro imprescindible, que muchos hoy en dia deberian leer, todos aquellos que optan por posiciones extremas como solucion a los problemas actuales, lo mismo da derecha que izquierda, al final no funciona, el hombre en si mismo hace que nada de esto pueda funcionar.

Los mismos que intentan corregir la corrupcion se convierten en corruptos.`,
    rating: 5,
    userId: 'bibliotheca',
    createdAt: Timestamp.fromDate(new Date('2026-06-15T12:00:00Z'))
  },
  {
    id: 'dubrovski-los-relatos-de-belkin-aleksandr-pushkin',
    title: 'Dubrovski, Los relatos de Belkin',
    author: 'Aleksandr Serguéievich Pushkin',
    coverUrl: '/covers/dubrovski-los-relatos-de-belkin.png',
    readDate: '2026-11-03',
    summary: 'Serie de relatos cortos de este gran poeta ruso, donde amores y desamores nos trasladan a la Rusia de principios del siglo XIX.',
    review: `Aleksandr Serguéievich Pushkin, nacido en 1799, y fallecido en 1837. Posiblemente el mas grande poeta ruso.

El libro que nos ocupa *Dubrovski, Los relatos de Belkin* es un compendio de relatos, el primero un relato mas largo y luego unos cuantos relatos mas bien cortos.

Se habla en ellos de amores y desamores, y de la nobleza rusa que en aquellos tiempos todavia tenia como siervos a sus trabajadores, como en la edad media, parece que poco a poco, esto va cambiando, se empieza a notar algo asi en la mentalidad de la gente, despues de la guerra contra Napoleon y todo lo que soldados y oficiales ven en la guerra. Observan como en otros paises el nivel de vida es mucho mejor entre la poblacion rural, las cosas iran cambiando.

El libro en si traducido por Jose Lain Entralgo (Turolense), exiliado en la Union Sovietica tras la Guerra Civil, es una serie de historias curiosas, de lectura mas bien sencilla donde amores y desamores ocupan un lugar esencial. Decir tambien que algunos terminos, palabras se hacen dificiles de comprender, pero es una lectura agradable.`,
    rating: 4,
    userId: 'bibliotheca',
    createdAt: Timestamp.fromDate(new Date('2026-11-03T12:00:00Z'))
  },
  {
    id: 'la-tormenta-del-siglo-stephen-king',
    title: 'La tormenta del siglo',
    author: 'Stephen King',
    coverUrl: '/covers/la-tormenta-del-siglo.png',
    readDate: '2026-11-04',
    summary: "Una pequeña isla pesquera en el estado de Maine donde llega una gran tormenta de nieve. La isla queda aislada, nunca mejor dicho, pero lo peor no es eso, un asesino o mago o diablo, no sabemos lo que es comenza a causar estragos en el pueblo, y dice que no se ira hasta que consiga lo que quiere. Lo que quiere es un niño al que enseñara todo lo que sabe pues el va a morir. Tras una votacion los habitantes de la isla acceden a su peticion, hacen un sorteo y la bola negra le toca al protagonista y su mujer, se llevara a su hijo. Se lo lleva .. y como los isleños 'saben guardar un secreto' nadie en el exterior sabra lo sucedido.",
    review: `No es una novela en si, es un guion para una miniserie para la television, esto hace que el relato sea totalmente diferente.
Estoy a mitad de libro, y la atmosfera es es inquietante, fria, terrible ... King sabe crear una atmosfera especial, por algo es uno de los escritores de terror mas leido del mundo.
La idea de una isla aislada en medio de una terrible tormenta es escelente, y el le saca todo su jugo. Juega con la psicologia de los personajes, con sus debilidades y fortalezas, con sus 'pecados'.
El mal con mayusculas esta presente en todo momento, realmente estremece. Estoy deseando terminarla.
Novela/guion terminado. 
Una pequeña isla pesquera en el estado de Maine donde llega una gran tormenta de nieve. La isla queda aislada, nunca mejor dicho, pero lo peor no es eso, un asesino o mago o diablo, no sabemos lo que es comenza a causar estragos en el pueblo, y dice que no se ira hasta que consiga lo que quiere. Lo que quiere es un niño al que enseñara todo lo que sabe pues el va a morir. Tras una votacion los habitantes de la isla acceden a su peticion, hacen un sorteo y la bola negra le toca al protagonista y su mujer, se llevara a su hijo. Se lo lleva .. y como los isleños 'saben guardar un secreto' nadie en el exterior sabra lo sucedido.
Terrorifico guion del cual salio una miniserie para television, Stephen King en estado puro. Te deja sin aliento, no puedes parar de leer.`,
    rating: 5,
    userId: 'bibliotheca',
    createdAt: Timestamp.fromDate(new Date('2026-11-04T12:00:00Z'))
  },
  {
    id: 'dioses-y-heroes-de-la-antigua-grecia-robert-graves',
    title: 'Dioses y héroes de la antigua Grecia',
    author: 'Robert Graves',
    coverUrl: 'https://images-eu.ssl-images-amazon.com/images/I/61QVgO4aXWL._AC_UL232_SR232,232_.jpg',
    readDate: '2025-10-19',
    summary: 'Este libro se adentra en la Mitologia Griega',
    review: `Con un interesante prologo de Ramon Irigoyen, este pequeño libro se adentra en la Mitologia Griega, nos cuenta historias sucedidas a Dioses y Diosas, heroes y hombres.
Una delicia.`,
    rating: 4,
    userId: 'gaudiosomarcojuan@gmail.com',
    createdAt: Timestamp.fromDate(new Date('2025-10-19T12:00:00Z'))
  },
  {
    id: 'la-isla-de-las-tormentas-ken-follet',
    title: 'La isla de las tormentas',
    author: 'Ken Follett',
    coverUrl: '/covers/la-isla-de-las-tormentas.png',
    readDate: '2026-07-13',
    summary: 'Un espía alemán, uno de los mejores agentes de Hitler, descubre una información crucial que podría cambiar el rumbo de la guerra. Perseguido por los servicios secretos británicos, intenta regresar a Alemania para comunicar su hallazgo. Su huida lo lleva a una remota isla escocesa, donde conoce a una mujer cuya vida también está marcada por la guerra. A partir de ese momento comienza una intensa carrera contrarreloj llena de suspense, espionaje y peligro.',
    review: `Libro de espionaje ambientado en Inglaterra. Un espia especialmente habilidoso envia informacion a Alemania.

¿Que decir de Ken Follet? He leido varios libros  suyos, uno de los autores mas leidos del mundo, con obras de espionaje con un ritmo trepidante.

No te puedes separar del libro, uno de esos libros que te atrapa. La historia fantastica, los personajes creibles, y a mi me gusta mucho la descripcion y la integracion en esa Inglaterra de los 70/80.

Este es uno de esos libros que inducen a leer mas sobre el mismo autor.

Lo he terminado hoy, y me ha encantado, de hecho quiero ver la pelicula basada en este libro:
'El ojo de la aguja' del año 1981 y el director es Richard Marquand. Actor principal el magnifico Donald Sutherland.

Me gusta la trama, la ambientacion, la idea de esa isla desolada barrida por las tormentas. En fin, un gran libro, que sin ser literatura te hace pasar un rato muy bueno.`,
    rating: 3,
    userId: 'gaudiosomarcojuan@gmail.com',
    createdAt: Timestamp.fromDate(new Date('2026-07-13T12:00:00Z'))
  },
  {
    id: 'el-puente-de-alcantara-frank-baer',
    title: 'El puente de Alcántara',
    author: 'Frank Baer',
    coverUrl: '/covers/el-puente-de-alcantara.png',
    readDate: '2026-04-19',
    summary: 'Novela histórica ambientada en la España medieval de los siglos XI y XII. Narra la vida de un médico musulmán de gran talento que se ve obligado a afrontar los profundos cambios políticos, religiosos y culturales de una época marcada por la convivencia y el enfrentamiento entre musulmanes, cristianos y judíos. A través de viajes, intrigas y conflictos personales, la obra muestra el choque de civilizaciones y la lucha por el conocimiento y la supervivencia. Es una novela épica, rica en detalles históricos y con una gran reconstrucción de la Península Ibérica medieval.',
    review: `He comenzado a leer este libro, que por el momento me tiene atrapado. Lo debí de leer hace muchos años, lo tenia en la Libreria y ahi estaba, pero la verdad es que no recuerdo nada, al menos por el momento.

Argumento, hasta ahora (que solo llevo 100 paginas); son tres historias separadas, todo en el entorno del año 1064 en España, esa España musulmana por aquellos tiempos. Historia de musulmanes, de judios y de cristianos.

Nos da mucha informacion, sobre la riqueza de ciudades como Murcia, Sevilla, Cordoba, de usos y costumbres de las tres culturas. Nos habla de medicina, que interesante, de escribientes y poesia, de gente quese ganaba la vida asi, de jugadores de ajedrez, de hermosas mujeres ocultas en el haren, de cristianos y castillos, de caballos y señores, de siervos y condes ... muy entretenido y ademas muy detallista, parece que el autor sabe mucho del tema y transmite bien.

===============

El argumento nos habla de tres personajes distintos de las tres comunidades religiosas y culturales que habia en la España (si podemos llamarla España) del siglo XI, concretamente en el año 1064 que es en el que se basa la gran parte de la novela.

¿Que me llama la atencion?

Bien, son muchas cosas:

- En primer lugar me parece maravilloso como el autor describe la suntuosidad, el lujo y el refinamiento de la comunidad arabe a traves del Poeta, osea del protagonista de la parte arabe. Me parece terrible las luchas por el poder, que habia en las familias principales. Tambien es muy curioso el tema del haren y como las mujeres, confinadas y ocultadas, tenian en ocasiones la forma de burlar la vigilancia y bueno dar lugar a leyendas, historias, en fin la vida en aquellos tiempos.
- Por la parte de Lope, el joven escudero cristiano, es curioso y a la vez duro, ver las condiciones en las que vivia la gente 'cristiana' en aquellos tiempos. Los castillos y los señores, que diferencias con la gente del pueblo, y que decir del clero, que como siempre medraba a costa de los pobres ignorantes, siempre la religion ha supuesto un problema para los pobres y una forma maravillosa de ganarse la vida para unos pocos.
- El medico judio, un sabio. Ahora estoy en la parte donde van a atacar la ciudad de Barbastro. Que mavavilla ver a esos sabios de la antiguedad, tan reales, tan inteligentes, tanto mas cuanto mas ignorante era el populacho.

Una epoca cruel, donde solo unos pocos vivian bien, con grandes diferencias entre el mundo musulman en España y el Cristiano. Por una parte, la educacion, las buenas formas, la sensibilidad y la belleza . Po otra parte, ese mundo cristiano mas salvaje y violento, con el terror que creo que se tenia a obispos y demas jerarquia de la iglesia.

Se convivia pese a todo en este pais hace 1000 años, las tres religiones convivian, quiza ahora 1000 años despues es igual de dificil o mas, la religion sige siendo un escollo, un gran problema, no te parece? Seria maravilloso poder ver una de esas ciudades musulmanas, imagina caminar por las calles de Cordoba o de Sevilla en el siglo XI.

Imagina escuchar a uno de esos sabios judios hablar de medicina o de religion, de sus costumbres ...

Termino la primera parte del libro y me ha parecido fantastico. Para terminar, y como colofon esta el asedio y conquista por parte de normandos, francos y el Rey de Aragon del Castillo de Barbastro.

Aqui el autor lo describe con toda su crudeza, parecen los atacantes unos salvajes sedientos de riquezas, de oro y esclavos. Gente del norte que queria eliminar y asesinar a los musulmanes, que de alguna forma en aquellos entonces representaban la civilizacion, el refinamiento, el desarrollo de la medicina, en fin, eran los 'civilizados' y el invasor el salvaje, los asesinos, gentes sin principios ... da que pensar esto.

 1. *El choque cultural: Cruzados vs. Peninsulares*

Lo que describe el libro es históricamente exacto. Barbastro no fue una batalla más; se considera la **"primera cruzada"** (antes incluso de la de Jerusalén).

- **Los "Ultramontanos":** Los caballeros que bajaron de Francia y Normandía traían una mentalidad de "Guerra Santa" mucho más radical. Para ellos, el musulmán era un enemigo que debía ser exterminado o esclavizado.
    
- **Los Cristianos locales:** Los reyes de Aragón o Castilla, aunque guerreaban contra los musulmanes, estaban acostumbrados a convivir, comerciar y hasta aliarse con ellos. La crueldad extrema que mencionas vino, en gran medida, impulsada por esos caballeros extranjeros que no entendían la compleja realidad peninsular.
    

2. *¿Era el Sur más civilizado?*

En el siglo XI, la respuesta corta es **sí**, en términos de desarrollo urbano, ciencia y refinamiento.

- **Al-Ándalus (el Sur):** Era el heredero del esplendor del Califato. Tenían bibliotecas, sistemas de alcantarillado, una medicina avanzadísima y una economía basada en el comercio de seda y especias. La vida era, como dices, mucho más "cómoda".
    
- **Los Reinos Cristianos (el Norte):** Eran sociedades más rurales, guerreras y austeras. Su economía era de subsistencia y su estructura social estaba volcada casi exclusivamente hacia la guerra.
    
 3. *El mito de la tolerancia absoluta*

Es tentador ver a los musulmanes como los "buenos" y a los cristianos como los "malos", pero la historia es de un **gris oscuro**:

- **La convivencia:** Existía, pero era una "jerarquía". Cristianos y judíos en territorio musulmán (mozárabes y sefardíes) podían practicar su religión, pero pagando impuestos especiales y con derechos limitados.
    
- **La crueldad:** No era exclusiva del Norte. Cuando los Almorávides y Almohades (extremistas del norte de África) cruzaron el estrecho poco después de estos eventos, aplicaron una violencia y un fanatismo que horrorizó incluso a los propios musulmanes de la península.
Lo que hace grande a _El Puente de Alcántara_ es que no nos presenta caballeros de armadura brillante y valores puros, sino hombres de su tiempo: codiciosos, sucios y capaces de una crueldad que hoy nos parece impensable.

Esa caída desde la "vida cómoda" a la esclavitud que mencionas es el gran drama de la España del siglo XI: el fin de un modelo de convivencia y el inicio de una era de fanatismo religioso en ambos bandos.`,
    rating: 5,
    userId: 'gaudiosomarcojuan@gmail.com',
    createdAt: Timestamp.fromDate(new Date('2026-04-19T12:00:00Z'))
  },
  {
    id: 'enigma-robert-harris',
    title: 'Enigma',
    author: 'Robert Harris',
    coverUrl: '/covers/enigma.png',
    readDate: '2026-08-01',
    summary: 'Enigma es un thriller histórico ambientado en 1943, en pleno desarrollo de la Segunda Guerra Mundial. La trama sigue a un joven criptógrafo británico que trabaja en Bletchley Park, el centro secreto donde los aliados intentan descifrar los mensajes codificados por la máquina alemana Enigma. Cuando se produce una crisis que amenaza una operación crucial y desaparece una compañera de trabajo, se ve envuelto en una combinación de espionaje, misterio y secretos de guerra. La novela destaca por su gran rigor histórico y por mostrar la importancia de la inteligencia y la criptografía en el conflicto.',
    review: `Ha llegado el libro con mucho retraso, de hecho he ido a correos a Cariñena para ver si esta alli, no estaba, dos dias despues ha llegado a casa.

Estoy en las calidas, muy calidas vacaciones de Julio, y comienzo a leerlo. ¿Que decir? Absorvente, tecnico ... bueno estoy empezando.

Me doy de bruces con el mundo de la informacion, la criptografia, la inteligencia(con todo lo que significa esa palabra), matematicas, genios, tenacidad, recursos ... en fin todo un mundo. La novela promete.

Esta es la tercera de la serie, las anteriores fueron:
- La isla de las tormentas
- Ha llegado el aguila

Libro terminado el 1 de Agosto, dia del cumpleaños de Feli. Ha sido una interesante trama de espias todo dentro del mundo de Bletchley Park, esto es el lugar donde se intentaba decodificar la informacion interceptada en a la Guerra a los alemanes mediante las maquinas Enigma.
La introduccion de un cuarto rotor a las maquinas que solian tener tres, añade una dificultada añadida a la descodificacion de los mensajes interceptados, primero unos cuantos matematicicos y linguistas y despues miles de personas trabajando sobre los mensajes secretos ... todo un mundo.
El padre de todo esto Alan Turing, diseña la 'Bombe', una maquina electromecanica que buscaria la configuracion diaria de los rotores Enigma, un matematico, un genio.

Un gran libro sin duda, que te introduce de lleno en Inglaterra durante la guerra, en el mundo de los secretos y los espias, donde la informacion es lo mas importante, y mucho mas, que la informacion llegue a tiempo.`,
    rating: 4,
    userId: 'gaudiosomarcojuan@gmail.com',
    createdAt: Timestamp.fromDate(new Date('2026-08-01T12:00:00Z'))
  },
  {
    id: 'ha-llegado-el-aguila-jack-higgins',
    title: 'Ha llegado el águila',
    author: 'Jack Higgins',
    coverUrl: '/covers/ha-llegado-el-aguila.png',
    readDate: '2026-07-21',
    summary: 'Ha llegado el águila es un thriller bélico ambientado durante la Segunda Guerra Mundial. La novela parte de una premisa sorprendente: un comando alemán recibe la misión secreta de infiltrarse en Inglaterra para llevar a cabo una operación contra Winston Churchill. A medida que avanzan los preparativos y la infiltración, la tensión aumenta y los personajes se enfrentan a dilemas de lealtad, honor y supervivencia. Jack Higgins combina acción, espionaje y acontecimientos históricos en una historia trepidante que mantiene el suspense hasta el final.',
    review: `Comienzo hoy este libro del cual he vistlo la pelicula varias veces, ayer la vi. Con Donald Sutherland como actor principal es una gran pelicula belica, interesante, mas que interesante. Veremos el libro.

Hoy he terminado el libro 'Ha llegado el aguila' de Jack Higgins.

El libro trata de una operacion orquestada por un grupo de paracaidistas alemanes que intentan secuestrar a Winston Churchill en una visita que el hace en una aislada villa en el norte de Inglaterra.

Toda la historia se desarrolla en el año 1943, en plena Segunda Guerra Mundial. Cuando ya la guerra parecia perdida para los alemanes intentan un atrevido golpe de mano, secuestrar a Churchil y llevarlo a Alemania o en todo caso matarlo. Sin duda seria un gran golpe para los aliados.

El argumento me parece muy bien hilado, los protagonistas es el comando aleman dirigido por el coronel Steiner, un hombre de honor que ha recorrido todos los frentes de la guerra, condecorado y querido por sus hombres.

Me encanta la descripcion del pequeño pueblo ingles donde transcurren los hechos, gente humilde pero honrada. En la novela tambien se detalla el horrible tiempo que hay en aquellos desolados parajes, niebla, lluvia, frio, bosques y senderos siempre verdes, pantanos y el mar.

Una gran pelicula, aunque el libro es mucho mas completo.`,
    rating: 4,
    userId: 'gaudiosomarcojuan@gmail.com',
    createdAt: Timestamp.fromDate(new Date('2026-07-21T12:00:00Z'))
  },
  {
    id: 'el-espia-que-surgio-del-frio-john-le-carre',
    title: 'El espía que surgió del frío',
    author: 'John le Carré',
    coverUrl: '/covers/el-espia-que-surgio-del-frio.png',
    readDate: '2026-08-09',
    summary: 'El espía que surgió del frío es una novela de espionaje ambientada en los años más tensos de la Guerra Fría. Sigue a un veterano agente británico que acepta una última y arriesgada misión contra la inteligencia de Alemania Oriental. Lo que parece una operación rutinaria se convierte en una compleja red de engaños, manipulaciones y dobles juegos. A diferencia de las novelas de espías más aventureras, John le Carré muestra un mundo gris, duro y moralmente ambiguo, donde nadie es completamente inocente. Es considerada una de las mejores novelas de espionaje jamás escritas.',
    review: `He comenzado a leer 'El espia que surgio del frio' de John Le carré, creo haberlo leido hace mucho y como que me dejo algo frio, me parecio un rollo, creo que no lo comprendi en aquel entonces.

Hoy y tras leer el prologo, siempre importante, me he lanzado de lleno. Lo entiendo y me gusta, una trama de espias entre espias ingleses y alemanes, hablamos de la decada de los sesenta del pasado siglo, en tiempos de la guerra fria.

El protagonista no es el tipo de espia que describe Ian Fleming(el maravilloso y espectacular 007), es un tipo diferente, eso si un profesional, pero como diriamos cansado, aborrecido de una vida mas bien vacia, cansado de luchar por nada en concreto, superado y manipulado por los suyos ... en fin diferente.

Transmite una atmosfera opresiva, fria, brumosa, triste, sucia, donde el como los demas parecen ser marionetas que otros manipulan, con intereses propios, de forma cruel ...

El final del libro realmente una sorpresa, realmente un guion muy bien trazado, entiendo porque ha sido un bestseller. 

Hace pensar. No es importante el individuo sino el conjunto, no se tienen en cuenta la realidad de las personas, no hay etica ... parece tan real.

Personas, organizaciones que manipulan a sua antojo a personas o grupos que les llevan hasta la muerte si hace falta con tal de lograr sus propositos, en teoria 'para un bien mayor.'`,
    rating: 4,
    userId: 'gaudiosomarcojuan@gmail.com',
    createdAt: Timestamp.fromDate(new Date('2026-08-09T12:00:00Z'))
  },
  {
    id: 'mila-18-leon-uris',
    title: 'Mila 18',
    author: 'Leon Uris',
    coverUrl: '/covers/mila-18.png',
    readDate: '2026-09-22',
    summary: 'Mila 18 es una novela histórica ambientada en la Varsovia ocupada por los nazis durante la Segunda Guerra Mundial. La historia sigue a varios personajes judíos atrapados en el gueto de Varsovia mientras intentan sobrevivir a la persecución y organizar la resistencia contra los ocupantes alemanes. A través de sus experiencias, Leon Uris retrata el valor, el sacrificio y la determinación de quienes lucharon por su dignidad frente a circunstancias extremas. La novela combina drama humano, rigor histórico y una intensa narración épica sobre uno de los episodios más conmovedores de la guerra.',
    review: `Terminando el libro 'Mila 18' de Leon Uris. Finalizando Septiembre, hoy ha llovido, un dia especial!

Narra la vida en el gueto de Varsovia, desde el comienzo de la guerra hasta el final del gueto.

Libro grande con mas de 600 paginas, es un libro fundamentalmente de lucha, primero una lucha pasiva dentro del gueto por hacer que la gente tenga lo basico, y finalmente lucha armada, hasta que los alemanes aplastan el gueto.

Hay que tener en cuenta que el autor es hijo de un judio polaco, asi que no es y no puede ser imparcial. Aun asi, hay que darse cuenta del terrible desastre, de hasta que punto los hombres pueden ser terribles, no solo fue una matanza sino que intentaron exterminarlos llevandolos desde el gueto a campos de exterminio.

Da que pensar, claro.
Los europeos sabian lo que estaba ocurriendo, porque no se actuo antes?
Tambien los rusos eran conscientes de lo que ocurria, lo habian visto en el camino hacia Varsovia.
¿Que decir de los rusos que hacian algo parecido mientras avanzavan? ¿Eran otros tiempos y hay que valorarlo todo contando ese periodo de la historia?

En fin, pobre gente, no hay palabras. El gueto de Varsovia debio de ser el infierno en la tierra.`,
    rating: 3,
    userId: 'gaudiosomarcojuan@gmail.com',
    createdAt: Timestamp.fromDate(new Date('2026-09-22T12:00:00Z'))
  },
  {
    id: 'el-hombre-de-san-petersburgo-ken-follett',
    title: 'El hombre de San Petersburgo',
    author: 'Ken Follett',
    coverUrl: '/covers/el-hombre-de-san-petersburgo.png',
    readDate: '2026-08-22',
    summary: 'El hombre de San Petersburgo es un thriller histórico ambientado en Europa en 1914, en los meses previos al estallido de la Primera Guerra Mundial. La novela sigue a un anarquista ruso que planea un atentado capaz de alterar el equilibrio político entre las grandes potencias. Mientras diplomáticos, aristócratas y espías intentan evitar una crisis internacional, secretos del pasado resurgen y complican la situación. Ken Follett combina suspense, intriga política y drama personal en una historia ágil y muy entretenida. La amenaza de una guerra inminente está presente en toda la novela.',
    review: `Nuevo libro llegado hoy 13 de Agosto de 2026. Siguendo la linea de los ulmimos libros vuelvo a Ken Follett. La historia promete.
Estamos en Londres a principios del siglo XX.
Libro terminado hoy dia 22 de Agosto, de principio a fin es un excelente libro que te mantiene leyendo como pocos, la trama es excelente y el final maravilloso.
Con todo esto se trata de, una historia sobre un hombre ruso, anarquista que decide cometer un magnicidio con la idea de evitar que su pais entre en guerra, todo esto con una bonita historia de amor por en medio.
Aspectos de esta novela que te hacen pensar:
El [[Anarquismo]] tema super interesante del que hay una nota aparte, un tema bastante desconocido donde aqui en España hubo y todavia quedan organizaciones afines como la CNT. Un tema a estudiar, eran los terroristas de la epoca, creian que todo debia ser compartido y usaban la fuerza para conseguir sus objetivos.
Por otra parte las sufraguistas en Reino Unido, la lucha de las mujeres porque se hicieran valer sus derechos, y conseguir el derecho al voto. Emmeline Pankhurst fue una de sus lideres consiguieron el voto en 1918(solo algunas) y en 1928 todas las mujeres mayores de 21 años.
Asi que con todo esto, tenemos una novela de aventuras, con un romance y con buenas descripcionesde lo que era Inglaterra a principios del siglo XX.
Sin duda una gran novela de Ken Follett, que merece ser leida, un gran libro.`,
    rating: 4,
    userId: 'gaudiosomarcojuan@gmail.com',
    createdAt: Timestamp.fromDate(new Date('2026-08-22T12:00:00Z'))
  },
  {
    id: 'la-venus-de-cobre-lindsey-davis',
    title: 'La venus de cobre',
    author: 'Lindsey Davis',
    coverUrl: '/covers/la-venus-de-cobre.png',
    readDate: '2026-03-14',
    summary: 'La Venus de Cobre es una novela de misterio histórico ambientada en la Roma del siglo I d. C. El protagonista, Marco Didio Falco, un investigador privado con mucho ingenio y sentido del humor, se ve envuelto en un caso relacionado con una joven desaparecida y una compleja trama de corrupción, intrigas y secretos familiares. Mientras recorre las calles, tabernas y palacios de la Roma imperial, descubre una red de intereses ocultos que pone a prueba su habilidad como detective. Lindsey Davis combina suspense, historia y humor en una narración muy entretenida.',
    review: `Estoy leyendo 'La venus de cobre' de Lindsey Davis. 

Un libro historico, de ficcion historica ubicado en la antigua Roma. Tiene Lindsey Davis una forma de escribir que no termina de convencerme, quiza sea ese humor britanico algo extraño para mi. 

En cualquier caso, estoy terminando la novela, una novela de detectives, con algun crimen de por medio. 

Especial atencion a los datos que da, me refiero a la forma de la ciudad, a como eran los bloques de pisos, a como se aceitaban las mjeres en los baños (casi puedes percibir el olor), del tema de los alquileres y prestamos, de los prestamistas, usureros como ahora. Me parece interesante como describe todo esto.

Chat GPT dice del Libro:

"La Venus de cobre (segunda de la serie de Marco Didio Falco) tiene una virtud muy clara: Roma no es un decorado, es un organismo vivo.

Lo que mencionas —las _insulae_ (bloques de pisos), los alquileres abusivos, los prestamistas, los olores de los baños, los aceites— no es casualidad. Davis trabaja mucho con fuentes históricas, pero no las muestra de forma académica, sino sensorial:

- Puedes “oler” las termas
    
- Notas el hacinamiento de los edificios
    
- Percibes la tensión social entre clases
    
- Entiendes cómo funcionaba el dinero… y los abusos
    

Ahí el libro funciona casi mejor como inmersión histórica que como novela detectivesca."

Los edificios o insulae
- Edificios de hasta 5–6 plantas (a veces más, aunque ilegal)
    
- Construcción rápida y barata (madera, materiales pobres)
    
- Altísimo riesgo de incendio y derrumbe
    
- Los pisos bajos eran más caros; los altos, más baratos… y peores
    

En barrios como la Subura, la densidad era brutal. Roma no tenía espacio, así que crecía hacia arriba, igual que muchas ciudades modernas.

Y sí: los incendios eran tan frecuentes que surgieron cuerpos organizados. Bajo Augusto se creó el cuerpo de los **Vigiles**, algo así como:

- bomberos
    
- policía nocturna
    
- vigilantes urbanos
    

Una mezcla muy romana: práctica y necesaria.

Y las Termas:
- rutina diaria para muchos
    
- barato o incluso gratuito
    
- accesible a casi todas las clases sociales
    

Y dentro pasaba de todo:

- 🗣️ Conversaciones y cotilleo
    
- 🤝 Negocios y contactos
    
- 📚 Lectura, paseos, ejercicio
    
- 🧴 Cuidado del cuerpo (aceites, masajes, _strigil_)
    

No era solo higiene. Era:  
👉 **vida social estructurada**

Si lo comparas con hoy:

- Bar → conversación
    
- Gimnasio → ejercicio
    
- Spa → relajación
    
- Club social → encuentros
    

👉 Las termas eran todo eso **a la vez**.

👉 **Roma no era tan distinta de nosotros**

- Problemas de vivienda
    
- Necesidad de socializar
    
- Estrés urbano
    
- Búsqueda de confort (baños, ocio)
    

Cambian los edificios… pero no tanto las personas.

Terminado el libro, poco mas que añadir, finalmente la trama un tanto compleja deslucle el relato en si, una autora que no es para repetir. 
No me gusta como escribe, es ... estraño.`,
    rating: 2,
    userId: 'gaudiosomarcojuan@gmail.com',
    createdAt: Timestamp.fromDate(new Date('2026-03-14T12:00:00Z'))
  },
  {
    id: 'taras-bulba-nikolai-gogol',
    title: 'Taras Bulba',
    author: 'Nikolai Gogol',
    coverUrl: '/covers/taras-bulba.jpg',
    readDate: '2026-11-13',
    summary: `Taras Bulba

Novela corta histórica ambientada en la Ucrania cosaca de los siglos XVI-XVII, en lucha contra la Mancomunidad Polaco-Lituana. El viejo cosaco Taras Bulba recibe a sus dos hijos, Ostap y Andrii, que vuelven de estudiar en Kiev, y los lleva a la Sich zaporoga para hacerlos guerreros. Durante el cerco de la ciudad polaca de Dubno, Andrii se enamora de una noble polaca y se pasa al bando enemigo. Taras lo mata con sus propias manos, pues para él la traición a la patria y a la fe es lo peor. Ostap es capturado y ejecutado en Varsovia, y Taras se lanza a una venganza sangrienta hasta que lo capturan y muere en la hoguera. La obra es una exaltación épica del honor, la camaradería y la fe ortodoxa, con una violencia muy cruda.

Nochebuena

Cuento fantástico y humorístico de las Veladas en un caserío cerca de Dikanka, ambientado en una aldea ucraniana la noche de Navidad. El herrero Vakula está enamorado de la caprichosa Oksana, que le exige como condición para casarse unas zapatillas como las de la zarina. El diablo, rencoroso porque Vakula lo pintó en una iglesia, roba la luna para que la oscuridad le permita sus travesuras. También ronda a la madre del herrero, la bruja Solojá, que recibe a varios pretendientes a escondidas. Vakula atrapa al diablo y lo obliga a llevarlo volando a San Petersburgo, donde consigue las zapatillas de la propia zarina gracias a unos cosacos. Vuelve, Oksana descubre que lo quiere de verdad y se casan. Combina el folclore, lo cómico y lo sobrenatural con el ambiente festivo de la aldea.

La noche de mayo o la ahogada

Otro relato de las Veladas, de tono entre costumbrista y fantástico. El joven Levko quiere casarse con Hanna, pero su padre, el alcalde de la aldea, se opone y además la pretende para sí. Levko y sus amigos le gastan bromas nocturnas para burlarse de él. Una noche, junto al estanque, Levko conoce a una muchacha ahogada que se transformó en ondina por culpa de su madrastra, una bruja. Ella le pide que la ayude a identificarla entre las demás ahogadas y, a cambio, le entrega una nota. Esa nota resulta ser una orden del comisario que obliga al alcalde a consentir la boda, y así Levko se casa con Hanna. Mezcla el folclore de las ondinas con la sátira de la autoridad local.`,
    review: `Otoño lluvioso cuando termino este libro de Nikolai Gogol. Ha llovido toda la tarde y sigue lloviendo, dia ideal para leer estos magnificos relatos de este gran maestro ucraniano(aunque en aquel entonces su pueblo Poltava pertenecia al Imperio Ruso).

El libro leido consta de tres relatos:
- Taras Bulba
- Nochebuena
- La noche de mayo o la ahogada

Obras escritas a principios del siglo XIX, aproximadamente sobre el 1835. Obras que hablan de cosacos y sus luchas, su valor y su gusto por la juerga y el alcohol. Cuentos de brujas en pequeñas aldeas, de jovenes enamorados, de sus costumbres, sus aldeas .. en fin hermosos libros para conoces cuentos e historias de la Vieja Rusia.

Taras Bulba es el primero que he leido, tenia este libro desde hace muchos años, yo creo que lo compre antes de los 20 años, y lo tenia sin leer todavia. Me alegra haberlo leido. Me ha gustado.
Taras Bulba es un viejo cosaco duro, bravo y valiente. Tras volver sus hijos a casa de sus estudios en la ciudad los lleva al Sich(ciudad donde viven los cosacos), alli conviven juntos sin mujeres, pues no estaba permitido que viviesen alli. Llegan unos cosacos maltratados contando lo que sufrian los cristianos ortodoxos a causa de los polacos y deciden presentar batalla. (Los cosacos odiaban a los cristanos y a los judios)

Nochebuena es un relato mas corto donde el herrero Vakula engaña al Diablo para que lo lleve a coseguir los zapatitos de la zarina que su caprichosa novia le ha pedido para poder casarse. hermosa y humoristica historia.

La noche de mayo o la ahogada, es otro relato contenido en 'Veladas en un caserio de Dikanka'. De tono fantastico, el protagonista quiere casarse con una bella joven y tambien el padre del protagonista, los jovenes rondan el pueblo y le gastan bromas al padre que tambien es el alcalde. Los jovenes conseguiran casarse despues de que el joven Levko ayude a 'la ahogada' a encontrar a su malvada madrastra. Bonito relato.`,
    rating: 4,
    userId: 'gaudiosomarcojuan@gmail.com',
    createdAt: Timestamp.fromDate(new Date('2026-11-13T12:00:00Z'))
  },
  {
    id: 'noches-blancas-y-otros-relatos-fiodor-dostoyevsky',
    title: 'Noches blancas y otros relatos',
    author: 'Fiódor Dostoyevsky',
    coverUrl: '/covers/noches-blancas-y-otros-relatos.png',
    readDate: '2026-11-19',
    summary: `Noches blancas (1848): Un joven soñador y solitario que vive aislado en San Petersburgo conoce una noche a Nástenka, una muchacha que espera a alguien junto al canal. A lo largo de cuatro noches nace entre ellos una intensa amistad cargada de esperanza e ilusión. Es una historia breve, melancólica y muy lírica sobre la soledad, los sueños y el amor imposible.

El pequeño héroe (1849): Escrita durante el encarcelamiento de Dostoyevski, narra desde el recuerdo de un adulto el verano de un niño de once años en una finca de campo. Allí descubre, entre fiestas y reuniones, los primeros sentimientos del amor y los celos. Es un relato tierno y delicado sobre el despertar emocional y el paso de la infancia a la adolescencia.

El cocodrilo: un incidente extraordinario (1865): Un funcionario de San Petersburgo, Iván Matvéich, visita la exposición de un cocodrilo en una galería comercial y acaba tragado vivo por el animal. Lejos de desesperarse, descubre que desde dentro puede hablar, opinar y hasta hacerse famoso. Mientras tanto, su amigo, su mujer, el dueño del animal y los demás discuten con mucha seriedad sobre dinero, derechos y el "qué dirá la gente". Es una sátira absurda de la burocracia, la vanidad y las modas intelectuales progresistas de la Rusia de los años sesenta.

El sueño de un hombre ridículo (1877): Un hombre despreciado por todos decide suicidarse esa noche porque nada le importa. Antes de hacerlo, ignora a una niña que le pide ayuda, y eso le remuerde. Se duerme y sueña que viaja a una Tierra gemela, inocente y feliz, a la que él corrompe sin querer. Al despertar tira el revólver y se dedica a predicar que amar al prójimo basta para arreglarlo todo, y promete buscar a la niña. Es un relato moral y espiritual, y una especie de resumen de las ideas del Dostoyevski final.`,
    review: `En esta etapa en la que estoy leyendo Literatura rusa(con mayusculas), le ha tocado el turno a Dostoyevsky.
Hay 4 relatos en esta obra, escritas en el entnorno de mediados del siglo XIX(1850 aproximadamente):
Noches blancas. Un relato de juventud, cuando todavia el alma atormentada del autor era joven y no habia sido desterrado a Siberia.
El relato transcurre en San Petersburgo, capital de Rusia en aquellos tiempos. La obra nos habla de un joven soñador, joven funcionario con problemas para comunicarse, timido.
Nos situa la novela en ese tiempo de verano en el que los dias se alargan y las noches son tibias y claras, una de esas noche conoce a una joven, a la que seguira viendo las noches siguientes. Nuestro heroe se enamora, pero ella suspira por otro.
Finalmente, el se siente feliz, pues ha logrado por un instante la felicidad, se conforma con eso.
El pequeño heroe. Relato que nuestro autor escribe cuando esta en prision, curioso dato, pues es este un relato luminoso, situado en una gran finca donde se celebra una fiesta, nos habla de un hermoso lugar donde la gente disfruta, come, baila y se divierte.
En esta ocasion el protagonista es un niño de once años que se enamora de una mujer ya casada, un hermoso relato donde vemos inocencia, bondad, verguenza... y el descubrimiento del niño de nuevas sensaciones, de un despertar de algo nuevo en el.
El cocodrilo: un incidente extraordinario.
La historia es extraordinaria, un hombre es tragado por un cocodrilo y desde alli aislado cree que puede aportar a la sociedad, hablar, opinar ...Mientras tanto su mujer, se preocupa de otros asuntos...
Y el dueño del cocodrilo esta preocupado por la salud del animal, que es su negocio...
Un satira absurda del comportamiento de la gente, cada uno a lo suyo.
El sueño de un hombre ridiculo.
Indudablemente es un libro complejo de un Dostoyevsky tardio, cercano a los Hermanos Karamazov.
Un hombre no encuentra sentido a su vida, es despreciado por todos y nada le importa. Se quiere suicidar, pero un incidente con una niña, un sueño ... lo cambian todo. El entiende que 'debe amar al projimo como a si mismo', y ese es el punto de partida y el punto final.`,
    rating: 4,
    userId: 'gaudiosomarcojuan@gmail.com',
    createdAt: Timestamp.fromDate(new Date('2026-11-19T12:00:00Z'))
  },
  {
    id: 'los-borgia-mario-puzo',
    title: 'Los Borgia',
    author: 'Mario Puzo',
    coverUrl: '/covers/los-borgia.png',
    readDate: '2026-11-25',
    summary: 'La historia de la familia Borgia, de origen valenciano, y de su ascenso al poder en la Roma de finales del siglo XV. Su protagonista es Rodrigo Borgia, el papa Alejandro VI (1492-1503): inteligente, ambicioso y manipulador, lo vemos usar la Iglesia y a sus hijos para construir una dinastía. Es la saga familiar de un patriarca, al estilo de El Padrino.',
    review: `La historia se centra en la familia Borgia, y como principal protagonista es Rodrigo Borgia que se convierte en el papa Alejandro VI.
Que decir? Hasta ahora lo que vemos es una familia rica muy rica, y a la cabeza el Padre(inteligente, ambicioso, manipulador ...) los hijos no se quedan atras en cuanto a relaciones intimas entre hermanos, vicio, poder.
Todo esto en la Roma de finales del siglo XV, epoca convulsa donde, no exixte la Italia como la conocemos ahora, sino ciudades o estados independientes, Venecia, Milán, Florencia, Napoles ... cada una con sus familias pudientes, sus reyes, que no se detienen ante nada para conseguir y mantener el poder, alianzas matrimoniales, engaños, guerra, lo que sea necesario.
Tambien por otro lado vemos a una Iglesia corrompida, donde con dinero todo se puede conseguir, donde hasta el mismo papa de Roma tiene hijos y relaciones intimas con diferentes mujeres. Una Iglesia con ejercito propio, con unas riquezas inmensas y con un poder sin limites.
Tambien aparecen el rey de Francia y los Ceyes Catolicos(Rodrigo Borgia) desciende de España. Fue este papa Alejandro VI quien les dio ese titulo, cosa curiosa.
El poder del papa se manifiesta por ejemplo en la la bula papal firmada en 1493 donde dictaba como se repartiria el Nuevo Mundo entre España y Portugal, favoreciendo a la primera por intereses propios.
Tambien a nivel internacional, el papa debe de cuidar sus alianzas.

Libro terminado. 
Libro de intrigas dentro de una familia que desciende de España, de Valencia concretamente. Rodrigo Borgia es el segundo Papa de origen español, el primero fue Calixto III(tio de Rodrigo) que fue Papa de Roma unos 50 años antes.

Cesar Borgia junto a su hermana Lucrecia son dos de los protagonistas principales. El primero fue primero Cardenal, un joven Cardenal al que no le gustaba ejercer en el seno de la Iglesia, a la muerte de su hermano Juan, el paso a ser comandante en jefe del Ejercito Pontificio y logro conquistar La Romaña un conjunto de ciudades al norte de Roma, intentando de alguna forma reunificar toda Italia, algo que no se conseguiria hasta finales del siglo XIX.
Lucrecia por su parte, como mujer poco podia hacer en aquellos tiempos y unicamente mediante lazos matrimoniales logro alianzas que sirvieron para consolidar el poder papal. Al parecer no fue una mujer muy afortunada.
Cesar Borgia, tras la muerte de su padre y cabeza de la Iglesia, fue apresado y llevado a España, logro escapar y murio luchando.

Cabe destacar el periodo historico donde se desarrolla la novela(que recordemos es una novela de ficcion aunque esta basada en hechos reales).
Interesante que Maquiavelo conociera y en cierta forma tomase ideas de Cesar Borgia para su gran libro 'El principe'.
Leonardo Da Vinci ayudo a Cesar en algunas de sus batallas, con grandes ideas.
Los Medicis en la bella Florencia,eran y seguirian siendo mecenas para grandes artistas como Miguel Angel.
Gonzalo Fernandez de Cordoba 'el Gran Capitan' y Cesar Borgia tuvieron una relacion intensa, primero como aliados en Ostia y luego, a la muerte del Papa Alejandro VII, como rivales, pues le apreso y lo envio a España prisionero.

Una novela al fin muy interesante, en un periodo de la historia realmente maravilloso.`,
    rating: 4,
    userId: 'gaudiosomarcojuan@gmail.com',
    createdAt: Timestamp.fromDate(new Date('2026-11-25T12:00:00Z'))
  },
  {
    id: 'habitos-atomicos-james-clear',
    title: 'Hábitos atómicos',
    author: 'James Clear',
    coverUrl: '/covers/habitos-atomicos.png',
    readDate: '2026-12-08',
    summary: `Hábitos atómicos, de James Clear, explica que los grandes cambios no nacen de grandes esfuerzos, sino de pequeñas mejoras constantes que se acumulan con el tiempo.
El verdadero cambio consiste en construir sistemas eficaces y adoptar una identidad coherente con la persona que queremos ser.
Para crear buenos hábitos propone cuatro leyes: hacerlo obvio, atractivo, sencillo y satisfactorio.
Para eliminar malos hábitos, hay que invertir esas leyes: hacerlo invisible, poco atractivo, difícil e insatisfactorio.
También enseña a utilizar herramientas como la regla de los dos minutos, el apilamiento de hábitos y el diseño del entorno.
La idea central: no te centres únicamente en alcanzar objetivos; construye hábitos y sistemas que te conviertan poco a poco en la persona que quieres ser.`,
    review: `Un libro fundamental, un libro que hay que leer, un libro que deberia de leer todo el mundo.
No lo he terminado todavia, aunque ya falta poquito.

Hay que leerlo despacio, y con un lapiz cerca, pues hay que subrayar muy a menudo. Realmente es un libro que puede cambiarte la vida.

En esencia se trata de comprender y poner en pracica algunos consejos fundamentales para desechar malos habitos y fortalecer o crear nuevos habitos que mejoren tu vida.

Se trata de cuatro leyes fundamentales para crear nuevos habitos o desechar los malos:
- Hacerlo obio o Hacerlo invisible
- Hacerlo atractivo o Hacerlo poco atractivo
- Hacerlo sencillo o Hacerlo dificil
- Hacerlo satisfactorio o Hacerlo insatisfactorio

Todo esto con ejemplos de vida reales, y los consejos de como implantarlo.
El final de el libro es una serie de paginas que te ayudan a implantar esos nuevos habitos.
Realmente, llevar a la practica estos consejos mejorara ostensiblemente tu vida.

Solamente una pequeña mejora de vida, ya haria que el libro fuese imprescindible, pero la mejora puede llegar hasta donde tu te atrevas a imaginar.`,
    rating: 5,
    userId: 'gaudiosomarcojuan@gmail.com',
    createdAt: Timestamp.fromDate(new Date('2026-12-08T12:00:00Z'))
  },
  {
    id: 'peon-de-rey-pedro-jesus-fernandez',
    title: 'Peón de Rey',
    author: 'Pedro Jesús Fernández',
    coverUrl: '/covers/peon-de-rey.png',
    readDate: '2025-10-04',
    summary: `Peón de rey es una novela histórica ambientada en la Castilla del siglo XIII, durante el reinado de Alfonso X el Sabio. El protagonista, el monje dominico Raoul de Hinault, llega a España con una misión diplomática, pero acaba investigando un misterioso asesinato relacionado con la corte real.

A medida que recorre el Camino de Santiago, descubre una compleja red de intrigas políticas, ambiciones y luchas de poder. La novela combina suspense, aventuras e investigación con una cuidada recreación de la España medieval, mostrando la convivencia entre cristianos, judíos y musulmanes.`,
    review: `Ambientada en la España del siglo XIII, esta novela sigue los pasos de un monje Raould de Hinault, un clerigo de la Universidad de Paris, enviado a la corte de Alfonso X el Sabio.
En el camino, sus pasos le llevan a hacer el Camino de Santiago, donde vivira intresantes aventuras, y ayudara a desentrañar un crimen.

Las descripciones que se hacen del Camino en cuanto a monumentos, catedrales y diferentes habitos y costumbres de la epoca, son absolutamente interesantes, al menos para mi tras hacer el Camino.
La trama es cautivadora y verosimil, los personajes estan dotados de realismo, y todo esto se traduce en una novela que te atrapa. Tecnica y bien ambientada, aporta datos muy interantes sobre la construccion de catedrales y sus diferentes formas de esculpir en piedra las mas diversas imagenes en porticos y el interior. Muestran su significado, de una forma muy didactica.

Cabe destacar, que se nos muestra mucha informacion sobre diferentes monumentos, al final del libro sobre La Alhambra de Granada, detalles muy curiosos, que por desconocimiento cuando vemos un gran monumento se nos escapan, de ahi la necesidad de informarse bien antes de ver estos grandes monumentos, para poder apreciarlos en todo su valor.

En resumen, un buen libro, que se puede reeler, regalar o aconsejar como compra.`,
    rating: 3,
    userId: 'gaudiosomarcojuan@gmail.com',
    createdAt: Timestamp.fromDate(new Date('2025-10-04T12:00:00Z'))
  },
  {
    id: 'la-luz-que-no-puedes-ver-anthony-doerr',
    title: 'La luz que no puedes ver',
    author: 'Anthony Doerr',
    coverUrl: '/covers/la-luz-que-no-puedes-ver.png',
    readDate: '2025-12-29',
    summary: `La luz que no puedes ver es una novela ambientada durante la Segunda Guerra Mundial que sigue las vidas de Marie-Laure, una joven francesa ciega, y Werner, un muchacho alemán con un talento extraordinario para la radio. Sus historias avanzan por caminos muy diferentes hasta converger en la ciudad de Saint-Malo, ocupada por los nazis. La novela explora temas como la guerra, la supervivencia, la empatía y el poder de las pequeñas acciones humanas frente a la barbarie. Con una prosa muy cuidada, Anthony Doerr construye un relato emocionante y profundamente humano.`,
    review: `El libro trata de una niña ciega en París, que vive con su padre, y de un niño huérfano alemán.

Transcurre la historia, primero en los prolegómenos de la Segunda Guerra Mundial, luego el escenario principal y el grueso de la novela transcurren en la guerra, y termina, muchos años después, con los protagonistas ya mayores.

La novela en sí es una experiencia sensorial a través de la mente, el tacto y el oído de la niña. La terrible pobreza del niño alemán, en aquellos tiempos de entreguerras, y de cómo la guerra destruye poco a poco todo lo que ellos aman.

La radio, la tecnología, está ahí conectando a los principales personajes, y dando un especial encanto y lucidez a todo el fondo.

Una novela que nos hace pensar en la vida en su conjunto, en la radio, en la amistad y el amor, en la guerra y la deshumanización, en la brutalidad, en aquellos jóvenes camisas pardas, jóvenes y bélicos, inmersos en una vorágine de mentiras, de violencia, de demencia. Del amor desinteresado de un padre, de pequeños héroes que luchan contra el invasor, de la 'visión' del mundo de la niña ciega, a través del tacto, del oído, de los pequeños tesoros que recopila. La novela habla de valentía, de lucha, de sinrazón, de amor, de odio...

En suma, una espléndida novela que se debe leer despacio, que te obliga a pensar, y que no te deja indiferente.`,
    rating: 5,
    userId: 'gaudiosomarcojuan@gmail.com',
    createdAt: Timestamp.fromDate(new Date('2025-12-29T12:00:00Z'))
  },
  {
    id: 'el-caballero-del-jubon-amarillo-arturo-perez-reverte',
    title: 'El caballero del jubón amarillo',
    author: 'Arturo Pérez-Reverte',
    coverUrl: '/covers/el-caballero-del-jubon-amarillo.png',
    readDate: '2025-09-22',
    summary: `El caballero del jubón amarillo es la quinta entrega de la serie de Las aventuras del capitán Alatriste. En esta ocasión, Diego Alatriste y su joven escudero Íñigo Balboa se ven envueltos en intrigas cortesanas, duelos y conspiraciones en el Madrid del siglo XVII. La trama gira en torno a un misterioso caballero vestido con un jubón amarillo y a los peligros que amenazan a personajes cercanos a Alatriste. Con su habitual mezcla de acción, honor y recreación histórica, Pérez-Reverte retrata una España brillante en apariencia, pero llena de corrupción y rivalidades.`,
    review: `Una nueva aventura donde nuestros herores desbaratan un magnicidio. Intentan atentar contra nuestro rey Felipe IV, oscuros poderes en la sombra.

Iñigo atrapado en las redes del amor, Don Francisco medrando en la corte, Guadalmedina grande de España de intriga en intriga y nuestro heroe el Capitan Alatriste, a punto de morir ... pero hay que leerlo.

Un texto sumamente complejo, con expresiones y palabras, muchas de ellas desconocidas al menos para mi. Tension constante en el relato, hacen que el libro se lea tan facilmente que se hace corto, como todos los de esta saga.

La Inquisicion y el clero, que tanto daño han hecho, y que probablemente siguen haciendo, junto con toda la corte de nuestros Reyes, avidos de dinero y placeres mientras el oro de Indias volaba hacia cualquier lugar menos se aprovechado en esta España que en aquellos tienpos no veia el sol ponerse.

En cierta forma, todo sigue casi igual, los unos medrando a costa del salario del vulgo. Y nosostros luchando por sobrevivir, estamos algo mejor, pero pdriamos estar mejor con algo mas de sentido comun y honradez.`,
    rating: 5,
    userId: 'gaudiosomarcojuan@gmail.com',
    createdAt: Timestamp.fromDate(new Date('2025-09-22T12:00:00Z'))
  },
  {
    id: 'muerte-en-la-vicaria-agatha-christie',
    title: 'Muerte en la vicaría',
    author: 'Agatha Christie',
    coverUrl: '/covers/muerte-en-la-vicaria.png',
    readDate: '2025-09-10',
    summary: `Muerte en la vicaría es una de las novelas protagonizadas por Miss Marple, la perspicaz anciana detective creada por Agatha Christie. La historia comienza cuando un hombre muy impopular del pueblo aparece asesinado en la vicaría de St. Mary Mead. Aunque hay numerosos sospechosos con motivos para cometer el crimen, la policía tiene dificultades para resolver el caso. Con su aguda observación de la naturaleza humana, Miss Marple irá desentrañando las mentiras y secretos ocultos tras la tranquila apariencia del pequeño pueblo.`,
    review: `¿Que decir?. Como siempre te sumerges en ese ambiente de la Inglaterra rural de principiosdel siglo XX. La descripcion de los personajes y la trama, no escesivamente compleja, te introduce en un asesinato, con multiples posibles culpables.

La trama situado en un pequeño pueblo, donde vive la anciana Miss Maple, te hace imaginar, grandes mansiones, pequeñas calles empedradas, y esa verde vegetacion propia de la region.

Señoras que gustan de saberlo todo, y de curiosear. El parroco y su joven esposa. El millonario, su hija, el joven pintor ....

Libros que no pasan de moda, y te sumergen en un mundo, de luz y brumas, de grandes casas y tupidos bosques, hermosos jardines y ... la condicion humana, como diria la anciana Miss Marple`,
    rating: 4,
    userId: 'gaudiosomarcojuan@gmail.com',
    createdAt: Timestamp.fromDate(new Date('2025-09-10T12:00:00Z'))
  },
  {
    id: 'el-sol-de-breda-arturo-perez-reverte',
    title: 'El sol de Breda',
    author: 'Arturo Pérez-Reverte',
    coverUrl: '/covers/el-sol-de-breda.png',
    readDate: '2025-09-12',
    summary: `El sol de Breda es la tercera novela de la serie Las aventuras del capitán Alatriste. En ella, Íñigo Balboa acompaña a Diego Alatriste a los Países Bajos, donde los Tercios españoles participan en el asedio de la ciudad de Breda. La novela combina acción, camaradería y las duras condiciones de la guerra, mostrando tanto el valor como las miserias de los soldados. Pérez-Reverte recrea magistralmente uno de los episodios más célebres de la historia militar española, inmortalizado por Velázquez en La rendición de Breda.`,
    review: `En esta novela se narra la lucha de los famosos tercios españoles en tierras holandesas, las privaciones, miserias, el denuedo, el honor y la gloria que esperan obtener, los valentes soldados de los Tercios.

El Capitan Alatriste junto a sus leales camaradas e Iñigo, el joven que lleva su mochila, y ayuda en lo necesario, malviven, luchan y maldicen en aquellas tierras humedas, brumosas y terribles.

Las descripciones son magnificas, la aparicion de personajes historicos somo: Velazquez, Lope, Quevedo y algunos de los Capitanes de los Tercios te sumergen en el libro, y te llevan a principios del siglo XVl. La gran España de aquellos tiempos y el principio de la decadencia del Imperio Español. 

La feroz lucha conta los herejes, que dificil de comprender hoy, cuantas muertes dejo, cuantos heroes, cuantos retratos, en fin ... historia de españa contada por uno de los grandes!!`,
    rating: 5,
    userId: 'gaudiosomarcojuan@gmail.com',
    createdAt: Timestamp.fromDate(new Date('2025-09-12T12:00:00Z'))
  },
  {
    id: 'la-conjura-de-los-necios-john-kennedy-toole',
    title: 'La conjura de los necios',
    author: 'John Kennedy Toole',
    coverUrl: '/covers/la-conjura-de-los-necios.png',
    readDate: '2025-12-05',
    summary: `La conjura de los necios es una novela satírica protagonizada por Ignatius J. Reilly, un personaje excéntrico, culto, perezoso y profundamente crítico con la sociedad moderna. Ambientada en Nueva Orleans, la historia sigue sus disparatadas aventuras mientras intenta evitar trabajar y culpa al mundo de todos sus problemas. Con un humor inteligente y absurdo, John Kennedy Toole retrata una galería de personajes inolvidables y una sociedad llena de contradicciones. Considerada una obra de culto, combina comedia, crítica social y situaciones desternillantes.`,
    review: `Llevo ya 180 hojas, y todavia no tengo una opinion clara al respecto de este libro. No se si es una obra maestra, o una bazofia. 

Claramente es un libro diferente a los demas, un libro extraño, con extraños personajes, un protagonista gordo, egoista, egocentrico, vago ... que decir.

Disparatados dialogos, y situaciones subrealistas me mantienen con una sonrisa, nada de carcajadas por el momento. Hay que seguir leyendo.

Le dieron un premio Pulitzer, algo tendra, ademas que que el autor se suicido joven, y fue su madre quien insistio de editorial en editorial hasta que consiguio que se publicase. 

Libro termindo, un extraño libro sin duda. No es un libro que yo recomendaria.`,
    rating: 3,
    userId: 'gaudiosomarcojuan@gmail.com',
    createdAt: Timestamp.fromDate(new Date('2025-12-05T12:00:00Z'))
  },
  {
    id: 'el-oro-del-rey-arturo-perez-reverte',
    title: 'El oro del rey',
    author: 'Arturo Pérez-Reverte',
    coverUrl: '/covers/el-oro-del-rey.png',
    readDate: '2025-09-13',
    summary: `Diego Alatriste e Íñigo Balboa participan en una peligrosa misión relacionada con la llegada a Sevilla de una valiosa carga de oro procedente de América. Entre espías, conspiraciones, emboscadas y luchas de poder, los protagonistas se ven envueltos en una intriga donde la codicia y la corrupción amenazan el destino de la Corona. Con gran ritmo narrativo, Pérez-Reverte retrata el esplendor y las sombras de la España del Siglo de Oro.`,
    review: `Nuestros heroes vuelven de Breda, y una nueva aventura se cierne sobre ellos.

Deben asaltar un barco con un gran cargamento de oro, para ello reclutan a la flor y nata de Sevilla.

Genial la descripcion de los bajos fondos de esa Sevilla de principios del sigo XVl, eel famoso patio de los Naranjos donde se refugiaban todos aquellos perseguidos por la ley. El duelo de un famoso bravo en la carcel se Sevilla, donde Alatriste recluta a algunos de los mas valientes.

Todo ello aderezado por la visita del Rey a la ciudad, quiza la mas importante de la epoca, y los tejemanejes de los principales en esa corrupta España. Todo se compra, todo se vende, la gente gusta de conseguir privilegios para no trabajar, pues esta mal visto, el oro y la plata de Indias corren a raudales, pero poco se aprovecha. El oro vuela para pagar los costesde la guerra para manatener la verdadera religion, vuela a bancos genoveses, se queda entre aduanas, y muchos hacen fortuna. Mientras tanto el pueblo malvive.`,
    rating: 5,
    userId: 'gaudiosomarcojuan@gmail.com',
    createdAt: Timestamp.fromDate(new Date('2025-09-13T12:00:00Z'))
  },
  {
    id: 'el-principe-de-la-niebla-carlos-ruiz-zafon',
    title: 'El príncipe de la niebla',
    author: 'Carlos Ruiz Zafón',
    coverUrl: '/covers/el-principe-de-la-niebla.png',
    readDate: '2026-08-31',
    summary: `La historia sigue a Max, un adolescente que se muda con su familia a un pueblo costero durante la Segunda Guerra Mundial y descubre que su nueva casa está ligada a un oscuro secreto del pasado. Allí conoce la leyenda del Príncipe de la Niebla, una inquietante figura capaz de conceder deseos a cambio de un alto precio. Con una atmósfera llena de suspense y elementos sobrenaturales, la novela combina amistad, amor y terror de forma muy accesible y envolvente.`,
    review: `Primer libro que escribio Zafon, que presento a un concurso de literatura para jovenes y gano.

La trama transcurre en una casa en la playa donde una familia va a vivir, y comienan a pasar cosas extrañas. Los protagonistas son tres jovenes atrapados en una trama contra el Principe de la Niebla, un ser malvado que ofrece tratos, te ofrece lo que quieres pero a cambio quiere algo, y siempre cobra su deuda.

Un libro imaginativo, con una prosa facil. Para adolescentes, no es un libro para leer una segunda vez.`,
    rating: 2,
    userId: 'gaudiosomarcojuan@gmail.com',
    createdAt: Timestamp.fromDate(new Date('2026-08-31T12:00:00Z'))
  },
  {
    id: 'la-dama-del-perrito-y-otros-cuentos-anton-chejov',
    title: 'La dama del perrito y otros cuentos',
    author: 'Antón Chéjov',
    coverUrl: '/covers/la-dama-del-perrito.png',
    readDate: '2026-12-10',
    summary: `Narra el encuentro entre Dmitri Gúrov, un hombre casado que pasa unas vacaciones en Yalta, y Anna Serguéievna, una joven también casada que pasea acompañada de un pequeño perro. Lo que comienza como una aventura pasajera acaba transformándose en un sentimiento mucho más profundo e inesperado. Con gran sensibilidad y sutileza, Chéjov explora temas como el amor, la soledad, las apariencias y la dificultad de encontrar la felicidad auténtica.`,
    review: `Son famosos los cuentos de Chejov y han servido de inspiracion a escritores de todo tiempo, en este volumen hay una coleccion de ellos empezando por La dama del perrito.

Aun sabiendo que nada facil hay trantandose de estos autores (clasicos, rusos, complejos al fin...) en esta primera lectura, me he quedado frio. Como que donde esta lo bueno? Porque? Porque estos cuentos son obras maestras? Porque La dama del perrito es uno de los mejores cuentos jamas escritos y ha servido de base e inspiracion para otros?

Para resolver este misterio, hago unas consultas a Claude, y me pone en antecedentes.
Mira para esto es util Claude, te pone en contexto, te orienta ...

Chejóv era medico y luego escritor. Chejov te expone los hechos, los muestra, sin pronunciarse ... y deja que tu saques tus propias conclusiones.
La dama del perrito trata de un hombre en la madurez de su vida, casado y decidido a cortejar a una joven desconocida... Hasta aqui todo normal.
Cuando ella vuelve a su cuidad de residencia, el espera paciente que su recuerdo desaparezca pero el recuerdo y el anhelo sigue ahi, asi que va a visitarla a su ciudad. Se ven, estan enamorados, y partir de ahi estando los dos casados buscan escusar para volver a verse,en laciudad que sea, donde sea.
El final ... lo dificil no ha hecho mas que empezar.

Por supuesto, todo esto da que pensar, esta la infidelidad y recordemos que estamos al final del siglo XIX, esta el amor, esta la idea muy interesante como dice Gurov(el protagonista junto con la joven) de que su vida real es la que tiene junto a su amada, los momentos que estan juntos, que lo demas es una tapadera, una vida ficticia, su trabajo en el campo, sus hijos, su mujer, sus amigos`,
    rating: 4,
    userId: 'gaudiosomarcojuan@gmail.com',
    createdAt: Timestamp.fromDate(new Date('2026-12-10T12:00:00Z'))
  },
  {
    id: 'las-mil-y-una-noches-anonimo',
    title: 'Las mil y una noches',
    author: 'Anónimo',
    coverUrl: '/covers/las-mil-y-una-noches.png',
    readDate: '2026-12-27',
    summary: `Los siete viajes de Simbad el marino

Un día de calor, Simbad el cargador, un hombre pobre, se queja de su suerte a la puerta de un palacio. Dentro vive Simbad el marino, que lo invita a pasar y le cuenta, a lo largo de siete días, cómo llegó a ser rico. En sus siete viajes se encuentra con una isla que resulta ser una ballena, el gigantesco ave Roc, un valle de diamantes, gigantes, caníbales y hasta hombres con alas. En todos está a punto de perder la vida, pero su ingenio y la suerte lo devuelven siempre a Bagdad. Una historia simpática, de toda la vida, que hay que leer.

Alí Babá y los cuarenta ladrones

Alí Babá, un humilde leñador, descubre por casualidad la cueva secreta donde una banda de cuarenta ladrones esconde su tesoro gracias a las palabras mágicas «Ábrete, sésamo» y «Ciérrate, sésamo». Cuando su hermano Kasim, movido por la envidia y la avaricia, intenta apoderarse de más riquezas, olvida la palabra para salir y muere a manos de los bandidos. Gracias a la inteligencia y lealtad de su esclava, Alí Babá logra escapar de los peligros que le tienden los ladrones, en una historia clásica sobre la prudencia, el ingenio y el valor.`,
    review: `**Los siete viajes de Simbad el marino**

La historia de Simbad el marino comienza con otro Simbad, Simbad el cargador, que lleva una vida pobre. Toda su existencia consiste en cargar bultos y llevarlos a casa de la gente, cobrando un salario por ello.

Un día de calor se sienta en el portal de un palacio, de una casa grande, y se queja en voz alta de lo mala que es su vida en comparación, quizás, con la del dueño de esa casa. Parece ser que le oyen desde dentro, y dentro vive Simbad el marino. Entonces, a lo largo de 7 días, este le cuenta a Simbad el cargador las aventuras que ha tenido y por qué motivo es ahora un personaje rico. Le cuenta sus 7 viajes.

- **Primer viaje.** Topan con una isla que finalmente es una ballena. Pasa un montón de vicisitudes hasta que logra llegar a su tierra.
- **Segundo viaje.** Nuevamente sale a comerciar, pero el barco naufraga y terminan en una isla donde hay un ave gigantesca, el ave Roc, y también diamantes. Después de muchos avatares, él mismo se ata a un pedazo de carne, de los que come el ave Roc, y consigue salir de allí.
- **Tercer viaje.** Llega a una isla donde unos monos asaltan el barco y lo hunden, y un gigante se va comiendo a los supervivientes. Consiguen cegar al gigante, quitarle la vista, y de esa manera logra salir de la isla y llegar a su tierra.
- **Cuarto viaje.** Llegan a una isla de caníbales y se escapa a otro reino que hay cerca. Allí prospera y se casa, pero tienen una costumbre terrible: cuando muere la mujer o el hombre, al que sobrevive lo entierran con él. Después de muchas vicisitudes, sale por una grieta y consigue escapar y volver a su país.
- **Quinto viaje.** Llegan a la isla del Roc. Sus compañeros de viaje rompen un huevo, y los Roc hunden el barco lanzándoles piedras. De ahí él llega a una isla donde hay un anciano que no puede caminar y que, mediante engaño, se sube a sus hombros y no le deja escapar; si protesta, intenta ahogarle. Finalmente consigue escapar y vuelve a su país.
- **Sexto viaje.** Naufraga junto a una montaña con una costa llena de riquezas. Está allí solo, perdido, no hay nadie. Ve un río, construye una balsa y consigue meterse por un túnel que atraviesa la montaña, hasta que llega a otro país cuyo rey le da un montón de regalos. Consigue volver a su país, a Bagdad, siempre entrando por Basora.
- **Séptimo viaje.** Como en el viaje anterior el rey le había dado un montón de regalos, en esta ocasión es Harun al-Rashid, quien gobierna en Bagdad, el que le encarga llevar regalos al rey de la isla. Son 2 meses de travesía. Se queda allí un tiempo y se casa con la hija de un rico comerciante.
  Una cosa extraña es que en primavera, una vez al año, a los hombres les salen alas y vuelan. Él consigue convencer a uno de ellos para que le lleve y, cuando están volando, nombra a Dios, a Alá, y entonces caen. Así se da cuenta de que es un pueblo no creyente. Hablándolo con su mujer, deciden vender todos sus bienes y regresar a Bagdad.

Y esos son los 7 viajes de Simbad el marino. Una historia simpática, una historia de toda la vida que hay que leer.

**Alí Babá y los cuarenta ladrones**

Leo *Alí Babá y los 40 ladrones* el último domingo del año, el día 27 de diciembre. Aunque ya lo había leído, siempre me parece una historia realmente interesante. Recuerdo que cuando lo leí, de niño o de joven, te despertaba la imaginación y te situaba allí. Es una historia que se adapta perfectamente a la imaginación infantil o juvenil y que aporta algunas enseñanzas.

La historia es esta. Son dos hermanos, Alí Babá y Kasim. Uno es más pobre y el otro está un poquito mejor situado. Alí Babá, que es el más pobre, tiene varios asnos con los que recoge leña para luego venderla, y lleva una vida modesta.

Un día, cuando está cogiendo leña, ve cómo una gran cuadrilla de hombres a caballo dice unas palabras y la montaña se abre. Las palabras eran «Ábrete, sésamo», y para salir dijeron «Ciérrate, sésamo». Cuando se fueron, él entró y descubrió un gran tesoro.

Feliz y contento, se fue para su casa y lo compartió con su mujer. Pero su hermano y su cuñada descubrieron que tenía oro, se volvieron muy envidiosos y le hicieron contar el secreto de dónde estaba. Eso le cuesta la vida al hermano, porque es capaz de entrar en la cueva, pero olvida la palabra para salir, y lo matan.

Alí Babá va a recogerlo y, claro, los ladrones se extrañan de que no esté el cuerpo del que habían matado. Descubren dónde vive Alí Babá y allí, en una escena también interesante, se ocultan en grandes tinajas, dispuestos a matarlo por haber descubierto su secreto. Pero su criada, su esclava más inteligente, le salva constantemente de esos peligros. Mata a todos los bandidos excepto al jefe, que escapa. El jefe también muere más adelante.

Esta historia nos habla un poco de:

- Lo mala que es la envidia.
- Lo mala que es la avaricia.
- Lo correcto que es obrar prudentemente.
- La sabiduría de una esclava que, aun siendo esclava, tiene una mente clara y un gran cariño por sus amos o señores.

En esencia, me parece una historia muy bonita que, a través de los años, no ha perdido ese encanto maravilloso que tiene.`,
    rating: 5,
    userId: 'gaudiosomarcojuan@gmail.com',
    createdAt: Timestamp.fromDate(new Date('2026-12-27T12:00:00Z'))
  },
  {
    id: 'el-caso-de-los-anonimos-agatha-christie',
    title: 'El caso de los anónimos',
    author: 'Agatha Christie',
    coverUrl: '/covers/el-caso-de-los-anonimos.png',
    readDate: '2026-12-29',
    summary: `Jerry Burton y su hermana Joanna se trasladan a Lymstock, un tranquilo pueblo inglés, para que Jerry se recupere de un accidente. Sin embargo, la tranquilidad desaparece cuando los vecinos comienzan a recibir misteriosas cartas anónimas llenas de acusaciones malintencionadas. La desconfianza y los rumores se extienden hasta que una muerte convierte el escándalo en una investigación criminal. La astuta Miss Marple interviene para descubrir quién se esconde detrás de las cartas. Una novela de misterio, secretos y suspense que demuestra que las apariencias pueden ser engañosas.`,
    review: `Esto es un pueblo pequeño, como en muchas de las novelas de Agatha Christie, en el que todo parece muy tranquilo y toda la gente parece muy pacífica. Parece todo un remanso de paz, hasta que misteriosamente empiezan a llegar anónimos a muchas personas del pueblo. Eso crea un grave problema, porque uno de los anónimos, que envían a una señora, parece ser que le causa un gran trauma y ella se suicida.

La verdad es que por el momento está muy interesante. Traslada muy bien a esa Inglaterra rural, a cómo eran tanto las señoras como los señores en aquel tiempo. Hablamos quizás del periodo de entreguerras. Después de haber visto algunas películas, uno se hace a la idea de las calles adoquinadas, de esos coches de época, de esas señoras con esos trajes tan diferentes, tan espectaculares.

Y detrás de todo esto se ve la condición humana, que a través del tiempo no cambia: las envidias, la lucidez, la inteligencia, a veces ese punto de locura.

La resolución del libro es interesante, y predecible hasta cierto punto. Se sospecha en todo momento de una mujer, pero al final el asesino no es una mujer, sino un hombre, y el más cercano a la víctima. Detrás de todo eso hay otra mujer, como es habitual. Y la resolución del caso la hace la señorita Marple, esta detective tan famosa.

Hay algunos personajes curiosos:

- **Los dos hermanos Burton.** Yo diría que son los dos principales protagonistas de la novela: jóvenes, inteligentes, venidos de la ciudad.
- **Megan.** Es una protagonista secundaria, una joven a la que su padrastro no hace mucho caso y que se siente desplazada. Un personaje interesante, con una mentalidad de niña en el cuerpo de una joven de 20 años. En este aspecto, el final de la novela es bonito: el protagonista principal se casa con ella.

Resulta interesante todo este tema de los anónimos, tan tocado en otras novelas. Aquí Agatha Christie lo hace muy bien: lo complica un poquito, pero resulta una trama interesante.

Ciertamente es un libro de entretenimiento; no se puede esperar alta literatura aquí. Pero sí es un libro para pasar un buen rato y para ver cómo la naturaleza humana no cambia a través del tiempo, y cómo a veces se buscan soluciones desesperadas a los problemas, o a lo que se cree que son problemas.

En fin, es un libro que me ha gustado.`,
    rating: 3,
    userId: 'gaudiosomarcojuan@gmail.com',
    createdAt: Timestamp.fromDate(new Date('2026-12-29T12:00:00Z'))
  }
];

export default function App() {
  const [books, setBooks] = useState<Book[]>(SEEDED_BOOKS);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);

  // Auth state listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Load books from Firestore and merge with seeded books
  useEffect(() => {
    const q = query(collection(db, 'books'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const booksData = snapshot.docs.map(docSnap => {
        const data = docSnap.data();
        let title = data.title || '';
        let summary = data.summary || '';
        let review = data.review || '';
        let readDate = data.readDate;

        // Correct 'Diosoes y héroesde la antigua Grecia' typo
        if (title.toLowerCase().includes('diosoes') || title.toLowerCase().includes('héroesde')) {
          title = 'Dioses y héroes de la antigua Grecia';
        }

        // Enforce readDate for Calamares a la romana (15 de Enero de 2026)
        if (title.toLowerCase().includes('calamares a la romana')) {
          readDate = '2026-01-15';
        }

        // Enforce readDate for La conjura de los necios (05 de Diciembre de 2025)
        if (title.toLowerCase().includes('conjura de los necios')) {
          readDate = '2025-12-05';
        }

        // If La tormenta del siglo, enforce exact verbatim user review
        if (title.toLowerCase().includes('tormenta del siglo')) {
          review = `No es una novela en si, es un guion para una miniserie para la television, esto hace que el relato sea totalmente diferente.
Estoy a mitad de libro, y la atmosfera es es inquietante, fria, terrible ... King sabe crear una atmosfera especial, por algo es uno de los escritores de terror mas leido del mundo.
La idea de una isla aislada en medio de una terrible tormenta es escelente, y el le saca todo su jugo. Juega con la psicologia de los personajes, con sus debilidades y fortalezas, con sus 'pecados'.
El mal con mayusculas esta presente en todo momento, realmente estremece. Estoy deseando terminarla.
Novela/guion terminado. 
Una pequeña isla pesquera en el estado de Maine donde llega una gran tormenta de nieve. La isla queda aislada, nunca mejor dicho, pero lo peor no es eso, un asesino o mago o diablo, no sabemos lo que es comenza a causar estragos en el pueblo, y dice que no se ira hasta que consiga lo que quiere. Lo que quiere es un niño al que enseñara todo lo que sabe pues el va a morir. Tras una votacion los habitantes de la isla acceden a su peticion, hacen un sorteo y la bola negra le toca al protagonista y su mujer, se llevara a su hijo. Se lo lleva .. y como los isleños 'saben guardar un secreto' nadie en el exterior sabra lo sucedido.
Terrorifico guion del cual salio una miniserie para television, Stephen King en estado puro. Te deja sin aliento, no puedes parar de leer.`;
        }

        // If Noches blancas y otros relatos, enforce all 4 stories summary and verbatim review
        if (title.toLowerCase().includes('noches blancas')) {
          const seededNoches = SEEDED_BOOKS.find(
            (b) => b.id === 'noches-blancas-y-otros-relatos-fiodor-dostoyevsky'
          );
          if (seededNoches) {
            summary = seededNoches.summary;
            review = seededNoches.review;
          }
        }

        // If Las mil y una noches, enforce latest multi-story summary, review and readDate
        if (title.toLowerCase().includes('mil y una noches')) {
          const seededMil = SEEDED_BOOKS.find(
            (b) => b.id === 'las-mil-y-una-noches-anonimo'
          );
          if (seededMil) {
            summary = seededMil.summary;
            review = seededMil.review;
            readDate = seededMil.readDate;
          }
        }

        return {
          id: docSnap.id,
          ...data,
          title,
          summary,
          review,
          readDate
        };
      }) as Book[];

      // Merge seeded books if not already in Firestore
      const firestoreTitles = new Set(booksData.map(b => b.title.toLowerCase().trim()));
      const combined = [...booksData];
      for (const seeded of SEEDED_BOOKS) {
        if (!firestoreTitles.has(seeded.title.toLowerCase().trim())) {
          combined.push(seeded);
        }
      }

      // Deduplicate books strictly by normalized title to prevent any duplicate entries (e.g. 1984)
      const seenTitles = new Set<string>();
      const uniqueBooks: Book[] = [];
      for (const b of combined) {
        const titleKey = b.title.toLowerCase().trim();
        if (!seenTitles.has(titleKey)) {
          seenTitles.add(titleKey);
          uniqueBooks.push(b);
        }
      }

      setBooks(uniqueBooks);
      setLoading(false);
    }, (error) => {
      console.warn('Error al conectar con Firestore, usando colección local:', error);
      // Even in local fallback, ensure deduplication
      const seenTitles = new Set<string>();
      const uniqueLocal: Book[] = [];
      for (const b of SEEDED_BOOKS) {
        const titleKey = b.title.toLowerCase().trim();
        if (!seenTitles.has(titleKey)) {
          seenTitles.add(titleKey);
          uniqueLocal.push(b);
        }
      }
      setBooks(uniqueLocal);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Auto-sync seeded books to Firestore when user logs in (without re-adding existing titles)
  useEffect(() => {
    if (!user) return;
    async function syncToFirestore() {
      try {
        const existingTitles = new Set(books.map(b => b.title.toLowerCase().trim()));
        for (const seeded of SEEDED_BOOKS) {
          if (!existingTitles.has(seeded.title.toLowerCase().trim())) {
            const { id, ...dataToSave } = seeded;
            await addDoc(collection(db, 'books'), {
              ...dataToSave,
              userId: user.email || 'anonymous',
              createdAt: Timestamp.now()
            });
            console.log('Libro sincronizado con éxito a Firestore:', seeded.title);
          }
        }
      } catch (err) {
        console.error('Error al sincronizar libro a Firestore:', err);
      }
    }
    syncToFirestore();
  }, [user]);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error('Error al iniciar sesión:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  const handleAddBook = async (newBook: Omit<Book, 'id' | 'createdAt' | 'userId'>) => {
    if (!user) {
      alert('Debes iniciar sesión para añadir un libro');
      return;
    }
    try {
      await addDoc(collection(db, 'books'), {
        ...newBook,
        userId: user.email || 'anonymous',
        createdAt: Timestamp.now()
      });
    } catch (error) {
      console.error('Error al guardar el libro:', error);
    }
  };

  const handleUpdateBook = async (id: string, updates: Partial<Omit<Book, 'id' | 'createdAt' | 'userId'>>) => {
    try {
      await updateDoc(doc(db, 'books', id), updates);
    } catch (error) {
      console.error('Error al actualizar el libro:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-parchment">
        <div className="text-2xl font-serif text-library-blue">Cargando...</div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-parchment">
        {/* Barra de Navegación */}
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-library-blue p-1.5 rounded-lg text-white group-hover:bg-library-dark transition-colors">
                <BookIcon size={24} />
              </div>
              <span className="text-2xl font-serif text-library-blue tracking-tight">Bibliotheca</span>
            </Link>

            <div className="flex items-center gap-3 sm:gap-6">
              <nav className="flex items-center gap-3 sm:gap-6 md:gap-8 text-xs sm:text-sm uppercase tracking-wider font-semibold text-slate-600">
                <Link to="/" className="hover:text-library-blue transition-colors">Libros y Reseñas</Link>
                <Link to="/authors" className="hover:text-library-blue transition-colors">Autores</Link>
                <Link to="/explore" className="hover:text-library-blue transition-colors font-bold text-library-blue sm:text-slate-600">Explorar</Link>
              </nav>

              <div className="h-6 w-px bg-slate-200" />

              {user ? (
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-library-light flex items-center justify-center text-library-blue overflow-hidden">
                    {user.photoURL ? (
                      <img src={user.photoURL} alt={user.displayName || ''} className="w-full h-full object-cover" />
                    ) : (
                      <User size={18} />
                    )}
                  </div>
                  <button
                    onClick={handleLogout}
                    className="text-slate-500 hover:text-red-500 transition-colors"
                    title="Cerrar Sesión"
                  >
                    <LogOut size={20} />
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleLogin}
                  className="flex items-center gap-2 text-library-blue font-medium hover:bg-library-light px-4 py-2 rounded-full transition-all"
                >
                  <LogIn size={18} />
                  <span>Entrar</span>
                </button>
              )}
            </div>
          </div>
        </header>

        <Routes>
          <Route path="/" element={<Home books={books} onAddBook={handleAddBook} user={user} />} />
          <Route path="/book/:id" element={<BookDetail books={books} onUpdateBook={handleUpdateBook} />} />
          <Route path="/authors" element={<Authors books={books} />} />
          <Route path="/explore" element={<Explore books={books} />} />
        </Routes>

        {/* Pie de Página */}
        <footer className="bg-library-dark text-white py-12 mt-20">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <BookIcon size={24} />
                <span className="text-2xl font-serif tracking-tight">Bibliotheca</span>
              </div>
              <p className="text-library-light/70 font-light leading-relaxed">
                Tu rincón personal para la reflexión literaria. Guarda tus pensamientos, puntúa tus lecturas y construye tu propio legado de conocimiento.
              </p>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] font-bold mb-6 text-white/50">Enlaces</h4>
              <ul className="space-y-4 text-library-light/80">
                <li><Link to="/" className="hover:text-white transition-colors">Inicio</Link></li>
                <li><a href="#" className="hover:text-white transition-colors">Mi Perfil</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Ajustes</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] font-bold mb-6 text-white/50">Contacto</h4>
              <p className="text-library-light/80 mb-4">¿Tienes alguna sugerencia?</p>
              <a href="mailto:gaudiosomarcojuan@gmail.com" className="text-white hover:underline">gaudiosomarcojuan@gmail.com</a>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-white/10 text-center text-white/30 text-xs uppercase tracking-widest">
            © 2026 Bibliotheca - Inspirado en Elejandria
          </div>
        </footer>
      </div>
    </Router>
  );
}