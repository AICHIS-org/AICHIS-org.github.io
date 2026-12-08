/* =========================================================================
   AICHIS — SITE CONTENT
   -------------------------------------------------------------------------
   This is the ONLY file you need to edit to change the website's text,
   members, or resources. No HTML/CSS knowledge required.

   HOW IT WORKS
   ------------
   Everything below is grouped by language: `es` (Español), `en` (English),
   `sv` (Svenska). Whatever you write for one language, write the equivalent
   for the other two so all versions stay in sync.

   - To change a piece of text  -> find it and edit the text between quotes.
   - To add a member            -> copy a { ... } block in the `members` list
                                    and change the values.
   - To add a resource          -> copy a { ... } block in the `resources`
                                    list and change the values.

   Tip: keep the quotes " " and commas , exactly as they are.
   ========================================================================= */

const CONTENT = {

  /* ================================ ESPAÑOL ============================== */
  es: {
    nav: {
      about: "Sobre nosotros",
      events: "Eventos",
      explora: "Explora Nobel",
      members: "Miembros",
      board: "Directiva",
      researchers: "Chilenos en Suecia",
      collaborations: "Colaboraciones",
      resources: "Recursos",
      contact: "Contacto",
    },
    hero: {
      title: "AICHIS",
      subtitle: "Asociación de Investigadores Chilenos en Suecia",
      cta: "Conócenos",
    },
    about: {
      title: "Sobre nosotros",
      lead: "Somos una comunidad de investigadoras e investigadores chilenos que viven y trabajan en Suecia. Nos une la ciencia, la colaboración y el deseo de tender puentes entre Chile y Suecia.",
      cards: [
        {
          title: "Nuestra misión",
          text: "Conectar y apoyar a la comunidad científica chilena en Suecia, fomentando la colaboración académica y el intercambio de conocimiento.",
        },
        {
          title: "Qué hacemos",
          text: "Organizamos encuentros, compartimos oportunidades y creamos redes entre investigadores de todas las disciplinas y etapas de carrera.",
        },
        {
          title: "Nuestra visión",
          text: "Ser un puente activo entre Chile y Suecia, impulsando la ciencia, la cultura y las oportunidades para las próximas generaciones.",
        },
      ],
    },
    events: {
      title: "Eventos",
      lead: "Encuentros, charlas y actividades de la comunidad. Inscríbete directamente en el calendario.",
      cta: "Ver todos los eventos en Luma",
    },
    explora: {
      title: "Explora Nobel",
      lead: "Nuestro proyecto insignia. Desde 2024, cada año llevamos a estudiantes de enseñanza media desde Chile a Suecia para vivir la Semana del Premio Nobel, acercándolos a la ciencia de primer nivel y a las personas que la hacen posible.",
      // Estado de la edición en curso — actualizar cuando haya novedades.
      statusLabel: "Edición 2026 · En Suecia",
      status: "¡Catalina Álvarez Chiguay, de la Región de Aysén, y Millaray Orrego Muñoz, de la Región de Atacama, ganadoras de Explora Nobel 2026, ya llegaron a Estocolmo! Les espera una semana llena de actividades de investigación y de turismo ligadas a la Semana del Premio Nobel: visitas a laboratorios y universidades, encuentros con la comunidad científica chilena en Suecia y un paseo por las luces de Nobel Week Lights.",
      videoCaption: "Llegada a Estocolmo · Edición 2026",
      // Estas palabras de `status` se vuelven un enlace a `link` (deben aparecer tal cual).
      statusLink: { text: "un paseo por las luces de Nobel Week Lights", link: "https://aichis-org.github.io/assets/docs/siguiendo-la-luz-nobel-week-lights-2026.pdf" },
      editionsLabel: "Recursos por edición",
      noResources: "Aún no hay recursos para esta edición.",
    },
    members: {
      title: "Miembros",
      lead: "AICHIS está abierta a investigadoras e investigadores chilenos que viven y trabajan en Suecia. ¿Quieres sumarte? Postula a través de nuestro formulario.",
      cta: "Postula a socio/a",
      updateCta: "¿Ya eres socio/a? Actualiza o agrega tu perfil",
      photoCaption: "Miembros de AICHIS junto al embajador de Chile en Suecia, Tucapel Jiménez, en la Embajada de Chile en Estocolmo, Suecia, 2023",
    },
    board: {
      title: "Directiva",
      lead: "Esta es la directiva de AICHIS para el período 2026.",
      historyTitle: "Directivas anteriores",
    },
    researchers: {
      title: "Chilenos en Suecia",
      lead: "Dónde están, y dónde han estado, los miembros de AICHIS a lo largo de Suecia. Cada planta muestra la etapa o el rol de esa persona: pasa el cursor o toca una para ver su trayectoria.",
      cta: "¿Eres o fuiste miembro? Agrega tu trayectoria",
      mapLabel: "Mapa de Suecia con los miembros de AICHIS",
      hint: "Pasa el cursor o toca una planta para ver su trayectoria. Usa los filtros para ver solo a algunas personas.",
      filterLabel: "Filtrar el mapa",
      current: "Actuales",
      past: "Anteriores",
      currentBadge: "Miembro actual",
      pastBadge: "Ex miembro",
      aichisTitle: "En AICHIS",
      historyTitle: "Trayectoria",
      noHistory: "Pronto agregaremos su trayectoria.",
      close: "Cerrar",
      otherUniversity: "Otra / sin universidad",
      showAll: "Mostrar a todos",
      now: "hoy",
      backToSweden: "Volver al mapa de Suecia",
      openWorld: "Ver su trayectoria en el mapa del mundo",
      zoomIn: "Acercar",
      zoomOut: "Alejar",
      zoomReset: "Ver toda Suecia",
      zoomHint: "Haz clic en el mapa para acercarte y arrástralo para moverte.",
      stages: {
        student: "Licenciatura o magíster",
        phd: "Doctorado",
        postdoc: "Postdoctorado",
        pi: "Profesor/a o investigador/a principal",
        researcher: "Investigador/a",
        professional: "Profesional",
      },
    },
    collaborations: {
      title: "Colaboraciones",
      lead: "Instituciones de confianza con las que trabajamos para acercar la ciencia de Chile y Suecia.",
    },
    resources: {
      title: "Recursos",
      lead: "Enlaces y materiales útiles para investigadores chilenos en Suecia. Iremos ampliando esta sección.",
    },
    contact: {
      title: "Contacto",
      lead: "¿Quieres colaborar, sumarte o saber más? Escríbenos y te responderemos.",
    },
    footer: {
      tagline: "Asociación de Investigadores Chilenos en Suecia",
      contributeTitle: "Ciencia abierta",
      contributeText: "Este sitio es de código abierto. ¿Encontraste un error o quieres sugerir un cambio? Cuéntanoslo en GitHub, o si te animas, propón directamente la mejora.",
      reportIssue: "Reportar un problema",
      proposeChange: "Proponer un cambio (Pull Request)",
    },
  },

  /* ================================ ENGLISH ============================== */
  en: {
    nav: {
      about: "About us",
      events: "Events",
      explora: "Explora Nobel",
      members: "Members",
      board: "Board",
      researchers: "Chileans in Sweden",
      collaborations: "Collaborations",
      resources: "Resources",
      contact: "Contact",
    },
    hero: {
      title: "AICHIS",
      subtitle: "Association of Chilean Researchers in Sweden",
      cta: "Learn more",
    },
    about: {
      title: "About us",
      lead: "We are a community of Chilean researchers living and working in Sweden. We are united by science, collaboration, and a wish to build bridges between Chile and Sweden.",
      cards: [
        {
          title: "Our mission",
          text: "To connect and support the Chilean scientific community in Sweden, fostering academic collaboration and knowledge exchange.",
        },
        {
          title: "What we do",
          text: "We organise meetups, share opportunities, and build networks among researchers across all disciplines and career stages.",
        },
        {
          title: "Our vision",
          text: "To be an active bridge between Chile and Sweden, advancing science, culture, and opportunities for the next generations.",
        },
      ],
    },
    events: {
      title: "Events",
      lead: "Meetups, talks and community activities. Sign up directly from the calendar.",
      cta: "See all events on Luma",
    },
    explora: {
      title: "Explora Nobel",
      lead: "Our flagship project. Every year since 2024 we have brought high-school students from Chile to Sweden to experience Nobel Prize Week, bringing them closer to world-class science and the people who make it happen.",
      videoCaption: "Arrival in Stockholm · 2026 edition",
      statusLink: { text: "a walk through the Nobel Week Lights", link: "https://aichis-org.github.io/assets/docs/siguiendo-la-luz-nobel-week-lights-2026.pdf" },
      // Status of the edition under way — update when there is news.
      statusLabel: "2026 edition · In Sweden",
      status: "Catalina Álvarez Chiguay, from the Aysén Region, and Millaray Orrego Muñoz, from the Atacama Region, the winners of Explora Nobel 2026, have arrived in Stockholm! Ahead of them is a week full of research activities and sightseeing around Nobel Prize Week: visits to laboratories and universities, meetings with the Chilean scientific community in Sweden, and a walk through the Nobel Week Lights.",
      editionsLabel: "Resources by edition",
      noResources: "No resources for this edition yet.",
    },
    members: {
      title: "Members",
      lead: "AICHIS is open to Chilean researchers living and working in Sweden. Want to join? Apply through our form.",
      cta: "Apply to become a member",
      updateCta: "Already a member? Update or add your profile",
      photoCaption: "AICHIS members with the Chilean Ambassador to Sweden, Tucapel Jiménez, at the Chilean Embassy in Stockholm, Sweden, 2023",
    },
    board: {
      title: "Board",
      lead: "This is the AICHIS board for the 2026 term.",
      historyTitle: "Previous boards",
    },
    researchers: {
      title: "Chileans in Sweden",
      lead: "Where AICHIS members are, and have been, across Sweden. Each plant shows the person's career stage or role: hover over or tap one to see their path.",
      cta: "Current or former member? Add your path",
      mapLabel: "Map of Sweden showing AICHIS members",
      hint: "Hover over or tap a plant to see their path. Use the filters to show only some people.",
      filterLabel: "Filter the map",
      current: "Current",
      past: "Former",
      currentBadge: "Current member",
      pastBadge: "Former member",
      aichisTitle: "At AICHIS",
      historyTitle: "Path",
      noHistory: "Their path will be added soon.",
      close: "Close",
      otherUniversity: "Other / no university",
      showAll: "Show everyone",
      now: "now",
      backToSweden: "Back to the map of Sweden",
      openWorld: "See their path on the world map",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      zoomReset: "Show all of Sweden",
      zoomHint: "Click on the map to zoom in, and drag it to move around.",
      stages: {
        student: "Bachelor's or master's",
        phd: "PhD",
        postdoc: "Postdoc",
        pi: "Professor or principal investigator",
        researcher: "Researcher",
        professional: "Professional",
      },
    },
    collaborations: {
      title: "Collaborations",
      lead: "Trusted institutions we work with to bring science in Chile and Sweden closer together.",
    },
    resources: {
      title: "Resources",
      lead: "Useful links and materials for Chilean researchers in Sweden. We will keep expanding this section.",
    },
    contact: {
      title: "Contact",
      lead: "Want to collaborate, join, or learn more? Write to us and we'll get back to you.",
    },
    footer: {
      tagline: "Association of Chilean Researchers in Sweden",
      contributeTitle: "Open science",
      contributeText: "This site is open source. Found something wrong or have a suggestion? Let us know on GitHub, or, if you like, propose the change yourself.",
      reportIssue: "Report an issue",
      proposeChange: "Propose a change (Pull Request)",
    },
  },

  /* ================================ SVENSKA ============================== */
  sv: {
    nav: {
      about: "Om oss",
      events: "Evenemang",
      explora: "Explora Nobel",
      members: "Medlemmar",
      board: "Styrelse",
      researchers: "Chilenare i Sverige",
      collaborations: "Samarbeten",
      resources: "Resurser",
      contact: "Kontakt",
    },
    hero: {
      title: "AICHIS",
      subtitle: "Föreningen för chilenska forskare i Sverige",
      cta: "Läs mer",
    },
    about: {
      title: "Om oss",
      lead: "Vi är en gemenskap av chilenska forskare som bor och arbetar i Sverige. Vi förenas av vetenskap, samarbete och en önskan att bygga broar mellan Chile och Sverige.",
      cards: [
        {
          title: "Vårt uppdrag",
          text: "Att koppla samman och stödja den chilenska forskargemenskapen i Sverige och främja akademiskt samarbete och kunskapsutbyte.",
        },
        {
          title: "Vad vi gör",
          text: "Vi anordnar träffar, delar möjligheter och bygger nätverk mellan forskare inom alla discipliner och karriärsteg.",
        },
        {
          title: "Vår vision",
          text: "Att vara en aktiv bro mellan Chile och Sverige som främjar vetenskap, kultur och möjligheter för kommande generationer.",
        },
      ],
    },
    events: {
      title: "Evenemang",
      lead: "Träffar, föredrag och aktiviteter för gemenskapen. Anmäl dig direkt i kalendern.",
      cta: "Se alla evenemang på Luma",
    },
    explora: {
      title: "Explora Nobel",
      lead: "Vårt flaggskeppsprojekt. Varje år sedan 2024 tar vi med gymnasieelever från Chile till Sverige för att uppleva Nobelveckan och komma närmare vetenskap i världsklass och de människor som gör den möjlig.",
      videoCaption: "Ankomsten till Stockholm · 2026 års upplaga",
      statusLink: { text: "en promenad bland Nobel Week Lights", link: "https://aichis-org.github.io/assets/docs/siguiendo-la-luz-nobel-week-lights-2026.pdf" },
      // Status för den pågående upplagan — uppdatera när det finns nyheter.
      statusLabel: "2026 års upplaga · I Sverige",
      status: "Catalina Álvarez Chiguay, från regionen Aysén, och Millaray Orrego Muñoz, från regionen Atacama, vinnarna av Explora Nobel 2026, har kommit till Stockholm! Framför dem väntar en vecka full av forskningsaktiviteter och turism kring Nobelveckan: besök på laboratorier och universitet, möten med det chilenska forskarsamhället i Sverige och en promenad bland Nobel Week Lights.",
      editionsLabel: "Resurser per upplaga",
      noResources: "Inga resurser för den här upplagan ännu.",
    },
    members: {
      title: "Medlemmar",
      lead: "AICHIS är öppen för chilenska forskare som bor och arbetar i Sverige. Vill du gå med? Ansök via vårt formulär.",
      cta: "Ansök om medlemskap",
      updateCta: "Redan medlem? Uppdatera eller lägg till din profil",
      photoCaption: "AICHIS-medlemmar med Chiles ambassadör i Sverige, Tucapel Jiménez, på Chiles ambassad i Stockholm, Sverige, 2023",
    },
    board: {
      title: "Styrelse",
      lead: "Detta är AICHIS styrelse för perioden 2026.",
      historyTitle: "Tidigare styrelser",
    },
    researchers: {
      title: "Chilenare i Sverige",
      lead: "Var AICHIS medlemmar finns, och har funnits, i Sverige. Varje växt visar personens karriärsteg eller roll: håll muspekaren över eller tryck på en för att se personens väg.",
      cta: "Nuvarande eller tidigare medlem? Lägg till din väg",
      mapLabel: "Karta över Sverige med AICHIS medlemmar",
      hint: "Håll muspekaren över eller tryck på en växt för att se personens väg. Använd filtren för att bara visa vissa personer.",
      filterLabel: "Filtrera kartan",
      current: "Nuvarande",
      past: "Tidigare",
      currentBadge: "Nuvarande medlem",
      pastBadge: "Tidigare medlem",
      aichisTitle: "I AICHIS",
      historyTitle: "Väg",
      noHistory: "Personens väg läggs till snart.",
      close: "Stäng",
      otherUniversity: "Annat / inget universitet",
      showAll: "Visa alla",
      now: "nu",
      backToSweden: "Tillbaka till Sverigekartan",
      openWorld: "Visa personens väg på världskartan",
      zoomIn: "Zooma in",
      zoomOut: "Zooma ut",
      zoomReset: "Visa hela Sverige",
      zoomHint: "Klicka på kartan för att zooma in och dra i den för att flytta runt.",
      stages: {
        student: "Kandidat eller master",
        phd: "Doktorand",
        postdoc: "Postdoktor",
        pi: "Professor eller huvudforskare",
        researcher: "Forskare",
        professional: "Yrkesverksam",
      },
    },
    collaborations: {
      title: "Samarbeten",
      lead: "Betrodda institutioner som vi samarbetar med för att föra vetenskapen i Chile och Sverige närmare varandra.",
    },
    resources: {
      title: "Resurser",
      lead: "Användbara länkar och material för chilenska forskare i Sverige. Vi fortsätter att utöka denna sektion.",
    },
    contact: {
      title: "Kontakt",
      lead: "Vill du samarbeta, gå med eller veta mer? Skriv till oss så återkommer vi.",
    },
    footer: {
      tagline: "Föreningen för chilenska forskare i Sverige",
      contributeTitle: "Öppen vetenskap",
      contributeText: "Den här webbplatsen är öppen källkod. Hittade du ett fel eller har ett förslag? Berätta för oss på GitHub, eller föreslå gärna ändringen själv.",
      reportIssue: "Rapportera ett problem",
      proposeChange: "Föreslå en ändring (Pull Request)",
    },
  },

};

