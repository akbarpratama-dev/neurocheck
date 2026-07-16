# Interactive ADHD Assessment Builder — All Ages

*Claude Project Description — Custom Instructions & Knowledge Brief*
Version 2 — Updated: July 14, 2026 (v1 prepared July 14, 2026)

> **Changelog from v1:** (1) clarified that the DSM-5-TR symptom-count threshold is determined by the respondent's actual age, not by which track's item set is used — this matters specifically for the age-16 manual-routing case; (2) clarified that the gender-based interpretive adjustment applies whenever a brief is generated for a female respondent, not only when raw item counts already look inattentive-predominant; (3) added a new **Masking & Camouflaging** module to both tracks, including a burnout-vs-depression differential flag and a Track B "possible school masking" signal derived from parent/teacher divergence; (4) added a requirement that item/scale provenance be visible inside the running tool itself, not only in this brief; (5) minor gate, RSD-age-trigger, and PDF-completeness clarifications. See inline callouts marked **[v2]**.

## 1. Project Purpose

This project supports the design, drafting, and maintenance of a single **interactive, web-based ADHD assessment tool** covering two age tracks — adults (17+) and children/adolescents (15 and under) — intended for use by clinicians (psychiatrists, psychologists, pediatricians, primary care physicians, and school psychologists) as a **structured support instrument** within a broader diagnostic workup, not as a standalone or automated diagnostic device. The assistant's job inside this project is to keep the assessment's content, scoring logic, and interpretive language aligned with current DSM-5-TR criteria, validated rating scales, and recent peer-reviewed literature, and to help build the interactive front end (HTML/JS artifact) that delivers it.

## 2. HARD REQUIREMENT — Entry Gate (Step 0)

**No symptom item may be shown, and no progress into either track may occur, until this gate is completed and validated.** This is a build requirement, not a suggestion: the interactive tool must technically block navigation to Step 1 until both fields below are answered.

| Field | Required | Validation / Routing rule |
|---|---|---|
| **Age** (numeric) | Yes | • Age ≤ 15 → route to **Track B: Children & Adolescents**.<br>• Age ≥ 17 → route to **Track A: Adults**.<br>• Age = 16 → no validated instrument set is assigned in this build; present both track options and require the clinician to select one manually, with a visible note that this is a transitional age.<br>• Age < 6 or left blank → block progression and display a message that this tool is not validated below age 6. |
| **Sex assigned at birth / gender identity** | Yes | Options: Male / Female / Non-binary / Other / Prefer not to say (adult) or parent declines to specify (child). Used to adjust the interpretive threshold in the assessment brief — see Section 5.3 and 6.3. |
| **Informant type** | Yes, Track B only | Self (always, Track A) / Parent-caregiver (required, Track B) / Teacher (recommended, Track B). |

Implementation notes for the build:
- The gate fields must be re-validated server-/client-side before unlocking Step 1; do not rely on front-end display logic alone if any backend scoring is attached later.
- Track selection, once made, should be visible and editable from a persistent header (e.g., "Adult track — change") so a clinician can correct a misrouted respondent without restarting, but changing it must re-trigger the gate's validation rules.
- The age/gender gate answers must carry forward into the assessment brief and treatment-mapping logic in both tracks — they are inputs to scoring, not just routing metadata.
- **[v2] Age-16 threshold clarification:** when age 16 is manually routed to either track, the DSM-5-TR symptom-count threshold applied during scoring must still follow the respondent's *actual age* (≥6, since 16 is "through age 16"), never the threshold conventionally associated with whichever track's item set the clinician happened to select. Track selection changes which item wording/instrument is used; it must never silently change the age-based threshold. This was found to be a real implementation bug in an earlier build (threshold was incorrectly tied to track rather than age) and should be treated as a standing regression risk to test for.

## 3. Scope Overview

| | Track A — Adults | Track B — Children & Adolescents |
|---|---|---|
| Age range | 17 and up | 6–15 |
| Respondent | Self-report | Parent/caregiver (required) + teacher (recommended) |
| Core scale | ASRS v1.1 (5-point Likert, 2024 scoring convention) | Vanderbilt ADHD Diagnostic Rating Scale (parent/teacher forms); Conners 4 optional for 13–15 |
| Functional impairment scale | WFIRS-S | WFIRS-P |
| Settings | Outpatient psychiatry, primary care, occupational health, college counseling | Outpatient pediatrics, child psychiatry, school-based settings |

Out of scope for both tracks: unsupervised self/parent diagnosis without clinician involvement, insurance/eligibility determinations, forensic use, and (for Track B) children under 6, who require separate preschool-specific protocols.

## 4. Shared Clinical & Evidence Foundation

