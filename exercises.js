"use strict";

const EXERCISES = [
  {
    "number": 1,
    "name": "Sprint 5–10 meter",
    "focus": "Hurtighet",
    "short": "3–5 korte spurter · full innsats · god pause",
    "description": "Sprint 5–10 meter fra stående start. Akselerer raskt, men behold god teknikk. Gå rolig tilbake og hvil godt før neste forsøk. Trenger fri løpebane; gjennomfør gjerne før styrkesirkelen."
  },
  {
    "number": 2,
    "name": "Medisinballkast",
    "focus": "Innkastkraft",
    "short": "4–6 eksplosive kast med pause",
    "description": "Kast en lett medisinball over hodet mot egnet vegg eller makker på trygg avstand. Hvil mellom kastene."
  },
  {
    "number": 3,
    "name": "Knebøy",
    "focus": "Beinstyrke",
    "short": "Hælene i gulvet · knær over tær · kontroll",
    "description": "Stå omtrent skulderbredt. Senk deg kontrollert så langt du klarer med god teknikk, og press opp igjen. Hold hælene i gulvet og knærne i samme retning som tærne. Ca. 8–12 repetisjoner."
  },
  {
    "number": 4,
    "name": "Sideplanke",
    "focus": "Kjernestabilitet",
    "short": "Albue under skulder · rett kropp · hold",
    "description": "Støtt på underarmen med albuen under skulderen. Løft hoften og hold kroppen i en rett linje. Bytt side halvveis. Start med 10–20 sekunder per side; bøy knærne for lettere variant."
  },
  {
    "number": 5,
    "name": "Lengdehopp fra stillestående",
    "focus": "Spenst",
    "short": "4 kvalitetshopp · land mykt · hold balansen",
    "description": "Stå med begge føtter i gulvet. Bruk armene og hopp langt frem. Land mykt med knær over tær og hold balansen i to sekunder. Gjør 4 kvalitetshopp, ikke hopp kontinuerlig."
  },
  {
    "number": 6,
    "name": "Hamstring walkouts",
    "focus": "Bakside lår",
    "short": "4–6 kontrollerte repetisjoner",
    "description": "Ligg på ryggen med bøyde knær. Løft hoften og gå med små hælsteg utover og tilbake."
  },
  {
    "number": 7,
    "name": "Planke med skuldertouch",
    "focus": "Mage og kjernestabilitet",
    "short": "Stå i høy planke · berør motsatt skulder · hold hoftene rolige",
    "description": "Start i armhevingsposisjon med hendene under skuldrene og føttene litt fra hverandre. Løft én hånd og berør motsatt skulder, sett hånden rolig ned og bytt side. Hold hofter og overkropp så stabile som mulig, uten å svaie eller rotere. Gjør 8–12 rolige berøringer totalt. Lettere variant: Stå med hendene på en stabil benk."
  },
  {
    "number": 8,
    "name": "Copenhagen (kort variant)",
    "focus": "Lyskestyrke",
    "short": "Kne på lav benk · løft hoften · kort hold",
    "description": "Ligg på siden med øverste kne støttet på en lav, stabil benk og underarmen i gulvet. Løft hoften kontrollert og hold kort. Start forsiktig med 3–5 korte hold per side. Enklere variant: sideleie med benløft."
  },
  {
    "number": 9,
    "name": "Skøytehopp",
    "focus": "Spenst og stabilitet",
    "short": "4 hopp per side · land på ett bein · kontroll",
    "description": "Hopp fra ett bein til det andre sideveis. Finn balansen før neste hopp. Hold avstanden kort nok til å unngå nabostasjonen. Gjør 4 kontrollerte hopp per side."
  },
  {
    "number": 10,
    "name": "Ettbeins hofteløft",
    "focus": "Sete og bakside lår",
    "short": "Én fot i gulvet · løft hoften · senk rolig",
    "description": "Ligg på ryggen med ett kne bøyd og foten i gulvet. Løft hoften uten å vri bekkenet, og senk kontrollert. Bytt bein. Ca. 8–10 repetisjoner per bein."
  },
  {
    "number": 11,
    "name": "Utfall bakover / hoppende utfall",
    "focus": "Ettbeinsstyrke",
    "short": "Vanlige utfall for styrke · hoppende for viderekomne",
    "description": "Alternativ A – Utfall bakover: Ta et kontrollert steg bakover, senk kroppen og press opp gjennom fremre fot. Bytt bein. Gjør 6–8 repetisjoner per bein. Alternativ B – Hoppende utfall: Start i utfallsposisjon, hopp kontrollert opp, bytt bein i luften og land mykt med god balanse. Gjør 4–6 hopp per bein med pauser, ikke kontinuerlig i hele intervallet. Velg hoppende variant først når vanlige utfall mestres uten smerter."
  },
  {
    "number": 12,
    "name": "Tåhev på ett bein",
    "focus": "Leggstyrke",
    "short": "Helt opp på tå · senk rolig · bytt bein",
    "description": "Stå på ett bein og hold lett i veggen for balanse. Løft hælen høyt, senk rolig og kontrollert. Gjør 10–15 repetisjoner per bein. Varier mellom strakt og lett bøyd kne."
  }
];

