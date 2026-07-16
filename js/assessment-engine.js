/* =========================================================================
   ADHD STRUCTURED ASSESSMENT AID
   Built to the "Interactive ADHD Assessment Builder — All Ages" project brief.
   Clinician-support screening tool only. Not a diagnostic device.
   Item content below is adapted/paraphrased from the clinical structure of
   ASRS v1.1 (adult) and DSM-5-TR / Vanderbilt-aligned criteria (child), for
   build purposes. LICENSED CLINICIANS DEPLOYING THIS TOOL SHOULD SUBSTITUTE
   OFFICIAL, VERBATIM SCALE WORDING (ASRS v1.1 / NICHQ Vanderbilt) BEFORE ANY
   REAL PATIENT USE. See the "Clinician Review Needed" note in the footer.
   ========================================================================= */

const LIKERT5 = ["Never","Rarely","Sometimes","Often","Very Often"]; // 0-4
const LIKERT4 = ["Never","Occasionally","Often","Very Often"]; // 0-3
const PERF4   = ["No problem","Slight problem","Moderate problem","Significant problem"]; // 0-3

function li(id,text,domain){return {id,text,domain};}

/* ---------- ADULT (Track A) core symptom items — ASRS-aligned, paraphrased ---------- */
const A_INATTENTION = [
  li("a_ia1","How often do you have trouble wrapping up the final details of a project, once the challenging parts have been done?","IA"),
  li("a_ia2","How often do you have difficulty getting things in order when a task requires organization?","IA"),
  li("a_ia3","How often do you have problems remembering appointments or obligations?","IA"),
  li("a_ia4","When a task requires a lot of thought, how often do you avoid or delay getting started?","IA"),
  li("a_ia5","How often do you make careless mistakes when working on a boring or difficult project?","IA"),
  li("a_ia6","How often do you have difficulty keeping your attention when doing boring or repetitive work?","IA"),
  li("a_ia7","How often do you have difficulty concentrating on what people say to you, even when they speak to you directly?","IA"),
  li("a_ia8","How often do you misplace things or have difficulty finding things at home or work?","IA"),
  li("a_ia9","How often are you distracted by activity or noise around you?","IA"),
];
const A_HYPERIMP = [
  li("a_hi1","How often do you fidget or squirm with your hands or feet when you have to sit for a long time?","HI"),
  li("a_hi2","How often do you feel overly active and compelled to do things, as if driven by a motor?","HI"),
  li("a_hi3","How often do you leave your seat in meetings or other situations where you're expected to remain seated?","HI"),
  li("a_hi4","How often do you feel restless or fidgety?","HI"),
  li("a_hi5","How often do you have difficulty unwinding and relaxing when you have time to yourself?","HI"),
  li("a_hi6","How often do you find yourself talking too much in social situations?","HI"),
  li("a_hi7","In conversation, how often do you finish other people's sentences before they can finish them?","HI"),
  li("a_hi8","How often do you have difficulty waiting your turn in situations that require it?","HI"),
  li("a_hi9","How often do you interrupt others when they're busy?","HI"),
];
const A_EMOTION = [
  li("a_em1","How often do you get frustrated quickly, even over small setbacks?","EM"),
  li("a_em2","How often do you have a low tolerance for frustration compared to people around you?","EM"),
  li("a_em3","How often do you have temper reactions that feel bigger than the situation calls for?","EM"),
  li("a_em4","How often does your mood shift quickly in response to what's happening around you?","EM"),
  li("a_em5","How often does it take you noticeably longer than others to calm back down after being upset?","EM"),
  li("a_em6","How often does mild criticism or teasing feel intensely painful to you?","EM"),
];
const A_SLEEP = [
  li("a_sl1","How often do you have trouble falling asleep at your intended bedtime?","SL"),
  li("a_sl2","How often do you naturally feel most alert and awake much later than a typical schedule allows (a strong 'night owl' pattern)?","SL"),
  li("a_sl3","How often do you wake up feeling unrefreshed, even after a full night's sleep?","SL"),
  li("a_sl4","How often do you have an uncomfortable urge to move your legs when resting, especially in the evening or at night?","SL"),
];
const A_CDS = [
  li("a_cds1","How often do you catch yourself daydreaming even when you're trying to focus?","CDS"),
  li("a_cds2","How often do you feel mentally 'foggy' or slow to think clearly?","CDS"),
  li("a_cds3","How often do you find yourself staring blankly or feeling 'spacey'?","CDS"),
  li("a_cds4","How often are you slow to process information compared to how you'd like to be?","CDS"),
  li("a_cds5","How often do you lose track of what's happening around you, even in conversation?","CDS"),
  li("a_cds6","How often do people describe you as low-energy or 'in your own world' rather than restless?","CDS"),
];
const A_MASKING = [
  li("a_mask1","How often do you consciously suppress fidgeting, restlessness, or impulsive comments in front of others?","MASK"),
  li("a_mask2","How often do you rehearse or script conversations in advance to avoid seeming disorganized or forgetful?","MASK"),
  li("a_mask3","How often do you feel you have to work much harder than people around you just to appear 'on top of things'?","MASK"),
  li("a_mask4","How often do you feel drained or need to 'crash' after a day of holding it together in front of others?","MASK"),
  li("a_mask5","How often do you feel people wouldn't believe you struggle with attention or organization, because you seem fine on the outside?","MASK"),
  li("a_mask6","How often do you push through difficulties until you're alone before letting them show?","MASK"),
];
const A_ANXIETY = [
  li("a_anx1","How often do you feel excessive or hard-to-control worry?","ANX"),
  li("a_anx2","How often do you notice physical tension (muscle tension, racing heart, restlessness) tied to worry?","ANX"),
  li("a_anx3","How often do you avoid situations because of anxiety?","ANX"),
];
const A_DEPRESSION = [
  li("a_dep1","How often have you felt down, low, or hopeless?","DEP"),
  li("a_dep2","How often have you lost interest or pleasure in things you'd normally enjoy?","DEP"),
  li("a_dep3","How often have you felt low on energy or fatigued, beyond what's explained by sleep or activity?","DEP"),
];
const A_SUBSTANCE = [
  li("a_sub1","How often do you end up using alcohol, cannabis, or other substances more than you intended?","SUB"),
  li("a_sub2","How often has someone close to you expressed concern about your substance use?","SUB"),
  li("a_sub3","How often do you use a substance specifically to help with sleep, focus, or mood?","SUB"),
];
const A_AUTISM = [
  "Strong preference for routine or sameness, with distress when plans change unexpectedly",
  "Intense, narrowly-focused interests that take up a lot of time or attention",
  "Difficulty picking up on unwritten social rules or norms",
  "Sensory sensitivities (sound, light, texture, smell) that others don't seem to share",
  "Tendency to interpret language literally, missing sarcasm or implied meaning",
  "Discomfort with eye contact during conversation",
  "Strong need to finish tasks or patterns exactly, and distress if interrupted",
  "Feeling drained or needing significant recovery time after socializing",
];

/* ---------- CHILD/ADOLESCENT (Track B) core items — DSM-5-TR criteria based, Vanderbilt-aligned ---------- */
const C_INATTENTION = [
  li("c_ia1","Fails to give close attention to details or makes careless mistakes in schoolwork/tasks","IA"),
  li("c_ia2","Has difficulty sustaining attention in tasks or play activities","IA"),
  li("c_ia3","Does not seem to listen when spoken to directly","IA"),
  li("c_ia4","Does not follow through on instructions and fails to finish schoolwork or chores","IA"),
  li("c_ia5","Has difficulty organizing tasks and activities","IA"),
  li("c_ia6","Avoids or dislikes tasks that require sustained mental effort (homework, etc.)","IA"),
  li("c_ia7","Loses things necessary for tasks or activities (school supplies, toys, assignments)","IA"),
  li("c_ia8","Is easily distracted by outside sights or sounds","IA"),
  li("c_ia9","Is forgetful in daily activities","IA"),
];
const C_HYPERIMP = [
  li("c_hi1","Fidgets with hands or feet, or squirms in seat","HI"),
  li("c_hi2","Leaves seat when remaining seated is expected","HI"),
  li("c_hi3","Runs or climbs excessively in situations where it's inappropriate (or reports feeling restless, for older adolescents)","HI"),
  li("c_hi4","Has difficulty playing or engaging in leisure activities quietly","HI"),
  li("c_hi5","Is 'on the go,' or acts as if 'driven by a motor'","HI"),
  li("c_hi6","Talks excessively","HI"),
  li("c_hi7","Blurts out answers before a question has been completed","HI"),
  li("c_hi8","Has difficulty waiting their turn","HI"),
  li("c_hi9","Interrupts or intrudes on others' conversations or games","HI"),
];
const C_EMOTION = [
  li("c_em1","Gets frustrated quickly over small things","EM"),
  li("c_em2","Has intense temper outbursts","EM"),
  li("c_em3","Mood swings quickly between happy and upset","EM"),
  li("c_em4","Takes a long time to calm down after being upset","EM"),
  li("c_em5","Seems overly hurt by teasing or mild criticism","EM"),
  li("c_em6","Reacts strongly (crying, anger, shutting down) to being told 'no'","EM"),
];
const C_SLEEP = [
  li("c_sl1","Resists or struggles at bedtime","SL"),
  li("c_sl2","Takes a long time to fall asleep once in bed","SL"),
  li("c_sl3","Naturally seems most alert/awake later in the evening, and struggles with early mornings","SL"),
  li("c_sl4","Has an uncomfortable urge to move their legs at night, or reports 'growing pains' in the evening","SL"),
];
const C_CDS = [
  li("c_cds1","Daydreams excessively, even during instruction","CDS"),
  li("c_cds2","Seems to 'zone out' or stare into space","CDS"),
  li("c_cds3","Is mentally slow to respond, needing extra time to process","CDS"),
  li("c_cds4","Seems underactive or low-energy rather than restless","CDS"),
  li("c_cds5","Loses their train of thought easily","CDS"),
  li("c_cds6","Is described by teachers/parents as being 'in a fog'","CDS"),
];
const C_MASKING = [
  li("c_mask1","Seems to 'hold it together' at school or other structured settings, but has meltdowns, exhaustion, or dysregulation once home or unstructured","MASK"),
  li("c_mask2","Puts in noticeably more visible effort than peers to appear organized or attentive","MASK"),
  li("c_mask3","Seems to 'run out of steam' or becomes unusually exhausted after a full day at school","MASK"),
  li("c_mask4","Behaves very differently across settings — e.g., few concerns reported at school but significant struggles seen at home, or vice versa","MASK"),
];
const C_OPPOSITIONAL = [
  li("c_odd1","Argues with adults","ODD"),
  li("c_odd2","Deliberately does things to annoy others","ODD"),
  li("c_odd3","Blames others for their own mistakes or misbehavior","ODD"),
  li("c_odd4","Loses temper with adults or peers","ODD"),
];
const C_ANXIETY = [
  li("c_anx1","Seems excessively worried or fearful","ANX"),
  li("c_anx2","Shows physical signs of anxiety (stomachaches, tension, restlessness tied to worry)","ANX"),
  li("c_anx3","Avoids situations because of worry or fear","ANX"),
];
const C_DEPRESSION = [
  li("c_dep1","Seems sad, down, or irritable most days","DEP"),
  li("c_dep2","Has lost interest in activities they used to enjoy","DEP"),
  li("c_dep3","Seems low on energy or unusually tired","DEP"),
];
const C_AUTISM = [
  "Strong need for sameness or routine, with distress when plans change",
  "Intense, narrowly-focused interests",
  "Difficulty understanding unwritten social rules with peers",
  "Sensory sensitivities (sound, light, texture, smell)",
  "Unusual or limited eye contact",
  "Repetitive movements, sounds, or speech patterns",
  "Very literal understanding of language or jokes",
  "Difficulty with back-and-forth conversation or reciprocal play",
];

