const translations = {
  en: {
    selectLanguage: 'Select language',
    pageTitle: 'María García Collado — Digital Archive',
    navHeroRecords: 'PROFESSIONAL DOSSIERS',
    navHeroEducation: 'ACADEMIC RECORDS',
    archiveIndex: 'Archive index', index: 'Index', navSubject: 'The Subject',
    navRecords: 'Professional Records', navSpecimens: 'Technical Specimens',
    navEducation: 'Academic History', navProjects: 'Projects', navLanguages: 'Linguistic Records',
    navContact: 'Establish Connection', heroEyebrow: 'Restricted personal dossier',
    heroSubtitle: 'Software Developer | Cybersecurity',
    subjectLabel: 'Subject',
    heroDescriptor: 'Cybersecurity · Digital Forensics · Threat Analysis · Software Development',
    fileNumber: 'FILE Nº 001', statusActive: 'STATUS: ACTIVE',
    accessRestricted: 'ACCESS: RESTRICTED', openArchive: 'Open the archive',
    revealMessage: 'Reveal hidden archival message',
    restrictedMarginalia: 'Restricted marginalia', identityRecord: '01 / Identity record',
    theSubject: 'The Subject', identityImage: 'Identity image',
    notSupplied: '[ not supplied ]',
    subjectHeadline: 'Every system has a story.',
    subjectHeadline2: 'Every story hides a structure.',
    subjectIntro: 'María is a Software Developer with professional experience in data transformation, ETL workflows, incident investigation, data validation, software testing and technical documentation. She is currently pursuing a Postgraduate Specialization in Cybersecurity in Information Technology Environments.',
    subjectInterests: 'She is developing practical knowledge in digital forensics, ethical hacking, network hardening, secure deployment and cybersecurity incident response. Her strong analytical and problem-solving skills support incident investigation, data integrity and cross-functional collaboration. She is passionate about cybersecurity, threat intelligence and AI-driven security solutions, and aims to apply her software development and data engineering background to security engineering.',
    marginalia001: 'Marginalia 001',
    marginaliaCreation: 'To understand the creation, one must first understand its construction.',
    chronologicalEvidence: '02 / Chronological evidence',
    professionalRecords: 'Professional Records', entryCurrent: 'Entry 001 · Current',
    currentPeriod: 'Feb 2026 — Present', examineFile: 'Examine file',
    murciaSpain: 'Murcia, Spain', juniorBackend: 'Junior Backend Developer',
    ntt1: 'Develop and maintain ETL workflows for reliable data transformation and processing',
    ntt2: 'Monitor data loads, investigate incidents and troubleshoot data processing issues',
    ntt3: 'Design and execute unit and regression tests to validate transformations and ensure reliability',
    ntt4: 'Write, optimize and maintain SQL queries for extraction, transformation and validation',
    ntt5: 'Document processes, incidents, test results and implemented solutions',
    ntt7: 'Collaborate with cross-functional technical teams to coordinate solutions',
    competencies: 'Competencies',
    competenciesList: 'Backend systems · SQL · ETL · Data transformation · Incident investigation · Data integrity · Testing · Technical documentation · Proactive · Cybersecurity awareness · Problem solving · Critical thinking',
    systemTraces: 'Every system leaves a trace.',
    laboratoryInventory: '03 / Laboratory inventory',
    technicalSpecimens: 'Technical Specimens',
    programmingLanguages: 'Programming Languages', frameworks: 'Frameworks',
    databases: 'Databases', developmentTools: 'Development Tools', cybersecurity: 'Cybersecurity',
    securityHeading: 'Cybersecurity training and technical investigation',
    securityIntro: 'María has formal training in digital forensics, threat analysis, network security and incident investigation. These areas of knowledge build on her software development and backend foundation.',
    securityToolsHeading: 'Tools & technologies',
    securityKnowledgeHeading: 'Knowledge & competencies',
    forensicAnalysis: 'Digital forensic analysis, including preparation and documentation of forensic reports',
    threatAnalysis: 'Cybersecurity threat awareness and analysis',
    attackVectors: 'Cyberattack techniques and attack-vector analysis',
    networkTraffic: 'Network fundamentals and traffic analysis',
    cryptoRegulation: 'Basic cryptography and cybersecurity regulation, standards and compliance concepts',
    incidentInvestigation: 'Technical incident investigation and root-cause analysis',
    securityAwareness: 'Security awareness and protection of digital environments',
    exploreSecurityNotes: '[ EXPLORE MY SECURITY NOTES ]',
    securityLetterLabel: 'Personal research notes · Confidential',
    letterParagraph1: 'Dear reader,',
    letterParagraph2: 'What I value most is understanding how a security problem unfolds.',
    letterParagraph3: 'My curiosity focuses on the investigation itself: understanding how an attack happens, identifying its possible origin, examining the evidence and determining the weaknesses that allowed it to succeed.',
    letterParagraph4: 'My areas of particular interest are digital forensics, threat analysis, network security and incident investigation.',
    letterParagraph5: 'Through my training, I have become familiar with tools including Burp Suite, FoxyProxy, Wireshark, Autopsy and FTK Imager.',
    letterParagraph6: 'My knowledge includes digital forensic analysis and report preparation, cybersecurity threats and attack techniques, network fundamentals, basic cryptography, and cybersecurity regulation and compliance concepts.',
    letterParagraph7: 'My software development and backend experience provide an additional perspective: understanding how applications, databases and systems are built, how they interact and where faults may originate.',
    letterParagraph8: 'I am motivated to contribute to safer digital environments, investigate root causes and help improve the protection of systems.',
    letterParagraph9: 'To me, cybersecurity combines technical investigation, curiosity and critical thinking in the practical work of making digital environments more trustworthy.',
    letterParagraph10: 'There is always something beneath the surface worth investigating.',
    archiveTerminal: 'Archive terminal',
    live: 'LIVE', terminalCommand: 'inventory --trace capabilities',
    awaitingInspection: 'Awaiting inspection…', runInspection: 'run inspection',
    intellectualLineage: '04 / Intellectual lineage',
    academicHistory: 'Academic History', completed: 'Completed',
    universityGranada: 'University of Granada',
    degreeEnglishPhilology: 'Degree in English Philology',
    inProgress: 'In progress',
    crossPlatform: 'Higher Vocational Education in Cross-Platform Application Development',
    advancedCyberOT: 'Advanced Cybersecurity in Operational Technology Environments',
    cyberCourse: 'Cybersecurity Course',
    masterCyberIT: 'Postgraduate Specialization in Cybersecurity in Information Technology Environments',
    literature: 'Literature', software: 'Software',
    projectArchive: '05 / Recovered artifacts', projects: 'Projects',
    projectRecord: 'Artifact 001 · DAM final project',
    projectDescription: 'Final project for the Higher Vocational Education in Cross-Platform Application Development (DAM): a restaurant app for managing menus and reservations.',
    projectOpen: 'Open live project', projectPreview: 'Interactive project preview',
    projectOnline: 'LIVE',
    linguisticRecords: '06 / Linguistic records', languages: 'Languages',
    spanish: 'Spanish', native: 'Native', english: 'English',
    secureTransmission: '07 / Secure transmission',
    investigationLeads: 'Every investigation',
    eventuallyLeads: 'eventually leads somewhere',
    email: 'Email',
    consoleLine1: "Well, well... You've found something hidden.",
    consoleLine2: "If you've made it this far, perhaps we should talk!",
    consoleLine3: "Let's connect.",
    endRecord: 'End of accessible record', returnDossier: 'Return to dossier ↑',
    close: 'Close', recoveredFragment: 'Recovered marginal fragment',
    encryptedMessage: 'Encrypted message', decodeFragment: 'Decode fragment',
    decodedMessage: 'Perhaps the most interesting things are the ones hidden beneath the surface.',
    fragmentDecoded: 'fragment decoded',
    terminalScan: 'Scanning capability index…',
    terminalBackend: 'backend.logic ............ VERIFIED',
    terminalIntegrity: 'data.integrity ........... VERIFIED',
    terminalNetwork: 'network.fundamentals ..... ACQUIRED',
    terminalStatus: 'investigation.status ..... CONTINUING',
    runAgain: 'run again'
  },
  es: {
    selectLanguage: 'Seleccionar idioma',
    pageTitle: 'María García Collado — Archivo digital',
    navHeroRecords: 'EXPEDIENTES',
    navHeroEducation: 'ANALES ACADÉMICOS',
    archiveIndex: 'Índice del archivo', index: 'Índice',     navSubject: 'El expediente',
    navRecords: 'Experiencia profesional', navSpecimens: 'Especímenes técnicos',
    navEducation: 'Historial académico', navProjects: 'Proyectos', navLanguages: 'Registros lingüísticos',
    navContact: 'Establecer conexión', heroEyebrow: 'Expediente personal restringido',
    heroSubtitle: 'Desarrolladora de Software | Ciberseguridad',
    subjectLabel: 'Perfil',
    heroDescriptor: 'Ciberseguridad · Análisis Forense Digital · Análisis de Amenazas · Desarrollo de Software',
    fileNumber: 'ARCHIVO Nº 001', statusActive: 'ESTADO: ACTIVO',
    accessRestricted: 'ACCESO: RESTRINGIDO', openArchive: 'Abrir el archivo',
    revealMessage: 'Revelar mensaje oculto del archivo',
    restrictedMarginalia: 'Marginalia restringida', identityRecord: '01 / Registro de identidad',
    theSubject: 'El expediente', identityImage: 'Imagen de identidad',
    notSupplied: '[ no facilitada ]',
    subjectHeadline: 'Todo sistema tiene una historia.',
    subjectHeadline2: 'Toda historia esconde una estructura.',
    subjectIntro: 'María es desarrolladora de software con experiencia profesional en transformación de datos, flujos ETL, investigación de incidentes, validación de datos, pruebas de software y documentación técnica. Actualmente cursa una Especialización en Ciberseguridad en Entornos de las Tecnologías de la Información.',
    subjectInterests: 'Está desarrollando conocimientos prácticos en análisis forense digital, hacking ético, endurecimiento de redes, despliegue seguro y respuesta a incidentes de ciberseguridad. Sus sólidas capacidades de análisis y resolución de problemas respaldan la investigación de incidentes, la integridad de datos y la colaboración interdisciplinar. Le apasionan la ciberseguridad, la inteligencia sobre amenazas y las soluciones de seguridad basadas en IA, y desea aplicar su experiencia en desarrollo de software e ingeniería de datos a la ingeniería de seguridad.',
    marginalia001: 'Marginalia 001',
    marginaliaCreation: 'Para comprender una creación, primero hay que entender cómo está construida.',
    chronologicalEvidence: '02 / Evidencia cronológica',
    professionalRecords: 'Experiencia profesional',
    entryCurrent: 'Entrada 001 · Actual',
    currentPeriod: 'Feb. 2026 — Actualidad', examineFile: 'Examinar expediente',
    murciaSpain: 'Murcia, España', juniorBackend: 'Desarrolladora Backend Junior',
    ntt1: 'Desarrollo y mantenimiento de flujos ETL para garantizar una transformación y procesamiento fiables',
    ntt2: 'Monitorización de cargas de datos, investigación de incidentes y resolución de incidencias',
    ntt3: 'Diseño y ejecución de pruebas unitarias y de regresión para validar transformaciones',
    ntt4: 'Creación, optimización y mantenimiento de consultas SQL para extracción, transformación y validación',
    ntt5: 'Documentación de procesos, incidentes, resultados de pruebas y soluciones implementadas',
    ntt7: 'Colaboración con equipos técnicos multidisciplinares para coordinar soluciones',
    competencies: 'Competencias',
    competenciesList: 'Sistemas backend · SQL · ETL · Transformación de datos · Investigación de incidentes · Integridad de datos · Pruebas · Documentación técnica · Proactividad · Concienciación en ciberseguridad · Resolución de problemas · Pensamiento crítico',
    systemTraces: 'Todo sistema deja huella.',
    laboratoryInventory: '03 / Inventario de laboratorio',
    technicalSpecimens: 'Especímenes técnicos',
    programmingLanguages: 'Lenguajes de programación', frameworks: 'Frameworks',
    databases: 'Bases de datos', developmentTools: 'Herramientas de desarrollo', cybersecurity: 'Ciberseguridad',
    securityHeading: 'Formación en ciberseguridad e investigación técnica',
    securityIntro: 'María cuenta con formación en análisis forense digital, análisis de amenazas, seguridad de redes e investigación de incidentes. Estos conocimientos se apoyan en su base de desarrollo de software y sistemas backend.',
    securityToolsHeading: 'Herramientas y tecnologías',
    securityKnowledgeHeading: 'Conocimientos y competencias',
    forensicAnalysis: 'Análisis forense digital y preparación y documentación de informes forenses',
    threatAnalysis: 'Conocimiento y análisis de amenazas de ciberseguridad',
    attackVectors: 'Técnicas de ciberataque y vectores de ataque',
    networkTraffic: 'Fundamentos de redes y análisis de tráfico',
    cryptoRegulation: 'Criptografía básica y conceptos de normativa, estándares y cumplimiento en ciberseguridad',
    incidentInvestigation: 'Investigación de incidentes técnicos y análisis de causas raíz',
    securityAwareness: 'Concienciación en seguridad y protección de entornos digitales',
    exploreSecurityNotes: '[ EXPLORAR MIS NOTAS DE SEGURIDAD ]',
    securityLetterLabel: 'Notas de investigación personal · Confidencial',
    letterParagraph1: 'Querido lector:',
    letterParagraph2: 'Lo que más me interesa es comprender cómo se desarrolla un problema de seguridad.',
    letterParagraph3: 'Mi curiosidad se centra en la investigación: entender cómo se produce un ataque, identificar su posible origen, examinar las evidencias y determinar las debilidades que han permitido que tenga éxito.',
    letterParagraph4: 'Me interesan especialmente el análisis forense digital, el análisis de amenazas, la seguridad de redes y la investigación de incidentes.',
    letterParagraph5: 'A través de mi formación, me he familiarizado con herramientas como Burp Suite, FoxyProxy, Wireshark, Autopsy y FTK Imager.',
    letterParagraph6: 'Mis conocimientos abarcan el análisis forense digital y la elaboración de informes, las amenazas y técnicas de ataque, los fundamentos de redes, la criptografía básica y los conceptos de normativa y cumplimiento en ciberseguridad.',
    letterParagraph7: 'Mi experiencia en desarrollo de software y sistemas backend aporta una perspectiva adicional: entender cómo se construyen las aplicaciones, las bases de datos y los sistemas, cómo interactúan y dónde pueden originarse los fallos.',
    letterParagraph8: 'Me motiva contribuir a entornos digitales más seguros, investigar las causas raíz y ayudar a mejorar la protección de los sistemas.',
    letterParagraph9: 'Para mí, la ciberseguridad combina la investigación técnica, la curiosidad y el pensamiento crítico en el trabajo práctico de hacer más fiables los entornos digitales.',
    letterParagraph10: 'Siempre hay algo bajo la superficie que merece ser investigado.',
    archiveTerminal: 'Terminal del archivo', live: 'EN DIRECTO',
    terminalCommand: 'inventario --rastrear capacidades',
    awaitingInspection: 'Esperando inspección…',
    runInspection: 'iniciar inspección',
    intellectualLineage: '04 / Trayectoria intelectual',
    academicHistory: 'Historial académico', completed: 'Completado',
    universityGranada: 'Universidad de Granada',
    degreeEnglishPhilology: 'Grado en Filología Inglesa',
    inProgress: 'En progreso',
    crossPlatform: 'Ciclo Formativo de Grado Superior en Desarrollo de Aplicaciones Multiplataforma',
    advancedCyberOT: 'Ciberseguridad Avanzada en Entornos de Tecnologías Operativas',
    cyberCourse: 'Curso de Ciberseguridad',
    masterCyberIT: 'Especialización en Ciberseguridad en Entornos de las Tecnologías de la Información',
    literature: 'Literatura', software: 'Software',
    projectArchive: '05 / Artefactos recuperados', projects: 'Proyectos',
    projectRecord: 'Artefacto 001 · Proyecto final de DAM',
    projectDescription: 'Trabajo de fin de curso de DAM (Desarrollo de Aplicaciones Multiplataforma): aplicación para gestionar menús y reservas de un restaurante.',
    projectOpen: 'Abrir proyecto', projectPreview: 'Vista previa interactiva',
    projectOnline: 'EN DIRECTO',
    linguisticRecords: '06 / Registros lingüísticos', languages: 'Idiomas',
    spanish: 'Español', native: 'Nativo', english: 'Inglés',
    secureTransmission: '07 / Transmisión segura',
    investigationLeads: 'Toda investigación',
    eventuallyLeads: 'nos lleva a algún lugar',
    email: 'Correo electrónico',
    consoleLine1: 'Vaya, vaya... Has encontrado algo oculto.',
    consoleLine2: 'Si has llegado hasta aquí, ¡quizás deberíamos hablar!',
    consoleLine3: '¡Hablemos!',
    endRecord: 'Fin del expediente accesible',
    returnDossier: 'Volver al expediente ↑',
    close: 'Cerrar', recoveredFragment: 'Fragmento marginal recuperado',
    encryptedMessage: 'Mensaje cifrado', decodeFragment: 'Descifrar fragmento',
    decodedMessage: 'Quizá lo más interesante sea aquello que permanece oculto bajo la superficie.',
    fragmentDecoded: 'fragmento descifrado',
    terminalScan: 'Analizando índice de capacidades…',
    terminalBackend: 'backend.logic ............ VERIFICADO',
    terminalIntegrity: 'data.integrity ........... VERIFICADO',
    terminalNetwork: 'network.fundamentals ..... ADQUIRIDO',
    terminalStatus: 'estado.investigación ..... EN CURSO',
    runAgain: 'ejecutar de nuevo'
  }
};