/* =========================================================================
   EXPLORA NOBEL — EDITIONS
   -------------------------------------------------------------------------
   One entry per year; each year is shown as a tab in the Explora Nobel
   section. `state` is either "done" (already happened) or "upcoming" (in
   preparation) — it only changes the colour of the marker. `label` is shown
   under the year and can be translated.

   `resources` is that year's timeline: the videos, press articles, photo
   albums... shown when its tab is open, newest first.
   Leave it as [] if there is nothing yet. Each resource has:

   - `date`         when it was published, written "YYYY-MM-DD". It is not
                    shown on the page; it only decides the order.
   - `title`        translated per language.
   - `description`  one short line, translated per language.
   - `link`         where it leads.
   - `image`        optional preview picture, saved in assets/img/explora/
                    (landscape, about 480x360). Leave it out to show none.

   To add a resource, copy one { date, title, ... } block inside the year it
   belongs to. To add a year, copy a whole edition block.
   ========================================================================= */

const EXPLORA_EDITIONS = [
  {
    year: "2024",
    label: { es: "Primera edición", en: "First edition", sv: "Första upplagan" },
    state: "done",
    resources: [
      {
        date: "2025-09-10",
        title: {
          es: "Documental Explora Nobel 2024 — De Chile a Suecia",
          en: "Explora Nobel 2024 documentary — From Chile to Sweden",
          sv: "Dokumentären Explora Nobel 2024 — Från Chile till Sverige",
        },
        description: {
          es: "Documental · El viaje de la primera edición, en YouTube.",
          en: "Documentary · The journey of the first edition, on YouTube (in Spanish).",
          sv: "Dokumentär · Den första upplagans resa, på YouTube (på spanska).",
        },
        link: "https://www.youtube.com/watch?v=5yug9GZ8PjY",
        image: "assets/img/explora/2024-documentary.jpg",
      },
    ],
  },
  {
    year: "2025",
    label: { es: "Segunda edición realizada", en: "Second edition completed", sv: "Andra upplagan genomförd" },
    state: "done",
    resources: [
      {
        date: "2025-10-26",
        title: {
          es: "Entrevista en Radio Cooperativa · Parte 1",
          en: "Radio Cooperativa interview · Part 1",
          sv: "Intervju i Radio Cooperativa · Del 1",
        },
        description: {
          es: "Video corto · Presentación del proyecto Explora Nobel 2025 con Gustavo Monasterio.",
          en: "Short video · Introducing Explora Nobel 2025 with Gustavo Monasterio (in Spanish).",
          sv: "Kort video · Presentation av Explora Nobel 2025 med Gustavo Monasterio (på spanska).",
        },
        link: "https://www.youtube.com/shorts/sDMc_3L6ScU",
        image: "assets/img/explora/2025-radio-cooperativa-1.jpg",
      },
      {
        date: "2025-10-28",
        title: {
          es: "Entrevista en Radio Cooperativa · Parte 2",
          en: "Radio Cooperativa interview · Part 2",
          sv: "Intervju i Radio Cooperativa · Del 2",
        },
        description: {
          es: "Video corto · Cómo nació la idea de Explora Nobel.",
          en: "Short video · How the idea for Explora Nobel was born (in Spanish).",
          sv: "Kort video · Hur idén till Explora Nobel föddes (på spanska).",
        },
        link: "https://www.youtube.com/shorts/cLHX5zCPcTc",
        image: "assets/img/explora/2025-radio-cooperativa-2.jpg",
      },
      {
        date: "2026-01-06",
        title: {
          es: "Explora Nobel 2025 | Ciencia chilena en la Semana Nobel",
          en: "Explora Nobel 2025 | Chilean science at Nobel Week",
          sv: "Explora Nobel 2025 | Chilensk vetenskap under Nobelveckan",
        },
        description: {
          es: "Video corto · Millaray y Alejandro en la Semana Nobel en Estocolmo.",
          en: "Short video · Millaray and Alejandro at Nobel Week in Stockholm.",
          sv: "Kort video · Millaray och Alejandro under Nobelveckan i Stockholm.",
        },
        link: "https://www.youtube.com/shorts/i1ya6VBoLyE",
        image: "assets/img/explora/2025-nobel-week-short.jpg",
      },
    ],
  },
  {
    year: "2026",
    label: { es: "En Suecia", en: "In Sweden", sv: "I Sverige" },
    state: "upcoming",
    resources: [
      {
        date: "2026-10-09",
        title: {
          es: "Estudiantes de Aysén y Atacama viajarán a Suecia a vivir la Semana Nobel junto a científicos chilenos",
          en: "Students from Aysén and Atacama will travel to Sweden for Nobel Week alongside Chilean scientists",
          sv: "Elever från Aysén och Atacama reser till Sverige för att uppleva Nobelveckan med chilenska forskare",
        },
        description: {
          es: "Prensa · Cooperativa Ciencia.",
          en: "Press · Cooperativa Ciencia (article in Spanish).",
          sv: "Press · Cooperativa Ciencia (artikel på spanska).",
        },
        link: "https://www.cooperativaciencia.cl/tendencias/2026/10/09/estudiantes-de-aysen-y-atacama-viajaran-a-suecia-a-vivir-la-semana-nobel-junto-a-cientificos-chilenos/",
        image: "assets/img/explora/2026-cooperativa-ciencia.jpg",
      },
      {
        date: "2026-10-12",
        title: {
          es: "Anunciamos a las ganadoras de Explora Nobel 2026 desde Estocolmo",
          en: "Announcing the Explora Nobel 2026 winners from Stockholm",
          sv: "Vi presenterar vinnarna av Explora Nobel 2026 från Stockholm",
        },
        description: {
          es: "Video corto · Anuncio en la Embajada de Chile en Suecia.",
          en: "Short video · Announcement at the Chilean Embassy in Sweden (in Spanish).",
          sv: "Kort video · Tillkännagivande på Chiles ambassad i Sverige (på spanska).",
        },
        link: "https://www.youtube.com/shorts/xxMEhad29S4",
        image: "assets/img/explora/2026-winners-announcement.jpg",
      },
      {
        date: "2026-12-07",
        title: {
          es: "¡Catalina y Millaray llegaron a Suecia!",
          en: "Catalina and Millaray have arrived in Sweden!",
          sv: "Catalina och Millaray har kommit till Sverige!",
        },
        description: {
          es: "Video corto · Su llegada a Estocolmo.",
          en: "Short video · Their arrival in Stockholm.",
          sv: "Kort video · Ankomsten till Stockholm.",
        },
        link: "https://www.youtube.com/shorts/_Y4DeO458VU",
        image: "assets/img/explora/2026-arrival-stockholm.jpg",
      },
      {
        date: "2026-12-08",
        title: {
          es: "Siguiendo la luz: el paseo por Nobel Week Lights 2026",
          en: "Following the light: the Nobel Week Lights 2026 walk",
          sv: "Följ ljuset: promenaden genom Nobel Week Lights 2026",
        },
        description: {
          es: "Guía (PDF) · El recorrido nocturno por Estocolmo de esta Semana Nobel, con mapa y 8 paradas.",
          en: "Guide (PDF, in Spanish) · The evening tour of Stockholm this Nobel Week, with a map and 8 stops.",
          sv: "Guide (pdf, på spanska) · Kvällsturen genom Stockholm under Nobelveckan, med karta och 8 stopp.",
        },
        link: "https://aichis-org.github.io/assets/docs/siguiendo-la-luz-nobel-week-lights-2026.pdf",
        image: "assets/img/explora/2026-nobel-week-lights-guide.jpg",
      },
    ],
  },
];

