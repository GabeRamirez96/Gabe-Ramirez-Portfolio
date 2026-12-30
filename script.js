const projects={
 multistream:{type:"Personal hobby project · Android TV",title:"Multistream TV",description:"I built this app for fun to bring channels from around the world into a remote-friendly television interface. These illustrative previews are based on the app's interface with sample channel data.",screens:[["tv-browse.png","Channel browsing and programming guide — illustrative preview."],["tv-filters.png","Remote-friendly filters — illustrative preview."]],features:["International channel catalog.","Navigation designed for a TV remote.","Channel categories, search, filters and favorites."]},
 codebuddy:{type:"Native macOS app · AI agents",title:"CodeBuddy",description:"I set the product decisions and rules and built it with Claude Code using Swift and SwiftUI, with no external dependencies.",screens:[["codebuddy-agents.png","Agent office: assign a task to one agent or a whole team. Demo data."],["codebuddy-chat.png","Chat with any agent."],["codebuddy-ebook.png","Ebook pipeline: who writes, draws and reviews."],["codebuddy-ads.png","Ad builder: variants and formats."],["codebuddy-house.png","The house: each agent has a room."]],features:["Agents work alone, in relays or all at once, using Claude, Codex, Gemini or local models.","Content pipeline: one agent writes, one illustrates, one reviews the PDF.","Scheduled content runs that can send on their own when enabled.","Message follow-ups drafted by an agent and sent only after approval.","Guardrails: sensitive text redacted, no credentials read, activity never invented."]},
 knowledge:{type:"Web dashboard · In production",title:"Association Knowledge Base",description:"Problem: answers live in long governing documents and scattered owner history. I built one place to search them, so whoever covers an account has the context. The application is deployed on Cloudflare and is actively used by my colleagues.",screens:[["knowledge-documents.png","Governing documents by category. Sample data."],["knowledge-owners.png","Owner directory by unit. Sample data."]],features:["Searchable document library by section, with stored PDFs.","Owner profiles with contacts, occupancy and lease dates.","Communication history and architectural request status.","Pinned “read this first” notes for coverage.","Ownership transfer history and full backup export."]},
 organizer:{type:"Chrome side panel · Interactive design",title:"Daily Organizer for Community Managers",description:"Problem: notes, work orders and follow-ups get lost between tabs. I designed a side panel that keeps them next to the work.",screens:[["organizer.png","Notes, Work Orders and Follow-ups. Fictional communities."]],features:["Notes and checklists with quick add.","Work orders linked to follow-ups and reminders.","Overdue count at a glance.","Layouts from narrow to wide panel."]},
 workflows:{type:"AI agent workflows · Self-built",title:"Agents for repetitive operations",description:"Written procedures that an AI agent follows inside the tools I already use. Each process has clear rules and a human review step when needed.",screens:[],features:["Shared inbox triage: file invoices, route emails to the right teammate, clear spam, and leave unclear ones for a person.","Invoice coding and approval, current-period charges only to avoid double payment.","Monthly financial packages uploaded with a consistent naming convention."]}
};
const dialog=document.querySelector("#project-dialog"),gallery=document.querySelector("#gallery"),thumbs=document.querySelector("#gallery-thumbnails"),prev=document.querySelector(".gallery-prev"),next=document.querySelector(".gallery-next");
let active=null,index=0;
function showScreen(n){if(!active||!active.screens.length)return;index=(n+active.screens.length)%active.screens.length;const [file,caption]=active.screens[index];const img=document.querySelector("#gallery-image");img.src="assets/"+file;img.alt=caption;document.querySelector("#gallery-caption").textContent=caption;document.querySelector("#gallery-count").textContent=(index+1)+" / "+active.screens.length;[...thumbs.children].forEach((b,i)=>{b.classList.toggle("selected",i===index);b.setAttribute("aria-pressed",i===index?"true":"false")})}
function openProject(id){active=projects[id];if(!active)return;document.querySelector("#dialog-type").textContent=active.type;document.querySelector("#dialog-title").textContent=active.title;document.querySelector("#dialog-description").textContent=active.description;document.querySelector("#dialog-features").replaceChildren(...active.features.map(t=>{const l=document.createElement("li");l.textContent=t;return l}));gallery.hidden=!active.screens.length;thumbs.replaceChildren();for(const [i,[src,caption]] of active.screens.entries()){let b=document.createElement("button"),img=document.createElement("img");b.type="button";b.setAttribute("aria-label",caption);img.src="assets/"+src;img.alt="";b.append(img);b.addEventListener("click",()=>showScreen(i));thumbs.append(b)}prev.hidden=next.hidden=active.screens.length<=1;showScreen(0);dialog.showModal();dialog.scrollTop=0;}
document.querySelectorAll("[data-gallery]").forEach(b=>b.addEventListener("click",()=>openProject(b.dataset.gallery)));
document.querySelector(".dialog-close").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});prev.addEventListener("click",()=>showScreen(index-1));next.addEventListener("click",()=>showScreen(index+1));dialog.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")showScreen(index-1);if(e.key==="ArrowRight")showScreen(index+1)});
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector("#navigation");function closeMenu(){nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Open navigation")}toggle.addEventListener("click",()=>{if(nav.classList.contains("open")){closeMenu()}else{nav.classList.add("open");toggle.setAttribute("aria-expanded","true");toggle.setAttribute("aria-label","Close navigation")}});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});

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
