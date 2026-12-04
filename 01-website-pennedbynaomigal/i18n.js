/* ============================================================
   i18n — hand-written Spanish for the heARTist site.
   The React app renders in English (source stays directly
   editable); this layer swaps visible text to Spanish when the
   viewer's language is Spanish (or they pick ES).

   Translations are ADAPTED, not literal — written in natural,
   warm Argentine Spanish (voseo) to carry the real meaning,
   tone and emotion of each line.

   Two dictionaries:
   • ES       — plain text nodes (English source string -> Spanish)
   • ES_HTML  — whole elements whose copy is broken up by inline
                <span>/<br> (the red-keyword headlines). Keyed by the
                element's full normalised textContent; the value is
                Spanish HTML that re-creates the red highlight on the
                equivalent Spanish word(s).
   ============================================================ */
(function () {
  "use strict";

  var RED = 'color:var(--marker-red)';

  // ---- whole-element headlines (they contain inline <span>/<br>) ----
  var ES_HTML = {
    // home — hero (fragments below also cover this; this keeps the line break clean)
    "I draw what I can'tbear to forget.":
      'Dibujo lo que no<br/>soporto <span style="' + RED + '">olvidar</span>.',
    "I draw what I can't bear to forget.":
      'Dibujo lo que no<br/>soporto <span style="' + RED + '">olvidar</span>.',
    "The pen is mightier than the sword.":
      'La <span style="' + RED + '">pluma</span> es más poderosa que la espada.',
    // home — reels
    "My latest reels.":
      'Mis últimos <span style="' + RED + '">reels</span>.',
    // home — final CTA
    "Want me to draw someone?":
      '¿Querés que dibuje a <span style="' + RED + '">alguien</span>?',
    // about — hero
    "Hi, I'm Naomi.":
      'Hola, soy <span style="' + RED + '">Naomi</span>.',
    // hostages — hero
    "Every face. Every status.":
      'Cada <span style="' + RED + '">rostro</span>. Cada <span style="' + RED + '">situación</span>.',
    "Every face, every status.":
      'Cada <span style="' + RED + '">rostro</span>, cada situación.',
    "Every name, every status.":
      'Cada <span style="' + RED + '">nombre</span>, cada situación.',
    // appearances — hero
    "I'll come to your school, your shul, your kitchen table.":
      'Voy a tu <span style="' + RED + '">escuela</span>, a tu <span style="' + RED + '">sinagoga</span>, a la <span style="' + RED + '">mesa de tu cocina</span>.',
    // news — hero
    "Press": 'Prensa',
    // shop — hero
    "Stickers, tees, books.Tiny acts of memory.":
      'Stickers, remeras, libros.<br/>Pequeños actos de <span style="' + RED + '">memoria</span>.',
    "Stickers, tees, books. Tiny acts of memory.":
      'Stickers, remeras, libros.<br/>Pequeños actos de <span style="' + RED + '">memoria</span>.',
    // foundation — hero headline (three verbs, red on the last)
    "Preserving memory.Educating generations.Honoring lives.":
      'Preservar la memoria.<br/>Educar generaciones.<br/><span style="' + RED + '">Honrar vidas.</span>',
    "Preserving memory. Educating generations. Honoring lives.":
      'Preservar la memoria.<br/>Educar generaciones.<br/><span style="' + RED + '">Honrar vidas.</span>',
    // foundation — donate headline
    "Right now, we're standing with the Bibas family.":
      'Ahora mismo, estamos con la <span style="' + RED + '">familia Bibas</span>.',
    // foundation — the Pirkei Avot charge (blockquote)
    "\"It is not up to you to finish the work, but neither are you free to desist from it.\"":
      '«No te toca a vos terminar la obra, pero tampoco sos libre de <span style="' + RED + '">abandonarla</span>».'
  };

  // ---- plain text dictionary (English source -> Spanish) ----
  var ES = {
    // ---------- chrome / nav / footer ----------
    "DAY": "DÍA",
    "Still waiting. Still drawing.": "Seguimos esperando. Seguimos dibujando.",
    "Bring them home": "Que vuelvan a casa",
    // home — the sword
    "I said that phrase for years while I was drawing. Tute went and made it real in steel and brass, with the words cut along the blade. Now it stands next to my markers.":
      "Esa frase la dije durante años mientras dibujaba. Tute la hizo de verdad, en acero y bronce, con las palabras grabadas a lo largo de la hoja. Ahora está al lado de mis marcadores.",
    "Made by Tute": "Hecha por Tute",
    "Hostages": "Rehenes",
    "About": "Sobre mí",
    "Appearances": "Agenda",
    "News": "Prensa",
    "Shop": "Tienda",
    "Commission": "Encargar",
    "Commission a portrait": "Encargar un retrato",
    "Commission a portrait →": "Encargar un retrato →",
    "@naomiygal on Instagram": "@naomiygal en Instagram",
    "The work": "La obra",
    "More": "Más",
    "Find me": "Dónde encontrarme",
    "A story": "Una historia",
    "About me": "Sobre mí",
    "The whole world was created for them.": "El mundo entero fue creado para ellos.",
    "Portraits, books, leaders, and the October 7 hostages. Drawn so no one becomes a number.":
      "Retratos, libros, líderes y los rehenes del 7 de octubre. Dibujados para que nadie se vuelva un número.",

    // ---------- home: hero (fragment fallback for the headline) ----------
    "I draw what I can't": "Dibujo lo que no",
    "bear to": "soporto",
    "forget": "olvidar",
    "Portraits, books, card decks. From October 7 hostages to presidents. One marker, one face at a time.":
      "Retratos, libros, mazos de cartas. De los rehenes del 7 de octubre a presidentes. Un marcador, un rostro a la vez.",
    "See the portraits →": "Ver los retratos →",
    "From October 7 hostages to presidents, drawn one face at a time.":
      "De los rehenes del 7 de octubre a presidentes, dibujados de a un rostro por vez.",
    "Someone you love, or someone the world shouldn't forget. Tell me who, and I'll start tonight.":
      "Alguien que amás, o alguien que el mundo no debería olvidar. Decime a quién y empiezo esta misma noche.",
    "My latest reels": "Mis últimos reels",

    // ---------- home: ticker ----------
    "Not a number": "No es un número",
    "Open the hostages page": "Abrir la página de rehenes",

    // ---------- home: hostages band ----------
    "Every face is a whole world.": "Cada rostro es un mundo entero.",
    "The full list →": "La lista completa →",
    "See more": "Ver más",
    "Open the full page →": "Abrir la página completa →",

    // ---------- home: reels ----------
    "My latest": "Mis últimos",
    "Open Instagram →": "Abrir Instagram →",
    "Friends and the future of freedom": "Amigos y el futuro de la libertad",
    "From Argentina to Brazil": "De Argentina a Brasil",
    "Opening night": "Noche de inauguración",
    "Hot off the press": "Recién salido de imprenta",
    "The best power tool": "La mejor herramienta",
    "In Forbes Argentina": "En Forbes Argentina",
    "Moshe & memory": "Moshé y la memoria",
    "Slashing inflation": "Motosierra a la inflación",
    "Why a nation remembers": "Por qué una nación recuerda",
    "After the exhibition": "Después de la muestra",
    "Milei books, ES & EN": "Libros de Milei, ES y EN",

    // ---------- home: next appearance strip ----------
    "Next appearance": "Próxima aparición",
    "All dates →": "Todas las fechas →",
    "Register": "Inscribirse",

    // ---------- home: the map (Latin America) ----------
    "Now I am drawing Brazil and Chile too.": "Ahora también dibujo Brasil y Chile.",
    "Latin America is turning toward liberty and I am drawing that turn. Everything started in Argentina with Milei. From there I kept going. Brazil showed up. Then Chile. And in every country I end up meeting people with an enormous heart.":
      "Latinoamérica está girando hacia la libertad y yo dibujo ese giro. Todo arrancó en la Argentina con Milei. De ahí seguí camino. Apareció Brasil. Después Chile. Y en cada país me termino cruzando con gente de un corazón enorme.",
    "Brazil": "Brasil",
    "Where everything started. I am still drawing here.": "Donde arrancó todo. Acá sigo dibujando.",
    "Chile came right after and I got there while the country was still making up its mind.":
      "Chile llegó enseguida y estuve ahí mientras el país todavía se estaba decidiendo.",
    "Now Brazil. I am behind Flávio Bolsonaro and I believe Brazil gets its turn.":
      "Ahora Brasil. Acompaño a Flávio Bolsonaro y confío en que a Brasil le llega su turno.",
    "More countries": "Más países",
    "Ask for a portrait": "Pedir un retrato",

    // ---------- home: about teaser ----------
    "Mother of six. Granddaughter of four survivors. Marker in hand.":
      "Madre de seis. Nieta de cuatro sobrevivientes. Marcador en mano.",
    "For most of my life I was the one drawing comic faces on lunch bags. Then October 7 happened, and I couldn't sleep, so I picked up a marker. I haven't put it down since.":
      "Durante casi toda mi vida fui la que dibujaba caritas graciosas en las bolsitas del almuerzo. Después llegó el 7 de octubre, no podía dormir y agarré un marcador. No lo solté nunca más.",
    "Read my story →": "Leer mi historia →",

    // ---------- home: final CTA (fragment fallback) ----------
    "Want me to draw": "¿Querés que dibuje a",
    "someone": "alguien",
    "A loved one, a leader, a moment. Tell me who. I'll start tonight.":
      "Un ser querido, un líder, un momento. Decime a quién. Empiezo esta misma noche.",
    "Invite Naomi": "Invitar a Naomi",

    // ---------- hostages page ----------
    "IN MEMORY": "EN MEMORIA",
    "We keep telling their stories.": "Seguimos contando sus historias.",
    "The full list, in alphabetical order. Search a name or a place, or open a name to read their line.":
      "La lista completa, en orden alfabético. Buscá un nombre o un lugar, o abrí un nombre para leer su línea.",
    "names shown": "nombres en la lista",
    "Jump to a letter": "Ir a una letra",
    "All": "Todos",
    "Still held": "Aún cautivos",
    "Home": "En casa",
    "Of blessed memory": "De bendita memoria",
    "Search a name or a place": "Buscá un nombre o un lugar",
    "Search hostages by name or place": "Buscar rehenes por nombre o lugar",
    "No one matches that search.": "Nadie coincide con esa búsqueda.",
    "Clear search": "Borrar búsqueda",
    "Close": "Cerrar",
    // uppercase portrait tags
    "STILL HELD": "AÚN CAUTIVOS",
    "HOME": "EN CASA",

    // ---------- speaking / appearances ----------
    "Talks, exhibitions, gallery openings, live-drawing nights, school visits. I bring markers, the booklets, and the stories families have trusted me with. I draw while I talk. By the end of the night you'll know names you didn't know this morning.":
      "Charlas, muestras, inauguraciones, noches de dibujo en vivo, visitas a escuelas: llevo los marcadores, los cuadernillos y las historias que las familias me confiaron. Dibujo mientras hablo. Cuando termina la noche, vas a conocer nombres que esta mañana no conocías.",
    "Where I've been": "Dónde estuve",
    "On the calendar": "En la agenda",
    "What's coming up next.": "Lo que se viene.",
    "Exhibitions, talks and live-drawing nights.": "Muestras, charlas y noches de dibujo en vivo.",
    "Upcoming": "Próximo",
    "Past": "Pasado",
    "Booking": "Contrataciones",
    "Tell me about your event.": "Contame sobre tu evento.",
    "I take a limited number of talks, exhibitions and live-drawing nights each season. Send me your event and your dates, and I'll write back to find a time that works.":
      "Cada temporada tomo un número limitado de charlas, muestras y noches de dibujo en vivo. Mandame tu evento y tus fechas, y te respondo para encontrar un momento que funcione.",
    "No public dates on the calendar right now.": "Por ahora no hay fechas públicas en la agenda.",

    // event date-chip months
    "APR": "ABR",
    // event kinds
    "By invitation": "Por invitación",
    "Release": "Lanzamiento",
    "Exhibition": "Muestra",
    "Group exhibition": "Muestra colectiva",
    "Exhibition + talk": "Muestra + charla",
    "Live-drawing night": "Noche de dibujo en vivo",
    // event titles
    "Naomi Gal in Buenos Aires": "Naomi Gal en Buenos Aires",
    "Naomi comes to Buenos Aires": "Naomi llega a Buenos Aires",
    "Tuesday, September 15, 2026": "Martes 15 de septiembre de 2026",
    "Doors and accreditation from 9:30 AM.": "Acreditación desde las 9:30.",
    "The MAGA Card Set: Milei Edition": "El set de cartas MAGA: Edición Milei",
    "The MAGA Card Set: Trump Edition": "El set de cartas MAGA: Edición Trump",
    "Congreso 120: “It could have been you”": "Congreso 120: «Podría haber sido vos»",
    "Am Israel Jai: The Great Jewish Exhibition": "Am Israel Jai: La gran muestra judía",
    "Palermo pop-up & La Derecha Fest": "Muestra en Palermo y La Derecha Fest",
    "Herzliya Exhibition": "Muestra en Herzliya",
    "The Golda Club presents: The Vent Vault": "The Golda Club presenta: The Vent Vault",
    // event places
    "Released worldwide": "Lanzado en todo el mundo",
    "Barcelona, Spain": "Barcelona, España",
    "Toronto, Canada": "Toronto, Canadá",
    // event descriptions
    "Naomi shows her portraits of President Milei and of the ideas of liberty in Argentina. The same hand that has been drawing the stories of the October 7 hostages, one by one, now on the figures and symbols the country is arguing about.":
      "Naomi muestra en la Argentina sus retratos del Presidente Milei y de las ideas de la libertad: la misma mano que viene dibujando, una por una, las historias de los rehenes del 7 de octubre, ahora sobre las figuras y los símbolos que discute el país.",
    "Naomi traveled to Argentina to receive a recognition from artist “Tute” Di Tella, the hand behind Milei’s chainsaw kept in his office, the one Elon Musk raised on stage, and “The Golden Age” made for Trump.":
      "Naomi viajó a la Argentina para recibir un reconocimiento del artista «Tute» Di Tella: la mano detrás de la motosierra de Milei que guarda en su despacho, la que Elon Musk levantó en el escenario y «The Golden Age» hecha para Trump.",
    "The Milei Edition of the hand-drawn MAGA card set. The libertarian moment in marker, from the President to the figures around him.":
      "La Edición Milei del set de cartas MAGA dibujado a mano: el momento libertario en marcador, del Presidente a las figuras que lo rodean.",
    "A hand-drawn card set of the American political moment, featuring Trump, Rubio, Vance, Noem and more, alongside a book dedicated to activist Charlie Kirk.":
      "Un set de cartas dibujado a mano del momento político estadounidense, con Trump, Rubio, Vance, Noem y más, junto a un libro dedicado al activista Charlie Kirk.",
    "A solo exhibition marking the 120th anniversary of the Argentine Congress. It opens at a mirror reading “It could have been you,” walks through the hostages and Nova victims, and ends at a second mirror, because you are the one who can make a difference.":
      "Una muestra individual por los 120 años del Congreso argentino. Abre frente a un espejo que dice «Podría haber sido vos», recorre a los rehenes y a las víctimas de Nova, y termina en un segundo espejo: porque sos vos quien puede marcar la diferencia.",
    "A summer-long show of Israeli strength and pride. Naomi’s hostage portraits hung alongside dozens of artists, with all proceeds going to help survivors.":
      "Una muestra que duró todo el verano, sobre la fuerza y el orgullo de Israel. Los retratos de rehenes de Naomi se exhibieron junto a los de decenas de artistas, y todo lo recaudado fue para ayudar a los sobrevivientes.",
    "A neighborhood exhibition in Palermo, visited by “Tute” Di Tella, the artist behind the chainsaws, plus campaign stops and a live-drawing night across the city.":
      "Una muestra barrial en Palermo, que visitó «Tute» Di Tella, el artista detrás de las motosierras, además de paradas de campaña y una noche de dibujo en vivo por la ciudad.",
    "Naomi’s first municipal show, mounted after she connected with the family of released hostage Omer Shem Tov. The drawings met the families they were made for.":
      "La primera muestra municipal de Naomi, montada después de que conectara con la familia del rehén liberado Omer Shem Tov. Los dibujos se encontraron con las familias para las que fueron hechos.",
    "An evening of stories, stand-up and live drawing, with markers out, the booklets passed around and names learned that no one knew that morning.":
      "Una noche de historias, stand-up y dibujo en vivo: los marcadores afuera, los cuadernillos pasando de mano en mano y nombres que nadie conocía esa mañana.",

    // ---------- support / commission ----------
    "Tell me who to draw.": "Decime a quién dibujar.",
    "One small true detail is enough. The song they hum, the soup they cook. I'll start tonight.":
      "Alcanza con un pequeño detalle verdadero: la canción que tararean, la sopa que cocinan. Empiezo esta misma noche.",
    "Payments process through PayPal. Naomi receives your brief by email instantly. Replies within 7 days.":
      "Los pagos se procesan con PayPal. Naomi recibe tu pedido por correo al instante y responde dentro de los 7 días.",

    // ---------- shop ----------
    "Carry a portrait. Start a conversation. Keep a name where people can see it.":
      "Llevá un retrato. Empezá una conversación. Mantené un nombre a la vista.",
    "Buy on Shopify": "Comprar en Shopify",
    "Want a custom portrait?": "¿Querés un retrato a medida?",
    "Tell Naomi who to draw. She'll start tonight.": "Decile a Naomi a quién dibujar. Empieza esta misma noche.",
    "Loading the shop…": "Cargando la tienda…",

    // ---------- story (Bipin booklet) ----------
    "← Back to the gallery": "← Volver a la galería",
    "Bipin came from Nepal to learn farming. He sheltered eight friends in a bomb shelter.":
      "Bipin vino de Nepal para aprender a trabajar la tierra. Refugió a ocho amigos en un refugio antibombas.",
    "Sign the petition": "Firmar la petición",
    "Order a printed booklet": "Pedir un cuadernillo impreso",
    "Share his story →": "Compartir su historia →",
    "Originals are gifted to the families.": "Los originales se regalan a las familias.",
    "Booklet page": "Cuadernillo, página",
    "of 10": "de 10",
    "From the booklet": "Del cuadernillo",
    "heARTist booklet #003": "Cuadernillo heARTist #003",
    "Born 2001, Nepal": "Nació en 2001, Nepal",
    "marker on paper": "marcador sobre papel",
    "Drag to share. Gifted to family.": "Compartí. Regalado a la familia.",
    "↳ a photo of his homecoming goes here.": "↳ acá va una foto de su regreso a casa.",
    "Day 100. The first page I drew.": "Día 100. La primera página que dibujé.",
    "A boy from Kanchanpur": "Un chico de Kanchanpur",
    "Bipin grew up in a village where the goats outnumbered the children. He liked his school uniform pressed.":
      "Bipin creció en un pueblo donde había más cabras que chicos. Le gustaba el uniforme de la escuela bien planchado.",
    "Across the sea": "Del otro lado del mar",
    "He came to Israel to study agriculture. He sent his mother a photo of an avocado tree the day he arrived.":
      "Vino a Israel a estudiar agricultura. El día que llegó le mandó a su mamá una foto de una palta en el árbol.",
    "October 7": "7 de octubre",
    "When the sirens started, Bipin pulled eight friends into a shelter. He held the door.":
      "Cuando empezaron las sirenas, Bipin metió a ocho amigos en un refugio. Sostuvo la puerta.",
    "The friends he saved": "Los amigos que salvó",
    "They came home. He did not. They speak his name like a prayer.":
      "Ellos volvieron a casa. Él no. Dicen su nombre como una oración.",
    "His mother": "Su madre",
    "She lights a lamp every night, and has not missed a single one.":
      "Enciende una lámpara cada noche, y no se salteó ni una sola.",
    "Things he loves": "Lo que ama",
    "Cricket. Strong tea. The smell of fresh paper. His mother's laugh on a long phone call.":
      "El críquet. El té cargado. El olor del papel nuevo. La risa de su mamá en una llamada larga.",
    "A message for him": "Un mensaje para él",
    "Bipin, wherever you are: your friends still set a chair for you at dinner.":
      "Bipin, dondequiera que estés: tus amigos todavía te guardan una silla en la mesa.",
    "The waiting": "La espera",
    "Every day I draw him again, and every day his face comes back a little different. Hope has many faces.":
      "Cada día lo vuelvo a dibujar, y cada día su rostro vuelve un poco distinto. La esperanza tiene muchos rostros.",
    "Bring him home": "Que vuelva a casa",
    "Sign. Share. Speak his name. Keep the lamp lit.":
      "Firmá. Compartí. Decí su nombre. Mantené la lámpara encendida.",

    // ---------- about page ----------
    "I'm a mother of six and a grandmother in Toronto, one of nine children and the granddaughter of four Holocaust survivors. I never went to art school.":
      "Soy madre de seis y abuela, vivo en Toronto: una de nueve hermanos, nieta de cuatro sobrevivientes del Holocausto. Nunca fui a una escuela de arte.",
    "I draw what I can't bear to forget: the hostages, the families, the leaders, the small soft details that keep a person from becoming a number. I work on Israeli hours, three in the morning my time, with one marker and a kitchen table.":
      "Dibujo lo que no soporto olvidar: los rehenes, las familias, los líderes, los pequeños detalles tiernos que evitan que una persona se vuelva un número. Trabajo con horario de Israel, a las tres de la mañana en mi zona, con un marcador y la mesa de la cocina.",
    "Ask me to draw someone": "Pedime que dibuje a alguien",
    "Invite me to speak": "Invitame a dar una charla",
    "one of nine children": "una de nueve hermanos",
    "grandparents who survived the Shoah": "abuelos que sobrevivieron a la Shoá",
    "children of my own": "hijos propios",
    "days of silence before the first marker": "días de silencio antes del primer marcador",
    "days drawing, without stopping": "días dibujando, sin parar",
    "pages across four volumes": "páginas en cuatro tomos",
    "How I got here.": "Cómo llegué hasta acá.",
    "Before": "Antes",
    "Oct 7, 2023": "7 oct. 2023",
    "Day 100": "Día 100",
    "The booklets": "Los cuadernillos",
    "Today": "Hoy",
    "One of nine": "Una de nueve",
    "A mother's table": "La mesa de una madre",
    "The morning": "La mañana",
    "One marker": "Un marcador",
    "Nine pages each": "Nueve páginas cada uno",
    "Seen around the world": "Vista en todo el mundo",
    "I grew up in a haredi family, the granddaughter of four Holocaust survivors. The first faces I ever drew were comic cartoons for my own children, tucked into their lunch bags.":
      "Crecí en una familia haredí, nieta de cuatro sobrevivientes del Holocausto. Las primeras caras que dibujé fueron caricaturas para mis propios hijos, metidas en sus bolsitas del almuerzo.",
    "Six children, and then grandchildren. I cover my hair, keep a home, once did a little late-night stand-up. Art stayed small and private.":
      "Seis hijos, y después nietos. Me cubro el pelo, llevo adelante una casa y alguna vez hice un poco de stand-up de trasnoche. El arte se mantuvo chico y privado.",
    "About 1,200 people were killed and 251 taken hostage. I sat with my coffee and the news, and I couldn't draw. I didn't draw for a hundred days.":
      "Mataron a unas 1.200 personas y se llevaron a 251 como rehenes. Me senté con mi café frente a las noticias, y no podía dibujar. No dibujé durante cien días.",
    "On the hundredth day of captivity I picked up a marker and drew a hostage's face. I posted it. I've drawn almost every day since, often in real time, as the news breaks.":
      "En el día cien del cautiverio agarré un marcador y dibujé el rostro de un rehén. Lo publiqué. Desde entonces dibujo casi todos los días, muchas veces en tiempo real, mientras estalla la noticia.",
    "For every victim I make a nine-page booklet of their life, ending in a blank reunion page to fill in when they come home. Four volumes now, more than 2,000 pages, drawn in eleven months.":
      "Por cada víctima hago un cuadernillo de nueve páginas sobre su vida, que termina en una página de reencuentro en blanco para completar cuando vuelva a casa. Ya son cuatro tomos: más de 2.000 páginas, dibujadas en once meses.",
    "A share from President Milei carried one drawing from a thousand views to five million. The work has hung in Herzliya and in Barcelona's \"Am Israel Jai.\" I still keep Israeli hours: three in the morning, my time.":
      "Un posteo del presidente Milei llevó un dibujo de mil visitas a cinco millones. La obra se expuso en Herzliya y en el «Am Israel Jai» de Barcelona. Sigo con horario israelí: las tres de la mañana, mi hora.",
    "The Talmud says the whole world was created for one person. I draw like that's literally true.":
      "El Talmud dice que el mundo entero fue creado para una sola persona. Dibujo como si eso fuera literalmente cierto.",

    // ---------- news / press page ----------
    "The drawings went from hostage squares in Israel to a hall in the Argentine Congress. Here is what got written along the way.":
      "Los dibujos fueron desde las plazas de los rehenes en Israel hasta una sala del Congreso argentino. Esto es lo que se escribió en el camino.",
    "More coverage": "Más notas",
    "Read the story": "Leer la nota",
    "In the press": "En la prensa",
    "Press": "Prensa",
    "Previous": "Anterior",
    "Next": "Siguiente",
    "Writing a story?": "¿Estás escribiendo una nota?",
    "For interviews, images, or to cover an exhibition, get in touch and I'll send what you need.":
      "Para entrevistas, imágenes o para cubrir una muestra, escribime y te mando lo que necesites.",
    "Get in touch": "Escribime",
    // press kickers
    "Lifestyle": "Estilo de vida",
    "Profile": "Perfil",
    "Press release": "Comunicado",
    "Feature": "Nota de tapa",
    // press dates
    "November 2025": "Noviembre de 2025",
    "February 20, 2026": "20 de febrero de 2026",
    "February 2026": "Febrero de 2026",
    "Open the original ↗": "Ver la nota original ↗",
    // press article: Círculo de Suboficiales de la PNA
    "Círculo de Suboficiales de la PNA": "Círculo de Suboficiales de la PNA",
    "September 2026": "Septiembre 2026",
    "Institutional": "Institucional",
    "Naomi Gal visited the CSPNA. Art, memory and a meeting at our central house":
      "Naomi Gal visitó el CSPNA. Arte, memoria y encuentro en nuestra sede central",
    "The Círculo received the Canadian artist at its central house on Carlos Calvo 1337, with a show of framed drawings, a talk with the members and an exchange of presents.":
      "El Círculo recibió a la artista canadiense en su Sede Central de Carlos Calvo 1337, con una muestra de dibujos enmarcados, una charla con los asociados y un intercambio de presentes.",
    "The Círculo de Suboficiales de la Prefectura Naval Argentina received Naomi Gal at its central house, for a day built around the way she tells stories with a marker in her hand.":
      "El Círculo de Suboficiales de la Prefectura Naval Argentina recibió en su Sede Central a Naomi Gal, en una jornada armada alrededor de su forma de contar historias con un marcador en la mano.",
    "She showed part of her work and walked the guests through the road that took her to turn what is happening now into hand-drawn portraits. The halls held a wide selection of framed drawings, and the day included an exchange with the authorities and guests and moments of institutional recognition.":
      "Gal presentó parte de sus trabajos y compartió el recorrido que la llevó a transformar acontecimientos contemporáneos en retratos hechos a mano. Los salones exhibieron una amplia selección de ilustraciones enmarcadas, y la jornada incluyó un intercambio con autoridades e invitados y momentos de reconocimiento institucional.",
    "Gal reached a wider audience in 2024, with a series dedicated to the people taken during the Hamas attacks of October 7, 2023 in Israel. She drew their faces in marker and wrote their stories beside them, and that work grew into dozens of illustrated stories and several publications.":
      "Gal alcanzó mayor proyección en 2024, con una serie dedicada a las personas secuestradas durante los ataques de Hamás del 7 de octubre de 2023 en Israel. Dibujó sus rostros con marcadores y escribió sus historias al lado, y ese trabajo derivó en decenas de historias ilustradas y varias publicaciones.",
    "Her tie to Argentina grew through 2025, when she came to Buenos Aires, exhibited in Palermo and began drawing Argentine events and figures. In 2026 her work reached the Congress, while she was also working on the Malvinas and on figures of Argentine culture such as Jorge Luis Borges.":
      "Su vínculo con la Argentina se intensificó durante 2025, cuando viajó a Buenos Aires, expuso en Palermo y empezó a dibujar acontecimientos y protagonistas argentinos. En 2026 su obra llegó al Congreso, mientras avanzaba con las Islas Malvinas y con figuras de la cultura argentina como Jorge Luis Borges.",
    "The visit was part of the work the Círculo does on culture and meeting places for its members, under the presidency of AM (RE) Gabriel Sampietro, which for a day turned the central house into a room where people gathered around art.":
      "La visita formó parte del trabajo del Círculo por la cultura y los espacios de encuentro para sus asociados, bajo la presidencia del AM (RE) Gabriel Sampietro, que por un día convirtió la Sede Central en un ámbito de encuentro alrededor del arte.",
    // press article — Forbes
    "The Canadian artist who won over Javier Milei with her drawings of the Gaza hostages":
      "La artista canadiense que conquistó a Javier Milei con sus dibujos de los rehenes de Gaza",
    "Naomi Gal, granddaughter of Holocaust survivors, draws stories of pain and hope in real time. The work reached Milei, who shared it with his followers. Now she is seeking partners in Argentina to turn her art into a publishing project.":
      "Naomi Gal, nieta de sobrevivientes del Holocausto, dibuja historias de dolor y esperanza en tiempo real. La obra llegó a Milei, que la compartió con sus seguidores. Ahora busca socios en la Argentina para convertir su arte en un proyecto editorial.",
    "By Marcos Rodolosi. Naomi Gal draws in real time, one marker, one face at a time, stories of pain and hope. The granddaughter of four Holocaust survivors, she made the hostages of October 7 her subject long before anyone outside Israel knew her name.":
      "Por Marcos Rodolosi. Naomi Gal dibuja en tiempo real: un marcador, un rostro a la vez, historias de dolor y esperanza. Nieta de cuatro sobrevivientes del Holocausto, hizo de los rehenes del 7 de octubre su tema mucho antes de que alguien fuera de Israel conociera su nombre.",
    "Then President Javier Milei began resharing the work, and her drawings of the hostages found an audience of millions almost overnight.":
      "Después el presidente Javier Milei empezó a recompartir la obra, y sus dibujos de los rehenes encontraron una audiencia de millones casi de un día para el otro.",
    "Today she is looking for partners and publishers in Argentina, a place to edit, produce and scale the project, and to finally turn the hand-made booklets into printed books.":
      "Hoy busca socios y editoriales en la Argentina: un lugar para editar, producir y hacer crecer el proyecto, y para convertir por fin los cuadernillos hechos a mano en libros impresos.",
    // press article — Senado
    "Opening of the exhibition “Congreso 120: Portraits that Change”":
      "Inauguración de la muestra «Congreso 120: Retratos que cambian»",
    "Tuesday, February 24 at 5 PM, in the Senate annex (Av. Entre Ríos 149): the show by Canadian artist Naomi Gal gathers more than thirty works portraying spaces, people and moments tied to the history of the Legislative Palace.":
      "El martes 24 de febrero a las 17 h, en el anexo del Senado (Av. Entre Ríos 149): la muestra de la artista canadiense Naomi Gal reúne más de treinta obras que retratan espacios, personas y momentos ligados a la historia del Palacio Legislativo.",
    "The proposal invites visitors to rediscover the Congress from another angle, putting its architecture, its daily life and the human dimension of those who inhabit it in the spotlight.":
      "La propuesta invita a redescubrir el Congreso desde otro ángulo, poniendo el foco en su arquitectura, su vida cotidiana y la dimensión humana de quienes lo habitan.",
    "Granddaughter of Holocaust survivors, Naomi Gal combines her personal experience with an artistic eye that seeks to make individual stories visible and to spark reflection through art.":
      "Nieta de sobrevivientes del Holocausto, Naomi Gal combina su experiencia personal con una mirada artística que busca hacer visibles las historias individuales y despertar la reflexión a través del arte.",
    "The exhibition stays open through the celebrations of the 120th anniversary of the Legislative Palace, offering the public an intimate walk through the history and life of the Congress.":
      "La muestra permanece abierta durante los festejos por los 120 años del Palacio Legislativo, y ofrece al público un recorrido íntimo por la historia y la vida del Congreso.",
    // press article — El Observador
    "From Canada to Milei: how Naomi Gal found in Argentina a new way to join art and politics":
      "De Canadá a Milei: cómo Naomi Gal encontró en la Argentina una nueva forma de unir arte y política",
    "The outsider captivated the president with her drawings of the Israeli hostages and, in little time, became one of the most active illustrators of the libertarian world. Today her work has expanded, honoring the culture of the country, valuing its roots, and capturing stories of every kind.":
      "La outsider cautivó al presidente con sus dibujos de los rehenes israelíes y, en poco tiempo, se convirtió en una de las ilustradoras más activas del mundo libertario. Hoy su obra se amplió: honra la cultura del país, valora sus raíces y captura historias de todo tipo.",
    "Some describe her as a political artist, though she prefers to call herself a “faithful narrator.” Naomi Gal is Canadian, a mother of six, and convinced that art can be a vehicle for telling stories.":
      "Algunos la describen como una artista política, aunque ella prefiere llamarse una «narradora fiel». Naomi Gal es canadiense, madre de seis, y está convencida de que el arte puede ser un vehículo para contar historias.",
    "Her project took shape a few months after the October 7, 2023 Hamas attack on Israel, when she set out to accompany the hostages’ families and make their stories visible. In time, that work drew her into President Javier Milei’s orbit and, almost without meaning to, she became one of the libertarian world’s most active illustrators.":
      "Su proyecto tomó forma unos meses después del ataque de Hamás a Israel del 7 de octubre de 2023, cuando se propuso acompañar a las familias de los rehenes y hacer visibles sus historias. Con el tiempo, ese trabajo la acercó a la órbita del presidente Javier Milei y, casi sin proponérselo, se convirtió en una de las ilustradoras más activas del mundo libertario.",
    "“Milei is showing an entire country how a profound change can happen,” she told El Observador USA.":
      "«Milei le está mostrando a todo un país cómo puede darse un cambio profundo», dijo a El Observador USA.",

    // ---------- books page (not currently routed, kept for completeness) ----------
    "Things you can hold.": "Cosas que podés tener en las manos.",
    "Four titles, each one a hundred pieces of marker on paper. Portraits of leaders, stories for grieving children, full decks you can shuffle. All available in my shop.":
      "Cuatro títulos, cada uno con cien piezas de marcador sobre papel. Retratos de líderes, historias para chicos en duelo, mazos completos para mezclar. Todo disponible en mi tienda.",
    "The Milei portrait deck": "El mazo de retratos de Milei",
    "52 cards, marker on paper": "52 cartas, marcador sobre papel",
    "Sketches of a Presidency": "Bocetos de una presidencia",
    "104-page hand-drawn book": "Libro dibujado a mano de 104 páginas",
    "The Soup that Waited": "La sopa que esperó",
    "A children's book for grieving kids": "Un libro para chicos en duelo",
    "World Leaders in marker": "Líderes del mundo en marcador",
    "A 32-card set": "Un set de 32 cartas",

    // ---------- HeARTwork Foundation ----------
    "Foundation": "Fundación",
    "Donate: Bibas family": "Donar: familia Bibas",
    "Through art, storytelling and remembrance, so that no life becomes a number.":
      "A través del arte, los relatos y la memoria, para que ninguna vida se vuelva un número.",
    "Support the Bibas family →": "Apoyar a la familia Bibas →",
    "Our mission ↓": "Nuestra misión ↓",
    "The Foundation carries that work forward: one face, one story, one booklet at a time, so it's kept, told and handed on to the next generation.":
      "La Fundación lleva ese trabajo adelante: un rostro, una historia, un cuadernillo por vez, para que se guarde, se cuente y se pase a la generación que viene.",
    "HeARTwork Foundation exists to preserve memory, teach the generations that follow, and honor lives through art, storytelling and remembrance.":
      "La Fundación HeARTwork existe para preservar la memoria, enseñarles a las generaciones que vienen y honrar vidas a través del arte, los relatos y el recuerdo.",
    "Preserving memory": "Preservar la memoria",
    "Keeping the record of lives and moments the world can't afford to forget.":
      "Guardar el registro de vidas y momentos que el mundo no puede darse el lujo de olvidar.",
    "Educating future generations": "Educar a las próximas generaciones",
    "Turning remembrance into teaching, so the next generation carries it.":
      "Convertir el recuerdo en enseñanza, para que la próxima generación lo lleve consigo.",
    "Honoring lives": "Honrar vidas",
    "Giving the person behind every name their face back, in art and in story.":
      "Devolverle su rostro a la persona que hay detrás de cada nombre, en el arte y en el relato.",
    "Registered, and building toward our launch.": "Registrados, y construyendo hacia el lanzamiento.",
    "As of June 2026, HeARTwork Foundation has completed its Ontario registration. We're aiming to begin full charitable operations in October 2026, once all the regulatory and registration requirements are in place.":
      "Desde junio de 2026, la Fundación HeARTwork completó su registro en Ontario. Queremos empezar a operar plenamente como entidad benéfica en octubre de 2026, una vez que estén dados todos los requisitos regulatorios y de registro.",
    "Incorporated in Ontario, Canada, under corporation number 1001647729, received in June 2026.":
      "Constituida en Ontario, Canadá, con el número de sociedad 1001647729, recibido en junio de 2026.",
    "We are still completing the non-profit and charitable registration requirements.":
      "Todavía estamos completando los requisitos de registro como entidad sin fines de lucro y benéfica.",
    "Full charitable operations are planned to begin in October 2026.":
      "La operación benéfica plena está prevista para octubre de 2026.",
    "A foundation still being built. The work it exists for is already happening.":
      "Una fundación que todavía se está construyendo. El trabajo por el que existe ya está pasando.",
    "Until the Foundation begins charitable operations, we're sending support to the Bibas family. Every contribution goes straight to them, through their official fund.":
      "Hasta que la Fundación empiece a operar como entidad benéfica, dirigimos el apoyo a la familia Bibas. Cada aporte llega directo a ellos, a través de su fondo oficial.",
    "Donate to the Bibas family →": "Donar a la familia Bibas →",
    "Donations are processed by jGive. HeARTwork Foundation does not collect these funds.":
      "Las donaciones las procesa jGive. La Fundación HeARTwork no recibe estos fondos."
  };

  // characters normalised so curly/straight quotes & nbsp all match
  function norm(s) {
    return s
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201C\u201D]/g, '"')
      .replace(/\u00A0/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  // build normalised lookup maps once
  var MAP = {};
  for (var k in ES) { if (ES.hasOwnProperty(k)) MAP[norm(k)] = ES[k]; }
  var MAP_HTML = {};
  for (var h in ES_HTML) { if (ES_HTML.hasOwnProperty(h)) MAP_HTML[norm(h)] = ES_HTML[h]; }

  // ---- language state ----
  var stored = null;
  try { stored = localStorage.getItem("ng_lang"); } catch (e) {}
  var browser = ((navigator.language || navigator.userLanguage || "") + "").toLowerCase().indexOf("es") === 0 ? "es" : "en";
  var LANG = stored || browser;
  window.NG_LANG = LANG;

  window.NG_setLang = function (lang) {
    try { localStorage.setItem("ng_lang", lang); } catch (e) {}
    window.location.reload();
  };

  // Public hook: the app calls this after a route change so a freshly
  // mounted page is translated even before the observer settles.
  window.NG_i18nRefresh = function () {};

  if (LANG !== "es") {
    // English: nothing to translate. Keep <html lang> accurate.
    try { document.documentElement.lang = "en"; } catch (e) {}
    return;
  }
  try { document.documentElement.lang = "es"; } catch (e) {}

  var ATTRS = ["placeholder", "aria-label", "title", "alt"];
  var busy = false;

  function translateText(node) {
    var raw = node.nodeValue;
    if (!raw || !raw.trim()) return;
    var t = MAP[norm(raw)];
    if (t == null) return;
    var lead = /^\s/.test(raw) ? " " : "";
    var trail = /\s$/.test(raw) ? " " : "";
    var next = lead + t + trail;
    if (node.nodeValue !== next) node.nodeValue = next;
  }

  function translateAttrs(el) {
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      if (!el.hasAttribute || !el.hasAttribute(a)) continue;
      var v = el.getAttribute(a);
      if (!v) continue;
      var t = MAP[norm(v)];
      if (t != null && v !== t) el.setAttribute(a, t);
    }
  }

  // whole-element headlines: replace innerHTML so the Spanish keeps its
  // red highlight on the right word(s). Once translated the element's
  // textContent is Spanish, which is no longer a key — so it never loops.
  function translateHtmlEls(scope) {
    if (!scope || !scope.querySelectorAll) return;
    var els = scope.querySelectorAll("h1,h2,blockquote");
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var html = MAP_HTML[norm(el.textContent || "")];
      if (html != null) el.innerHTML = html;
    }
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { translateText(root); return; }
    if (root.nodeType !== 1) return;
    if (root.nodeName === "SCRIPT" || root.nodeName === "STYLE") return;
    translateAttrs(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var n;
    while ((n = w.nextNode())) translateText(n);
    // attributes on descendants
    var els = root.querySelectorAll ? root.querySelectorAll("[placeholder],[aria-label],[title],[alt]") : [];
    for (var i = 0; i < els.length; i++) translateAttrs(els[i]);
  }

  function run() {
    if (busy) return;
    busy = true;
    try { translateHtmlEls(document.body); walk(document.body); } catch (e) {}
    busy = false;
  }

  window.NG_i18nRefresh = function () {
    run();
    [0, 60, 220, 600].forEach(function (d) { setTimeout(run, d); });
  };

  function start() {
    run();
    var target = document.getElementById("root") || document.body;
    var pending = false;
    var obs = new MutationObserver(function () {
      if (busy) return;
      if (pending) return;
      pending = true;
      requestAnimationFrame(function () {
        pending = false;
        run();
      });
    });
    obs.observe(target, { childList: true, subtree: true, characterData: true, attributes: true,
      attributeFilter: ATTRS });
    // a few delayed passes to catch late mounts (fonts, async render)
    [60, 200, 500, 1200].forEach(function (d) { setTimeout(run, d); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