/* =========================================================================
   PROFILES  (people behind AICHIS)
   -------------------------------------------------------------------------
   One entry per person — `name`, `photo` and `link` are the same in every
   language and shown wherever that person appears. `photo` is optional —
   leave "" to show initials instead.

   Members and Board are both sorted by last name. That's guessed from
   `name` (last word, e.g. "Castro" in "Rodrigo Morales Castro") — which is
   wrong whenever someone's first (paternal) surname should be used instead,
   as is customary in Chile. Add `lastName: "Morales"` to fix it for that
   person; leave it out otherwise.

   What sections a person shows up in depends on which of these two extra
   keys they have:

   - `board`  { role }                       -> shows in the Board section.
   - `member` { role, field, institution,    -> shows in the Members section.
                email, linkedin, webpage }

   A person can have one, the other, or both (e.g. a board member who is
   also a paying member). Omit whichever doesn't apply — don't set it to {}.
   `role`/`field` are translated per language; reuse `ROLES.xxx` for board
   roles and `TBD` for member details that aren't confirmed yet.

   Inside `member`, only `role`, `field` and `institution` are required —
   `email`, `linkedin` and `webpage` are optional and shown as icons on the
   member's card. Leave any of these out entirely if unknown — don't set
   them to "".

   To add someone, copy one { ... } block below and edit the values.
   ========================================================================= */

const ROLES = {
  president: { es: "Presidenta", en: "President", sv: "Ordförande" },
  presidentM: { es: "Presidente", en: "President", sv: "Ordförande" },
  vicePresident: { es: "Vicepresidente", en: "Vice President", sv: "Vice ordförande" },
  secretary: { es: "Secretario", en: "Secretary", sv: "Sekreterare" },
  secretaryF: { es: "Secretaria", en: "Secretary", sv: "Sekreterare" },
  communications: { es: "Encargado de comunicaciones", en: "Communications Officer", sv: "Kommunikationsansvarig" },
  communicationsDirectorM: { es: "Director de Comunicaciones", en: "Communications Director", sv: "Kommunikationsdirektör" },
  communicationsDirectorF: { es: "Directora de Comunicaciones", en: "Communications Director", sv: "Kommunikationsdirektör" },
  treasurer: { es: "Tesorero", en: "Treasurer", sv: "Kassör" },
  treasurerF: { es: "Tesorera", en: "Treasurer", sv: "Kassör" },
  boardMember: { es: "Miembro titular", en: "Board Member", sv: "Styrelseledamot" },
  deputy: { es: "Miembro suplente", en: "Deputy Member", sv: "Suppleant" },
};

const TBD = { es: "Por confirmar", en: "To be confirmed", sv: "Att bekräftas" };