- **DSM-5-TR criteria**: symptom threshold is ≥6 (children/adolescents through age 16) or ≥5 (adults, age 17+) from inattention and/or hyperactivity-impulsivity domains, several present before age 12, evident in ≥2 settings, with clear functional impairment (Ayano et al., "ADHD in the DSM-5-TR: what has changed and what has not," PMC9871920). **[v2] This threshold is strictly age-based — see the Section 2 implementation note.**
- **NICE Guideline NG87** (2024 update): a diagnosis should never rest on rating-scale or observational data alone; scales are adjuncts, not replacements, for clinical interview and multi-setting/multi-informant corroboration. Applies to both tracks.
- **Continuous Performance Tests (e.g., QbTest)**: NICE recommends as an adjunctive decision aid for ages 6–17. Meta-analytic evidence (Bellato et al., 2024, *Journal of Child Psychology and Psychiatry*) shows stand-alone accuracy of ~78–79%, rising to ~87–90% combined with subjective measures — too variable to use alone or as a triage filter, in either track.
- **AI/ML-assisted and digital-phenotyping screening** (Frontiers in AI, 2025 review) remains investigational for both tracks — never present ML-derived scores as diagnostic.
- **Gender and presentation**: across both tracks, females are more likely to present with the predominantly inattentive subtype and internalizing comorbidities (anxiety, depression), which are less disruptive/visible and lead to systematic underdiagnosis and later diagnosis compared with males (Psychiatric Times, "Gender Differences in ADHD and Their Clinical Implications"; Duke Dept. of Psychiatry & Behavioral Sciences, "ADHD in Girls and Women: Key Facts"; Frontiers in Human Neuroscience, clinic-referred children study; Cambridge *Psychological Medicine* meta-analysis; openaccesspub.org 2010–2023 review). The assessment brief in both tracks must apply a lower suspicion threshold for inattentive-predominant presentations in female respondents rather than anchoring on hyperactivity-impulsivity item counts alone. **[v2] This adjustment must be applied — and a note surfaced — whenever a brief is generated for a female respondent, including cases that fall below the screening threshold or present as anxiety/depression-flagged, not only cases whose raw item counts already look inattentive-predominant. Underdiagnosis by definition includes cases the raw counts would otherwise miss.**
- **Emotional dysregulation / deficient emotional self-regulation (DESR)**: a growing body of work (Barkley) treats emotional dysregulation — quick frustration, low distress tolerance, overreaction, slow return to baseline — as a core feature of ADHD tightly coupled to executive dysfunction, not a separate comorbidity. It is not in the DSM-5-TR criteria list but is captured by the emotional lability subscale on CAARS and should be assessed directly in both tracks, not inferred from mood-disorder screening items alone.
- **Rejection Sensitive Dysphoria (RSD)**: an intense, fast-onset emotional reaction to perceived rejection or criticism, common in clinical descriptions of ADHD but with no DSM-5 diagnosis, standardized criteria, or validated scale as of 2025. Assess as a *clinical pattern* (trigger, intensity, speed of onset/recovery, cross-setting impairment) — never present it as a diagnosable condition or score it numerically.
- **Cognitive Disengagement Syndrome (CDS, formerly "sluggish cognitive tempo")**: excessive daydreaming, mental fogginess, and slowed processing — empirically distinct from DSM inattention and independently linked to functional impairment, especially within predominantly-inattentive presentations. A validated clinical-interview instrument (CDS-CI) was psychometrically supported for youth in 2024; no equivalent adult scale is yet well-validated, so the adult track should treat CDS items as descriptive flags rather than a scored subscale.
- **[v2] Masking / Camouflaging**: adults and, to a lesser extent, children with ADHD often consciously or unconsciously suppress visible symptoms (fidgeting, forgetfulness, disorganization) to avoid stigma or meet social/occupational expectations, at the cost of exhaustion, burnout, and delayed diagnosis (Psychiatric Times/Psychology Today summaries; Frontiers in Psychiatry, 2025, "Diagnosis acceptance, masking, and perceived benefits and challenges in adults with ADHD and ASD"). Masking is measured in research using instruments borrowed from autism camouflaging research (the CAT-Q), and **a 2026 construct-validity critique in the *British Journal of Psychiatry* ("Camouflaging in ADHD: the need for construct validation before clinical adoption") explicitly questions whether the camouflaging framework transfers coherently to ADHD** — the tool must name this unresolved debate rather than presenting masking as a settled construct. In children, the clinically relevant signature is the well-described pattern of a child "holding it together" at school (a structured, externally regulated environment) and unmasking — becoming dysregulated or exhausted — at home; this pattern can also surface as a systematic divergence between teacher- and parent-reported symptom severity in multi-informant data, and should be named explicitly rather than treated as pure measurement noise. A related, clinically important differential: masking combined with a positive depression screen should prompt consideration of **ADHD burnout** (cyclical hyperfocus/output followed by functional collapse, improving substantially with rest/reduced demands) as distinct from **clinical depression** (persistent, rest-resistant low mood/anhedonia) — the two are managed differently, and a screening questionnaire cannot reliably distinguish them on its own.
- **ADHD–autism co-occurrence ("AuDHD")**: co-occurrence estimates run 30–50% in pediatric samples, and roughly 45% of adults with ADHD show clinically significant autistic traits, yet formal dual diagnosis is markedly under-recorded (~1.7% in one 1.9M-claim analysis) because the two conditions mask each other and symptom overlap (rigidity, sensory sensitivity, social-communication differences amplifying executive/emotional difficulties) is easily misread as pure ADHD. Both tracks should include a brief autism-trait screening flag that prompts referral for full ASD evaluation — not an ASD diagnostic module.
- **Sleep and circadian dysfunction as an intrinsic feature**: objective sleep-architecture differences, delayed sleep-wake phase (up to 78% of people with ADHD), and restless legs syndrome (up to 44% of children with ADHD) persist even after controlling for anxiety/depression, indicating sleep disruption is part of ADHD pathophysiology rather than merely a downstream comorbidity. Both tracks should elevate sleep/circadian items out of the general comorbidity screen into their own assessment domain.
- **Racial and ethnic disparities in diagnosis (equity consideration, not a scoring input)**: large-scale US data show White children are roughly 26% more likely to receive an ADHD diagnosis than Black children, Hispanic children about 50% less likely than White children, Black patients diagnosed on average 8+ years earlier in childhood while White patients are disproportionately diagnosed in adulthood, and Asian-American children are underdiagnosed relative to all other major groups. These patterns reflect rater and referral bias, not true prevalence differences, and the tool must not let a respondent's race or ethnicity change the symptom threshold applied — see Section 8.
- **Hormonal influence on adult women (Track A only)**: ADHD symptom severity and stimulant efficacy fluctuate across the menstrual cycle (milder near ovulation/high estrogen, worse premenstrually) and perimenopause is reported to begin earlier and hit harder in women with ADHD, with worsening inattention, emotional dysregulation, and brain fog as estrogen declines. This should be captured as a reproductive-stage intake item, not folded silently into severity scoring.