const languageButtons = [...document.querySelectorAll('.language-option')];
const terminalButton = document.querySelector('#terminal-run');
const terminalOutput = document.querySelector('#terminal-output');
const terminalLineKeys = ['terminalScan', 'terminalBackend', 'terminalIntegrity', 'terminalNetwork', 'terminalStatus'];
let terminalLinesShown = 0;
let terminalRunning = false;
let terminalTimer;
const savedLanguage = localStorage.getItem('archiveLanguage');
let currentLanguage = savedLanguage === 'es' ? 'es' : 'en';

function translatePage(language) {
  const scrollPosition = window.scrollY;
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const text = translations[language][element.dataset.i18n];
    if (text !== undefined) element.textContent = text;
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
    const text = translations[language][element.dataset.i18nAria];
    if (text !== undefined) element.setAttribute('aria-label', text);
  });
  document.querySelectorAll('[data-i18n-title]').forEach((element) => {
    const text = translations[language][element.dataset.i18nTitle];
    if (text !== undefined) element.title = text;
  });
  languageButtons.forEach((button) => {
    const selected = button.dataset.language === language;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  document.querySelector('meta[name="description"]').content = language === 'es'
    ? 'María García Collado — Desarrolladora Backend Junior, formación en ciberseguridad.'
    : 'María García Collado — Junior Backend Developer, Cybersecurity Trained.';
  localStorage.setItem('archiveLanguage', language);
  logConsoleEasterEgg(language);

  const decodedButton = document.querySelector('.decode-button');
  if (decodedButton) {
    decodedButton.textContent = document.querySelector('.decoded').classList.contains('show')
      ? translations[language].fragmentDecoded
      : translations[language].decodeFragment;
  }
  const runButton = document.querySelector('#terminal-run');
  if (runButton && runButton.dataset.hasRun === 'true') {
    runButton.textContent = translations[language].runAgain;
  }
  if (terminalRunning || terminalLinesShown > 0) {
    terminalOutput.innerHTML = terminalLineKeys.slice(0, terminalLinesShown)
      .map((key) => `<span>${translations[language][key]}</span><br>`).join('');
  }
  requestAnimationFrame(() => {
    window.scrollTo(0, scrollPosition);
    refreshFootprintTrail();
  });
}

function logConsoleEasterEgg(language) {
  const message = translations[language];
  console.info(
    '%c✦  %s\n\n%s\n\nMaría García Collado\n%c%s',
    'background:#171316;color:#e5ded3;padding:10px 12px;font:italic 16px Georgia,serif;line-height:1.6;border-left:2px solid #c58b9b;',
    message.consoleLine1,
    message.consoleLine2,
    'color:#c58b9b;font:italic 14px Georgia,serif;padding-left:12px;',
    message.consoleLine3
  );
}

languageButtons.forEach((button) => {
  button.addEventListener('click', () => {
    if (button.dataset.language !== currentLanguage) {
      translatePage(button.dataset.language);
    }
  });
});
translatePage(currentLanguage);

const footprintSection = document.querySelector('#records');
const footprintTrack = footprintSection?.querySelector('.footprint-track');
const footprintEnd = document.querySelector('.contact');
const reducedFootprintMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
let footprintTop = 0;
let footprintFullHeight = 0;
let visibleTrailHeight = -1;

function updateFootprintProgress() {
  if (!footprintTrack) return;
  const revealLine = window.scrollY + window.innerHeight * 0.82;
  const height = reducedFootprintMotion
    ? footprintFullHeight
    : Math.max(0, Math.min(footprintFullHeight, revealLine - footprintTop));
  if (Math.abs(height - visibleTrailHeight) < 1) return;
  visibleTrailHeight = height;
  footprintTrack.style.height = `${height}px`;
}

function refreshFootprintTrail() {
  if (!footprintTrack || !footprintEnd) return;
  footprintTop = footprintTrack.getBoundingClientRect().top + window.scrollY;
  const end = footprintEnd.getBoundingClientRect().bottom + window.scrollY;
  footprintFullHeight = Math.max(0, end - footprintTop);
  visibleTrailHeight = -1;
  updateFootprintProgress();
}

if (footprintSection && footprintTrack && footprintEnd) {
  let footprintUpdatePending = false;
  if (!reducedFootprintMotion) {
    window.addEventListener('scroll', () => {
      if (footprintUpdatePending) return;
      footprintUpdatePending = true;
      requestAnimationFrame(() => {
        footprintUpdatePending = false;
        updateFootprintProgress();
      });
    }, { passive: true });
  }
  window.addEventListener('resize', refreshFootprintTrail, { passive: true });
  refreshFootprintTrail();
}

const indexToggle = document.querySelector('.index-toggle');
const indexLinks = document.querySelector('#index-links');
indexToggle?.addEventListener('click', () => {
  const isOpen = indexLinks.classList.toggle('open');
  indexToggle.setAttribute('aria-expanded', String(isOpen));
});
indexLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    indexLinks.classList.remove('open');
    indexToggle?.setAttribute('aria-expanded', 'false');
  });
});