EXERCISES.push(
{number:13,name:"Bulgarsk splittknebøy",focus:"Ettbeinsstyrke",short:"6–8 per bein",description:"Bakre fot på stabil benk eller lav, stabil ribbe (ca. 20–30 cm). Senk kontrollert og press opp med fremre bein."},
{number:14,name:"Nordic hamstring",focus:"Bakside lår",short:"2–4 kontrollerte repetisjoner",description:"Makker holder anklene sikkert. Brems fremover og ta imot med hendene."},
{number:15,name:"Armhevinger (push-ups)",focus:"Overkropp",short:"8–12 gode repetisjoner",description:"Hold kroppen rett. Tilpass med hendene på benk."},
{number:16,name:"Step-up på benk",focus:"Ettbeinsstyrke",short:"8 per bein",description:"Hele foten på stabil benk. Press opp med fremre bein."},
{number:17,name:"Ettbeins knebøy til benk",focus:"Beinstyrke",short:"6–10 per bein",description:"Senk kontrollert mot benken. Bruk støtte ved behov."},
{number:18,name:"Roing / kroppshev",focus:"Overkropp",short:"6–12 repetisjoner",description:"Bruk kun sikkert kontrollert feste."},
{number:19,name:"Dead bug",focus:"Kjerne",short:"6–8 per side",description:"Strekk motsatt arm og bein med korsryggen stabil."},
{number:20,name:"5–10–5 retningsforandring",focus:"Hurtighet",short:"3–4 forsøk med pause",description:"Løp 5 m, vend 10 m motsatt vei, vend 5 m tilbake. Fri løpebane."},
{number:22,name:"Splittknebøy",focus:"Beinstyrke",short:"6–10 per bein",description:"Senk rolig og reis deg kontrollert."},
{number:23,name:"Knebøy med hopp",focus:"Spenst",short:"5 kvalitetshopp · hvil mellom hoppene",description:"Senk deg i knebøy, hopp eksplosivt opp og land mykt med knær over tær. Finn balansen før neste hopp."},
{number:24,name:"Liggende nedtrekk",focus:"Rygg og skulderblad",short:"10–15 rolige repetisjoner",description:"Ligg på magen med armene strakt frem. Løft armene litt fra gulvet og trekk albuene ned mot hoftene. Klem skulderbladene lett sammen og strekk armene rolig frem igjen. Hold nakken nøytral. Krever ikke utstyr."}
);
let assignments = [];
try { const saved = JSON.parse(localStorage.getItem("intervall-exercise-selection-v1")); if(Array.isArray(saved)) assignments = saved; } catch (_) {}
function selectedExercise(i) {
  const value = assignments[i] ?? (i < 12 ? String(i+1) : "0");
  return EXERCISES.find(e => String(e.number) === value);
}
function saveAssignments(){try{localStorage.setItem("intervall-exercise-selection-v1",JSON.stringify(assignments));}catch(_){}}
const exerciseList = document.getElementById("exerciseList");
const currentExercise = document.getElementById("currentExercise");
const exerciseEyebrow = document.getElementById("exerciseEyebrow");
const exerciseName = document.getElementById("exerciseName");
const exerciseFocus = document.getElementById("exerciseFocus");
const exerciseCue = document.getElementById("exerciseCue");
const stationMeta = document.getElementById("stationMeta");
const modeBadge = document.getElementById("modeBadge");