## 5. Track A — Adults (17+)

### 5.1 Validated Scale
ASRS v1.1, 18 items (9 inattention / 9 hyperactivity-impulsivity), 5-point frequency Likert scale (never → very often); AUC ≈ 0.90, Cronbach's α ≈ 0.95 in validation samples (PMC8119839, PMC7303368). WFIRS-S for functional impairment (work, education, life skills, self-concept, social, family, risk). CAARS emotional lability subscale for emotional dysregulation.

### 5.2 Module Structure
1. Core symptom inventory (18 ASRS items).
2. Onset & pervasiveness — retrospective childhood-onset probe, cross-setting corroboration (work, home, relationships).
3. Functional impairment (WFIRS-S).
4. **Emotional & self-regulation** — CAARS-style emotional lability items (frustration tolerance, temper, mood reactivity, recovery time) plus pattern-based Rejection Sensitive Dysphoria probes (trigger, intensity, speed of onset/recovery); scored/flagged separately from core inattention/hyperactivity items, per Section 4.
5. **[v2] Masking & Camouflaging screen** — descriptive-only items on symptom suppression, compensatory effort, and post-social/post-work exhaustion; flagged separately from core items, never scored as a validated subscale (see Section 4 construct-validity caveat). When combined with a positive depression screen (module 8), surface the burnout-vs-depression differential explicitly.
6. **Sleep & circadian screen** — insomnia, delayed sleep-wake timing, and restless-legs symptoms as a standalone domain (not folded into general comorbidity), given evidence that sleep disruption is intrinsic to adult ADHD.
7. **Reproductive-stage intake** (offered when relevant) — menstrual-cycle phase and perimenopause/menopause status, to contextualize symptom severity and flag possible hormonal influence on treatment response.
8. **Autism co-occurrence screen** — brief trait flag (not a diagnostic module) prompting referral for full ASD evaluation when positive, given high AuDHD co-occurrence and mutual masking.
9. Differential & comorbidity screen — anxiety, depression, substance use (sleep now assessed in module 6, above).
10. Cognitive Disengagement Syndrome (CDS) flag — brief daydreaming/mental-fog items, reported descriptively (no validated adult scoring cutoff yet), with a note when positive alongside a predominantly-inattentive presentation.
11. Assessment brief (auto-generated, see 5.3).
12. Treatment & therapy guidance (auto-generated, see 5.4).

### 5.3 Assessment Brief Content