document.querySelectorAll('.record').forEach((record) => {
  const toggle = record.querySelector('.record-toggle');
  const open = () => {
    const isOpen = record.classList.toggle('open');
    toggle?.setAttribute('aria-expanded', String(isOpen));
    if (toggle) toggle.querySelector('b').textContent = isOpen ? '−' : '＋';
  };
  toggle?.addEventListener('click', open);
  record.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      open();
    }
  });
});

const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.archive-index nav a')];
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const sectionTitle = entry.target.querySelector('.section-heading h2');
    if (sectionTitle && ['records', 'languages'].includes(entry.target.id)) {
      sectionTitle.classList.toggle('is-emphasized', entry.isIntersecting);
    }
    if (entry.isIntersecting) {
      navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin: '-35% 0px -55%', threshold: 0 });
sections.forEach((section) => observer.observe(section));

terminalButton?.addEventListener('click', () => {
  terminalButton.disabled = true;
  delete terminalButton.dataset.hasRun;
  terminalOutput.textContent = '';
  terminalLinesShown = 0;
  terminalRunning = true;
  terminalTimer = window.setInterval(() => {
    terminalLinesShown += 1;
    terminalOutput.insertAdjacentHTML('beforeend', `<span>${translations[currentLanguage][terminalLineKeys[terminalLinesShown - 1]]}</span><br>`);
    if (terminalLinesShown === terminalLineKeys.length) {
      window.clearInterval(terminalTimer);
      terminalRunning = false;
      terminalButton.disabled = false;
      terminalButton.dataset.hasRun = 'true';
      terminalButton.textContent = translations[currentLanguage].runAgain;
    }
  }, 220);
});