function renderExerciseLibrary() {
  if (!exerciseList) return;
  exerciseList.innerHTML = EXERCISES.map((exercise) => `
    <article class="exercise-item">
      <div class="exercise-number">${exercise.number}</div>
      <div class="exercise-copy">
        <div class="exercise-item-head">
          <h3>${exercise.name}</h3>
          <span>${exercise.focus}</span>
        </div>
        <p>${exercise.description}</p>
        <div class="exercise-key">${exercise.short}</div>
      </div>
    </article>
  `).join("");
}

function readStationState() {
  const stationText = stationMeta?.textContent || "1 / 12";
  const [currentRaw, totalRaw] = stationText.split("/").map((part) => Number.parseInt(part.trim(), 10));
  const current = Number.isFinite(currentRaw) ? currentRaw : 1;
  const total = Number.isFinite(totalRaw) ? totalRaw : 12;
  const phase = (modeBadge?.textContent || "").toLowerCase();

  if (phase.startsWith("rundepause")) return { station: 1, total, label: "Neste runde starter med" };
  if (phase.startsWith("pause")) return { station: Math.min(total, current + 1), total, label: "Neste stasjon" };
  if (phase.startsWith("gjør klar")) return { station: 1, total, label: "Første stasjon" };
  return { station: current, total, label: "Aktuell øvelse" };
}

let lastExerciseKey = "";
function updateCurrentExercise() {
  if (!currentExercise) return;
  const state = readStationState();
  const exercise = selectedExercise(state.station - 1);
  const key = `${state.station}|${state.total}|${state.label}|${modeBadge?.textContent || ""}`;
  if (key === lastExerciseKey) return;
  lastExerciseKey = key;

  if (!exercise) {
    exerciseEyebrow.textContent = `${state.label} · stasjon ${state.station}`;
    exerciseName.textContent = `Egen stasjon ${state.station}`;
    exerciseFocus.textContent = "Valgfri";
    exerciseCue.textContent = "Det er ikke lagt inn en fast øvelse for denne stasjonen.";
    return;
  }

  exerciseEyebrow.textContent = `${state.label} · stasjon ${state.station}`;
  exerciseName.textContent = exercise.name;
  exerciseFocus.textContent = exercise.focus;
  exerciseCue.textContent = exercise.short;
}

function renderStationPicker(){
  const count = readConfig().stations;
  const guide = exerciseList.closest("details");
  guide.open = true;
  guide.querySelector(".station-guide-title strong").textContent = "Velg øvelser · " + count + " stasjoner";
  guide.querySelector(".station-guide-title span").textContent = "Velg en øvelse per stasjon. Oppsettet lagres på denne enheten.";
  const used = new Set();
  for(let i=0;i<count;i++){
    const id=String(selectedExercise(i)?.number ?? 0);
    assignments[i]=id!=="0" && used.has(id) ? "0" : id;
    if(assignments[i]!=="0") used.add(assignments[i]);
  }
  saveAssignments();
  exerciseList.replaceChildren();
  for(let i=0;i<count;i++){
    const row=document.createElement("article");row.className="exercise-item";
    const label=document.createElement("label");label.className="exercise-number";label.textContent=i+1;label.htmlFor="station-choice-"+i;
    const wrap=document.createElement("div");wrap.className="exercise-copy";wrap.style.minWidth="0";wrap.style.flex="1";
    const select=document.createElement("select");select.id=label.htmlFor;select.setAttribute("aria-label","Øvelse for stasjon "+(i+1));select.style.cssText="width:100%;min-height:48px;background:#14283d;color:#fff;border:1px solid #52718b;border-radius:10px;padding:8px;font:inherit";
    select.add(new Option("Valgfri øvelse","0"));
    for(const e of EXERCISES){
      const id=String(e.number);
      const other=assignments.slice(0,count).findIndex((v,j)=>j!==i && v===id);
      const option=new Option(e.name+(other>=0?" · valgt på stasjon "+(other+1):""),id);
      option.disabled=other>=0;
      if(option.disabled) option.style.color="#8293a5";
      select.add(option);
    }
    select.value=String(selectedExercise(i)?.number ?? 0);
    const desc=document.createElement("p");desc.textContent=selectedExercise(i)?.description ?? "Valgfri øvelse.";
    select.onchange=()=>{assignments[i]=select.value;saveAssignments();renderStationPicker();document.getElementById("station-choice-"+i)?.focus();};
    const details=document.createElement("details");
    details.style.cssText="margin-top:6px;width:100%";
    const summary=document.createElement("summary");
    summary.textContent="Vis forklaring";
    summary.style.cssText="cursor:pointer;font-size:12px;color:#a9c1d5";
    details.addEventListener("toggle",()=>{summary.textContent=details.open?"Skjul forklaring":"Vis forklaring";});
    details.append(summary,desc);
    wrap.append(select,details);row.append(label,wrap);exerciseList.append(row);
  }
  lastExerciseKey="";updateCurrentExercise();
}
renderStationPicker();
els.stations.addEventListener("change",renderStationPicker);
document.querySelectorAll(".preset").forEach(b=>b.addEventListener("click",renderStationPicker));