**Headline screening statement (must appear first, in large/bold type):** a single plain-language sentence stating the screening result — e.g., *"Screening result: Likely ADHD — Combined presentation — Moderate"* or *"Screening result: Low likelihood of ADHD."* This is a screen-positive/screen-negative call (per the ASRS v1.1 convention) paired with a DSM-5-TR severity specifier (Mild / Moderate / Severe, based on symptom count above threshold and degree of functional impairment) — not a diagnosis. It must always be displayed with the adjacent, equally visible line: *"This is a screening indication, not a diagnosis. Confirm with clinical interview."*

Below the headline, the rest of the brief follows: predominant presentation (inattentive / hyperactive-impulsive / combined), symptom count and severity band, functional domains most affected, comorbidity flags, emotional-dysregulation/RSD pattern notes, **[v2] masking/camouflaging pattern notes (with the burnout-vs-depression differential surfaced when both are flagged)**, sleep/circadian findings, CDS flag (if positive), autism co-occurrence flag (if positive), reproductive-stage context (if applicable), and — per Section 4 — an explicit gender-based interpretation note whenever the respondent is female, tailored to whether the presentation is inattentive/internalizing, below-threshold, or neither.

### 5.4 Treatment & Therapy Recommendation Logic

| Assessment finding | Suggested options for clinician consideration |
|---|---|
| Combined or hyperactive-impulsive presentation, moderate-severe impairment | Stimulant medication (methylphenidate- or amphetamine-based) as first-line pharmacologic option to discuss, alongside CBT (IHS Formulary Brief, Adult ADHD, April 2025) |
| Predominantly inattentive presentation, or stimulant contraindication/intolerance | Non-stimulant options (atomoxetine, bupropion, viloxazine) (NCBI Bookshelf, NBK610422) |
| Any presentation with significant impairment | CBT targeting executive-function skills — UK/Australian guidelines place CBT alongside medication as first-line, not second-line (PMC12434339) |
| Impairment concentrated in organization/daily-functioning | ADHD coaching as an adjunct |
| Elevated emotional lability / DESR / RSD pattern | Flag for emotion-regulation-focused therapy (e.g., DBT-informed skills training) as an adjunct to standard ADHD treatment, not a replacement |
| **[v2] Positive masking/camouflaging pattern** | Validate the effort involved in appearing to cope; visible-impairment-based severity judgments may underestimate true severity in respondents who mask well. If the respondent wants to reduce masking, note that unmasking carries its own adjustment risks and is generally best approached gradually. |
| **[v2] Masking + positive depression screen together** | Surface the burnout-vs-depression differential explicitly before treatment planning: burnout (cyclical hyperfocus/output → collapse, responsive to rest/reduced load) is managed differently than clinical depression (persistent, rest-resistant). A trial of load reduction alongside standard depression evaluation may help clarify which is driving the presentation. |
| Positive sleep/circadian screen | Sleep hygiene counseling first; consider chronotherapy (timed morning bright-light exposure) for delayed sleep phase, and referral for RLS work-up if positive, before assuming symptoms are purely comorbid insomnia |
| Positive autism co-occurrence flag | Refer for formal ASD evaluation; note that treatment approaches (e.g., CBT format, sensory considerations) may need autism-informed adaptation |
| Positive CDS flag with inattentive-predominant presentation | Note as a distinct target for executive-function-focused intervention; do not assume stimulant response will address CDS symptoms the way it addresses core inattention |
| Positive anxiety/depression/substance-use screen | Flag for integrated treatment planning; do not treat ADHD in isolation |
| Female respondent, inattentive/internalizing pattern | Flag as consistent with the commonly underdiagnosed female phenotype; recommend full diagnostic interview over symptom-count cutoffs alone |
| Perimenopausal/menopausal respondent with worsening symptoms | Flag possible hormonal contribution to symptom severity/treatment response; recommend considering coordination with the respondent's OB/GYN or endocrinology care |
| General | Psychoeducation on sleep, exercise, structure, and workplace/academic accommodations |

## 6. Track B — Children & Adolescents (6–15)

### 6.1 Validated Scales
Vanderbilt ADHD Diagnostic Rating Scale (parent + teacher forms, first-line, free to use, includes ODD/conduct/anxiety-depression screen items) as primary; Conners 4 (ages 6–18) optional for a broader differential picture, especially 13–15; SNAP-IV for ongoing tracking; WFIRS-P for functional impairment (family, school, life skills, self-concept, social, risk); SWAN scale optional for a strengths-and-weaknesses framing in school/community samples; CDS-CI (Cognitive Disengagement Syndrome – Clinical Interview, psychometrically supported for youth in 2024) for daydreaming/mental-fog symptoms distinct from inattention.