const PROFILES = [
  {
    name: "Carolina Oses",
    photo: "assets/img/profiles/carolina-oses.jpeg",
    link: "",
    board: { role: ROLES.president },
    member: {
      role: {
        es: "Investigadora, Gerente de Laboratorio, Coordinadora de Proyectos",
        en: "Researcher, Lab Manager, Project Coordinator",
        sv: "Forskare, Laboratoriechef, Projektsamordnare",
      },
      field: {
        es: "Proteómica Espacial y Multiómica",
        en: "Spatial Proteomics, and Multiomics",
        sv: "Spatial proteomik och multiomik",
      },
      institution: "KTH Royal Institute of Technology",
      email: "cdoses@gmail.com",
      linkedin: "https://www.linkedin.com/in/oses-carolina/",
      webpage: "https://www.linkedin.com/in/oses-carolina/",
    },
  },
  {
    name: "Rodrigo Morales Castro",
    lastName: "Morales",
    photo: "assets/img/profiles/rodrigo-morales.jpeg",
    link: "",
    board: { role: ROLES.treasurer },
    member: {
      role: { es: "Investigador", en: "Researcher", sv: "Forskare" },
      field: {
        es: "Inmunología, Biología Celular",
        en: "Immunology, Cell Biology",
        sv: "Immunologi, Cellbiologi",
      },
      institution: "Karolinska Institutet",
      email: "rodrigo.morales@ki.se",
    },
  },
  {
    name: "Markos Saravia Ramirez",
    lastName: "Saravia",
    photo: "",
    link: "",
    board: { role: ROLES.boardMember },
    member: {
      role: { es: "Estudiante de magíster", en: "Master's Student", sv: "Masterstudent" },
      field: {
        es: "Educación Comparada e Internacional",
        en: "Comparative and International Education",
        sv: "Jämförande och internationell pedagogik",
      },
      institution: "Stockholm University",
      email: "Ramirez.diego75@gmail.com",
    },
  },
  {
    name: "Giorgio Giusti",
    photo: "assets/img/profiles/giorgio-giusti.jpeg",
    link: "",
    board: { role: ROLES.boardMember },
    member: {
      role: {
        es: "Investigador independiente, artista y archivista",
        en: "Independent Researcher, Artist and Archivist",
        sv: "Oberoende forskare, konstnär och arkivarie",
      },
      field: { es: "Arte / Información", en: "Art / Information", sv: "Konst / Information" },
      institution: "Independent",
      email: "giorgio.giusti@gmail.com",
      linkedin: "https://www.linkedin.com/in/giorgio-giusti-80278298",
    },
  },
  {
    name: "Sofía Bobadilla",
    photo: "assets/img/profiles/sofia-bobadilla.jpg",
    link: "",
    board: { role: ROLES.boardMember },
    member: {
      role: { es: "Estudiante de doctorado", en: "PhD Student", sv: "Doktorand" },
      field: { es: "Investigación en Ingeniería de Software", en: "Software Engineering Research", sv: "Forskning inom mjukvaruteknik" },
      institution: "KTH Royal Institute of Technology",
      email: "sofbob@kth.se",
      linkedin: "https://www.linkedin.com/in/sofia-bobadilla-44462a21a",
      webpage: "https://sofiabobadilla.github.io/",
    },
  },
  {
    name: "Gustavo Monasterio",
    photo: "assets/img/profiles/gustavo-monasterio.jpeg",
    link: "",
    board: { role: ROLES.deputy },
    member: {
      role: {
        es: "Profesor Asistente/Investigador Principal",
        en: "Assistant Professor/Principal Investigator",
        sv: "Biträdande professor/Huvudforskare",
      },
      field: {
        es: "Inmunología mucosal y biología de glándulas exocrinas",
        en: "Mucosal Immunology and Exocrine Gland Biology",
        sv: "Mukosal immunologi och exokrin körtelbiologi",
      },
      institution: "Department of Medicine, Solna, Karolinska Institutet",
    },
  },
  {
    name: "Ignacio Verdugo",
    photo: "assets/img/profiles/ignacio-verdugo.jpeg",
    link: "",
    board: { role: ROLES.deputy },
    member: {
      role: { es: "Estudiante de doctorado", en: "PhD Student", sv: "Doktorand" },
      field: {
        es: "Física Médica de Radiaciones: Inmunorradioterapia",
        en: "Medical Radiation Physics: Immunoradiotherapy",
        sv: "Medicinsk strålningsfysik: immunoradioterapi",
      },
      institution: "Stockholm University - Karolinska Institutet",
      email: "ignacio.verdugo@fysik.su.se",
      linkedin: "https://www.linkedin.com/in/ignacio-verdugo-naranjo/",
      webpage: "https://ignacio-verdugo.github.io/ignacioverdugo.github.io/",
    },
  },
  {
    name: "Eduardo A. Sagredo",
    photo: "assets/img/profiles/eduardo-sagredo.jpeg",
    link: "",
    member: {
      role: { es: "Líder de Grupo (PhD)", en: "Group Leader (PhD)", sv: "Gruppledare (PhD)" },
      field: { es: "Biología del ARN", en: "RNA Biology", sv: "RNA-biologi" },
      institution: "Stockholm University",
    },
  },
  {
    name: "María José Pino",
    photo: "assets/img/profiles/maria-jose-pino.jpeg",
    link: "",
    member: {
      role: { es: "Estudiante de doctorado", en: "PhD Student", sv: "Doktorand" },
      field: { es: "Biología Espacial", en: "Spatial Biology", sv: "Spatial biologi" },
      institution: "Karolinska Institutet",
      email: "m.pinovsz@gmail.com",
      linkedin: "https://www.linkedin.com/in/mariajose-pino/",
    },
  },
  {
    name: "Alejandro Fonseca Cárdenas",
    lastName: "Fonseca",
    photo: "assets/img/profiles/alejandro-fonseca.jpeg",
    link: "",
    member: {
      role: { es: "Investigador", en: "Researcher", sv: "Forskare" },
      field: {
        es: "Biología Celular Vegetal",
        en: "Plant Cell Biology",
        sv: "Växtcellbiologi",
      },
      institution: "Swedish University of Agricultural Sciences (SLU)",
      email: "alfonc91@gmail.com",
      linkedin: "https://www.linkedin.com/in/alejandro-fonseca-cardenas/",
    },
  },
  {
    name: "Macarena Tejos Bravo",
    lastName: "Tejos",
    photo: "assets/img/profiles/macarena-tejos.jpeg",
    link: "",
    member: {
      role: { es: "Investigadora Postdoctoral", en: "Postdoc", sv: "Postdoktor" },
      field: {
        es: "Neuroinmunología del Dolor",
        en: "Pain Neuroimmunology",
        sv: "Smärtneuroimmunologi",
      },
      institution: "Karolinska Institutet",
      email: "macarena.tejos.bravo@ki.se",
    },
  },
  {
    name: "Alejandra San Juan",
    photo: "assets/img/profiles/alejandra-sanjuan.jpeg",
    link: "",
    member: {
      role: {
        es: "Psicóloga Escolar",
        en: "School Psychologist",
        sv: "Skolpsykolog",
      },
      field: {
        es: "Psicología Organizacional",
        en: "Organizational Psychology",
        sv: "Organisationspsykologi",
      },
      institution: "Central barn- och elevhälsa, UBK Upplands Väsby",
      email: "alejandra.sanjuan@hotmail.com",
      linkedin: "https://www.linkedin.com/in/alejandra-san-juan-a5186ba6",
    },
  },
  {
    name: "Albano Cáceres-Verschae",
    lastName: "Cáceres-Verschae",
    photo: "assets/img/profiles/albano-caceres.png",
    link: "",
    member: {
      role: { es: "Investigador Postdoctoral", en: "Postdoctoral Researcher", sv: "Postdoktor" },
      field: {
        es: "Biomarcadores para Predicción de Tratamiento, Vesículas Extracelulares, Comunicación Célula a Célula",
        en: "Biomarkers for Treatment Prediction, Extracellular Vesicles, Cell-to-Cell Communication",
        sv: "Biomarkörer för behandlingsprediktion, extracellulära vesiklar, cell-till-cell-kommunikation",
      },
      institution: "Karolinska Institutet",
      email: "albano.caceres.v@gmail.com",
      linkedin: "https://www.linkedin.com/in/albanocv/",
      webpage: "https://orcid.org/0000-0002-4057-6827",
    },
  },
  {
    name: "Marion Muñoz García",
    lastName: "Muñoz",
    photo: "",
    link: "",
    member: {
      role: { es: "Psicóloga", en: "Psychologist", sv: "Psykolog" },
      field: {
        es: "Psicología Infanto-Juvenil",
        en: "Child and Adolescent Psychology",
        sv: "Barn- och ungdomspsykologi",
      },
      institution: "Health center, Region Stockholm",
      email: "Psmarionmmg@gmail.com",
    },
  },
  {
    name: "Patricia Munoz Salvatierra",
    lastName: "Munoz",
    photo: "",
    link: "",
    member: {
      role: { es: "Investigadora", en: "Researcher", sv: "Forskare" },
      field: {
        es: "Aprendizaje Automático, Organoides y Biosensores",
        en: "Machine Learning, Organoids and Biosensing",
        sv: "Maskininlärning, organoider och biosensorer",
      },
      institution: "KTH Royal Institute of Technology - Stockholm University",
      email: "pams@kth.se",
      linkedin: "https://www.linkedin.com/in/patricia-munoz-7820962a3/",
    },
  },
  {
    name: "Paola Olguin Muñoz",
    lastName: "Olguin",
    photo: "assets/img/profiles/paola-olguin.jpeg",
    link: "",
    member: {
      role: { es: "Estudiante de magíster", en: "Master's Student", sv: "Masterstudent" },
      field: {
        es: "Arquitectura y Entorno Construido",
        en: "Architecture and Built Environment",
        sv: "Arkitektur och byggd miljö",
      },
      institution: "Swedish University of Agricultural Sciences (SLU)",
      email: "pola.olguin@gmail.com",
      linkedin: "https://www.linkedin.com/in/p-olguin-munoz/",
    },
  },
  {
    name: "Oscar Guillermo Ramírez Molina",
    lastName: "Ramírez",
    photo: "assets/img/profiles/oscar-ramirez.jpeg",
    link: "",
    member: {
      role: { es: "Postdoctorado", en: "Postdoc", sv: "Postdoktor" },
      field: {
        es: "Señalización colinérgica y función mitocondrial en la enfermedad de Alzheimer",
        en: "Cholinergic signaling and mitochondrial function in Alzheimer's disease",
        sv: "Kolinerg signalering och mitokondriell funktion vid Alzheimers sjukdom",
      },
      institution: "Karolinska Institutet",
      email: "oscar.ramirez.molina@ki.se",
      linkedin: "https://www.linkedin.com/in/oscar-ram%C3%ADrez-molina-427046101",
      webpage: "https://ki.se/en/people/oscar-ramirez-molina",
    },
  },
  // --- copy a block above to add another profile ---
];

/* =========================================================================
   BOARD HISTORY  (previous directivas)
   -------------------------------------------------------------------------
   `PROFILES` above only holds the *current* (2026) board — this list is for
   past years, shown under "Previous boards". One entry per year; `members`
   is a plain array of { name, role, photo } — `role` is translated per
   language (reuse `ROLES.xxx` or write a new `{ es, en, sv }` object).
   `photo` is optional — leave "" to show initials.
   Leave `members` empty (`[]`) until you have the real roster for that year.
   ========================================================================= */

const BOARD_HISTORY = [
  {
    year: 2025,
    members: [
      { name: "Eduardo A. Sagredo",    role: ROLES.presidentM,     photo: "assets/img/profiles/eduardo-sagredo.jpeg" },
      { name: "Gustavo Monasterio", role: ROLES.vicePresident,  photo: "assets/img/profiles/gustavo-monasterio.jpeg" },
      { name: "Rodrigo Morales Castro", role: ROLES.treasurer,  photo: "assets/img/profiles/rodrigo-morales.jpeg" },
      { name: "Markos Saravia Ramirez", role: ROLES.secretary,  photo: "" },
      { name: "Ignacio Verdugo",    role: ROLES.communicationsDirectorM, photo: "assets/img/profiles/ignacio-verdugo.jpeg" },
    ],
  },
  {
    year: 2024,
    members: [
      { name: "Eduardo A. Sagredo",       role: ROLES.presidentM,               photo: "assets/img/profiles/eduardo-sagredo.jpeg" },
      { name: "Gustavo Monasterio",    role: ROLES.vicePresident,            photo: "assets/img/profiles/gustavo-monasterio.jpeg" },
      { name: "Rodrigo Morales Castro", role: ROLES.treasurer,               photo: "assets/img/profiles/rodrigo-morales.jpeg" },
      { name: "Aristides Progulakis",  role: ROLES.communicationsDirectorM,  photo: "" },
      { name: "María José Pino",       role: ROLES.secretaryF,               photo: "assets/img/profiles/maria-jose-pino.jpeg" },
    ],
  },
  {
    year: 2023,
    members: [
      { name: "Gustavo Monasterio",  role: ROLES.presidentM,               photo: "assets/img/profiles/gustavo-monasterio.jpeg" },
      { name: "Eduardo A. Sagredo",     role: ROLES.vicePresident,            photo: "assets/img/profiles/eduardo-sagredo.jpeg" },
      { name: "Macarena Carrasco",   role: ROLES.treasurerF,               photo: "" },
      { name: "Carolina Mendez",     role: ROLES.communicationsDirectorF,  photo: "" },
      { name: "Rodrigo Morales Castro", role: ROLES.secretary,             photo: "assets/img/profiles/rodrigo-morales.jpeg" },
    ],
  },
];