if (stationMeta && modeBadge) {
  const observer = new MutationObserver(updateCurrentExercise);
  observer.observe(stationMeta, { childList: true, characterData: true, subtree: true });
  observer.observe(modeBadge, { childList: true, characterData: true, subtree: true });
}

const printButton=document.createElement("button");
printButton.type="button";
printButton.className="secondary-btn";
printButton.textContent="Skriv ut / Lagre som PDF";
printButton.style.cssText="width:100%;margin:12px 0;min-height:48px";
els.start.before(printButton);
const printSheet=document.createElement("section");
printSheet.id="training-print-sheet";
document.body.append(printSheet);
const printStyle=document.createElement("style");
printStyle.textContent=`
#training-print-sheet{display:none}
@page{size:A4;margin:12mm}
@media print{
html,body{background:white!important;color:#182536!important;display:block!important;height:auto!important;overflow:visible!important;margin:0!important;padding:0!important;color-scheme:light!important}
body>*:not(#training-print-sheet){display:none!important}
#training-print-sheet{display:block!important;font:10pt/1.25 Arial,sans-serif;color:#182536}
#training-print-sheet h1{font-size:26pt;line-height:1.1;margin:0 0 6pt;color:#17354d}
#training-print-sheet h2{font-size:14pt;border-bottom:1px solid #aab9c4;padding-bottom:4pt;margin:10pt 0 5pt;break-after:avoid;color:#17354d}
#training-print-sheet h3{font-size:11pt;margin:0 0 3pt;color:#17354d}
#training-print-sheet p{margin:3pt 0}
#training-print-sheet article{break-inside:avoid;border-bottom:1px solid #dce3e8;padding:4pt 0}
#training-print-sheet .print-meta{border-top:3px solid #17354d;border-bottom:1px solid #aab9c4;padding:5pt 0;margin:7pt 0}
#training-print-sheet .print-cue{font-weight:bold}
}
`;
document.head.append(printStyle);
function buildTrainingPrint(){
  const c=readConfig();
  printSheet.replaceChildren();
  const add=(tag,value,parent=printSheet,cls="")=>{const el=document.createElement(tag);el.textContent=value;if(cls)el.className=cls;parent.append(el);return el;};
  add("h1","G14 · Innetrening");
  add("h2","1. Oppvarming");
  add("p","Standard oppvarming med rolig løp, dynamisk tøying og gradvis økende intensitet.");
  add("h2","2. Hurtighet og retningsforandring");
  add("p","5 m reaksjonsstart · 10 m sprint · 5–10–5 m retningsforandring. God pause mellom forsøkene.");
  add("h2","3. Stasjonstrening");
  const meta=add("div","",printSheet,"print-meta");
  add("p",c.stations+" stasjoner · "+c.rounds+" runder · "+c.work+" sek arbeid · "+c.rest+" sek bytte · "+c.roundPause+" sek rundepause",meta,"print-cue");
  add("p","Total stasjonstid inkl. klargjøring: "+formatDuration(workoutDurationMs(c)/1000+c.prep),meta);
  add("p","Jobb med god teknikk. Ta korte pauser ved behov, særlig ved eksplosive øvelser.");
  for(let i=0;i<c.stations;i++){
    const e=selectedExercise(i);
    const item=add("article","");
    add("h3",(i+1)+". "+(e?.name||"Valgfri øvelse"),item);
    if(e){add("p",e.focus,item);}
  }
  add("h2","4. Avslutning");
  add("p","Fotballaktivitet: Fotballtennis, 3 mot 3 eller annen fotballaktivitet.");
  add("p","Tøying.");
}
printButton.addEventListener("click",()=>{buildTrainingPrint();window.print();});
window.addEventListener("beforeprint",buildTrainingPrint);