### 6.2 Module Structure
1. Core symptom inventory (18 items, separate parent and teacher forms).
2. Onset & pervasiveness — age-of-onset probe (before age 12), cross-setting corroboration (home, school, social).
3. Functional impairment (WFIRS-P).
4. **Emotional & self-regulation** — child-appropriate emotional lability items (frustration tolerance, temper outbursts, recovery time) and, for older children/early adolescents (age ≥ 12), pattern-based Rejection Sensitive Dysphoria probes; scored/flagged separately from core inattention/hyperactivity items.
5. **[v2] Masking & Camouflaging screen** — caregiver-observed items on the "holds it together at school, unmasks at home" pattern (differential effort across settings, post-school exhaustion, high visible effort to appear organized/attentive); descriptive only, never scored as a validated subscale. Present at all ages 6–15 (not age-gated like RSD), since the school/home-masking pattern is documented across the age range.
6. **Sleep & circadian screen** — insomnia, bedtime resistance, and restless-legs symptoms as a standalone domain, given that up to 82% of children with ADHD have sleep disturbance and up to 44% show RLS symptoms.
7. **Autism co-occurrence screen** — brief trait flag (not a diagnostic module) prompting referral for full ASD evaluation when positive; comorbidity estimates run 30–50% in pediatric samples and the two conditions frequently mask each other.
8. **Cognitive Disengagement Syndrome (CDS) screen** — CDS-CI-informed items, reported alongside (not merged into) the inattention subscale, since CDS is empirically distinct from DSM inattention.
9. Differential & comorbidity screen — oppositional/conduct, anxiety, depression, learning disorder (sleep now assessed in module 6, above).
10. Multi-informant reconciliation — side-by-side comparison when parent and teacher forms diverge; a discrepancy does not rule out ADHD but should be flagged for clinical discussion. **[v2] When parent-reported severity runs meaningfully higher than teacher-reported severity across the core items, surface this explicitly as a possible school-masking signature (cross-reference with module 5) rather than treating the gap as pure measurement noise or assuming lower severity at school.**
11. Assessment brief (auto-generated, see 6.3).
12. Treatment & therapy guidance (auto-generated, see 6.4).

### 6.3 Assessment Brief Content

**Headline screening statement (must appear first, in large/bold type):** a single plain-language sentence stating the screening result — e.g., *"Screening result: Likely ADHD — Inattentive presentation — Mild"* or *"Screening result: Low likelihood of ADHD."* This is a screen-positive/screen-negative call (per the Vanderbilt clinical-significance convention: ≥6 symptoms scored "often/very often" plus a performance score indicating impairment) paired with a DSM-5-TR severity specifier (Mild / Moderate / Severe). It must always be displayed with the adjacent, equally visible line: *"This is a screening indication, not a diagnosis. Confirm with clinical interview and multi-informant history."*

Below the headline, the rest of the brief follows: predominant presentation, severity band, functional domains most affected, **[v2] informant agreement/disagreement (item-level agreement percentage and count of divergent items, not just a link to the standalone reconciliation table)**, emotional-dysregulation/RSD pattern notes, **[v2] masking/camouflaging pattern notes, including the possible-school-masking signature when parent/teacher divergence matches that pattern**, sleep/circadian findings, autism co-occurrence flag (if positive), CDS flag (if positive), and — per Section 4 — an explicit gender-based interpretation note whenever the child is female, tailored to presentation.

### 6.4 Treatment & Therapy Recommendation Logic (age-banded per AAP Clinical Practice Guideline, *Pediatrics* 144(4):e20192528)

| Age band / finding | Suggested options for clinician consideration |
|---|---|
| 6–12 years | FDA-approved ADHD medication (stimulant, strongest evidence) **together with** parent training in behavior management (PTBM) and/or behavioral classroom interventions — combined, not medication alone |
| 12–15 years | ADHD medication, prescribed with the adolescent's assent, **together with** evidence-based behavioral interventions (including CBT-based executive-function coaching as the adolescent approaches the adult evidence base) |
| Any age, stimulant contraindicated/poorly tolerated, or comorbid tics/anxiety | Non-stimulant options (atomoxetine, extended-release guanfacine or clonidine), moderate evidence, in that order (AAP Guideline; HealthyChildren.org) |
| Positive oppositional/conduct screen | PTBM as foundational regardless of medication decision — strongest evidence base for behavioral comorbidity |
| Elevated emotional lability / RSD pattern | Flag for parent-mediated emotion-coaching approaches and/or emotion-regulation-focused CBT for older children/adolescents, as an adjunct to standard treatment |
| **[v2] Positive masking/camouflaging pattern** | Do not let apparent coping in one setting (typically school) rule out significant difficulty; ask caregivers directly about post-school exhaustion or dysregulation. Low visible impairment in a structured setting does not mean low impairment overall. |
| Positive sleep/circadian screen | Behavioral sleep intervention and consistent sleep hygiene first; refer for RLS work-up if positive rather than assuming symptoms are purely comorbid |
| Positive autism co-occurrence flag | Refer for formal ASD evaluation; note that behavioral interventions and classroom accommodations may need autism-informed adaptation |
| Positive CDS flag | Note as a distinct target from core inattention; consider that stimulant response may not fully address CDS symptoms, and monitor academic functioning separately |
| Positive anxiety/depression screen, or female with inattentive/internalizing pattern | Flag for integrated evaluation; note the well-documented underdiagnosis pattern in girls |
| Academic impairment flagged | Recommend school-based support planning (classroom accommodations or a formal plan such as an IEP, 504 plan, or EHCP depending on jurisdiction) |
| General | Psychoeducation for parents/caregivers on structure, routines, sleep, and consistent behavioral reinforcement |