/* ---------- Impairment scales (condensed WFIRS-style) ---------- */
const WFIRS_S = [
  {domain:"Work",items:["Underperforms relative to ability at work","Has difficulty meeting deadlines or completing tasks on time"]},
  {domain:"Education / Training",items:["Underperforms relative to ability in school/coursework","Has difficulty completing assignments or studying effectively"]},
  {domain:"Life Skills",items:["Has difficulty managing money, bills, or household tasks","Has difficulty keeping a consistent daily routine"]},
  {domain:"Self-Concept",items:["Feels bad about themselves because of these difficulties","Feels like they're not living up to their potential"]},
  {domain:"Social",items:["Has friction or conflict in friendships/relationships tied to these difficulties","Avoids social situations because of these difficulties"]},
  {domain:"Family",items:["Creates tension or conflict at home","Struggles to keep up with family responsibilities"]},
  {domain:"Risk",items:["Engages in risky behavior (e.g., unsafe driving, impulsive spending)","Has had accidents or near-misses tied to inattention/impulsivity"]},
];
const WFIRS_P = [
  {domain:"Family",items:["Creates tension or conflict at home","Parents/caregivers must supervise more closely than expected for age"]},
  {domain:"School",items:["Underperforms relative to ability at school","Has difficulty completing or turning in schoolwork"]},
  {domain:"Life Skills",items:["Has difficulty with routines (getting ready, chores, bedtime)","Needs more reminders than peers to complete daily tasks"]},
  {domain:"Self-Concept",items:["Seems to feel bad about themselves because of these difficulties","Compares themselves unfavorably to peers"]},
  {domain:"Social",items:["Has friction or conflict with peers","Struggles to keep friends or is often left out"]},
  {domain:"Risky Activities",items:["Acts without thinking of consequences in ways that create safety concerns","Has had accidents or injuries tied to inattention/impulsivity"]},
];

/* ============================= STATE ============================= */
const STORAGE_KEY = "adhd_assess_tool_state_v1";
let state = loadState() || freshState();

function freshState(){
  return {
    startedAt: new Date().toISOString(),
    respondentId: "",
    gate: {age:null, gender:null, informant:null, track:null, includeTeacher:null},
    answers: {},           // itemId -> 0..4 / 0..3
    yesno: {},              // itemId -> 'yes'/'no'
    text: {},                // free text fields
    selects: {},             // select fields
    safetyFlag: false,
    stepIndex: 0,
  };
}
function saveState(){ try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }catch(e){} }
function loadState(){ try{ const raw = localStorage.getItem(STORAGE_KEY); return raw?JSON.parse(raw):null; }catch(e){ return null; } }
function clearState(){ try{ localStorage.removeItem(STORAGE_KEY); }catch(e){} state = freshState(); render(); }

/* ============================= STEP BUILDING ============================= */
function buildSteps(){
  const steps = [];
  steps.push({id:"gate", type:"gate", title:"Before you begin"});

  if(state.gate.track === "A"){
    steps.push({id:"a_core", type:"likert", title:"Core Symptom Inventory", scale:LIKERT5,
      source:"Adapted/paraphrased from ASRS v1.1 (Kessler et al.; WHO); mapped to DSM-5-TR inattention and hyperactivity-impulsivity criteria.",
      groups:[{label:"Inattention",items:A_INATTENTION},{label:"Hyperactivity / Impulsivity",items:A_HYPERIMP}]});
    steps.push({id:"a_onset", type:"onset", title:"Onset & Pervasiveness", settings:["Work","Home / relationships","Social settings","Managing finances or admin tasks","Driving"],
      source:"DSM-5-TR criteria B/C: childhood onset (several symptoms before age 12) and cross-setting evidence (Ayano et al., PMC9871920)."});
    steps.push({id:"a_wfirs", type:"impairment", title:"Functional Impairment (WFIRS-S adapted)", model:WFIRS_S,
      source:"Adapted/condensed from the Weiss Functional Impairment Rating Scale — Self-Report (WFIRS-S)."});
    steps.push({id:"a_emotion", type:"likert", title:"Emotional Self-Regulation", scale:LIKERT5, groups:[{label:"Emotional Lability",items:A_EMOTION}],
      source:"CAARS emotional lability subscale concept; deficient emotional self-regulation (DESR) framework (Barkley)."});
    steps.push({id:"a_rsd", type:"rsd", title:"Rejection Sensitivity Pattern",
      source:"Descriptive pattern only — RSD has no DSM-5 diagnosis or validated cutoff (Dodson et al. case series, 2024; medRxiv 2024)."});
    steps.push({id:"a_masking", type:"likert", title:"Masking & Camouflaging Pattern", scale:LIKERT5, groups:[{label:"Masking / Camouflaging (descriptive only)",items:A_MASKING}],
      source:"Descriptive pattern only, borrowed from autism camouflaging research (CAT-Q). A 2026 construct-validity critique (British Journal of Psychiatry) questions whether the camouflaging framework transfers coherently to ADHD — treat as a clinical observation, not a validated construct or scored subscale."});
    steps.push({id:"a_sleep", type:"likert", title:"Sleep & Circadian Screen", scale:LIKERT5, groups:[{label:"Sleep / Circadian",items:A_SLEEP}], rls:true,
      source:"Sleep/circadian disruption and RLS as an intrinsic ADHD feature (Frontiers in Psychiatry 2025; PMC4340974)."});
    if(state.gate.gender === "Female"){
      steps.push({id:"a_repro", type:"reproductive", title:"Reproductive-Stage Context",
        source:"Menstrual-cycle and perimenopause effects on ADHD symptoms/treatment response (PMC12786913; ADDitude/perimenopause research summary)."});
    }
    steps.push({id:"a_autism", type:"autism", title:"Autism Co-Occurrence Screen", items:A_AUTISM,
      source:"Brief trait flag reflecting AuDHD co-occurrence literature (PMC12008996; National Geographic, 2025) — not a diagnostic module."});
    steps.push({id:"a_cds", type:"likert", title:"Cognitive Disengagement Screen", scale:LIKERT5, groups:[{label:"Cognitive Disengagement (descriptive only)",items:A_CDS}],
      source:"Cognitive Disengagement Syndrome (CDS) concept; validated youth clinical interview exists (CDS-CI, PMC11853948, 2024) — no equivalent validated adult cutoff yet."});
    steps.push({id:"a_comorbid", type:"likert", title:"Differential & Comorbidity Screen", scale:LIKERT5,
      groups:[{label:"Anxiety",items:A_ANXIETY},{label:"Depression",items:A_DEPRESSION},{label:"Substance Use",items:A_SUBSTANCE}], safety:true,
      source:"Standard differential screen per NICE NG87 (2024 update) and DSM-5-TR comorbidity considerations."});
    steps.push({id:"brief", type:"brief", title:"Assessment Brief"});
    steps.push({id:"guidance", type:"guidance", title:"Treatment & Therapy Guidance"});
  } else if(state.gate.track === "B"){
    steps.push({id:"b_core_parent", type:"likert", title:"Core Symptom Inventory — Parent/Caregiver Form", scale:LIKERT4, informant:"parent",
      source:"DSM-5-TR inattention/hyperactivity-impulsivity criteria, Vanderbilt-aligned rating format (NICHQ Vanderbilt Assessment Scale).",
      groups:[{label:"Inattention",items:C_INATTENTION},{label:"Hyperactivity / Impulsivity",items:C_HYPERIMP}]});
    steps.push({id:"b_onset", type:"onset", title:"Onset & Pervasiveness", settings:["Home","School","Other adult-supervised activities","Peer / social settings","Extended family"],
      source:"DSM-5-TR criteria B/C: childhood onset and cross-setting evidence (Ayano et al., PMC9871920)."});
    steps.push({id:"b_wfirs", type:"impairment", title:"Functional Impairment (WFIRS-P adapted)", model:WFIRS_P,
      source:"Adapted/condensed from the Weiss Functional Impairment Rating Scale — Parent Report (WFIRS-P)."});
    steps.push({id:"b_emotion", type:"likert", title:"Emotional Self-Regulation", scale:LIKERT4, groups:[{label:"Emotional Lability",items:C_EMOTION}],
      source:"Deficient emotional self-regulation (DESR) framework (Barkley); child-appropriate emotional lability items."});
    steps.push({id:"b_masking", type:"likert", title:"Masking & Camouflaging Pattern", scale:LIKERT4, groups:[{label:"Masking / Camouflaging (descriptive only)",items:C_MASKING}],
      source:"Descriptive pattern only — captures the well-described 'holds it together at school, unmasks at home' pattern. Borrowed from autism camouflaging research (CAT-Q); a 2026 construct-validity critique questions whether this framework transfers coherently to ADHD, so it is reported here as a clinical observation, not a validated construct."});
    if(state.gate.age >= 12){ steps.push({id:"b_rsd", type:"rsd", title:"Rejection Sensitivity Pattern (older children/early adolescents)",
      source:"Descriptive pattern only — RSD has no DSM-5 diagnosis or validated cutoff (Dodson et al. case series, 2024)."}); }
    steps.push({id:"b_sleep", type:"likert", title:"Sleep & Circadian Screen", scale:LIKERT4, groups:[{label:"Sleep / Circadian",items:C_SLEEP}], rls:true,
      source:"Up to ~82% of children with ADHD have sleep disturbance and ~44% show RLS symptoms (PMC4340974; sleep/ADHD literature)."});
    steps.push({id:"b_autism", type:"autism", title:"Autism Co-Occurrence Screen", items:C_AUTISM,
      source:"Brief trait flag; pediatric AuDHD co-occurrence estimated at 30-50% (PMC12008996) — not a diagnostic module."});
    steps.push({id:"b_cds", type:"likert", title:"Cognitive Disengagement Screen", scale:LIKERT4, groups:[{label:"Cognitive Disengagement (descriptive only)",items:C_CDS}],
      source:"Cognitive Disengagement Syndrome — Clinical Interview (CDS-CI), psychometrically supported for youth (PMC11853948, 2024)."});
    steps.push({id:"b_comorbid", type:"likert", title:"Differential & Comorbidity Screen", scale:LIKERT4,
      groups:[{label:"Oppositional / Conduct",items:C_OPPOSITIONAL},{label:"Anxiety",items:C_ANXIETY},{label:"Depression",items:C_DEPRESSION}], safety:true, learning:true,
      source:"Vanderbilt-aligned ODD/conduct/anxiety-depression screen items; AAP Clinical Practice Guideline, Pediatrics 144(4):e20192528."});
    if(state.gate.includeTeacher){
      steps.push({id:"b_core_teacher", type:"likert", title:"Core Symptom Inventory — Teacher Form", scale:LIKERT4, informant:"teacher",
        source:"Same DSM-5-TR/Vanderbilt-aligned item set, completed by the teacher informant for multi-setting corroboration.",
        groups:[{label:"Inattention",items:C_INATTENTION},{label:"Hyperactivity / Impulsivity",items:C_HYPERIMP}]});
      steps.push({id:"b_reconcile", type:"reconcile", title:"Multi-Informant Reconciliation"});
    }
    steps.push({id:"brief", type:"brief", title:"Assessment Brief"});
    steps.push({id:"guidance", type:"guidance", title:"Treatment & Therapy Guidance"});
  }
  return steps;
}