const secretDialog = document.querySelector('#secret-dialog');
document.querySelector('.seal')?.addEventListener('click', () => {
  secretDialog?.showModal();
});
secretDialog?.querySelector('.dialog-close')?.addEventListener('click', () => secretDialog.close());
secretDialog?.addEventListener('click', (event) => {
  if (event.target === secretDialog) secretDialog.close();
});
document.querySelector('.decode-button')?.addEventListener('click', () => {
  document.querySelector('.decode-button').textContent = translations[currentLanguage].fragmentDecoded;
  document.querySelector('.decoded')?.classList.add('show');
});

const securityLetter = document.querySelector('#security-letter-dialog');
document.querySelector('.letter-open')?.addEventListener('click', () => {
  securityLetter?.showModal();
});
securityLetter?.querySelector('.letter-close')?.addEventListener('click', () => securityLetter.close());
securityLetter?.addEventListener('click', (event) => {
  if (event.target === securityLetter) securityLetter.close();
});

const revealTargets = document.querySelectorAll('.section-heading, .subject-copy, .portrait, .record, .specimen, .catalogue article, .project-file, .language-records article, .contact-inner');
revealTargets.forEach((target) => target.classList.add('reveal'));
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: .12 });
revealTargets.forEach((target) => revealObserver.observe(target));