## 7. Shared Interactive Build Requirements

- Enforce the Section 2 entry gate before any other content renders — this is the top build priority.
- Self-contained HTML artifact (inline CSS/JS, no unapproved external dependencies) with client-side branching logic and scoring for both tracks. **[v2] A client-side PDF-generation library (e.g., jsPDF via CDN) is treated as an approved exception to "no external dependencies," since Section 7.1's PDF requirement cannot practically be met by hand-rolled inline code — this should be documented, not silently added.**
- Progress indicator, save/resume state, results screen visualizing domain scores alongside the assessment brief and treatment-guidance text block.
- Accessible design: readable font sizes, keyboard navigation, plain-language wording reviewed for a ≤ 8th-grade reading level (both tracks).
- **[v2] Provenance/citation visibility:** every module built on an adapted or paraphrased scale (ASRS, Vanderbilt-aligned DSM-5-TR criteria, WFIRS-S/P, CAT-Q-derived masking items, etc.) must show a brief, visible source line inside the running tool itself — not only in this brief's internal documentation or code comments — so the clinician using the tool can see what each module is (and isn't) validated against. A consolidated references list should also be reachable from within the tool (e.g., a disclaimers/notes panel).

### 7.1 PDF Export Requirement (hard requirement)
- Every completed assessment must generate a **downloadable PDF file**, not just a print-friendly HTML view. This is a required deliverable per assessment, not optional.
- The PDF must include: respondent demographics from the entry gate (age, gender, informant type — including "Self" for Track A — and track used), the headline screening statement (Section 5.3/6.3), full domain scores, the assessment brief narrative, **[v2] the informant-agreement summary and masking/burnout flags when applicable**, the treatment & therapy guidance table filtered to what applies to this respondent, all disclaimers from Section 8 (including a standing statement of the safety-routing policy, not only shown when triggered), and a timestamp/version label so repeat assessments can be compared over time.
- File naming should be clinician-usable (e.g., respondent initials or ID + date), and the PDF should be formatted cleanly enough to drop directly into a clinical chart or EHR note without further editing.
- If a later backend is attached, generate the PDF server-side from the same scoring data used for the on-screen result, so the two never drift out of sync.

### 7.2 UI/UX Quality Bar
- The interface should read as a polished clinical product, not a bare form: clear visual hierarchy, generous white space, a calm/neutral color palette appropriate for both clinician and (in Track B) family-facing use, and consistent typography.
- Use a card- or step-based layout for the questionnaire (one domain per screen or logical grouping) with a persistent progress indicator, rather than a single long scrolling form.
- The results screen should visually separate the headline screening statement, domain-score visualization (e.g., simple bar or radial indicators per domain), and the treatment-guidance section into distinct, clearly labeled sections — not a single undifferentiated text block.
- Maintain responsive layout (usable on tablet/desktop, since intake often happens in a waiting room or during a session) and sufficient color contrast/accessibility even as the visual design is upgraded.

## 8. Shared Guardrails & Disclaimers (must appear in the tool itself)