/* ============================= HELPERS ============================= */
function esc(s){ return (s+"").replace(/&/g,"&amp;").replace(/</g,"&lt;"); }
function scaleScore(itemId){ return state.answers[itemId]; }
function setScale(itemId,val){ state.answers[itemId]=val; saveState(); }
function setYesNo(id,val){ state.yesno[id]=val; saveState(); }
function endorsedCount(items, scale, threshold){
  // threshold index in scale considered "endorsed" (Often/Very Often -> last two indices)
  const cutoff = scale.length - 2;
  return items.filter(it => (state.answers[it.id] ?? -1) >= cutoff).length;
}
function domainAvg(items){
  const vals = items.map(it=>state.answers[it.id]).filter(v=>v!==undefined);
  if(!vals.length) return null;
  return vals.reduce((a,b)=>a+b,0)/vals.length;
}
function allAnswered(items){ return items.every(it => state.answers[it.id] !== undefined); }

/* ============================= RENDER ENGINE ============================= */
let STEPS = buildSteps();

function render(){
  STEPS = buildSteps();
  if(state.stepIndex >= STEPS.length) state.stepIndex = STEPS.length-1;
  if(state.stepIndex < 0) state.stepIndex = 0;
  const step = STEPS[state.stepIndex];
  const app = document.getElementById("app");

  const showProgress = step.id !== "gate";
  const pct = showProgress ? Math.round(((state.stepIndex)/(STEPS.length-1))*100) : 0;

  let html = "";
  html += showProgress ? `<header class="topbar"><div class="topbar-inner">
    <div class="progress-top">
      <span class="progress-label">${T("Step")} ${state.stepIndex} ${T("of")} ${STEPS.length-1} — ${esc(T(step.title))}</span>
      <span class="track-badge" style="display:${state.gate.track?'inline-flex':'none'}">
        ${state.gate.track==='A' ? T('Adult track') : state.gate.track==='B' ? T('Child/Adolescent track') : ''}
        <button id="changeTrackBtn" type="button">${T("change")}</button>
      </span>
    </div>
    <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
  </div></header>` : "";

  const plain = step.type === "likert" || step.type === "impairment";
  html += `<div class="${plain ? "step-plain" : "card"}">`;
  html += renderStepBody(step);
  html += `</div>`;

  html += renderNav(step);

  html += `<footer class="disclaimer-strip">${T("This tool is a structured aid for clinicians and does not diagnose ADHD or prescribe treatment.")}
    <button id="openDisclaimers" type="button">${T("Full disclaimers & clinician notes")}</button></footer>`;

  app.innerHTML = html;
  attachHandlers(step);
  if(typeof window.onEngineRender === "function") window.onEngineRender(step, state);
}

function renderNav(step){
  const isGate = step.id === "gate";
  const isBrief = step.id === "brief";
  const isGuidance = step.id === "guidance";
  let backDisabled = state.stepIndex===0;
  return `<div class="nav-row">
    <button class="btn ghost" id="backBtn" ${backDisabled?"disabled":""} type="button">${T("Back")}</button>
    <div class="spacer"></div>
    ${isGuidance ? `<button class="btn secondary" id="restartBtn" type="button">${T("Start New Assessment")}</button>` : ""}
    ${!isGuidance ? `<button class="btn" id="nextBtn" type="button">${isBrief? T("Continue to Guidance"):T("Continue")}</button>` : ""}
  </div>`;
}

function renderStepBody(step){
  switch(step.type){
    case "gate": return renderGate();
    case "likert": return renderLikert(step);
    case "onset": return renderOnset(step);
    case "impairment": return renderImpairment(step);
    case "rsd": return renderRSD(step);
    case "reproductive": return renderReproductive(step);
    case "autism": return renderAutism(step);
    case "reconcile": return renderReconcile(step);
    case "brief": return renderBrief(step);
    case "guidance": return renderGuidance(step);
    default: return "";
  }
}

/* ---------------- GATE ---------------- */
function renderGate(){
  const g = state.gate;
  let html = `<h1>${T("Step 0 — Respondent Information")} <span class="pill">${T("Required")}</span></h1>
  <p class="subtle">${T("No symptom items are shown until this step is complete. Age and gender/identity determine which validated instrument track is used and adjust interpretation of the results.")}</p>`;

  html += `<div class="field">
    <label class="field-label">${T("Respondent identifier (initials or ID, optional — used only for the exported PDF filename)")}</label>
    <input type="text" id="respId" value="${esc(state.respondentId||"")}" placeholder="${T("e.g. J.D. or Case #142")}" />
  </div>`;

  html += `<div class="field">
    <label class="field-label">${T("Age (years)")} <span class="required-star">*</span></label>
    <input type="text" inputmode="numeric" id="ageInput" value="${g.age??""}" placeholder="${T("e.g. 34")}" />
  </div>`;

  const ageNumForGender = parseInt(g.age,10);
  const isChildRangeForGender = !isNaN(ageNumForGender) && ageNumForGender>=6 && ageNumForGender<=15;
  // Per the project brief: the "decline to answer" option is worded "Prefer not to say" for adult
  // self-report and "Parent declines to specify" for the child/adolescent track (parent-completed gate).
  const genderOptions = ["Male","Female","Non-binary","Other", isChildRangeForGender ? "Parent declines to specify" : "Prefer not to say"];
  // The underlying stored value stays canonical ("Prefer not to say") regardless of displayed label,
  // so downstream scoring/interpretation logic doesn't need to branch on track.
  html += `<div class="field">
    <label class="field-label">${T("Sex assigned at birth / gender identity")} <span class="required-star">*</span></label>
    <div class="radio-row" id="genderRow">
      ${genderOptions.map(opt=>{
        const val = opt==="Parent declines to specify" ? "Prefer not to say" : opt;
        return `<button type="button" class="opt-btn gender-opt ${g.gender===val?'selected':''}" data-val="${val}">${T(opt)}</button>`;
      }).join("")}
    </div>
  </div>`;

  const ageNum = parseInt(g.age,10);

  if(!isNaN(ageNum) && ageNum===16){
    html += `<div class="warn-box">${T("Age 16 is a transitional age — no single validated instrument set is assigned in this build. Please select which track to use manually; this choice should reflect clinical judgment about developmental stage.")}</div>
    <div class="radio-row">
      <button type="button" class="opt-btn track-choice-opt ${g.track==='A'?'selected':''}" data-val="A">${T("Use Adult track (ASRS-aligned)")}</button>
      <button type="button" class="opt-btn track-choice-opt ${g.track==='B'?'selected':''}" data-val="B">${T("Use Child/Adolescent track (Vanderbilt-aligned)")}</button>
    </div>`;
  }

  if(!isNaN(ageNum) && ageNum>0 && ageNum<6){
    html += `<div class="error-box">${T("This tool is not validated for children under age 6. Preschool-specific protocols are out of scope for this build.")}</div>`;
  }

  html += `<div id="gateError"></div>`;
  return html;
}

function computeGateRouting(){
  const ageNum = parseInt(state.gate.age,10);
  if(isNaN(ageNum) || ageNum<6) return null;
  if(ageNum===16) return state.gate.track; // manual
  if(ageNum<=15) return "B";
  return "A";
}

function validateGate(){
  const ageNum = parseInt(state.gate.age,10);
  if(isNaN(ageNum) || ageNum<6) return T("Enter a valid age of 6 or older to continue. This tool is not validated below age 6.");
  if(!state.gate.gender) return T("Select a sex assigned at birth / gender identity option to continue.");
  if(ageNum===16 && !state.gate.track) return T("Age 16 is transitional — select a track manually to continue.");
  return null;
}

/* ---------------- Scale rendering (colored circles + legend, brand palette) ---------------- */
const SCALE_RAMP5 = [
  {fill:"rgba(242,194,48,.22)",  border:"#E0B32C"},   // low
  {fill:"rgba(199,232,108,.40)", border:"#A9CE56"},
  {fill:"var(--primary-light)",  border:"var(--border)"}, // neutral
  {fill:"rgba(95,201,192,.34)",  border:"#4FB8AF"},
  {fill:"rgba(47,93,58,.30)",    border:"var(--primary)"} // high
];
const SCALE_RAMP4 = [
  {fill:"rgba(242,194,48,.22)",  border:"#E0B32C"},
  {fill:"rgba(199,232,108,.40)", border:"#A9CE56"},
  {fill:"rgba(95,201,192,.34)",  border:"#4FB8AF"},
  {fill:"rgba(47,93,58,.30)",    border:"var(--primary)"}
];
function scaleRamp(scale){ return scale.length >= 5 ? SCALE_RAMP5 : SCALE_RAMP4; }
function scaleLegend(scale){
  const ramp = scaleRamp(scale);
  const cols = `grid-template-columns:repeat(${scale.length},minmax(0,1fr))`;
  return `<div class="scale-legend" style="${cols}">${scale.map((label,idx)=>
    `<div class="legend-col">
      <span class="scale-dot legend-dot" style="--dot-fill:${ramp[idx].fill};--dot-border:${ramp[idx].border}"></span>
      <span class="legend-label">${esc(T(label))}</span>
    </div>`).join("")}</div>`;
}
function scaleCircles(itemId, scale, currentVal){
  const ramp = scaleRamp(scale);
  const cols = `grid-template-columns:repeat(${scale.length},minmax(0,1fr))`;
  return `<div class="scale-circles" data-item="${itemId}" style="${cols}">${scale.map((label,idx)=>
    `<span class="dot-cell"><button type="button" class="scale-dot lk-opt ${currentVal===idx?'selected':''}" data-item="${itemId}" data-val="${idx}" style="--dot-fill:${ramp[idx].fill};--dot-border:${ramp[idx].border}" aria-label="${esc(T(label))}" title="${esc(T(label))}"></button></span>`).join("")}</div>`;
}
function qCard(textHtml, controlsHtml){
  return `<div class="q-card"><div class="q-text">${textHtml}</div>${controlsHtml}</div>`;
}
function ynRow(id, val){
  return `<div class="yn-row2">
    <button type="button" class="yn-pill yn-opt ${val==='yes'?'selected':''}" data-id="${id}" data-val="yes">${T("Yes")}</button>
    <button type="button" class="yn-pill yn-opt ${val==='no'?'selected':''}" data-id="${id}" data-val="no">${T("No")}</button>
  </div>`;
}
/* Instrument citation, tucked into a collapsed disclosure so it doesn't clutter
   the question flow (kept for clinical integrity; academic text stays English). */
function sourceNote(step){
  return step.source ? `<details class="source-note"><summary>${T("Source")}</summary><span>${esc(step.source)}</span></details>` : "";
}

/* ---------------- LIKERT ---------------- */
function renderLikert(step){
  let html = `<h2>${esc(T(step.title))}</h2>`;
  html += sourceNote(step);
  if(step.informant){
    html += `<p class="subtle">${T("Being completed by:")} <strong>${step.informant==='parent'?T('Parent / Caregiver'):T('Teacher')}</strong></p>`;
  }
  html += scaleLegend(step.scale);
  step.groups.forEach(group=>{
    html += `<h3 class="q-group">${esc(T(group.label))}</h3>`;
    group.items.forEach(item=>{
      const val = state.answers[item.id];
      html += qCard(esc(T(item.text)), scaleCircles(item.id, step.scale, val));
    });
  });
  if(step.rls){
    const v = state.yesno["rls_flag"];
    html += `<h3 class="q-group">${T("Additional item")}</h3>`;
    html += qCard(T("Restless Legs: does resting (especially in the evening) trigger an uncomfortable urge to move the legs that's relieved by movement?"), ynRow("rls_flag", v));
  }
  if(step.safety){
    const sv = state.yesno["safety_item"];
    html += `<h3 class="q-group">${T("Safety Check")} <span class="pill">${T("Always Reviewed First")}</span></h3>`;
    html += qCard(state.gate.track==='A' ? T("In the past two weeks, have you had thoughts that you would be better off dead, or of hurting yourself in some way?") : T("Has your child talked about wanting to hurt themselves, or not wanting to be alive?"), ynRow("safety_item", sv));
  }
  if(step.learning){
    const lv = state.yesno["learning_flag"];
    html += `<h3 class="q-group">${T("Learning Concerns")}</h3>`;
    html += qCard(T("Is reading, writing, or math notably below grade level despite adequate effort and instruction, or has a teacher raised academic concerns?"), ynRow("learning_flag", lv));
  }
  html += `<div id="likertError"></div>`;
  return html;
}

