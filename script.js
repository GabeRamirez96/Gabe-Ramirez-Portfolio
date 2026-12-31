const projects={
 multistream:{type:"Personal hobby project · Android TV",title:"Multistream TV",description:"I built this app for fun to bring channels from around the world into a remote-friendly television interface. These illustrative previews are based on the app's interface with sample channel data.",screens:[["tv-browse.png","Channel browsing and programming guide — illustrative preview."],["tv-filters.png","Remote-friendly filters — illustrative preview."]],features:["International channel catalog.","Navigation designed for a TV remote.","Channel categories, search, filters and favorites."]},
 codebuddy:{type:"Native macOS app · AI agents",title:"CodeBuddy",description:"I set the product decisions and rules and built it with Claude Code using Swift and SwiftUI, with no external dependencies.",screens:[["codebuddy-agents.png","Agent office: assign a task to one agent or a whole team. Demo data."],["codebuddy-chat.png","Chat with any agent."],["codebuddy-ebook.png","Ebook pipeline: who writes, draws and reviews."],["codebuddy-ads.png","Ad builder: variants and formats."],["codebuddy-house.png","The house: each agent has a room."]],features:["Agents work alone, in relays or all at once, using Claude, Codex, Gemini or local models.","Content pipeline: one agent writes, one illustrates, one reviews the PDF.","Scheduled content runs that can send on their own when enabled.","Message follow-ups drafted by an agent and sent only after approval.","Guardrails: sensitive text redacted, no credentials read, activity never invented."]},
 knowledge:{type:"Web dashboard",title:"Association Knowledge Base",description:"Problem: answers live in long governing documents and scattered owner history. I built one place to search them, so whoever covers an account has the context. The application is deployed on Cloudflare and is actively used by my colleagues.",screens:[["knowledge-documents.png","Governing documents by category. Sample data."],["knowledge-owners.png","Owner directory by unit. Sample data."]],features:["Searchable document library by section, with stored PDFs.","Owner profiles with contacts, occupancy and lease dates.","Communication history and architectural request status.","Pinned “read this first” notes for coverage.","Ownership transfer history and full backup export."]},
 organizer:{type:"Chrome side panel · Interactive design",title:"Daily Organizer for Community Managers",description:"Problem: notes, work orders and follow-ups get lost between tabs. I designed a side panel that keeps them next to the work.",screens:[["organizer.png","Notes, Work Orders and Follow-ups. Fictional communities."]],features:["Notes and checklists with quick add.","Work orders linked to follow-ups and reminders.","Overdue count at a glance.","Layouts from narrow to wide panel."]},
 workflows:{type:"AI agent workflows · Self-built",title:"Agents for repetitive operations",description:"Written procedures that an AI agent follows inside the tools I already use. Each process has clear rules and a human review step when needed.",screens:[],features:["Shared inbox triage: file invoices, route emails to the right teammate, clear spam, and leave unclear ones for a person.","Invoice coding and approval, current-period charges only to avoid double payment.","Monthly financial packages uploaded with a consistent naming convention."]}
};
const dialog=document.querySelector("#project-dialog"),gallery=document.querySelector("#gallery"),thumbs=document.querySelector("#gallery-thumbnails"),prev=document.querySelector(".gallery-prev"),next=document.querySelector(".gallery-next");
let active=null,index=0,activeProjectId=null;
function showScreen(n){if(!active||!active.screens.length)return;index=(n+active.screens.length)%active.screens.length;const [file,caption]=active.screens[index];const img=document.querySelector("#gallery-image");img.src="assets/"+file;img.alt=caption;document.querySelector("#gallery-caption").textContent=caption;document.querySelector("#gallery-count").textContent=(index+1)+" / "+active.screens.length;[...thumbs.children].forEach((b,i)=>{b.classList.toggle("selected",i===index);b.setAttribute("aria-pressed",i===index?"true":"false")})}
function renderProject(id,screen=0){active=(currentLanguage==="es"?projectsEs:projects)[id];if(!active)return;activeProjectId=id;document.querySelector("#dialog-type").textContent=active.type;document.querySelector("#dialog-title").textContent=active.title;document.querySelector("#dialog-description").textContent=active.description;document.querySelector("#dialog-features").replaceChildren(...active.features.map(t=>{const l=document.createElement("li");l.textContent=t;return l}));gallery.hidden=!active.screens.length;thumbs.replaceChildren();for(const [i,[src,caption]] of active.screens.entries()){let b=document.createElement("button"),img=document.createElement("img");b.type="button";b.setAttribute("aria-label",caption);img.src="assets/"+src;img.alt="";b.append(img);b.addEventListener("click",()=>showScreen(i));thumbs.append(b)}prev.hidden=next.hidden=active.screens.length<=1;showScreen(screen);}
function openProject(id){renderProject(id);if(!active)return;if(!dialog.open)dialog.showModal();dialog.scrollTop=0;}
document.querySelectorAll("[data-gallery]").forEach(b=>b.addEventListener("click",()=>openProject(b.dataset.gallery)));
document.querySelector(".dialog-close").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});prev.addEventListener("click",()=>showScreen(index-1));next.addEventListener("click",()=>showScreen(index+1));dialog.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")showScreen(index-1);if(e.key==="ArrowRight")showScreen(index+1)});
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector("#navigation");function closeMenu(){nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label",menuLabel(false))}toggle.addEventListener("click",()=>{if(nav.classList.contains("open")){closeMenu()}else{nav.classList.add("open");toggle.setAttribute("aria-expanded","true");toggle.setAttribute("aria-label",menuLabel(true))}});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});

// The rewatch count is a personal fact; animate it only once on arrival.
const rewatchCount = document.querySelector('#succession-count');
if (rewatchCount && 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const targetCount = Number(rewatchCount.dataset.count);
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(e => e.isIntersecting)) return;
    observer.disconnect();
    let value = 0;
    rewatchCount.textContent = value;
    const countTimer = window.setInterval(() => {
      value += 1;
      rewatchCount.textContent = value;
      if (value >= targetCount) window.clearInterval(countTimer);
    }, 105);
  }, {threshold: 0.35});
  observer.observe(rewatchCount);
}