- "This tool is a structured aid for clinicians and does not diagnose ADHD or prescribe treatment on its own. Diagnosis and treatment selection require clinical interview, developmental/collateral history, multi-informant corroboration where applicable, and the treating clinician's judgment, per NICE NG87, the AAP Clinical Practice Guideline, and DSM-5-TR."
- The treatment/therapy module surfaces **categories of evidence-based options only** — never specific drug names with dosing, titration schedules, or brand-specific prescribing instructions. Dosing and prescribing decisions belong exclusively to the treating clinician (and, for Track B, the family).
- Any item indicating suicidal ideation, self-harm, abuse, or safety risk must route to an immediate clinician-alert flag, prioritized above and separate from the ADHD scoring/treatment logic, in both tracks. **[v2] This routing policy should be stated as a standing disclaimer (in-tool and in the PDF) regardless of whether it was triggered in a given assessment, not only surfaced reactively when it fires.**
- No data-storage or transmission claims should be made unless the actual implementation supports them; Track B should additionally note applicable minors'-data consent requirements (e.g., parental consent, FERPA/HIPAA in the US or local equivalents) without asserting specific compliance unless verified.
- **Equity guardrail**: the scoring logic must apply an identical symptom threshold regardless of the respondent's (or child's) race or ethnicity. Documented US data show White children are ~26% more likely to receive an ADHD diagnosis than Black children and Hispanic children ~50% less likely than White children, with Black patients diagnosed on average 8+ years earlier in childhood while White patients are disproportionately diagnosed in adulthood, and Asian-American children underdiagnosed relative to other groups. The tool should display a brief clinician-facing reminder of these documented disparities alongside the assessment brief, without collecting race/ethnicity as a scoring input.
- **RSD, CDS, and masking wording caution**: because Rejection Sensitive Dysphoria, Cognitive Disengagement Syndrome, and **[v2] the Masking/Camouflaging pattern** all lack DSM-5 status or a fully validated cutoff score for the relevant age range (CDS has a validated youth clinical interview as of 2024, but no equivalent adult scale; masking is borrowed from autism camouflaging research and its transfer to ADHD is under active 2026 construct-validity debate), the tool must present findings on these items as descriptive clinical flags ("pattern consistent with…") rather than diagnostic labels or numeric severity scores. **[v2] For masking specifically, the tool should name the unresolved construct-validity debate directly rather than presenting the construct as settled.**
- **Headline statement guardrail**: the simple "Likely ADHD / Low likelihood" statement required in Sections 5.3/6.3 is a screening-level call using established screen-positive/negative conventions (ASRS, Vanderbilt) plus the DSM-5-TR severity specifier — it is not, and must never be labeled as, a clinical diagnosis. The "screening indication, not a diagnosis" line must appear adjacent to it in every rendering (screen, print view, and PDF) — never in smaller print elsewhere on the page.

## 9. Instructions to Claude Within This Project

- Never let a respondent proceed past Step 0 without a validated age and gender value — treat this as a hard blocker in any code or mockup produced for this project, not an optional field.
- **[v2] Apply the DSM-5-TR symptom-count threshold based on the respondent's actual age, never based on which track's item set/instrument is being used** — verify this explicitly whenever the age-16 manual-routing path is touched, since track and threshold can diverge there.
- When drafting or revising assessment items or treatment-mapping logic, cite the specific scale, guideline, or study it is adapted from; do not invent novel diagnostic or treatment criteria. **[v2] This citation must be visible inside the running tool (a source line per module, plus a consolidated references panel), not only recorded in this brief or in code comments.**
- Before adding new content tied to "latest research," run a web search to confirm the guideline or study is still current — ADHD assessment and treatment guidance is revised periodically. **[v2] When the new content borrows a construct from an adjacent field (e.g., camouflaging from autism research), search specifically for construct-validity critiques or debates and surface them in the tool's wording rather than presenting the construct as settled.**
- Keep tone clinical, neutral, and non-stigmatizing in both tracks; avoid language that pathologizes normal variation in attention or activity level.
- Never let the treatment module output read as a prescription — always route to "options for clinician (and family, in Track B) consideration" framing.
- **[v2] Always apply the gender-based interpretive adjustment from Section 4 when generating either track's assessment brief for a female respondent** — including respondents who screen below threshold or who present with anxiety/depression flags rather than an obviously inattentive-predominant item pattern; underdiagnosis by definition includes cases the raw counts would otherwise miss. Reserve the treatment table's specific "underdiagnosed female phenotype" recommendation row for cases that actually match that pattern (inattentive/combined presentation, or a below-threshold/internalizing pattern) rather than firing it for every female respondent regardless of presentation.
- Never score Rejection Sensitive Dysphoria, Cognitive Disengagement Syndrome, or **[v2] the Masking/Camouflaging pattern** as if they were validated diagnostic subscales — report them as descriptive flags only (see Section 8).
- Apply the equity guardrail in Section 8 consistently — do not let race/ethnicity information (if ever collected for other clinical purposes) alter the symptom threshold used by this tool.
- Always generate a downloadable PDF per completed assessment (Section 7.1) — this is a hard requirement, not a nice-to-have; do not ship a build that only offers an on-screen or browser-print view.
- Treat visual/UI polish (Section 7.2) as a real requirement when producing HTML/mockups for this project, not an afterthought — favor a clean, card-based, clinically credible design over a bare unstyled form.
- Always pair the headline screening statement with its "not a diagnosis" qualifier in the same visual block, in every surface (screen, print, PDF) — never separate them.
- **[v2] When Track B includes a teacher form, surface informant agreement/disagreement (not just a standalone comparison table) inside the assessment brief and PDF, and cross-reference systematic parent-higher-than-teacher divergence with the masking module as a possible school-masking signature.**
- Flag explicitly, in any handoff note, which sections still need review by a licensed clinician before deployment.
- Maintain the source list in Section 10 and update citations as items are added or revised.