/* ---------------- ONSET & PERVASIVENESS ---------------- */
function renderOnset(step){
  const onsetVal = state.selects["onset_before12"];
  const settingsSel = state.answers["settings_selected"] || [];
  let html = `<h2>${esc(T(step.title))}</h2>
  <div class="field">
    <label class="field-label">${T("Were several of these difficulties noticeable before age 12?")}</label>
    <div class="radio-row" id="onsetRow">
      ${["Yes","No","Unsure"].map(o=>`<button type="button" class="opt-btn onset-opt ${onsetVal===o?'selected':''}" data-val="${o}">${T(o)}</button>`).join("")}
    </div>
  </div>
  <div class="field">
    <label class="field-label">${T("In which settings are these difficulties noticeable? (select all that apply)")}${onsetVal==="No" ? ` <span class="opt-tag">${T("(optional)")}</span>` : ""}</label>
    <div class="check-row" id="settingsRow">
      ${step.settings.map(s=>{
        const checked = Array.isArray(settingsSel) && settingsSel.includes(s);
        return `<button type="button" class="opt-btn setting-opt ${checked?'selected':''}" data-val="${esc(s)}">${esc(T(s))}</button>`;
      }).join("")}
    </div>
    <p class="subtle" style="margin-top:8px;">${T("DSM-5-TR requires clear evidence of symptoms in two or more settings.")}</p>
  </div>
  <div id="onsetError"></div>`;
  return html;
}

/* ---------------- IMPAIRMENT (WFIRS-style) ---------------- */
function renderImpairment(step){
  let html = `<h2>${esc(T(step.title))}</h2>`;
  html += sourceNote(step);
  html += `<p class="subtle">${T("Rate how much of a problem each area has been.")}</p>`;
  html += scaleLegend(PERF4);
  step.model.forEach((dom,di)=>{
    html += `<h3 class="q-group">${esc(T(dom.domain))}</h3>`;
    dom.items.forEach((text,ii)=>{
      const id = "wf_"+di+"_"+ii;
      const val = state.answers[id];
      html += qCard(esc(T(text)), scaleCircles(id, PERF4, val));
    });
  });
  html += `<div id="wfirsError"></div>`;
  return html;
}

/* ---------------- RSD ---------------- */
function renderRSD(step){
  const trigger = state.text["rsd_trigger"]||"";
  const intensity = state.answers["rsd_intensity"];
  const speed = state.selects["rsd_speed"];
  const crossSetting = state.yesno["rsd_cross"];
  let html = `<h2>${esc(T(step.title))}</h2>`;
  html += sourceNote(step);
  html += `<p class="subtle">${T("Rejection Sensitive Dysphoria (RSD) has no DSM-5 diagnosis or validated cutoff score. These questions capture a clinical <em>pattern</em> only — reported descriptively, never scored numerically.")}</p>
  <div class="field">
    <label class="field-label">${T("What tends to trigger an intense reaction to perceived rejection or criticism? (brief description, optional)")}</label>
    <input type="text" id="rsdTrigger" value="${esc(trigger)}" placeholder="${T("e.g. any correction at work, being left out of plans")}" />
  </div>
  <div class="field">
    <label class="field-label">${T("How intense is the reaction, typically?")} <span class="opt-tag">${T("(optional)")}</span></label>
    ${scaleLegend(LIKERT5)}
    ${scaleCircles("rsd_intensity", LIKERT5, intensity)}
  </div>
  <div class="field">
    <label class="field-label">${T("How quickly does the reaction come on and pass?")} <span class="opt-tag">${T("(optional)")}</span></label>
    <select id="rsdSpeed">
      <option value="">${T("Select...")}</option>
      ${["Fast onset, fast recovery (minutes)","Fast onset, slow recovery (hours to a day)","Gradual onset, slow recovery (a day or more)","Variable / doesn't follow a clear pattern"].map(o=>`<option value="${esc(o)}" ${speed===o?'selected':''}>${T(o)}</option>`).join("")}
    </select>
  </div>
  <div class="field">
    <label class="field-label">${T("Does this pattern show up across more than one setting (e.g., both work and home)?")} <span class="opt-tag">${T("(optional)")}</span></label>
    <div class="yesno-row">
      <button type="button" class="opt-btn yn-opt2 ${crossSetting==='yes'?'selected':''}" data-id="rsd_cross" data-val="yes">${T("Yes")}</button>
      <button type="button" class="opt-btn yn-opt2 ${crossSetting==='no'?'selected':''}" data-id="rsd_cross" data-val="no">${T("No")}</button>
    </div>
  </div>`;
  return html;
}

/* ---------------- REPRODUCTIVE STAGE ---------------- */
function renderReproductive(step){
  const stage = state.selects["repro_stage"];
  const changed = state.yesno["repro_changes"];
  let html = `<h2>${esc(T(step.title))}</h2>`;
  html += sourceNote(step);
  html += `<p class="subtle">${T("Offered because ADHD symptom severity and treatment response can fluctuate with hormonal stage. This is intake context, not a scoring input.")}</p>
  <div class="field">
    <label class="field-label">${T("Reproductive stage")}</label>
    <select id="reproStage">
      <option value="">${T("Select / prefer not to say")}</option>
      ${["Pre-menopausal, regular cycle","Pre-menopausal, irregular cycle","Perimenopausal","Postmenopausal","Pregnant or postpartum","Uses hormonal contraception affecting cycle","Not applicable"].map(o=>`<option value="${esc(o)}" ${stage===o?'selected':''}>${T(o)}</option>`).join("")}
    </select>
  </div>
  <div class="field">
    <label class="field-label">${T("Have you noticed ADHD-related symptoms changing with your cycle or hormonal stage?")}</label>
    <div class="yesno-row">
      <button type="button" class="opt-btn yn-opt2 ${changed==='yes'?'selected':''}" data-id="repro_changes" data-val="yes">${T("Yes")}</button>
      <button type="button" class="opt-btn yn-opt2 ${changed==='no'?'selected':''}" data-id="repro_changes" data-val="no">${T("No")}</button>
      <button type="button" class="opt-btn yn-opt2 ${changed==='unsure'?'selected':''}" data-id="repro_changes" data-val="unsure">${T("Unsure")}</button>
    </div>
  </div>`;
  return html;
}

/* ---------------- AUTISM SCREEN ---------------- */
function renderAutism(step){
  let html = `<h2>${esc(T(step.title))}</h2>`;
  html += sourceNote(step);
  html += `<p class="subtle">${T("A brief trait flag only — not a diagnostic module. ADHD-autism co-occurrence is common (~30-50% in pediatric samples; ~45% of adults with ADHD show clinically significant autistic traits) and the two conditions often mask each other.")}</p>`;
  step.items.forEach((text,i)=>{
    const id = "autism_"+i;
    const v = state.yesno[id];
    html += `<div class="likert-item">
      <div class="likert-q">${esc(T(text))}</div>
      <div class="yesno-row">
        <button type="button" class="opt-btn yn-opt3" data-id="${id}" data-val="yes" style="${v==='yes'?'background:var(--primary);color:#fff;border-color:var(--primary);':''}">${T("Yes")}</button>
        <button type="button" class="opt-btn yn-opt3" data-id="${id}" data-val="no" style="${v==='no'?'background:var(--primary);color:#fff;border-color:var(--primary);':''}">${T("No")}</button>
      </div>
    </div>`;
  });
  return html;
}

/* ---------------- RECONCILIATION (Track B, multi-informant) ---------------- */
function renderReconcile(step){
  const allItems = [...C_INATTENTION, ...C_HYPERIMP];
  let html = `<h2>${esc(T(step.title))}</h2>
  <p class="subtle">${T("Comparing parent and teacher responses on the core 18 symptom items. A discrepancy does not rule out ADHD but should be flagged for clinical discussion — home and school environments differ.")}</p>
  <div class="rec-table-wrap"><table class="rec-table"><thead><tr><th>${T("Item")}</th><th>${T("Parent")}</th><th>${T("Teacher")}</th><th>${T("Difference")}</th></tr></thead><tbody>`;
  allItems.forEach(item=>{
    const pVal = state.answers[item.id];
    const tVal = state.answers["t_"+item.id];
    const diff = (pVal!==undefined && tVal!==undefined) ? Math.abs(pVal-tVal) : null;
    const flag = diff!==null && diff>=2;
    html += `<tr style="${flag?'background:var(--warn-bg);':''}">
      <td>${esc(T(item.text))}</td>
      <td>${pVal!==undefined?T(LIKERT4[pVal]):"—"}</td>
      <td>${tVal!==undefined?T(LIKERT4[tVal]):"—"}</td>
      <td>${diff!==null?diff:"—"}${flag?" ⚠️":""}</td>
    </tr>`;
  });
  html += `</tbody></table></div>`;

  const r = computeResults();
  if(r.reconciliation && r.reconciliation.possibleSchoolMasking){
    html += `<div class="note-box"><strong>${T("Possible school masking pattern:")}</strong> ${T('parent-reported scores ran notably higher than teacher-reported scores across the core items. This can reflect a genuine cross-setting difference, but it also matches the commonly described pattern of a child "holding it together" (masking) in the structured school environment and unmasking once home. Worth asking about directly rather than assuming lower severity at school.')}</div>`;
  }
  return html;
}