const savedPlanKey="intervall-saved-plans-v1";
let savedPlans=[];
try{const data=JSON.parse(localStorage.getItem(savedPlanKey));if(Array.isArray(data))savedPlans=data;}catch(_){}
const planPanel=document.createElement("details");
planPanel.style.cssText="margin:12px 0;padding:12px;border:1px solid #52718b;border-radius:12px";
const planTitle=document.createElement("summary");planTitle.textContent="Mine treningsoppsett";planTitle.style.cssText="cursor:pointer;font-weight:bold";
const planBody=document.createElement("div");planBody.style.cssText="display:grid;gap:8px;margin-top:12px";
const planName=document.createElement("input");planName.placeholder="Navn på oppsett";planName.maxLength=80;planName.setAttribute("aria-label","Navn på treningsoppsett");
const planSelect=document.createElement("select");planSelect.setAttribute("aria-label","Lagrede treningsoppsett");
for(const el of [planName,planSelect])el.style.cssText="width:100%;box-sizing:border-box;min-height:44px;background:#14283d;color:white;border:1px solid #52718b;border-radius:8px;padding:8px;font:inherit";
const makePlanButton=(label)=>{const b=document.createElement("button");b.type="button";b.textContent=label;b.style.cssText="min-height:44px;border:1px solid #52718b;border-radius:8px;background:#20384e;color:white;padding:8px;font:inherit";return b;};
const savePlan=makePlanButton("Lagre gjeldende oppsett"),loadPlan=makePlanButton("Hent oppsett"),deletePlan=makePlanButton("Slett");
const planActions=document.createElement("div");planActions.style.cssText="display:grid;grid-template-columns:2fr 1fr;gap:8px";planActions.append(loadPlan,deletePlan);
planBody.append(planName,savePlan,planSelect,planActions);planPanel.append(planTitle,planBody);printButton.before(planPanel);
function refreshPlans(id=""){planSelect.replaceChildren(new Option("Velg lagret oppsett",""));for(const p of savedPlans)planSelect.add(new Option(p.name,p.id));planSelect.value=id;loadPlan.disabled=deletePlan.disabled=!planSelect.value;}
function persistPlans(next){try{localStorage.setItem(savedPlanKey,JSON.stringify(next));savedPlans=next;return true;}catch(_){showToast("Kunne ikke lagre oppsett på denne enheten.");return false;}}
planSelect.onchange=()=>{loadPlan.disabled=deletePlan.disabled=!planSelect.value;};
savePlan.onclick=()=>{const name=planName.value.trim();if(!name){planName.focus();showToast("Skriv inn et navn først.");return;}const old=savedPlans.find(p=>p.name.toLowerCase()===name.toLowerCase());if(old&&!window.confirm("Overskrive "+old.name+"?"))return;const c=readConfig();const p={id:old?.id||Date.now().toString(36)+Math.random().toString(36).slice(2),name,config:c,exercises:Array.from({length:c.stations},(_,i)=>String(selectedExercise(i)?.number??0))};if(persistPlans([...savedPlans.filter(x=>x.id!==p.id),p])){refreshPlans(p.id);showToast("Oppsett lagret.");}};
loadPlan.onclick=()=>{const p=savedPlans.find(x=>x.id===planSelect.value);if(!p)return;writeConfig(p.config);assignments=p.exercises.slice();saveSettings();renderStationPicker();planName.value=p.name;showToast("Oppsett hentet.");};
deletePlan.onclick=()=>{const p=savedPlans.find(x=>x.id===planSelect.value);if(p&&window.confirm("Slette "+p.name+"?")&&persistPlans(savedPlans.filter(x=>x.id!==p.id))){refreshPlans();showToast("Oppsett slettet.");}};
refreshPlans();