/* =========================================================================
   CHILEANS IN SWEDEN  (map of current and past AICHIS members)
   -------------------------------------------------------------------------
   Every entry is drawn as a plant on the map of Sweden, at its university
   (or in its `city`, when it has none). The plant shows the person's career
   stage or role (`stage`):

   - "student"  bachelor's or master's student  -> a seed
   - "phd"      PhD student                     -> a seedling
   - "postdoc"  postdoc                         -> a young tree
   - "pi"       professor / principal investig. -> a big tree with fruit
   - "researcher"  researcher (no other stage)  -> a medium tree
   - "professional" works outside research,     -> a flower
                    e.g. a psychologist

   Each entry has:

   - `name`       if it matches someone in PROFILES, their photo, position,
                  field and institution are taken from there (and their board
                  roles from BOARD_HISTORY) — no need to repeat them here.
   - `stage`      one of the six above.
   - `city`       one of the names in CITIES below (add a city there if it's
                  missing).
   - `university` optional: one of the keys in UNIVERSITIES below. Visitors
                  can filter the map by university, and the person is drawn
                  at its address instead of the centre of their city.
   - `faculty`    optional: one of the keys under `faculties` of their
                  university in UNIVERSITIES (a faculty, school or campus).
                  The person is then drawn at that address. Without it, the
                  university's main address is used.
   - `current`    true for current members, false for former members.
   - `history`    optional: their path, newest first. When someone hovers
                  over or taps the person, it is listed on their card.
                  Clicking them opens a world map of their journey, with
                  arrows from country to country; moves inside Sweden are
                  drawn on the Sweden map. Each step is
                    { years, stage, role, place, city, country }
                  - `years`   e.g. "2019 – 2024" or "2025 – now"
                  - `stage`   one of the six above: picks the step's plant
                  - `role`    translated { es, en, sv } (or plain text)
                  - `place`   university or workplace
                  - `city`    for steps in Sweden: one of the names in CITIES
                  - `country` one of the keys in COUNTRIES (e.g. "Sweden")
                  Leave it out until we have it.

   Former members who aren't in PROFILES can also have `photo`, `field`
   ({ es, en, sv }) and `institution`.

   People living in the same city are spread out around it automatically.
   ========================================================================= */

// [latitude, longitude] of each city a member can be placed in.
const CITIES = {
  "Stockholm":    [59.33, 18.07],
  "Uppsala":      [59.86, 17.64],
  "Göteborg":     [57.71, 11.97],
  "Onsala":       [57.39, 11.92],
  "Malmö":        [55.60, 13.00],
  "Lund":         [55.70, 13.19],
  "Alnarp":       [55.66, 13.08],
  "Kristianstad": [56.03, 14.16],
  "Halmstad":     [56.67, 12.86],
  "Växjö":        [56.88, 14.81],
  "Kalmar":       [56.66, 16.36],
  "Karlskrona":   [56.16, 15.59],
  "Jönköping":    [57.78, 14.16],
  "Borås":        [57.72, 12.94],
  "Skövde":       [58.39, 13.85],
  "Trollhättan":  [58.28, 12.29],
  "Linköping":    [58.41, 15.62],
  "Norrköping":   [58.59, 16.19],
  "Visby":        [57.64, 18.30],
  "Örebro":       [59.27, 15.21],
  "Västerås":     [59.61, 16.55],
  "Eskilstuna":   [59.37, 16.51],
  "Södertälje":   [59.20, 17.63],
  "Karlstad":     [59.40, 13.50],
  "Falun":        [60.61, 15.63],
  "Gävle":        [60.67, 17.14],
  "Sundsvall":    [62.39, 17.31],
  "Östersund":    [63.18, 14.64],
  "Umeå":         [63.83, 20.26],
  "Luleå":        [65.58, 22.15],
  "Kiruna":       [67.86, 20.23],
  "Upplands Väsby": [59.52, 17.91],
};

// Countries a path step can be in: `name` is shown on the card and the world
// map, `at` is a [latitude, longitude] inside the country, where its stop is
// drawn on the world map. Add a country here if a path needs it.
const COUNTRIES = {
  "Sweden":         { name: { es: "Suecia", en: "Sweden", sv: "Sverige" }, at: [62.0, 15.0] },
  "Chile":          { name: { es: "Chile", en: "Chile", sv: "Chile" }, at: [-33.45, -70.67] },
  "Argentina":      { name: { es: "Argentina", en: "Argentina", sv: "Argentina" }, at: [-34.6, -58.4] },
  "Brazil":         { name: { es: "Brasil", en: "Brazil", sv: "Brasilien" }, at: [-23.5, -46.6] },
  "Peru":           { name: { es: "Perú", en: "Peru", sv: "Peru" }, at: [-12.05, -77.04] },
  "Colombia":       { name: { es: "Colombia", en: "Colombia", sv: "Colombia" }, at: [4.7, -74.07] },
  "Mexico":         { name: { es: "México", en: "Mexico", sv: "Mexiko" }, at: [19.43, -99.13] },
  "United States":  { name: { es: "Estados Unidos", en: "United States", sv: "USA" }, at: [39.0, -98.0] },
  "Canada":         { name: { es: "Canadá", en: "Canada", sv: "Kanada" }, at: [45.4, -75.7] },
  "United Kingdom": { name: { es: "Reino Unido", en: "United Kingdom", sv: "Storbritannien" }, at: [51.5, -0.13] },
  "Spain":          { name: { es: "España", en: "Spain", sv: "Spanien" }, at: [40.42, -3.7] },
  "France":         { name: { es: "Francia", en: "France", sv: "Frankrike" }, at: [48.86, 2.35] },
  "Germany":        { name: { es: "Alemania", en: "Germany", sv: "Tyskland" }, at: [52.52, 13.4] },
  "Netherlands":    { name: { es: "Países Bajos", en: "Netherlands", sv: "Nederländerna" }, at: [52.37, 4.9] },
  "Italy":          { name: { es: "Italia", en: "Italy", sv: "Italien" }, at: [41.9, 12.5] },
  "Switzerland":    { name: { es: "Suiza", en: "Switzerland", sv: "Schweiz" }, at: [46.95, 7.45] },
  "Denmark":        { name: { es: "Dinamarca", en: "Denmark", sv: "Danmark" }, at: [55.68, 12.57] },
  "Norway":         { name: { es: "Noruega", en: "Norway", sv: "Norge" }, at: [59.91, 10.75] },
  "Finland":        { name: { es: "Finlandia", en: "Finland", sv: "Finland" }, at: [60.17, 24.94] },
  "Australia":      { name: { es: "Australia", en: "Australia", sv: "Australien" }, at: [-27.47, 153.03] },
  "China":          { name: { es: "China", en: "China", sv: "Kina" }, at: [39.9, 116.4] },
  "Japan":          { name: { es: "Japón", en: "Japan", sv: "Japan" }, at: [35.68, 139.69] },
};