// Clicking the About navigation item is an explicit choice to expand the section.
document.querySelector('#navigation a[href="#about"]')?.addEventListener('click', () => {
  const details = document.querySelector('#about-disclosure');
  if (details) details.open = true;
});


const spanishText = {
  "Clients": "Clientes",
  "Specialties": "Especialidades",
  "Projects": "Proyectos",
  "Experience": "Experiencia",
  "Certifications": "Certificaciones",
  "About": "Sobre mí",
  "Contact": "Contacto",
  "Let's talk": "Hablemos",
  "Based in Mexico": "Radico en México",
  "Working with U.S. teams": "Colaboro con equipos de EE. UU.",
  "HELLO, I'M GABE RAMIREZ": "HOLA, SOY GABE RAMIREZ",
  "Operations,": "Operaciones",
  "made smarter": "más inteligentes",
  "Business operations, property management and practical AI-powered systems.": "Operaciones empresariales, administración de propiedades y sistemas prácticos impulsados por IA.",
  "With five years supporting U.S. teams remotely, I bring clarity to property operations, financial administration and recurring workflows. I build tools that help teams work smarter, too.": "Con cinco años de experiencia apoyando a equipos de EE. UU. de forma remota, aporto claridad a las operaciones inmobiliarias, la administración financiera y los procesos recurrentes. También desarrollo herramientas para que los equipos trabajen de manera más eficiente.",
  "View my work": "Ver mis proyectos",
  "Remote from Mexico": "Trabajo remoto desde México",
  "English / Spanish": "Inglés / Español",
  "A little about": "Un poco sobre",
  "my impact.": "mi impacto.",
  "HOAs supported": "Asociaciones de propietarios atendidas",
  "Properties in total": "Propiedades en total",
  "Years working remotely": "Años de trabajo remoto",
  "PEOPLE I'VE WORKED WITH": "PERSONAS CON LAS QUE HE COLABORADO",
  "My clients & partners": "Mis clientes y aliados",
  "Property management companies and outsourcing partners that have been part of my professional journey.": "Empresas de administración de propiedades y socios de outsourcing que han formado parte de mi trayectoria profesional.",
  "New Jersey, USA": "Nueva Jersey, EE. UU.",
  "Outsourcing partner · Mexico": "Socio de outsourcing · México",
  "Texas portfolio · via Anequim, Mexico": "Cartera de Texas · a través de Anequim, México",
  "Chicago, Illinois · via Anequim": "Chicago, Illinois · a través de Anequim",
  "Irvine, California · via Gordian Staffing": "Irvine, California · a través de Gordian Staffing",
  "WHAT I DO": "LO QUE HAGO",
  "My specialties": "Mis especialidades",
  "Operational ownership, accurate financial administration and thoughtful systems design.": "Gestión responsable de operaciones, administración financiera precisa y diseño de sistemas bien pensado.",
  "Property administration": "Administración de propiedades",
  "Vendor coordination, work orders, bids, governing documents, owner records and board communication across multiple communities.": "Coordinación de proveedores, órdenes de trabajo, cotizaciones, documentos normativos, expedientes de propietarios y comunicación con consejos directivos de distintas comunidades.",
  "Numbers & records": "Finanzas y expedientes",
  "Invoice entry and GL coding, accounts payable, duplicate checks, monthly financial packages and escrow fund allocation.": "Registro de facturas y clasificación contable, cuentas por pagar, revisión de duplicados, reportes financieros mensuales y asignación de fondos de escrow.",
  "AI & workflow automation": "IA y automatización de procesos",
  "I build dashboards, structured AI workflows and repeatable processes to reduce manual follow-ups while keeping people in control.": "Desarrollo paneles, flujos de trabajo estructurados con IA y procesos repetibles para reducir el seguimiento manual sin perder el control humano.",
  "SELECTED WORK": "PROYECTOS DESTACADOS",
  "Building what works": "Creando soluciones que funcionan",
  "Real tools used by colleagues, self-built applications and carefully labeled proof-of-concept work.": "Herramientas reales que usan mis compañeros, aplicaciones que desarrollé y pruebas de concepto claramente identificadas.",
  "WEB DASHBOARD": "PANEL WEB",
  "Association Knowledge Base": "Base de conocimientos de asociaciones",
  "A dashboard that I built and deployed on Cloudflare. My colleagues actively use it to search governing documents, owner records and shared account history.": "Un panel que desarrollé y desplegué en Cloudflare. Mis compañeros lo utilizan activamente para consultar documentos normativos, expedientes de propietarios e historial compartido de cuentas.",
  "Explore project": "Explorar proyecto",
  "NATIVE MACOS APP · AI AGENTS": "APLICACIÓN NATIVA PARA MACOS · AGENTES DE IA",
  "A desktop companion that shows what an AI assistant is doing and lets a team of agents work together, each with its own role, model and permissions.": "Una aplicación de escritorio que muestra lo que hace un asistente de IA y permite que un equipo de agentes colabore, cada uno con su propio rol, modelo y permisos.",
  "CHROME SIDE PANEL · INTERACTIVE DESIGN": "PANEL LATERAL DE CHROME · DISEÑO INTERACTIVO",
  "Daily Organizer": "Organizador diario",
  "Notes, work orders, checklists and reminders in a side panel that stays next to the everyday work of community managers.": "Notas, órdenes de trabajo, listas de tareas y recordatorios en un panel lateral que acompaña el trabajo diario de los administradores de comunidades.",
  "Incoming work": "Trabajo recibido",
  "Emails · invoices · documents": "Correos · facturas · documentos",
  "AI agent": "Agente de IA",
  "Rules · classification · checks": "Reglas · clasificación · revisiones",
  "Human review": "Revisión humana",
  "Approve or flag exceptions": "Aprobar o señalar excepciones",
  "AI WORKFLOWS · SELF-BUILT": "FLUJOS DE IA · DESARROLLO PROPIO",
  "Agents for repetitive operations": "Agentes para operaciones repetitivas",
  "Written procedures that AI agents follow inside the tools I already use, from shared inbox triage to financial packages.": "Procedimientos documentados que los agentes de IA siguen dentro de las herramientas que ya utilizo, desde la gestión de bandejas de entrada compartidas hasta los reportes financieros.",
  "MY JOURNEY": "MI TRAYECTORIA",
  "Five years supporting U.S. property management, rental and community association companies remotely. BBA, April 2025.": "Cinco años de experiencia remota con empresas estadounidenses de administración de propiedades, arrendamiento y asociaciones de propietarios. Lic. en Administración de Empresas, abril de 2025.",
  "Jul 2025 – Present": "Jul. 2025 – Actualidad",
  "Assistant Community Manager": "Asistente de administración de comunidades",
  "· New Jersey, remote": "· Nueva Jersey, remoto",
  "Coordinate HOA and condominium operations, vendors, board and owner communications, invoice reviews, GL coding and monthly financial reporting packages.": "Coordino operaciones de asociaciones de propietarios (HOA) y condominios, proveedores, comunicación con consejos directivos y propietarios, revisión de facturas, clasificación contable y reportes financieros mensuales.",
  "Oct 2023 – Present": "Oct. 2023 – Actualidad",
  "Legal and Financial Records": "Expedientes legales y financieros",
  "Associa, via Anequim": "Associa, a través de Anequim",
  "· Texas portfolio": "· Cartera de Texas",
  "Process 50–80 weekly legal records, including deeds, liens and releases, while coordinating delinquency record updates and follow-ups.": "Proceso entre 50 y 80 documentos legales por semana, incluidas escrituras, gravámenes y liberaciones, mientras coordino la actualización y el seguimiento de cuentas vencidas.",
  "Jun 2022 – Oct 2023": "Jun. 2022 – Oct. 2023",
  "Operations Assistant": "Asistente de operaciones",
  "Phoenix Rising Management, via Anequim": "Phoenix Rising Management, a través de Anequim",
  "Moved from one of six assistants to the sole assistant supporting all six property managers. Accounts payable, work orders, bids, budget and board support.": "Pasé de ser uno de seis asistentes a ser el único que brindaba apoyo a los seis administradores de propiedades. Cuentas por pagar, órdenes de trabajo, cotizaciones, presupuestos y apoyo a consejos directivos.",
  "Previous experience": "Experiencia previa",
  "Leasing": "Arrendamiento",
  "All County Desert, via Anequim": "All County Desert, a través de Anequim",
  "Managed the leasing process from start to finish.": "Administré el proceso de arrendamiento de principio a fin.",
  "Escrow Specialist": "Especialista en escrow",
  "Action Property Management, via Gordian Staffing": "Action Property Management, a través de Gordian Staffing",
  "Escrow requests, settlement statements, fund allocations, and coordination with buyers, sellers and lenders using CondoCerts and CINC.": "Solicitudes de escrow, estados de liquidación, asignación de fondos y coordinación con compradores, vendedores y prestamistas mediante CondoCerts y CINC.",
  "Tools I work with": "Herramientas que utilizo",
  "November 2024": "Noviembre de 2024",
  "The Basics of Fair Housing Certification Course": "Curso de certificación sobre los fundamentos de vivienda justa",
  "Credential ID:": "ID de credencial:",
  "July 2023": "Julio de 2023",
  "Community Association Manager": "Administrador de asociaciones de propietarios",
  "October 2021": "Octubre de 2021",
  "English proficiency: C2 (Proficient)": "Nivel de inglés: C2 (dominio competente)",
  "Beyond the résumé": "Más allá del currículum",
  "Show more": "Ver más",
  "Show less": "Ver menos",
  "A little bit about me": "Un poco sobre mí",
  "There's a person behind the operations, the spreadsheets and the AI workflows.": "Hay una persona detrás de las operaciones, las hojas de cálculo y los flujos de trabajo con IA.",
  "10+ years together": "Más de 10 años juntos",
  "Meet Papi.": "Conoce a Papi.",
  "Papi is my mixed-breed dog, my best friend and my absolute world. He's been by my side for more than ten years, and I wouldn't trade that for anything.": "Papi es mi perro mestizo, mi mejor amigo y mi adoración. Ha estado a mi lado por más de diez años y no cambiaría eso por nada.",
  "Game day is a good day.": "¡Día de partido!",
  "I'm a big fan of the NBA and American football. Go Bulls, go 49ers!": "Soy gran fan de la NBA y del futbol americano. ¡Vamos Bulls, vamos 49ers!",
  "A business on autopilot.": "Un negocio en piloto automático.",
  "I run a digital products business that's fully automated, so it doesn't need my day-to-day involvement. Building it also gave me hands-on experience with Meta Ads.": "Tengo un negocio de productos digitales que está completamente automatizado, por lo que no requiere mi participación diaria. Crearlo también me dio experiencia práctica con Meta Ads.",
  "I built a multistream TV app for Android TV as a hobby, bringing channels from all over the world together in one remote-friendly interface. It's also where I watch my games!": "Desarrollé como pasatiempo una aplicación multistream TV para Android TV, que reúne canales de todo el mundo en una interfaz diseñada para el control remoto. ¡Ahí también veo mis partidos!",
  "View interface previews": "Ver capturas de la interfaz",
  "· Illustrative channel data": "· Datos ilustrativos de canales",
  "One more episode...": "Un episodio más...",
  "I'm an avid fan of HBO's": "Soy un gran fan de la serie de HBO",
  ". If you're reading this, there's a good chance I'm rewatching it right now.": ". Si estás leyendo esto, es muy probable que la esté viendo de nuevo en este momento.",
  "Times I've watched": "Veces que he visto",
  "Just for fun. And counting.": "Solo por diversión. Y seguimos contando.",
  "times": "veces",
  "LET'S CONNECT": "HABLEMOS",
  "Let’s make work": "Hagamos que el trabajo",
  "flow better": "fluya mejor",
  "Interested in working together? I'd love to hear from you.": "¿Te interesa que trabajemos juntos? Me encantaría saber de ti.",
  "Send me an email": "Envíame un correo",
  "Operations · Property administration · AI workflows": "Operaciones · Administración de propiedades · Flujos de IA",
  "Back to top": "Volver arriba",
  "Project highlights": "Aspectos destacados del proyecto"
};
const spanishAttributes = {
  "Gabe Ramirez — home": "Gabe Ramirez — inicio",
  "Main navigation": "Navegación principal",
  "Open navigation": "Abrir navegación",
  "Gabe Ramirez in a black suit": "Gabe Ramirez con traje negro",
  "Career highlights": "Logros profesionales",
  "PMI Prime Property logo": "Logotipo de PMI Prime Property",
  "Anequim logo": "Logotipo de Anequim",
  "Associa logo": "Logotipo de Associa",
  "Gordian Staffing logo": "Logotipo de Gordian Staffing",
  "PRM Chicago logo": "Logotipo de PRM Chicago",
  "Action Property Management logo": "Logotipo de Action Property Management",
  "View Knowledge Base screenshots": "Ver capturas de la base de conocimientos",
  "Association Knowledge Base document dashboard": "Panel de documentos de la base de conocimientos de asociaciones",
  "View CodeBuddy screenshots": "Ver capturas de CodeBuddy",
  "CodeBuddy agent office application": "Aplicación de oficina de agentes CodeBuddy",
  "View Daily Organizer screenshot": "Ver captura del organizador diario",
  "Daily Organizer side panel for community managers": "Panel lateral del organizador diario para administradores de comunidades",
  "The Fair Housing Institute logo": "Logotipo de The Fair Housing Institute",
  "Institute of Real Estate Management logo": "Logotipo de Institute of Real Estate Management",
  "EF Language Abroad logo": "Logotipo de EF Language Abroad",
  "Gabe with his happy dog Papi": "Gabe con su perro Papi",
  "View multistream TV interface previews": "Ver capturas de la interfaz multistream TV",
  "Close project": "Cerrar proyecto",
  "Previous screenshot": "Captura anterior",
  "Next screenshot": "Captura siguiente"
};