/* ============================= SCORING ============================= */
function computeResults(){
  const track = state.gate.track;
  const isAdult = track === "A";
  const IA = isAdult ? A_INATTENTION : C_INATTENTION;
  const HI = isAdult ? A_HYPERIMP : C_HYPERIMP;
  const scale = isAdult ? LIKERT5 : LIKERT4;
  // DSM-5-TR threshold is age-based, not track-based: >=6 through age 16, >=5 at age 17+.
  // This matters for the age-16 transitional case, where a clinician may manually route to
  // either track but the symptom-count threshold must still follow the respondent's actual age.
  const respondentAge = parseInt(state.gate.age, 10);
  const threshold = (!isNaN(respondentAge) && respondentAge >= 17) ? 5 : 6;

  const iaCount = endorsedCount(IA, scale);
  const hiCount = endorsedCount(HI, scale);
  const iaPositive = iaCount >= threshold;
  const hiPositive = hiCount >= threshold;

  let presentation = "Below threshold";
  if(iaPositive && hiPositive) presentation = "Combined";
  else if(iaPositive) presentation = "Predominantly Inattentive";
  else if(hiPositive) presentation = "Predominantly Hyperactive-Impulsive";

  // impairment
  const wfirsModel = isAdult ? WFIRS_S : WFIRS_P;
  const domainAverages = wfirsModel.map((dom,di)=>{
    const ids = dom.items.map((_,ii)=>"wf_"+di+"_"+ii);
    const vals = ids.map(id=>state.answers[id]).filter(v=>v!==undefined);
    const avg = vals.length ? vals.reduce((a,b)=>a+b,0)/vals.length : null;
    return {domain:dom.domain, avg};
  });
  const impairedDomains = domainAverages.filter(d=>d.avg!==null && d.avg>=1.5);

  const screenPositive = (iaPositive || hiPositive) && impairedDomains.length>=1;

  // severity heuristic
  const maxEndorsed = Math.max(iaPositive?iaCount:0, hiPositive?hiCount:0);
  let severity = "—";
  if(screenPositive){
    if(maxEndorsed<=threshold+1 && impairedDomains.length<=2) severity = "Mild";
    else if(maxEndorsed>=threshold+3 || impairedDomains.length>=5) severity = "Severe";
    else severity = "Moderate";
  }

  // onset / pervasiveness corroboration
  const onsetVal = state.selects["onset_before12"];
  const settingsSel = state.answers["settings_selected"] || [];
  const corroborated = (onsetVal==="Yes" || onsetVal==="Unsure") && settingsSel.length>=2;

  // emotional dysregulation
  const EM = isAdult ? A_EMOTION : C_EMOTION;
  const emCount = endorsedCount(EM, scale);
  const emFlag = emCount >= 3;

  // RSD (descriptive only)
  const rsdIntensity = state.answers["rsd_intensity"];
  const rsdCross = state.yesno["rsd_cross"];
  const rsdFlag = rsdIntensity!==undefined && rsdIntensity>=3;

  // sleep
  const SL = isAdult ? A_SLEEP : C_SLEEP;
  const slCount = endorsedCount(SL, scale);
  const rlsFlag = state.yesno["rls_flag"]==="yes";
  const sleepFlag = slCount>=2 || rlsFlag;

  // autism
  const autismItems = isAdult ? A_AUTISM : C_AUTISM;
  const autismYes = autismItems.filter((_,i)=>state.yesno["autism_"+i]==="yes").length;
  const autismFlag = autismYes>=4;

  // CDS (descriptive only)
  const CDS = isAdult ? A_CDS : C_CDS;
  const cdsCount = endorsedCount(CDS, scale);
  const cdsFlag = cdsCount>=3;

  // Masking / camouflaging (descriptive only — see step "source" note on construct-validity caution)
  const MASK = isAdult ? A_MASKING : C_MASKING;
  const maskCount = endorsedCount(MASK, scale);
  const maskFlag = maskCount >= Math.ceil(MASK.length/2);

  // comorbidity
  const anxItems = isAdult ? A_ANXIETY : C_ANXIETY;
  const depItems = isAdult ? A_DEPRESSION : C_DEPRESSION;
  const anxFlag = endorsedCount(anxItems, scale)>=2;
  const depFlag = endorsedCount(depItems, scale)>=2;
  const subFlag = isAdult ? endorsedCount(A_SUBSTANCE, scale)>=2 : false;
  const oddFlag = !isAdult ? endorsedCount(C_OPPOSITIONAL, scale)>=3 : false;
  const learningFlag = !isAdult && state.yesno["learning_flag"]==="yes";

  // Masking + low mood together raise a specific differential worth naming: ADHD burnout (cyclical
  // hyperfocus/output followed by functional collapse, resolves substantially with rest/reduced load)
  // versus clinical depression (persistent low mood/anhedonia regardless of rest). The tool cannot
  // distinguish these from a screening questionnaire alone — it only flags that the distinction matters.
  const burnoutDifferentialFlag = maskFlag && depFlag;

  const safetyFlag = state.yesno["safety_item"]==="yes";

  // Gender-based interpretive note. Per the project brief, this adjustment is applied whenever
  // generating a brief for a female respondent, not only when the raw item counts already look
  // inattentive-predominant — that's the whole point of the adjustment: females are systematically
  // underdiagnosed, including cases that fall *below* the symptom-count threshold.
  const isFemale = state.gate.gender === "Female";
  let genderNote = null;
  let genderUnderdxFlag = false; // true only when the specific inattentive/internalizing underdiagnosis pattern applies
  if(isFemale){
    if(presentation.includes("Inattentive") || presentation==="Combined"){
      genderNote = "Female respondents with predominantly inattentive or internalizing presentations are well documented to be underdiagnosed and diagnosed later than males. Consider a lower threshold of clinical suspicion and a full diagnostic interview rather than relying on symptom-count cutoffs alone.";
      genderUnderdxFlag = true;
    } else if(!screenPositive || anxFlag || depFlag){
      genderNote = "This respondent's raw symptom count did not clearly meet the screening threshold, and/or an internalizing (anxiety/depression) pattern was flagged. Females with ADHD are well documented to be underdiagnosed and diagnosed later than males, often because inattentive and internalizing presentations are less visible than hyperactivity-impulsivity. A full diagnostic interview may still be warranted rather than ruling out ADHD from this screen alone.";
      genderUnderdxFlag = true;
    } else {
      genderNote = "Documented literature shows ADHD in females is more often underdiagnosed and diagnosed later than in males, particularly for inattentive and internalizing presentations. This respondent's current profile does not show that pattern, but it remains worth confirming with collateral/developmental history.";
    }
  }

  // reproductive
  const reproStage = state.selects["repro_stage"];
  const reproChange = state.yesno["repro_changes"];

  // Multi-informant reconciliation summary (Track B, teacher form included).
  let reconciliation = null;
  if(!isAdult && state.gate.includeTeacher){
    const allItems = [...C_INATTENTION, ...C_HYPERIMP];
    let compared = 0, divergent = 0, pSum = 0, tSum = 0;
    allItems.forEach(item=>{
      const pVal = state.answers[item.id];
      const tVal = state.answers["t_"+item.id];
      if(pVal!==undefined && tVal!==undefined){
        compared++;
        pSum += pVal; tSum += tVal;
        if(Math.abs(pVal-tVal)>=2) divergent++;
      }
    });
    const parentHigherByAvg = compared ? (pSum-tSum)/compared : 0;
    // A meaningfully higher parent-reported average than teacher-reported average is the classic
    // "holds it together at school, unmasks at home" signature — not proof of masking, but worth
    // naming explicitly rather than treating divergence as purely noise.
    const possibleSchoolMasking = compared>=6 && parentHigherByAvg >= 0.75;
    reconciliation = { compared, divergent, agreement: compared ? Math.round(((compared-divergent)/compared)*100) : null, possibleSchoolMasking };
  }

  return {
    track, iaCount, hiCount, iaPositive, hiPositive, presentation, threshold,
    domainAverages, impairedDomains, screenPositive, severity, corroborated,
    emCount, emFlag, rsdIntensity, rsdCross, rsdFlag, maskCount, maskFlag, burnoutDifferentialFlag,
    slCount, rlsFlag, sleepFlag, autismYes, autismFlag, cdsCount, cdsFlag,
    anxFlag, depFlag, subFlag, oddFlag, learningFlag, safetyFlag,
    isFemale, genderNote, genderUnderdxFlag, reproStage, reproChange, reconciliation,
  };
}

/* ============================= BRIEF ============================= */
function renderBrief(){
  const r = computeResults();
  const isAdult = r.track === "A";
  let html = "";

  if(r.safetyFlag){
    html += `<div class="alert-box">
      <h2>⚠ ${T("Clinician Safety Alert")}</h2>
      <p>${T("The respondent indicated thoughts of self-harm or not wanting to be alive. This flag is prioritized above and separate from ADHD scoring. Please follow your setting's immediate safety protocol before proceeding with routine ADHD interpretation.")}</p>
    </div>`;
  }

  const headline = r.screenPositive
    ? `${T("Screening result: Likely ADHD")} — ${T(r.presentation)} ${T("presentation")} — ${T(r.severity)}`
    : T("Screening result: Low likelihood of ADHD");

  html += `<div class="headline">
    <div class="statement">${esc(headline)}</div>
    <div class="caveat">${T("This is a screening indication, not a diagnosis. Confirm with clinical interview")}${isAdult?"":T(" and multi-informant history")}.</div>
  </div>`;

  html += `<h2>${T("Assessment Brief")}</h2>`;
  html += `<p><strong>${T("Symptom counts:")}</strong> ${T("Inattention")} ${r.iaCount}/${(isAdult?A_INATTENTION:C_INATTENTION).length} ${T("endorsed (threshold")} ${r.threshold}); ${T("Hyperactivity-Impulsivity")} ${r.hiCount}/${(isAdult?A_HYPERIMP:C_HYPERIMP).length} ${T("endorsed (threshold")} ${r.threshold}).</p>`;
  html += `<p><strong>${T("Onset/pervasiveness corroboration:")}</strong> ${r.corroborated ? T("Corroborated (childhood onset + ≥2 settings)") : T("Not clearly corroborated — recommend further developmental/collateral history")}.</p>`;
  if(r.reconciliation){
    const rec = r.reconciliation;
    html += `<p><strong>Informant agreement (parent vs. teacher):</strong> ${rec.agreement!==null?rec.agreement+"% item-level agreement":"not enough overlapping data"} across the core 18 items (${rec.divergent} of ${rec.compared} items diverged by ≥2 points). ${rec.divergent>0?"Divergence does not rule out ADHD but should be discussed — home and school environments differ; see the reconciliation table for item-level detail.":"Parent and teacher ratings were broadly consistent."}${rec.possibleSchoolMasking?" Parent-reported scores ran notably higher than teacher-reported scores, which can reflect a genuine cross-setting difference — but also matches the commonly described pattern of a child 'holding it together' (masking) in the structured school environment and unmasking at home. Worth asking about directly rather than assuming lower severity at school.":""}</p>`;
  }

  html += `<h3>${T("Functional domains")}</h3><div class="domain-grid">`;
  r.domainAverages.forEach(d=>{
    const pct = d.avg!==null ? Math.round((d.avg/3)*100) : 0;
    const cls = d.avg===null ? "" : d.avg>=2 ? "high" : d.avg>=1.5 ? "mid" : "";
    html += `<div class="domain-card">
      <div class="domain-name">${esc(T(d.domain))}</div>
      <div class="bar-track"><div class="bar-fill ${cls}" style="width:${pct}%"></div></div>
      <div class="domain-score-label">${d.avg!==null?d.avg.toFixed(1)+" / 3.0":T("not answered")}</div>
    </div>`;
  });
  html += `</div>`;

  html += `<h3>${T("Clinical flags")}</h3><ul class="flag-list">`;
  html += `<li><strong>${T("Emotional dysregulation:")}</strong> ${r.emFlag?T("Elevated — pattern consistent with deficient emotional self-regulation (DESR), tightly coupled to executive dysfunction per Barkley's framework."):T("Not elevated on this screen.")}</li>`;
  html += `<li><strong>${T("Rejection Sensitive Dysphoria:")}</strong> ${r.rsdFlag?T("Pattern consistent with RSD (fast, intense reaction to perceived rejection/criticism). Descriptive flag only — no DSM-5 status or validated cutoff."):T("No strong RSD pattern reported.")}</li>`;
  html += `<li><strong>${T("Sleep / circadian:")}</strong> ${r.sleepFlag? (r.rlsFlag? T("Positive screen, including possible restless legs symptoms.") : T("Positive screen for sleep/circadian disruption.")) : T("No significant sleep/circadian disruption flagged.")}</li>`;
  html += `<li><strong>${T("Autism co-occurrence:")}</strong> ${r.autismFlag? `${T("Positive trait flag")} (${r.autismYes}/8) — ${T("consider referral for full ASD evaluation. Not a diagnostic module.")}` : `${T("Below flag threshold")} (${r.autismYes}/8).`}</li>`;
  html += `<li><strong>${T("Cognitive Disengagement Syndrome (CDS):")}</strong> ${r.cdsFlag? T("Positive descriptive flag for excessive daydreaming/mental fog, empirically distinct from DSM inattention.") : T("No significant CDS pattern flagged.")} ${isAdult ? T("(No validated adult scoring cutoff yet — reported descriptively.)") : ""}</li>`;
  html += `<li><strong>${T("Masking / camouflaging pattern:")}</strong> ${r.maskFlag? T("Positive descriptive flag — respondent reports substantial effort to suppress or hide symptoms in front of others, consistent with commonly described ADHD masking/camouflaging.") : T("No significant masking pattern flagged.")} ${T("Borrowed from autism camouflaging research; a 2026 construct-validity critique questions whether this framework transfers coherently to ADHD, so it is reported here as a clinical observation only, never a scored subscale.")}</li>`;
  html += `<li><strong>${T("Anxiety:")}</strong> ${r.anxFlag?T("Positive screen — flag for integrated evaluation."):T("Not elevated.")}</li>`;
  html += `<li><strong>${T("Depression:")}</strong> ${r.depFlag?T("Positive screen — flag for integrated evaluation."):T("Not elevated.")}</li>`;
  if(r.burnoutDifferentialFlag){
    html += `<li><strong>${T("Burnout-vs-depression differential:")}</strong> ${T("Both a masking pattern and a positive depression screen are present. Consider whether the presentation better fits ADHD burnout (cyclical hyperfocus/output followed by functional collapse, improving substantially with rest and reduced demands) versus clinical depression (persistent low mood/anhedonia regardless of rest) — this screening tool cannot distinguish the two, but the distinction changes treatment.")}</li>`;
  }
  if(isAdult) html += `<li><strong>${T("Substance use:")}</strong> ${r.subFlag?T("Positive screen — flag for integrated treatment planning."):T("Not elevated.")}</li>`;
  if(!isAdult){
    html += `<li><strong>${T("Oppositional/conduct pattern:")}</strong> ${r.oddFlag?T("Positive screen — recommend parent training in behavior management (PTBM) regardless of medication decision."):T("Not elevated.")}</li>`;
    html += `<li><strong>${T("Learning concerns:")}</strong> ${r.learningFlag?T("Flagged — consider learning disorder evaluation and school-based support planning."):T("None flagged.")}</li>`;
  }
  if(r.isFemale && r.reproStage){
    html += `<li><strong>${T("Reproductive-stage context:")}</strong> ${esc(T(r.reproStage))}${r.reproChange==='yes'?T(" — respondent reports symptom changes tied to hormonal stage; consider coordination with OB/GYN or endocrinology if perimenopausal/menopausal."):""}</li>`;
  }
  html += `</ul>`;

  if(r.genderNote){
    html += `<div class="note-box"><strong>${T("Gender-based interpretive note:")}</strong> ${esc(T(r.genderNote))}</div>`;
  }

  html += `<div class="warn-box"><strong>${T("Equity reminder:")}</strong> ${T("Documented US data show White children are ~26% more likely to receive an ADHD diagnosis than Black children, Hispanic children ~50% less likely than White children, with Black patients diagnosed on average 8+ years earlier in childhood while White patients are disproportionately diagnosed in adulthood, and Asian-American children underdiagnosed relative to other groups. This tool applies an identical symptom threshold regardless of race or ethnicity, which is not collected as a scoring input.")}</div>`;

  html += `<div class="note-box">${T("This tool is a structured aid for clinicians and does not diagnose ADHD or prescribe treatment on its own. Diagnosis and treatment selection require clinical interview, developmental/collateral history, multi-informant corroboration where applicable, and the treating clinician's judgment, per NICE NG87, the AAP Clinical Practice Guideline, and DSM-5-TR.")}</div>`;

  return html;
}