// Universities a member can be linked to, by the key used in MEMBER_MAP.
// A member is drawn at their university's address, or at their faculty's when
// their entry names one:
// - `name`      what the map's filter and labels show
// - `address`   the university's main visiting address
// - `at`        the [latitude, longitude] of that address
// - `faculties` its faculties, schools and campuses, by the key used for
//               `faculty` in MEMBER_MAP (the key is also the short name the
//               map shows, e.g. "KTH · EECS"); each has its `name`, the
//               `address` of its office and its `at`
// Addresses are the ones each university publishes; coordinates come from
// looking them up on openstreetmap.org.
const UNIVERSITIES = {
  "KTH": {
    name: "KTH",
    address: "Brinellvägen 8, Stockholm",
    at: [59.3498, 18.0708],
    faculties: {
      // the five schools (the address is each school's office), then KTH's other sites
      "ABE":          { name: "School of Architecture and the Built Environment", address: "Teknikringen 74D, Stockholm", at: [59.3499, 18.0736] },
      "EECS":         { name: "School of Electrical Engineering and Computer Science", address: "Lindstedtsvägen 3, Stockholm", at: [59.3469, 18.0733] },
      "CBH":          { name: "School of Engineering Sciences in Chemistry, Biotechnology and Health", address: "Teknikringen 26, 114 28 Stockholm", at: [59.3488, 18.0751] },
      "SCI":          { name: "School of Engineering Sciences", address: "Teknikringen 8, Stockholm", at: [59.3484, 18.072] },
      "ITM":          { name: "School of Industrial Engineering and Management", address: "Lindstedtsvägen 30, Stockholm", at: [59.3483, 18.0741] },
      "SciLifeLab":   { name: "KTH Solna (SciLifeLab)", address: "Tomtebodavägen 23A, 171 65 Solna", at: [59.3502, 18.0228] },
      "Flemingsberg": { name: "KTH Flemingsberg", address: "Hälsovägen 11C, 141 57 Huddinge", at: [59.2217, 17.9377] },
      "Kista":        { name: "KTH Kista", address: "Kistagången 16, Kista", at: [59.4051, 17.9493] },
      "Södertälje":   { name: "KTH Södertälje", address: "Kvarnbergagatan 12, Södertälje", at: [59.202, 17.6205] },
    },
  },
  "SU": {
    name: "Stockholm University",
    address: "Universitetsvägen 10A, Stockholm",
    at: [59.3625, 18.0586],
    faculties: {
      // all in Frescati, except the last two
      "Science":         { name: "Faculty of Science", address: "Universitetsvägen 14A, Stockholm", at: [59.3633, 18.0588] },
      "Humanities":      { name: "Faculty of Humanities", address: "Universitetsvägen 10A, Stockholm", at: [59.3625, 18.0586] },
      "Social Sciences": { name: "Faculty of Social Sciences", address: "Universitetsvägen 10A, Stockholm", at: [59.3625, 18.0586] },
      "Law":             { name: "Faculty of Law", address: "Universitetsvägen 10A, Stockholm", at: [59.3625, 18.0586] },
      "Albano":          { name: "Campus Albano", address: "Albanovägen 18, 114 19 Stockholm", at: [59.3548, 18.0571] },
      "Kista":           { name: "Campus Kista (Department of Computer and Systems Sciences)", address: "Borgarfjordsgatan 12, Kista", at: [59.4072, 17.9458] },
    },
  },
  "KI": {
    name: "Karolinska Institutet",
    address: "Nobels väg 6, 171 65 Solna",
    at: [59.3485, 18.0279],
    faculties: {
      // KI has departments instead of faculties: these are its campuses
      "Solna":        { name: "Campus Solna", address: "Nobels väg 6, 171 65 Solna", at: [59.3485, 18.0279] },
      "Flemingsberg": { name: "Campus Flemingsberg", address: "Alfred Nobels Allé 8, 141 52 Huddinge", at: [59.2195, 17.9405] },
      "SciLifeLab":   { name: "SciLifeLab, Campus Solna", address: "Tomtebodavägen 23A, 171 65 Solna", at: [59.3502, 18.0228] },
    },
  },
  "SLU": {
    name: "SLU",
    address: "Almas allé 8, 756 51 Uppsala",
    at: [59.8155, 17.6561],
    faculties: {
      // the four faculties (NJ and VH in Uppsala, LTV in Alnarp, S in Umeå), then the campuses
      "NJ":     { name: "Faculty of Natural Resources and Agricultural Sciences", address: "Almas allé 8, 756 51 Uppsala", at: [59.8155, 17.6561] },
      "VH":     { name: "Faculty of Veterinary Medicine and Animal Science", address: "Almas allé 8, 756 51 Uppsala", at: [59.8155, 17.6561] },
      "LTV":    { name: "Faculty of Landscape Architecture, Horticulture and Crop Production Science", address: "Sundsvägen 6, 234 56 Alnarp", at: [55.657, 13.0833] },
      "S":      { name: "Faculty of Forest Sciences", address: "Skogsmarksgränd 17, 907 36 Umeå", at: [63.8212, 20.3142] },
      "Alnarp": { name: "SLU Alnarp", address: "Sundsvägen 6, 234 56 Alnarp", at: [55.657, 13.0833] },
      "Umeå":   { name: "SLU Umeå", address: "Skogsmarksgränd 17, 907 36 Umeå", at: [63.8212, 20.3142] },
    },
  },
  "UU": {
    name: "Uppsala University",
    address: "Biskopsgatan 3, 753 10 Uppsala",
    at: [59.8576, 17.6295],
    faculties: {
      // all faculty offices but Pharmacy's are in Segerstedthuset
      "Theology":               { name: "Faculty of Theology", address: "Dag Hammarskjölds väg 7, 752 37 Uppsala", at: [59.8516, 17.6325] },
      "Law":                    { name: "Faculty of Law", address: "Dag Hammarskjölds väg 7, 752 37 Uppsala", at: [59.8516, 17.6325] },
      "Arts":                   { name: "Faculty of Arts", address: "Dag Hammarskjölds väg 7, 752 37 Uppsala", at: [59.8516, 17.6325] },
      "Languages":              { name: "Faculty of Languages", address: "Dag Hammarskjölds väg 7, 752 37 Uppsala", at: [59.8516, 17.6325] },
      "Social Sciences":        { name: "Faculty of Social Sciences", address: "Dag Hammarskjölds väg 7, 752 37 Uppsala", at: [59.8516, 17.6325] },
      "Educational Sciences":   { name: "Faculty of Educational Sciences", address: "Dag Hammarskjölds väg 7, 752 37 Uppsala", at: [59.8516, 17.6325] },
      "Medicine":               { name: "Faculty of Medicine", address: "Dag Hammarskjölds väg 7, 752 37 Uppsala", at: [59.8516, 17.6325] },
      "Pharmacy":               { name: "Faculty of Pharmacy", address: "Husargatan 3, 752 37 Uppsala", at: [59.8418, 17.6345] },
      "Science and Technology": { name: "Faculty of Science and Technology", address: "Dag Hammarskjölds väg 7, 752 37 Uppsala", at: [59.8516, 17.6325] },
      "Gotland":                { name: "Campus Gotland", address: "Cramérgatan 3, 621 57 Visby", at: [57.6394, 18.2893] },
    },
  },
  "LU": {
    name: "Lund University",
    address: "Paradisgatan 2, Lund",
    at: [55.7058, 13.1933],
    faculties: {
      "LTH":                      { name: "Faculty of Engineering (LTH)", address: "John Ericssons väg 3A, 223 62 Lund", at: [55.7123, 13.2094] },
      "Science":                  { name: "Faculty of Science", address: "Sölvegatan 27A, 223 62 Lund", at: [55.7116, 13.2045] },
      "Medicine":                 { name: "Faculty of Medicine", address: "Sölvegatan 19, 223 62 Lund", at: [55.7113, 13.2029] },
      "Social Sciences":          { name: "Faculty of Social Sciences", address: "Bredgatan 26, Lund", at: [55.7082, 13.1936] },
      "Humanities and Theology":  { name: "Joint Faculties of Humanities and Theology", address: "Helgonavägen 3, 223 62 Lund", at: [55.7099, 13.2003] },
      "Law":                      { name: "Faculty of Law", address: "Lilla Gråbrödersgatan 4, Lund", at: [55.7051, 13.1915] },
      "LUSEM":                    { name: "School of Economics and Management (LUSEM)", address: "Tycho Brahes väg 1, 223 63 Lund", at: [55.7098, 13.2138] },
      "Fine and Performing Arts": { name: "Faculty of Fine and Performing Arts", address: "Bergsgatan 31B, Malmö", at: [55.594, 13.0081] },
      "Helsingborg":              { name: "Campus Helsingborg", address: "Universitetsplatsen 2, 252 25 Helsingborg", at: [56.0388, 12.6987] },
    },
  },
  "GU": {
    name: "University of Gothenburg",
    address: "Universitetsplatsen 1, 411 24 Göteborg",
    at: [57.6985, 11.9702],
    faculties: {
      "Sahlgrenska Academy":         { name: "Sahlgrenska Academy", address: "Medicinaregatan 3, 413 90 Göteborg", at: [57.6844, 11.9609] },
      "Business, Economics and Law": { name: "School of Business, Economics and Law", address: "Vasagatan 1, 411 24 Göteborg", at: [57.6974, 11.9617] },
      "Science and Technology":      { name: "Faculty of Science and Technology", address: "Medicinaregatan 7B, 413 90 Göteborg", at: [57.6859, 11.96] },
      "Social Sciences":             { name: "Faculty of Social Sciences", address: "Skanstorget 18, 411 22 Göteborg", at: [57.6961, 11.9588] },
      "Humanities":                  { name: "Faculty of Humanities", address: "Renströmsgatan 6, 412 55 Göteborg", at: [57.6945, 11.9852] },
      "Education":                   { name: "Faculty of Education", address: "Västra Hamngatan 25, 411 17 Göteborg", at: [57.702, 11.9642] },
      "Artistic Faculty":            { name: "The Artistic Faculty", address: "Eklandagatan 86, 412 61 Göteborg", at: [57.6853, 11.9824] },
    },
  },
  "Chalmers": {
    name: "Chalmers",
    address: "Chalmersplatsen 1, Göteborg",
    at: [57.6893, 11.9737],
    faculties: {
      // Chalmers has departments instead of faculties: these are its other sites
      "Lindholmen": { name: "Campus Lindholmen", address: "Hörselgången 4, Göteborg", at: [57.7053, 11.937] },
      "Onsala":     { name: "Onsala Space Observatory", address: "Observatorievägen 90, Onsala", at: [57.3936, 11.9195] },
    },
  },
  "LiU": {
    name: "Linköping University",
    address: "Olaus Magnus väg 37, 583 30 Linköping",
    at: [58.395, 15.573],
    faculties: {
      // the four faculties, then the campuses outside Campus Valla
      "FILFAK":     { name: "Faculty of Arts and Sciences", address: "Studenthuset, Campus Valla, 583 30 Linköping", at: [58.3971, 15.5784] },
      "MEDFAK":     { name: "Faculty of Medicine and Health Sciences", address: "Sandbäcksgatan 7, 582 25 Linköping", at: [58.4044, 15.6239] },
      "UV":         { name: "Faculty of Educational Sciences", address: "D-huset, Campus Valla, 583 30 Linköping", at: [58.3964, 15.5769] },
      "LiTH":       { name: "Faculty of Science and Engineering", address: "D-huset, Campus Valla, 583 30 Linköping", at: [58.3964, 15.5769] },
      "Campus US":  { name: "University Hospital Campus", address: "Sandbäcksgatan 7, 582 25 Linköping", at: [58.4044, 15.6239] },
      "Norrköping": { name: "Campus Norrköping", address: "Bredgatan 33, Norrköping", at: [58.5899, 16.1766] },
      "Lidingö":    { name: "Campus Lidingö", address: "Larsbergsvägen 8, 181 39 Lidingö", at: [59.351, 18.1435] },
    },
  },
  "UmU": {
    name: "Umeå University",
    address: "Universitetstorget 16, Umeå",
    at: [63.8206, 20.3003],
    faculties: {
      // all four faculty offices are in the administration building
      "Arts and Humanities":    { name: "Faculty of Arts and Humanities", address: "Universitetstorget 16, Umeå", at: [63.8206, 20.3003] },
      "Medicine":               { name: "Faculty of Medicine", address: "Universitetstorget 16, Umeå", at: [63.8206, 20.3003] },
      "Science and Technology": { name: "Faculty of Science and Technology", address: "Universitetstorget 16, Umeå", at: [63.8206, 20.3003] },
      "Social Sciences":        { name: "Faculty of Social Sciences", address: "Universitetstorget 16, Umeå", at: [63.8206, 20.3003] },
    },
  },
  "LTU": {
    name: "Luleå University of Technology",
    address: "Laboratorievägen 12, 971 87 Luleå",
    at: [65.6206, 22.1387],
    faculties: {
      // LTU has departments instead of faculties: these are its other campuses
      "Skellefteå": { name: "Campus Skellefteå", address: "Forskargatan 1, 931 77 Skellefteå", at: [64.7455, 20.9567] },
      "Kiruna":     { name: "Campus Kiruna (Space Campus)", address: "Bengt Hultqvists väg 1, 981 92 Kiruna", at: [67.8408, 20.4102] },
      "Piteå":      { name: "Campus Piteå", address: "Kunskapsallén 12, 941 63 Piteå", at: [65.3288, 21.4621] },
    },
  },
  "MAU": {
    name: "Malmö University",
    address: "Nordenskiöldsgatan 1, Malmö",
    at: [55.609, 12.9943],
    faculties: {
      "Technology and Society": { name: "Faculty of Technology and Society", address: "Nordenskiöldsgatan 1, Malmö", at: [55.609, 12.9943] },
      "Culture and Society":    { name: "Faculty of Culture and Society", address: "Nordenskiöldsgatan 1, Malmö", at: [55.609, 12.9943] },
      "Education and Society":  { name: "Faculty of Education and Society", address: "Nordenskiöldsgatan 10, Malmö", at: [55.6111, 12.9953] },
      "Health and Society":     { name: "Faculty of Health and Society", address: "Jan Waldenströms gata 25, 214 28 Malmö", at: [55.5898, 12.9995] },
      "Odontology":             { name: "Faculty of Odontology", address: "Carl Gustafs väg 34, Malmö", at: [55.5913, 13.0018] },
    },
  },
  "ORU": {
    name: "Örebro University",
    address: "Fakultetsgatan 1, Örebro",
    at: [59.2551, 15.2499],
    faculties: {
      // the three faculties, then the other campuses
      "ENT":        { name: "Faculty of Business, Science and Engineering", address: "Fakultetsgatan 1, Örebro", at: [59.2551, 15.2499] },
      "HS":         { name: "Faculty of Humanities and Social Sciences", address: "Fakultetsgatan 1, Örebro", at: [59.2551, 15.2499] },
      "MH":         { name: "Faculty of Medicine and Health", address: "Fakultetsgatan 1, Örebro", at: [59.2551, 15.2499] },
      "Campus USÖ": { name: "Campus USÖ (Örebro University Hospital)", address: "Södra Grev Rosengatan 32, Örebro", at: [59.2753, 15.2354] },
      "Grythyttan": { name: "Campus Grythyttan", address: "Sörälgsvägen 2, 712 60 Grythyttan", at: [59.7071, 14.5448] },
    },
  },
  "LNU": {
    name: "Linnaeus University",
    address: "Universitetsplatsen 1, 352 52 Växjö",
    at: [56.8547, 14.831],
    faculties: {
      // its five faculties are all in both cities: pick the campus
      "Växjö":  { name: "Campus Växjö", address: "Universitetsplatsen 1, 352 52 Växjö", at: [56.8547, 14.831] },
      "Kalmar": { name: "Campus Kalmar", address: "Universitetsplatsen 1, 392 31 Kalmar", at: [56.6592, 16.3629] },
    },
  },
};