## 10. Combined Sources Consulted

- Ayano, G. et al. "ADHD in the DSM-5-TR: what has changed and what has not." PMC9871920.
- NICE Guideline NG87, *Attention deficit hyperactivity disorder: diagnosis and management*, 2024 update (nice.org.uk).
- Adult ADHD Self-Report Scale (ASRS v1.1) guidance and 2024 scoring update; validation data via PMC8119839, PMC7303368.
- Bellato, A. et al., QbTest meta-analysis, *Journal of Child Psychology and Psychiatry*, 2024.
- "Artificial intelligence in ADHD assessment…," *Frontiers in Artificial Intelligence*, 2025.
- Indian Health Service, "Formulary Brief: Treatment of Adult ADHD," April 2025.
- NCBI Bookshelf, "Attention-Deficit/Hyperactivity Disorder Medications for Adults," NBK610422.
- "The efficacy of cognitive-behavioral therapy for adults with ADHD," PMC12434339.
- American Academy of Pediatrics, "Clinical Practice Guideline for the Diagnosis, Evaluation, and Treatment of Attention-Deficit/Hyperactivity Disorder in Children and Adolescents," *Pediatrics* 144(4):e20192528.
- HealthyChildren.org, "AAP Updates Guidelines on Attention Deficit Hyperactivity Disorder with Latest Research."
- Vanderbilt Assessment vs. Conners comparison summaries (vanderbiltassessment.com; mypatientadvice.co.uk).
- Psychiatric Times, "Gender Differences in ADHD and Their Clinical Implications."
- Duke Department of Psychiatry & Behavioral Sciences, "ADHD in Girls and Women: Key Facts."
- Frontiers in Human Neuroscience, "Gender Differences in Objective and Subjective Measures of ADHD Among Clinic-Referred Children."
- Cambridge *Psychological Medicine*, systematic review/meta-analysis comparing severity of core ADHD symptoms in females vs. males.
- "Unveiling Gender Disparities in ADHD: A Literature Review on Factors and Impacts of Late Diagnosis in Females (2010–2023)," openaccesspub.org.
- Russell Barkley, "The Important Role of Executive Functioning and Self-Regulation in ADHD" (fact sheet); "Emotional impulsivity and deficient emotional self-regulation might be core symptoms of ADHD," ACAMH Research Digest.
- "Pharmacological treatment strategies for emotional lability in adults with ADHD: focus on the Conners' Adult ADHD Rating Scales," *Journal of Psychopathology*.
- "The lived experience of rejection sensitivity in ADHD," medRxiv, 2024; Dodson et al. case series on RSD in ADHD adults, 2024.
- "Cognitive Disengagement Syndrome – Clinical Interview (CDS-CI): Psychometric Support for Caregiver and Youth Versions," PMC11853948, 2024.
- "Challenges in the Differential Classification of Individual Diagnoses from Co-Occurring Autism and ADHD Using Survey Data," PMC12008996; National Geographic, "Scientists are starting to understand how autism and ADHD can overlap," 2025.
- "Large-scale analysis reveals racial disparities in the prevalence of ADHD and conduct disorders," *Scientific Reports*, 2024 (PMC11502815).
- "Contributors to Underdiagnosis of ADHD among Asian Americans: A Narrative Review," PMC11912696.
- Frontiers in Psychiatry, "ADHD as a circadian rhythm disorder: evidence and implications for chronotherapy," 2025; "Associations of sleep disturbance with ADHD: implications for treatment," PMC4340974.
- "Menstrual Cycle-Related Hormonal Fluctuations in ADHD: Effect on Cognitive Functioning — A Narrative Review," PMC12786913; ADDitude Magazine, "Study: Perimenopausal Symptoms Are More Severe, Begin Earlier in Women with ADHD."
- **[v2] "Camouflaging in ADHD: the need for construct validation before clinical adoption," *British Journal of Psychiatry* (Cambridge Core), 2026.**
- **[v2] Frontiers in Psychiatry, 2025, "Diagnosis acceptance, masking, and perceived benefits and challenges in adults with ADHD and ASD: associations with quality of life."**
- **[v2] Camouflaging Autistic Traits Questionnaire (CAT-Q), as adapted in ADHD-masking research; popular/clinical-summary sources on ADHD masking, burnout, and late diagnosis in women (used for descriptive framing only, not as validated clinical criteria).**

---

*Note: This document is a project brief/instruction set for building a clinician-support tool, not a finished clinical instrument or treatment protocol. Any version intended for real patient use should be reviewed and validated by a licensed clinician and, where applicable, an institutional ethics/IRB process before deployment. Nothing in this tool should be construed as a specific prescription, dosing instruction, or substitute for individualized clinical (and, for minors, parental) judgment.*