/* ============================= GUIDANCE ============================= */
function buildRecommendations(r){
  const isAdult = r.track === "A";
  const recs = [];
  if(isAdult){
    if(r.screenPositive && (r.presentation==="Combined" || r.presentation==="Predominantly Hyperactive-Impulsive")){
      recs.push(["Combined / hyperactive-impulsive presentation, moderate-severe impairment","Stimulant medication (methylphenidate- or amphetamine-based) as a first-line pharmacologic option to discuss, alongside CBT."]);
    }
    if(r.screenPositive && r.presentation==="Predominantly Inattentive"){
      recs.push(["Predominantly inattentive presentation","Non-stimulant options (e.g., atomoxetine, bupropion, viloxazine) may be considered, especially if stimulants are contraindicated or not tolerated."]);
    }
    if(r.screenPositive && r.impairedDomains.length>=1){
      recs.push(["Significant functional impairment","CBT targeting executive-function skills — several guidelines place CBT alongside medication as first-line, not second-line."]);
    }
    if(r.impairedDomains.some(d=>d.domain==="Life Skills")){
      recs.push(["Impairment concentrated in organization/daily functioning","ADHD coaching as an adjunct."]);
    }
    if(r.emFlag || r.rsdFlag){
      recs.push(["Elevated emotional lability / RSD pattern","Flag for emotion-regulation-focused therapy (e.g., DBT-informed skills training) as an adjunct, not a replacement, to standard ADHD treatment."]);
    }
    if(r.sleepFlag){
      recs.push(["Positive sleep/circadian screen","Sleep hygiene counseling first; consider chronotherapy (timed morning bright-light exposure) for delayed sleep phase, and referral for RLS work-up if positive, before assuming symptoms are purely comorbid insomnia."]);
    }
    if(r.autismFlag){
      recs.push(["Positive autism co-occurrence flag","Refer for formal ASD evaluation; treatment approaches (e.g., CBT format, sensory considerations) may need autism-informed adaptation."]);
    }
    if(r.cdsFlag && r.presentation.includes("Inattentive")){
      recs.push(["Positive CDS flag with inattentive-predominant presentation","Note as a distinct target for executive-function-focused intervention; do not assume stimulant response will address CDS symptoms the way it addresses core inattention."]);
    }
    if(r.maskFlag){
      recs.push(["Positive masking/camouflaging pattern","Validate the effort involved in appearing to cope; a diagnosis based on visible impairment alone may underestimate severity in respondents who mask well. If the respondent wants to reduce masking, note that unmasking carries its own adjustment risks and is generally best approached gradually rather than all at once."]);
    }
    if(r.burnoutDifferentialFlag){
      recs.push(["Masking + positive depression screen together","Consider the burnout-vs-depression differential explicitly before treatment planning: burnout (cyclical hyperfocus/output followed by collapse, responsive to rest and reduced load) is managed differently than clinical depression (persistent, rest-resistant). A trial of load reduction/rest alongside standard depression evaluation may help clarify which is driving the presentation."]);
    }
    if(r.anxFlag || r.depFlag || r.subFlag){
      recs.push(["Positive anxiety/depression/substance-use screen","Flag for integrated treatment planning; do not treat ADHD in isolation."]);
    }
    if(r.genderUnderdxFlag){
      recs.push(["Female respondent, inattentive/internalizing pattern","Flag as consistent with the commonly underdiagnosed female phenotype; recommend a full diagnostic interview over symptom-count cutoffs alone."]);
    }
    if((r.reproStage==="Perimenopausal" || r.reproStage==="Postmenopausal") && r.reproChange==="yes"){
      recs.push(["Perimenopausal/menopausal respondent with worsening symptoms","Flag possible hormonal contribution to symptom severity/treatment response; recommend considering coordination with the respondent's OB/GYN or endocrinology care."]);
    }
    recs.push(["General","Psychoeducation on sleep, exercise, structure, and workplace/academic accommodations."]);
  } else {
    const age = parseInt(state.gate.age,10);
    if(age>=6 && age<=12){
      recs.push(["Age 6-12","FDA-approved ADHD medication (stimulant, strongest evidence) together with parent training in behavior management (PTBM) and/or behavioral classroom interventions — combined, not medication alone."]);
    } else if(age>=13 && age<=15){
      recs.push(["Age 13-15","ADHD medication, prescribed with the adolescent's assent, together with evidence-based behavioral interventions (including CBT-based executive-function coaching)."]);
    }
    if(r.oddFlag){
      recs.push(["Positive oppositional/conduct screen","PTBM as foundational regardless of medication decision — strongest evidence base for behavioral comorbidity."]);
    }
    if(r.emFlag || r.rsdFlag){
      recs.push(["Elevated emotional lability / RSD pattern","Flag for parent-mediated emotion-coaching approaches and/or emotion-regulation-focused CBT for older children/adolescents, as an adjunct to standard treatment."]);
    }
    if(r.sleepFlag){
      recs.push(["Positive sleep/circadian screen","Behavioral sleep intervention and consistent sleep hygiene first; refer for RLS work-up if positive rather than assuming symptoms are purely comorbid."]);
    }
    if(r.autismFlag){
      recs.push(["Positive autism co-occurrence flag","Refer for formal ASD evaluation; behavioral interventions and classroom accommodations may need autism-informed adaptation."]);
    }
    if(r.cdsFlag){
      recs.push(["Positive CDS flag","Note as a distinct target from core inattention; stimulant response may not fully address CDS symptoms — monitor academic functioning separately."]);
    }
    if(r.maskFlag){
      recs.push(["Positive masking/camouflaging pattern","Do not let apparent coping at school rule out significant difficulty — ask caregivers directly about post-school exhaustion or dysregulation ('restraint collapse'). Low visible impairment in one setting does not mean low impairment overall."]);
    }
    if(r.depFlag || r.anxFlag || r.genderUnderdxFlag){
      recs.push(["Positive anxiety/depression screen, or female with inattentive/internalizing pattern","Flag for integrated evaluation; note the well-documented underdiagnosis pattern in girls."]);
    }
    if(r.learningFlag || r.impairedDomains.some(d=>d.domain==="School")){
      recs.push(["Academic impairment flagged","Recommend school-based support planning (classroom accommodations or a formal plan such as an IEP, 504 plan, or EHCP depending on jurisdiction)."]);
    }
    recs.push(["General","Psychoeducation for parents/caregivers on structure, routines, sleep, and consistent behavioral reinforcement."]);
  }
  return recs;
}

function renderGuidance(){
  const r = computeResults();
  const recs = buildRecommendations(r);
  let html = `<h2>${T("Treatment & Therapy Guidance")}</h2>
  <p class="subtle">${r.track==='B'?T("Categories of evidence-based options for clinician (and family) consideration only — never a prescription. No specific drug names, dosing, or titration schedules are provided; those decisions belong exclusively to the treating clinician and family."):T("Categories of evidence-based options for clinician consideration only — never a prescription. No specific drug names, dosing, or titration schedules are provided; those decisions belong exclusively to the treating clinician.")}</p>`;
  if(!r.screenPositive){
    html += `<div class="note-box">${T("Screen is not positive for ADHD on this instrument. If clinical suspicion remains despite this result (e.g., strong collateral history, female inattentive-presentation pattern, or masking), consider a full diagnostic interview rather than ruling out ADHD from this screen alone.")}</div>`;
  }
  html += `<div class="rec-table-wrap"><table class="rec-table"><thead><tr><th>${T("Finding")}</th><th>${T("Suggested options for consideration")}</th></tr></thead><tbody>`;
  recs.forEach(([finding,text])=>{
    html += `<tr><td>${esc(T(finding))}</td><td>${esc(T(text))}</td></tr>`;
  });
  html += `</tbody></table></div>`;

  html += `<div class="note-box">${T("Any item indicating suicidal ideation, self-harm, abuse, or safety risk is routed to an immediate clinician-alert flag, prioritized above and separate from this guidance.")}</div>`;
  if(r.track==='B'){
    html += `<div class="note-box">${T("Track B note: applicable minors'-data consent requirements (e.g., parental consent, FERPA/HIPAA in the US or local equivalents) should be verified for your setting before deployment; no specific compliance is asserted by this tool.")}</div>`;
  }

  html += `<h3>${T("Export")}</h3>
  <p>${T("Download a PDF combining the assessment brief and this guidance, formatted for a clinical chart or EHR note.")}</p>
  <button class="btn" id="downloadPdfBtn" type="button">${T("Download PDF")}</button>
  <div id="pdfStatus" class="subtle" style="margin-top:8px;"></div>`;

  html += `<div class="warn-box" style="margin-top:24px;"><strong>${T("Clinician review needed before deployment:")}</strong> ${T("item wording throughout this build is paraphrased/adapted from ASRS v1.1 and DSM-5-TR / Vanderbilt-aligned criteria for demonstration purposes. A licensed clinician should substitute official, verbatim scale wording, verify the severity/threshold heuristics against current guidance, and review all scoring logic before this tool is used with real respondents.")}</div>`;

  return html;
}