const projectsEs = {
 multistream:{
  type:"Proyecto personal · Android TV",title:"Multistream TV",
  description:"Desarrollé esta aplicación como pasatiempo para reunir canales de todo el mundo en una interfaz de televisión diseñada para el control remoto. Estas capturas ilustrativas se basan en la interfaz de la aplicación y muestran datos de ejemplo.",
  screens:[["tv-browse.png","Exploración de canales y guía de programación — captura ilustrativa."],["tv-filters.png","Filtros diseñados para el control remoto — captura ilustrativa."]],
  features:["Catálogo internacional de canales.","Navegación diseñada para el control remoto de una televisión.","Categorías de canales, búsqueda, filtros y favoritos."]
 },
 codebuddy:{
  type:"Aplicación nativa para macOS · Agentes de IA",title:"CodeBuddy",
  description:"Definí las decisiones y reglas del producto y lo desarrollé con Claude Code usando Swift y SwiftUI, sin dependencias externas.",
  screens:[["codebuddy-agents.png","Oficina de agentes: asigna una tarea a un agente o a todo un equipo. Datos de demostración."],["codebuddy-chat.png","Conversa con cualquier agente."],["codebuddy-ebook.png","Flujo de creación de libros digitales: quién escribe, ilustra y revisa."],["codebuddy-ads.png","Creador de anuncios: variantes y formatos."],["codebuddy-house.png","La casa: cada agente tiene su propia habitación."]],
  features:["Los agentes trabajan de forma independiente, por turnos o simultáneamente, usando Claude, Codex, Gemini o modelos locales.","Flujo de contenido: un agente escribe, otro ilustra y otro revisa el PDF.","Ejecuciones programadas de contenido que pueden enviarse automáticamente cuando se habilita esa función.","Mensajes de seguimiento redactados por un agente y enviados únicamente después de su aprobación.","Medidas de seguridad: se ocultan textos sensibles, no se leen credenciales y nunca se inventa actividad."]
 },
 knowledge:{
  type:"Panel web",title:"Base de conocimientos de asociaciones",
  description:"Problema: las respuestas están en documentos normativos extensos y en historiales dispersos de propietarios. Desarrollé un lugar para consultarlos, de modo que quien cubra una cuenta tenga el contexto necesario. La aplicación está desplegada en Cloudflare y mis compañeros la utilizan activamente.",
  screens:[["knowledge-documents.png","Documentos normativos por categoría. Datos de ejemplo."],["knowledge-owners.png","Directorio de propietarios por unidad. Datos de ejemplo."]],
  features:["Biblioteca de documentos con búsqueda por sección y archivos PDF almacenados.","Perfiles de propietarios con contactos, ocupación y fechas de arrendamiento.","Historial de comunicaciones y estado de solicitudes arquitectónicas.","Notas prioritarias de consulta para la cobertura de cuentas.","Historial de transferencias de propiedad y exportación completa de respaldos."]
 },
 organizer:{
  type:"Panel lateral de Chrome · Diseño interactivo",title:"Organizador diario para administradores de comunidades",
  description:"Problema: las notas, las órdenes de trabajo y los seguimientos se pierden entre pestañas. Diseñé un panel lateral que los mantiene junto al trabajo diario.",
  screens:[["organizer.png","Notas, órdenes de trabajo y seguimientos. Comunidades ficticias."]],
  features:["Notas y listas de tareas con registro rápido.","Órdenes de trabajo vinculadas a seguimientos y recordatorios.","Vista rápida de tareas vencidas.","Diseños que se adaptan a paneles angostos y amplios."]
 },
 workflows:{
  type:"Flujos con agentes de IA · Desarrollo propio",title:"Agentes para operaciones repetitivas",
  description:"Procedimientos documentados que un agente de IA sigue dentro de las herramientas que ya utilizo. Cada proceso tiene reglas claras y una etapa de revisión humana cuando es necesario.",
  screens:[],
  features:["Gestión de bandejas de entrada compartidas: archivar facturas, dirigir correos a la persona indicada, eliminar correo no deseado y dejar los casos ambiguos para revisión humana.","Clasificación contable y aprobación de facturas, únicamente cargos del periodo actual para evitar pagos duplicados.","Reportes financieros mensuales cargados con una convención de nombres uniforme."]
 }
};