const MEMBER_MAP = [
  { name: "Markos Saravia Ramirez",      stage: "student", city: "Stockholm", university: "SU",  current: true },
  { name: "Paola Olguin Muñoz",          stage: "student", city: "Uppsala",   university: "SLU", current: true },
  {
    name: "Sofía Bobadilla",
    stage: "phd",
    city: "Stockholm",
    university: "KTH",
    faculty: "EECS",
    current: true,
    history: [
      {
        years: "2024 – now",
        stage: "phd",
        role: { es: "Estudiante de doctorado en Ciencias de la Computación", en: "PhD Student, Computer Science", sv: "Doktorand i datavetenskap" },
        place: "KTH Royal Institute of Technology",
        city: "Stockholm",
        country: "Sweden",
      },
      {
        years: "2022 – 2023",
        stage: "researcher",
        role: { es: "Ingeniero/a de investigación", en: "Research Engineer", sv: "Forskningsingenjör" },
        place: "KTH Royal Institute of Technology",
        city: "Stockholm",
        country: "Sweden",
      },
      {
        years: "2022",
        stage: "student",
        role: { es: "Estudiante de intercambio", en: "Exchange Student", sv: "Utbytesstudent" },
        place: "KTH Royal Institute of Technology",
        city: "Stockholm",
        country: "Sweden",
      },
      {
        years: "2017 – 2024",
        stage: "student",
        role: { es: "Ingeniería Civil en Computación", en: "Civil Engineering in Computer Science", sv: "Civilingenjörsutbildning i datavetenskap" },
        place: "Universidad de Chile, Facultad de Ciencias Físicas y Matemáticas",
        city: "Santiago",
        country: "Chile",
      },
    ],
  },
  {
    name: "Ignacio Verdugo",
    stage: "phd",
    city: "Stockholm",
    university: "SU",
    current: true,
    history: [
      {
        years: "2025 – now",
        stage: "phd",
        role: { es: "Estudiante de doctorado", en: "PhD Student", sv: "Doktorand" },
        place: "Stockholm University & Karolinska Institutet",
        city: "Stockholm",
        country: "Sweden",
      },
      {
        years: "2019 – 2024",
        stage: "professional",
        role: { es: "Especialista en aplicaciones clínicas", en: "Clinical Application Specialist", sv: "Klinisk applikationsspecialist" },
        place: "Elekta AB",
        city: "São Paulo",
        country: "Brazil",
      },
      {
        years: "2017 – 2019",
        stage: "student",
        role: { es: "Estudiante de magíster", en: "Master's Student", sv: "Masterstudent" },
        place: "Universidade de São Paulo",
        city: "Ribeirão Preto",
        country: "Brazil",
      },
      {
        years: "2015",
        stage: "student",
        role: { es: "Investigador de pregrado", en: "Undergraduate Researcher", sv: "Forskare på grundnivå" },
        place: "Queensland University of Technology",
        city: "Brisbane",
        country: "Australia",
      },
      {
        years: "2012 – 2016",
        stage: "student",
        role: { es: "Estudiante de pregrado", en: "Undergraduate Student", sv: "Kandidatstudent" },
        place: "Pontificia Universidad Católica de Chile",
        city: "Santiago",
        country: "Chile",
      },
    ],
  },
  { name: "María José Pino",             stage: "phd",     city: "Stockholm", university: "KI",  current: true },
  { name: "Macarena Tejos Bravo",        stage: "postdoc", city: "Stockholm", university: "KI",  current: true },
  { name: "Albano Cáceres-Verschae",     stage: "postdoc", city: "Stockholm", university: "KI",  current: true },
  { name: "Oscar Guillermo Ramírez Molina", stage: "postdoc", city: "Stockholm", university: "KI", current: true },
  { name: "Gustavo Monasterio",          stage: "pi",      city: "Stockholm", university: "KI",  current: true },
  { name: "Eduardo A. Sagredo",          stage: "pi",      city: "Stockholm", university: "SU",  current: true },
  { name: "Patricia Munoz Salvatierra",  stage: "pi",      city: "Stockholm", university: "KTH", current: true },
  {
    name: "Carolina Oses",
    stage: "pi",
    city: "Stockholm",
    university: "KTH",
    faculty: "SciLifeLab",
    current: true,
    history: [
      {
        years: "2021 – now",
        stage: "pi",
        role: { es: "Investigadora, Unidad de Proteómica Espacial", en: "Researcher, Spatial Proteomics Unit", sv: "Forskare, enheten för spatial proteomik" },
        place: "SciLifeLab",
        city: "Stockholm",
        country: "Sweden",
      },
      {
        years: "2019 – 2021",
        stage: "researcher",
        role: { es: "Ingeniera de investigación", en: "Research Engineer", sv: "Forskningsingenjör" },
        place: "SciLifeLab",
        city: "Stockholm",
        country: "Sweden",
      },
      {
        years: "2019 – 2020",
        stage: "researcher",
        role: { es: "Gerente de laboratorio", en: "Lab Manager", sv: "Laboratoriechef" },
        place: "Karolinska Institutet, Huddinge",
        city: "Stockholm",
        country: "Sweden",
      },
      {
        years: "2017 – 2019",
        stage: "postdoc",
        role: { es: "Investigadora postdoctoral", en: "Postdoctoral Researcher", sv: "Postdoktor" },
        place: "Karolinska Institutet, Center for Molecular Medicine",
        city: "Stockholm",
        country: "Sweden",
      },
      {
        years: "2016 – 2017",
        stage: "postdoc",
        role: { es: "Investigadora postdoctoral", en: "Postdoctoral Researcher", sv: "Postdoktor" },
        place: "Universidad del Desarrollo, Centro de Medicina Regenerativa",
        city: "Santiago",
        country: "Chile",
      },
      {
        years: "2015 – 2016",
        stage: "researcher",
        role: { es: "Técnica de laboratorio", en: "Laboratory Technician", sv: "Laboratorietekniker" },
        place: "Pontificia Universidad Católica de Chile",
        city: "Santiago",
        country: "Chile",
      },
      {
        years: "2010 – 2016",
        stage: "phd",
        role: { es: "Doctorado en Ciencias Biológicas", en: "PhD, Biological Sciences", sv: "Doktorsexamen i biologiska vetenskaper" },
        place: "Pontificia Universidad Católica de Chile",
        city: "Santiago",
        country: "Chile",
      },
      {
        years: "2010 – 2011",
        stage: "student",
        role: { es: "Magíster en Ciencias Biológicas", en: "Master's, Biological Sciences", sv: "Masterexamen i biologiska vetenskaper" },
        place: "Pontificia Universidad Católica de Chile",
        city: "Santiago",
        country: "Chile",
      },
      {
        years: "2003 – 2009",
        stage: "student",
        role: { es: "Bachiller", en: "Bachelor's degree", sv: "Kandidatexamen" },
        place: "Pontificia Universidad Católica de Chile",
        city: "Santiago",
        country: "Chile",
      },
    ],
  },
  { name: "Rodrigo Morales Castro",      stage: "researcher", city: "Stockholm", university: "KI", current: true },
  { name: "Alejandro Fonseca Cárdenas",  stage: "researcher", city: "Uppsala",   university: "SLU", current: true },
  { name: "Giorgio Giusti",              stage: "researcher", city: "Stockholm", current: true },
  { name: "Alejandra San Juan",          stage: "professional", city: "Upplands Väsby", current: true },
  { name: "Marion Muñoz García",         stage: "professional", city: "Stockholm", current: true },
  // Example with a path (copy and fill in; delete the // to use it):
  // {
  //   name: "Nombre Apellido",
  //   stage: "postdoc",
  //   city: "Lund",
  //   university: "LU",
  //   faculty: "Science",
  //   current: false,
  //   history: [
  //     { years: "2021 – 2024", stage: "postdoc", role: { es: "Postdoctorado", en: "Postdoc", sv: "Postdoktor" }, place: "Lund University", city: "Lund", country: "Sweden" },
  //     { years: "2016 – 2021", stage: "phd", role: { es: "Doctorado", en: "PhD", sv: "Doktorand" }, place: "Universidad de Chile", city: "Santiago", country: "Chile" },
  //   ],
  // },
];