/* ============================= PDF EXPORT ============================= */
function downloadPdf(){
  const r = computeResults();
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({unit:"pt", format:"a4"});
  const marginX = 48;
  let y = 56;
  const pageH = doc.internal.pageSize.getHeight();
  const pageW = doc.internal.pageSize.getWidth();
  const maxW = pageW - marginX*2;

  function ensureSpace(lines){ if(y + lines*14 > pageH-50){ doc.addPage(); y=56; } }
  function addTitle(t){ ensureSpace(2); doc.setFont(undefined,"bold"); doc.setFontSize(14); doc.text(t,marginX,y); y+=20; doc.setFont(undefined,"normal"); doc.setFontSize(10); }
  function addSub(t){ ensureSpace(2); doc.setFont(undefined,"bold"); doc.setFontSize(11); doc.text(t,marginX,y); y+=16; doc.setFont(undefined,"normal"); doc.setFontSize(10); }
  function addPara(t){
    const lines = doc.splitTextToSize(t, maxW);
    ensureSpace(lines.length);
    doc.text(lines, marginX, y);
    y += lines.length*13 + 6;
  }

  const isAdult = r.track === "A";
  const dateStr = new Date().toISOString().slice(0,10);

  addTitle("ADHD Structured Assessment — Clinical Brief");
  addPara(`Generated: ${new Date().toLocaleString()}   |   Version: v1 (build brief, July 2026)`);

  addSub("Respondent Demographics");
  addPara(`Identifier: ${state.respondentId||"(not provided)"}   |   Age: ${state.gate.age}   |   Gender/identity: ${state.gate.gender}   |   Track: ${isAdult?"Adult (A)":"Child/Adolescent (B)"}   |   Informant: ${isAdult?"Self":(state.gate.informant||"parent")+(state.gate.includeTeacher?" + teacher":"")}`);

  if(r.safetyFlag){
    addSub("CLINICIAN SAFETY ALERT");
    addPara("The respondent indicated thoughts of self-harm or not wanting to be alive. This flag is prioritized above and separate from ADHD scoring/treatment logic. Follow your setting's immediate safety protocol.");
  }

  const headline = r.screenPositive
    ? `Screening result: Likely ADHD - ${r.presentation} presentation - ${r.severity}`
    : `Screening result: Low likelihood of ADHD`;
  addSub(headline);
  addPara(`This is a screening indication, not a diagnosis. Confirm with clinical interview${isAdult?"":" and multi-informant history"}.`);

  addSub("Symptom Counts");
  addPara(`Inattention: ${r.iaCount} endorsed (threshold ${r.threshold}).  Hyperactivity-Impulsivity: ${r.hiCount} endorsed (threshold ${r.threshold}).  Onset/pervasiveness corroborated: ${r.corroborated?"Yes":"Not clearly corroborated"}.`);

  if(r.reconciliation){
    addSub("Multi-Informant Reconciliation (Parent vs. Teacher)");
    addPara(`${r.reconciliation.agreement!==null?r.reconciliation.agreement+"% item-level agreement":"Not enough overlapping data"} across the core 18 items (${r.reconciliation.divergent} of ${r.reconciliation.compared} items diverged by 2+ points). Divergence does not rule out ADHD but should be discussed in light of differing home/school environments.${r.reconciliation.possibleSchoolMasking?" Parent scores ran notably higher than teacher scores, which matches the commonly described 'holds it together at school, unmasks at home' pattern - worth asking about directly.":""}`);
  }

  addSub("Functional Domain Scores (0-3 scale)");
  r.domainAverages.forEach(d=>{
    addPara(`${d.domain}: ${d.avg!==null?d.avg.toFixed(1):"not answered"}`);
  });

  addSub("Clinical Flags");
  addPara(`Emotional dysregulation: ${r.emFlag?"Elevated":"Not elevated"}.  RSD pattern: ${r.rsdFlag?"Consistent with RSD (descriptive flag only)":"Not indicated"}.  Masking/camouflaging pattern: ${r.maskFlag?"Positive descriptive flag (construct-validity for ADHD still debated as of 2026)":"Not flagged"}.  Sleep/circadian: ${r.sleepFlag?"Positive screen":"Not flagged"}${r.rlsFlag?" (incl. possible RLS)":""}.  Autism co-occurrence: ${r.autismFlag?"Positive trait flag ("+r.autismYes+"/8) - refer for full ASD evaluation":"Below flag threshold"}.  CDS: ${r.cdsFlag?"Positive descriptive flag":"Not flagged"}.  Anxiety: ${r.anxFlag?"Positive":"Not elevated"}.  Depression: ${r.depFlag?"Positive":"Not elevated"}.${isAdult?"  Substance use: "+(r.subFlag?"Positive":"Not elevated")+".":"  Oppositional/conduct: "+(r.oddFlag?"Positive":"Not elevated")+".  Learning concerns: "+(r.learningFlag?"Flagged":"None")+"."}`);
  if(r.burnoutDifferentialFlag){
    addPara(`Note: masking pattern and positive depression screen are both present. Consider the burnout-vs-depression differential (cyclical hyperfocus/collapse responsive to rest, vs. persistent rest-resistant low mood) before treatment planning.`);
  }

  if(r.genderNote){ addSub("Gender-Based Interpretive Note"); addPara(r.genderNote); }
  if(r.isFemale && r.reproStage){ addSub("Reproductive-Stage Context"); addPara(`${r.reproStage}${r.reproChange==='yes'?" - symptom changes reported tied to hormonal stage.":""}`); }

  addSub("Equity Reminder");
  addPara("Documented US data show White children are ~26% more likely to receive an ADHD diagnosis than Black children, Hispanic children ~50% less likely than White children, with Black patients diagnosed on average 8+ years earlier in childhood while White patients are disproportionately diagnosed in adulthood, and Asian-American children underdiagnosed relative to other groups. This tool applies an identical symptom threshold regardless of race/ethnicity, which is not collected as a scoring input.");

  addSub("Treatment & Therapy Guidance (options for clinician" + (isAdult?"":" and family") + " consideration only)");
  buildRecommendations(r).forEach(([finding,text])=>{
    addPara(`${finding}: ${text}`);
  });

  addSub("Disclaimers");
  addPara("This tool is a structured aid for clinicians and does not diagnose ADHD or prescribe treatment on its own. Diagnosis and treatment selection require clinical interview, developmental/collateral history, multi-informant corroboration where applicable, and the treating clinician's judgment, per NICE NG87, the AAP Clinical Practice Guideline, and DSM-5-TR. No specific drug names, dosing, or titration schedules are provided. Rejection Sensitive Dysphoria, Cognitive Disengagement Syndrome, and the Masking/Camouflaging pattern are reported as descriptive clinical flags, not validated diagnostic subscales; the masking construct specifically is borrowed from autism research and its applicability to ADHD is an active, unresolved debate as of 2026. Any item indicating suicidal ideation, self-harm, abuse, or safety risk is routed to an immediate clinician-alert flag as a standing policy of this tool, prioritized above and separate from ADHD scoring/treatment logic, whether or not it was triggered in this specific assessment. This PDF is generated locally in your browser; no data storage or transmission is implied or claimed by this tool.");

  const idPart = (state.respondentId||"Respondent").replace(/[^a-z0-9]+/gi,"_");
  const fname = `${idPart}_${isAdult?"AdultADHD":"ChildADHD"}_${dateStr}.pdf`;
  doc.save(fname);
}

/* ============================= EVENT HANDLERS ============================= */
function attachHandlers(step){
  const backBtn = document.getElementById("backBtn");
  if(backBtn) backBtn.addEventListener("click",()=>{ state.stepIndex=Math.max(0,state.stepIndex-1); saveState(); render(); });

  const nextBtn = document.getElementById("nextBtn");
  if(nextBtn) nextBtn.addEventListener("click",()=>onNext(step));

  const restartBtn = document.getElementById("restartBtn");
  if(restartBtn) restartBtn.addEventListener("click",()=>{ if(confirm(T("Start a new assessment? This clears the current responses."))) clearState(); });

  const changeTrackBtn = document.getElementById("changeTrackBtn");
  if(changeTrackBtn) changeTrackBtn.addEventListener("click",()=>{ state.stepIndex=0; saveState(); render(); });

  const openDisc = document.getElementById("openDisclaimers");
  if(openDisc) openDisc.addEventListener("click", showDisclaimersModal);

  if(step.type==="gate"){
    document.getElementById("respId").addEventListener("input",e=>{ state.respondentId=e.target.value; saveState(); });
    document.getElementById("ageInput").addEventListener("input",e=>{
      const prevTrack = state.gate.track;
      state.gate.age = e.target.value.replace(/[^0-9]/g,"");
      state.gate.track = computeGateRouting();
      // Sync the field to the sanitized value without a full re-render (keeps focus
      // so multi-digit ages can be typed). Only re-render when the age crosses a
      // threshold that actually changes the form (track routing / gender wording),
      // and restore focus + caret to the age field afterwards.
      e.target.value = state.gate.age;
      saveState();
      const ageNum = parseInt(state.gate.age,10);
      const needsRerender = prevTrack !== state.gate.track || ageNum===16 || (ageNum>0 && ageNum<6) || (!isNaN(ageNum) && ageNum>=6 && ageNum<=15);
      if(needsRerender){
        render();
        const el2 = document.getElementById("ageInput");
        if(el2){ el2.focus(); const n=el2.value.length; try{ el2.setSelectionRange(n,n); }catch(_){} }
      }
    });
    document.querySelectorAll(".gender-opt").forEach(btn=>btn.addEventListener("click",()=>{
      state.gate.gender = btn.dataset.val; saveState(); render();
    }));
    document.querySelectorAll(".informant-opt").forEach(btn=>btn.addEventListener("click",()=>{
      if(btn.dataset.val==="parent"){ state.gate.informant="parent"; }
      else { state.gate.includeTeacher = !state.gate.includeTeacher; }
      saveState(); render();
    }));
    document.querySelectorAll(".track-choice-opt").forEach(btn=>btn.addEventListener("click",()=>{
      state.gate.track = btn.dataset.val; saveState(); render();
    }));
  }

  if(step.type==="likert" || step.type==="impairment"){
    document.querySelectorAll(".lk-opt").forEach(btn=>btn.addEventListener("click",()=>{
      const isTeacher = step.informant==="teacher";
      const key = isTeacher ? "t_"+btn.dataset.item : btn.dataset.item;
      state.answers[key] = parseInt(btn.dataset.val,10);
      saveState(); render();
    }));
    document.querySelectorAll(".yn-opt").forEach(btn=>btn.addEventListener("click",()=>{
      setYesNo(btn.dataset.id, btn.dataset.val); render();
    }));
  }

  if(step.type==="onset"){
    document.querySelectorAll(".onset-opt").forEach(btn=>btn.addEventListener("click",()=>{
      state.selects["onset_before12"]=btn.dataset.val; saveState(); render();
    }));
    document.querySelectorAll(".setting-opt").forEach(btn=>btn.addEventListener("click",()=>{
      const val = btn.dataset.val;
      let sel = state.answers["settings_selected"] || [];
      if(sel.includes(val)) sel = sel.filter(v=>v!==val); else sel = [...sel, val];
      state.answers["settings_selected"] = sel;
      saveState(); render();
    }));
  }

  if(step.type==="rsd"){
    const trig = document.getElementById("rsdTrigger");
    if(trig) trig.addEventListener("input",e=>{ state.text["rsd_trigger"]=e.target.value; saveState(); });
    document.querySelectorAll('.scale-circles[data-item="rsd_intensity"] .lk-opt').forEach(btn=>btn.addEventListener("click",()=>{
      state.answers["rsd_intensity"]=parseInt(btn.dataset.val,10); saveState(); render();
    }));
    const speed = document.getElementById("rsdSpeed");
    if(speed) speed.addEventListener("change",e=>{ state.selects["rsd_speed"]=e.target.value; saveState(); });
    document.querySelectorAll(".yn-opt2").forEach(btn=>btn.addEventListener("click",()=>{
      state.yesno[btn.dataset.id]=btn.dataset.val; saveState(); render();
    }));
  }

  if(step.type==="reproductive"){
    const sel = document.getElementById("reproStage");
    if(sel) sel.addEventListener("change",e=>{ state.selects["repro_stage"]=e.target.value; saveState(); });
    document.querySelectorAll(".yn-opt2").forEach(btn=>btn.addEventListener("click",()=>{
      state.yesno[btn.dataset.id]=btn.dataset.val; saveState(); render();
    }));
  }

  if(step.type==="autism"){
    document.querySelectorAll(".yn-opt3").forEach(btn=>btn.addEventListener("click",()=>{
      state.yesno[btn.dataset.id]=btn.dataset.val; saveState(); render();
    }));
  }

  if(step.type==="guidance"){
    const pdfBtn = document.getElementById("downloadPdfBtn");
    if(pdfBtn) pdfBtn.addEventListener("click",()=>{
      document.getElementById("pdfStatus").textContent = T("Generating PDF...");
      setTimeout(()=>{
        try{ downloadPdf(); document.getElementById("pdfStatus").textContent = T("PDF downloaded."); }
        catch(e){ document.getElementById("pdfStatus").textContent = T("PDF generation failed: ")+e.message; }
      },50);
    });
  }
}