// Language selection is explicit. Every new page load starts in English.
const languageGroup = document.querySelector('#language-switch');
const languageButtons = [...document.querySelectorAll('#language-switch [data-language]')];
const textBindings = [];
const attributeBindings = [];
let currentLanguage = 'en';
const own = (obj,key) => Object.prototype.hasOwnProperty.call(obj,key);
const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
for (let node = textWalker.nextNode(); node; node = textWalker.nextNode()) {
  if (node.parentElement?.closest('script, style, #language-switch')) continue;
  const original = node.nodeValue;
  const key = original.trim();
  if (own(spanishText,key)) textBindings.push({node, en:original, es:original.replace(key,spanishText[key])});
}
document.querySelectorAll('[aria-label], [alt]').forEach(el => {
  if (el === toggle || el.closest('#language-switch')) return;
  for (const name of ['aria-label','alt']) {
    const original=el.getAttribute(name);
    if (original !== null && own(spanishAttributes, original)) {
      attributeBindings.push({el,name,en:original,es:spanishAttributes[original]});
    }
  }
});
const descriptionMeta=document.querySelector('meta[name="description"]');
const englishMeta=descriptionMeta?.getAttribute('content');
const englishTitle=document.title;
function menuLabel(open) {
  return currentLanguage === 'es' ? (open ? 'Cerrar navegación' : 'Abrir navegación') : (open ? 'Close navigation' : 'Open navigation');
}
function setLanguage(lang) {
  if (lang !== 'en' && lang !== 'es') return;
  currentLanguage=lang;
  document.documentElement.lang=lang === 'es' ? 'es-MX' : 'en';
  document.title=lang === 'es' ? 'Gabe Ramirez — Portafolio' : englishTitle;
  if (descriptionMeta && englishMeta) descriptionMeta.setAttribute('content',lang === 'es' ? 'Gabe Ramirez — profesional de operaciones empresariales y administración de propiedades que desarrolla automatizaciones prácticas con IA para equipos de EE. UU.' : englishMeta);
  for (const binding of textBindings) binding.node.nodeValue=binding[lang];
  for (const binding of attributeBindings) binding.el.setAttribute(binding.name,binding[lang]);
  languageGroup?.setAttribute('aria-label',lang === 'es' ? 'Idioma del portafolio' : 'Portfolio language');
  languageButtons.forEach(button=>{
    button.setAttribute('aria-pressed',String(button.dataset.language===lang));
    button.setAttribute('aria-label',button.dataset.language==='en' ? (lang==='es'?'Cambiar a inglés':'Switch to English') : (lang==='es'?'Cambiar a español':'Switch to Spanish'));
  });
  toggle.setAttribute('aria-label',menuLabel(nav.classList.contains('open')));
  if (dialog.open && activeProjectId) renderProject(activeProjectId,index);
}
languageButtons.forEach(button=>button.addEventListener('click',()=>setLanguage(button.dataset.language)));
setLanguage('en');