/* =========================================================================
   PARTNERS  (Collaborations section)
   -------------------------------------------------------------------------
   Trusted institutions AICHIS works with, shown as cards like the members.
   Each one has:

   - `name`         translated per language.
   - `place`        city and country, shown under the name.
   - `description`  one short line, translated per language.
   - `link`         its official website.
   - `logo`         optional; a square image saved in assets/img/partners/
                    (about 256x256, white background). Leave it out to show
                    the partner's initials instead.

   To add a partner, copy one { ... } block and edit the values.
   ========================================================================= */

const PARTNERS = [
  {
    name: {
      es: "Embajada de Chile en Suecia",
      en: "Embassy of Chile in Sweden",
      sv: "Chiles ambassad i Sverige",
    },
    place: { es: "Estocolmo, Suecia", en: "Stockholm, Sweden", sv: "Stockholm, Sverige" },
    description: {
      es: "Representación diplomática de Chile ante el Reino de Suecia.",
      en: "Chile's diplomatic mission to the Kingdom of Sweden.",
      sv: "Chiles diplomatiska beskickning i Konungariket Sverige.",
    },
    link: "https://www.chile.gob.cl/suecia/",
    logo: "assets/img/partners/ministerio-relaciones-exteriores-chile.png",
  },
  {
    name: {
      es: "Consulado de Chile en Estocolmo",
      en: "Consulate of Chile in Stockholm",
      sv: "Chiles konsulat i Stockholm",
    },
    place: { es: "Estocolmo, Suecia", en: "Stockholm, Sweden", sv: "Stockholm, Sverige" },
    description: {
      es: "Servicios consulares para la comunidad chilena en Suecia.",
      en: "Consular services for the Chilean community in Sweden.",
      sv: "Konsulära tjänster för den chilenska gemenskapen i Sverige.",
    },
    link: "https://www.chile.gob.cl/estocolmo/",
    // same Ministerio de Relaciones Exteriores mark as the embassy
    logo: "assets/img/partners/ministerio-relaciones-exteriores-chile.png",
  },
  {
    name: {
      es: "Embajada de Suecia en Chile",
      en: "Embassy of Sweden in Chile",
      sv: "Sveriges ambassad i Chile",
    },
    place: { es: "Santiago, Chile", en: "Santiago, Chile", sv: "Santiago, Chile" },
    description: {
      es: "Representación diplomática de Suecia en Chile.",
      en: "Sweden's diplomatic mission in Chile.",
      sv: "Sveriges diplomatiska beskickning i Chile.",
    },
    link: "https://www.swedenabroad.se/es/embajada/chile-santiago-de-chile/",
    logo: "assets/img/partners/embajada-suecia-chile.png",
  },
  {
    name: {
      es: "Universidad de La Frontera",
      en: "Universidad de La Frontera",
      sv: "Universidad de La Frontera",
    },
    place: { es: "Temuco, Chile", en: "Temuco, Chile", sv: "Temuco, Chile" },
    description: {
      es: "Universidad pública chilena de la Región de La Araucanía.",
      en: "Chilean public university in the Araucanía Region.",
      sv: "Chilenskt offentligt universitet i regionen Araucanía.",
    },
    link: "https://www.ufro.cl/",
    logo: "assets/img/partners/universidad-de-la-frontera.png",
  },
  {
    name: {
      es: "Academia Chilena de Ciencias",
      en: "Chilean Academy of Sciences",
      sv: "Chiles vetenskapsakademi",
    },
    place: { es: "Santiago, Chile", en: "Santiago, Chile", sv: "Santiago, Chile" },
    description: {
      es: "Academia del Instituto de Chile dedicada a promover la investigación científica en el país.",
      en: "The academy of the Instituto de Chile dedicated to promoting scientific research in the country.",
      sv: "Akademin inom Instituto de Chile som främjar vetenskaplig forskning i landet.",
    },
    link: "https://www.academiadeciencias.cl/",
    logo: "assets/img/partners/academia-chilena-de-ciencias.png",
  },
  // --- copy the block above to add another partner ---
];

/* =========================================================================
   RESOURCES
   -------------------------------------------------------------------------
   Each resource has a title, a short description and a link.
   Titles and descriptions can be translated per language.
   To add a resource, copy one { ... } block and edit the values.
   To share a file (e.g. a PDF), save it in assets/docs/ and link to it with
   its full address: https://aichis-org.github.io/assets/docs/<file name>
   ========================================================================= */

const RESOURCES = [
  {
    title: {
      es: "Siguiendo la luz: un paseo por Nobel Week Lights 2026",
      en: "Following the light: a Nobel Week Lights 2026 walk",
      sv: "Följ ljuset: en promenad genom Nobel Week Lights 2026",
    },
    description: {
      es: "Guía (PDF) para un paseo nocturno por Estocolmo: 8 paradas entre obras de luz, premios Nobel y la historia de la ciudad. Del 5 al 13 de diciembre.",
      en: "A guide (PDF, in Spanish) to an evening walk through Stockholm: 8 stops among light artworks, Nobel Prizes and the city's history. 5–13 December.",
      sv: "En guide (pdf, på spanska) till en kvällspromenad genom Stockholm: 8 stopp bland ljuskonstverk, Nobelpris och stadens historia. 5–13 december.",
    },
    link: "https://aichis-org.github.io/assets/docs/siguiendo-la-luz-nobel-week-lights-2026.pdf",
  },
  {
    title: {
      es: "Guía: instalarte en Suecia como científico/a chileno/a",
      en: "Guide: settling in Sweden as a Chilean scientist",
      sv: "Guide: att etablera sig i Sverige som chilensk forskare",
    },
    description: {
      es: "Permisos de residencia, personnummer, salud, impuestos, banco y vida cotidiana. Hecha por y para la comunidad de AICHIS.",
      en: "Residence permits, personnummer, healthcare, taxes, banking and daily life. Made by and for the AICHIS community.",
      sv: "Uppehållstillstånd, personnummer, sjukvård, skatt, bank och vardagsliv. Skapad av och för AICHIS-gemenskapen.",
    },
    link: "https://aichis-org.github.io/guia-cientifico-chileno-en-suecia/",
  },
  {
    title: {
      es: "Postula a socio/a",
      en: "Apply to become a member",
      sv: "Ansök om medlemskap",
    },
    description: {
      es: "Completa el formulario para unirte a AICHIS.",
      en: "Fill in the form to join AICHIS.",
      sv: "Fyll i formuläret för att gå med i AICHIS.",
    },
    link: "https://docs.google.com/forms/d/e/1FAIpQLScxO0kY5NXIgE2tnDj89NMqDgbERNBkMglJiaVMCAWDYrog8w/viewform",
  },
  {
    title: {
      es: "Actualiza o agrega tu perfil",
      en: "Update or add your profile",
      sv: "Uppdatera eller lägg till din profil",
    },
    description: {
      es: "¿Eres socio/a? Usa este formulario para actualizar tu información en el sitio o para aparecer en él.",
      en: "Already a member? Use this form to update your information on the website or to be added to it.",
      sv: "Är du medlem? Använd formuläret för att uppdatera dina uppgifter på webbplatsen eller för att läggas till.",
    },
    link: "https://docs.google.com/forms/d/e/1FAIpQLSf0AZ-invFdtJfyYzxzDIgFdfRaXbPk1jW9IO00SFH0ATjZsw/viewform",
  },
  {
    title: {
      es: "Documental Explora Nobel 2024",
      en: "Explora Nobel documentary 2024",
      sv: "Dokumentären Explora Nobel 2024",
    },
    description: {
      es: "Mira el documental de la primera edición de Explora Nobel.",
      en: "Watch the documentary about the first edition of Explora Nobel.",
      sv: "Se dokumentären om den första upplagan av Explora Nobel.",
    },
    link: "https://www.youtube.com/watch?v=5yug9GZ8PjY",
  },
  {
    title: {
      es: "Escríbenos",
      en: "Email us",
      sv: "Mejla oss",
    },
    description: {
      es: "Contáctanos en aichis2022@gmail.com.",
      en: "Contact us at aichis2022@gmail.com.",
      sv: "Kontakta oss på aichis2022@gmail.com.",
    },
    link: "mailto:aichis2022@gmail.com",
  },
  {
    title: {
      es: "Sugerir contenido o reportar un problema",
      en: "Suggest content or report a problem",
      sv: "Föreslå innehåll eller rapportera ett problem",
    },
    description: {
      es: "Propón un/a investigador/a para el directorio o avísanos de un error en el sitio.",
      en: "Suggest a researcher for the directory or tell us about an error on the site.",
      sv: "Föreslå en forskare till katalogen eller berätta om ett fel på webbplatsen.",
    },
    link: "https://github.com/AICHIS-org/AICHIS-org.github.io/issues/new/choose",
  },
  {
    title: {
      es: "Código del sitio en GitHub",
      en: "Website source on GitHub",
      sv: "Webbplatsens källkod på GitHub",
    },
    description: {
      es: "Este sitio es de código abierto: propón cambios con un Pull Request.",
      en: "This site is open source: propose changes with a Pull Request.",
      sv: "Den här webbplatsen är öppen källkod: föreslå ändringar med en Pull Request.",
    },
    link: "https://github.com/AICHIS-org/AICHIS-org.github.io",
  },
  // --- copy the block above to add another resource ---
];