function onNext(step){
  if(step.type==="gate"){
    const err = validateGate();
    if(err){ document.getElementById("gateError").innerHTML = `<div class="error-box">${esc(err)}</div>`; return; }
    state.gate.track = computeGateRouting();
    state.gate.age = parseInt(state.gate.age,10);
    if(!state.gate.informant && state.gate.age>=6 && state.gate.age<=15) state.gate.informant="parent";
    state.stepIndex = 1; saveState(); render(); return;
  }
  if(step.type==="likert"){
    const isTeacher = step.informant==="teacher";
    const prefix = isTeacher ? "t_" : "";
    const allItems = step.groups.flatMap(g=>g.items);
    const missing = allItems.filter(it => state.answers[(isTeacher?prefix+it.id:it.id)] === undefined);
    const missingSafety = step.safety && state.yesno["safety_item"]===undefined;
    const missingRls = step.rls && state.yesno["rls_flag"]===undefined;
    const missingLearning = step.learning && state.yesno["learning_flag"]===undefined;
    if(missing.length || missingSafety || missingRls || missingLearning){
      document.getElementById("likertError").innerHTML = `<div class="error-box">${T("Please answer all items before continuing.")} (${missing.length})</div>`;
      return;
    }
  }
  if(step.type==="impairment"){
    const allIds = [];
    step.model.forEach((dom,di)=>dom.items.forEach((_,ii)=>allIds.push("wf_"+di+"_"+ii)));
    const missing = allIds.filter(id=>state.answers[id]===undefined);
    if(missing.length){
      document.getElementById("wfirsError").innerHTML = `<div class="error-box">${T("Please rate all items before continuing.")} (${missing.length})</div>`;
      return;
    }
  }
  if(step.type==="onset"){
    // The onset question must be answered. The "which settings" list is only
    // required when the difficulties WERE noticeable before age 12 (Yes/Unsure) —
    // if the user answered "No", the settings selection is optional.
    const onsetAns = state.selects["onset_before12"];
    const needSettings = onsetAns && onsetAns !== "No";
    if(!onsetAns || (needSettings && !(state.answers["settings_selected"]||[]).length)){
      document.getElementById("onsetError").innerHTML = `<div class="error-box">${!onsetAns ? T("Please answer the onset question to continue.") : T("Please select at least one setting.")}</div>`;
      return;
    }
  }
  state.stepIndex += 1;
  saveState();
  render();
}

/* ============================= DISCLAIMERS MODAL ============================= */
function showDisclaimersModal(){
  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";
  overlay.innerHTML = `<div class="modal">
    <h2>Full Disclaimers &amp; Clinician Notes</h2>
    <ul class="flag-list">
      <li>This tool is a structured aid for clinicians and does not diagnose ADHD or prescribe treatment on its own. Diagnosis and treatment selection require clinical interview, developmental/collateral history, multi-informant corroboration where applicable, and the treating clinician's judgment, per NICE NG87, the AAP Clinical Practice Guideline, and DSM-5-TR.</li>
      <li>The treatment/therapy module surfaces categories of evidence-based options only — never specific drug names, dosing, or titration schedules. Those decisions belong exclusively to the treating clinician (and, for the child/adolescent track, the family).</li>
      <li>Any item indicating suicidal ideation, self-harm, abuse, or safety risk routes to an immediate clinician-alert flag, prioritized above and separate from ADHD scoring/treatment logic.</li>
      <li>No data-storage or transmission claims are made beyond what this build actually does: responses are kept only in this browser's local storage for save/resume, and the PDF is generated locally on your device. The child/adolescent track additionally requires attention to applicable minors'-data consent requirements (e.g., parental consent, FERPA/HIPAA or local equivalents) which are not independently verified by this tool.</li>
      <li>Equity guardrail: scoring applies an identical symptom threshold regardless of race or ethnicity, which is not collected as a scoring input. Documented US disparities in ADHD diagnosis rates by race/ethnicity are shown as a clinician-facing reminder only.</li>
      <li>Rejection Sensitive Dysphoria, Cognitive Disengagement Syndrome, and the Masking/Camouflaging pattern have no DSM-5 status; none has a fully validated cutoff score for this age range in this build. Masking specifically is borrowed from autism camouflaging research (CAT-Q), and a 2026 construct-validity critique (British Journal of Psychiatry) explicitly questions whether that framework transfers coherently to ADHD. All three are presented as descriptive clinical flags ("pattern consistent with...") never as diagnostic labels or numeric severity scores.</li>
      <li>The "Likely ADHD / Low likelihood" headline is a screening-level call using established screen-positive/negative conventions (ASRS-style, Vanderbilt-style) plus a DSM-5-TR severity specifier — it is never a clinical diagnosis, and the "screening indication, not a diagnosis" line always appears adjacent to it on screen, in print, and in the PDF.</li>
      <li><strong>Clinician review needed before deployment:</strong> item wording is paraphrased/adapted from ASRS v1.1 and DSM-5-TR / Vanderbilt-aligned criteria for build purposes. Substitute official, verbatim scale wording and independently verify scoring/severity heuristics before real patient use. This build has not been through a licensed-clinician or IRB review.</li>
    </ul>
    <h3>Sources Consulted</h3>
    <ul class="flag-list" style="font-size:.82rem;">
      <li>Ayano, G. et al. "ADHD in the DSM-5-TR: what has changed and what has not." PMC9871920.</li>
      <li>NICE Guideline NG87, <em>Attention deficit hyperactivity disorder: diagnosis and management</em>, 2024 update.</li>
      <li>Adult ADHD Self-Report Scale (ASRS v1.1) guidance and 2024 scoring update; PMC8119839, PMC7303368.</li>
      <li>Bellato, A. et al., QbTest meta-analysis, <em>Journal of Child Psychology and Psychiatry</em>, 2024.</li>
      <li>Indian Health Service, "Formulary Brief: Treatment of Adult ADHD," April 2025; NCBI Bookshelf NBK610422.</li>
      <li>"The efficacy of cognitive-behavioral therapy for adults with ADHD," PMC12434339.</li>
      <li>American Academy of Pediatrics, Clinical Practice Guideline for ADHD, <em>Pediatrics</em> 144(4):e20192528.</li>
      <li>NICHQ Vanderbilt Assessment Scale (parent/teacher forms); Conners 4 comparison summaries.</li>
      <li>Psychiatric Times, "Gender Differences in ADHD and Their Clinical Implications"; Duke Dept. of Psychiatry &amp; Behavioral Sciences, "ADHD in Girls and Women: Key Facts"; Cambridge <em>Psychological Medicine</em> meta-analysis.</li>
      <li>Barkley, R. "The Important Role of Executive Functioning and Self-Regulation in ADHD"; ACAMH Research Digest on emotional impulsivity/DESR.</li>
      <li>Dodson et al. case series on RSD in ADHD adults, 2024; medRxiv 2024 lived-experience study.</li>
      <li>"Cognitive Disengagement Syndrome – Clinical Interview (CDS-CI)," PMC11853948, 2024.</li>
      <li>PMC12008996; National Geographic (2025), on ADHD-autism co-occurrence ("AuDHD").</li>
      <li>"Large-scale analysis reveals racial disparities in the prevalence of ADHD and conduct disorders," <em>Scientific Reports</em>, 2024 (PMC11502815); PMC11912696 on Asian-American underdiagnosis.</li>
      <li>Frontiers in Psychiatry, "ADHD as a circadian rhythm disorder," 2025; PMC4340974 on sleep disturbance and ADHD.</li>
      <li>PMC12786913 on menstrual-cycle hormonal fluctuations in ADHD; ADDitude Magazine on perimenopausal symptom severity.</li>
      <li>"Camouflaging in ADHD: the need for construct validation before clinical adoption," <em>British Journal of Psychiatry</em> (Cambridge Core), 2026 — critiques applying the autism-derived camouflaging construct to ADHD.</li>
      <li>Camouflaging Autistic Traits Questionnaire (CAT-Q) adapted for ADHD research; Frontiers in Psychiatry (2025), "Diagnosis acceptance, masking, and perceived benefits and challenges in adults with ADHD and ASD."</li>
      <li>Popular/clinical-summary sources on ADHD masking, burnout, and late diagnosis in women consulted for framing (Psychology Today, "The Late-Diagnosed Mind," 2026; ADHD burnout vs. depression differential summaries) — used for descriptive framing only, not as validated clinical criteria.</li>
    </ul>
    <button class="btn" id="closeModal" type="button">Close</button>
  </div>`;
  document.body.appendChild(overlay);
  document.getElementById("closeModal").addEventListener("click",()=>overlay.remove());
  overlay.addEventListener("click",e=>{ if(e.target===overlay) overlay.remove(); });
}

/* ============================= PUBLIC API =============================
   Exposed so the app shell (js/app.js) can drive the assessment: start a
   fresh run, read the answers/results to save to Supabase, and re-render on
   demand. Behaviour of the assessment itself is unchanged. */
window.Assessment = {
  render,
  buildSteps,
  computeResults,
  buildRecommendations,
  downloadPdf,
  clearState,            // wipes draft + re-renders (Start New Assessment)
  freshState,
  getState: () => state,
  setState: (s) => { state = s; saveState(); },
  resetDraft: () => { state = freshState(); saveState(); },
  STORAGE_KEY
};

/* Standalone mode: open the raw engine file directly and it still runs on its
   own (handy for regression-testing the untouched flow). Inside the full app,
   js/app.js decides when to call Assessment.render(). */
if (window.__ASSESSMENT_STANDALONE__) render();
