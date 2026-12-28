'use strict';
// The practice cases. Every person, place and circumstance here is invented.
// The concentrations are chosen by hand so that they fall in a known place in
// the reference distribution of Launiainen & Ojanpera 2014 (see data.js), and
// the reasoning in each answer points at the source it comes from.
//
// Matrices: fb = femoral venous blood, hb = heart (central) blood,
// liver = liver tissue (mg/kg), ur = urine, vh = vitreous humour,
// am = ante-mortem sample taken in hospital.

const CASES = [
  // ---------------------------------------------------------------- 1
  {
    id: 1,
    drugs: ['Amlodipine'],
    title: { nl: 'Eenzijdig ongeval', en: 'Single-vehicle crash' },
    history: {
      nl: 'Een man van 58 rijdt op een droge dag, midden op de dag, rechtdoor een boom in. Er zijn geen remsporen. Hij was bekend met hoge bloeddruk en gebruikte daar al drie jaar een tablet per dag voor. De verzekeraar vraagt of hij achter het stuur onder invloed was van zijn medicatie.',
      en: 'A 58-year-old man drives straight into a tree on a dry day, in the middle of the day. There are no skid marks. He was known to have high blood pressure and had taken one tablet a day for it for three years. The insurer asks whether he was impaired by his medication at the wheel.',
    },
    autopsy: {
      nl: 'Dodelijk thoraxletsel. Geen aanwijzingen voor een hartinfarct of beroerte. Lichaam twee dagen gekoeld bewaard voor de sectie.',
      en: 'Fatal chest injury. No signs of a heart attack or stroke. The body was kept refrigerated for two days before the autopsy.',
    },
    pmi: { nl: '2 dagen', en: '2 days' },
    findings: [
      { analyte: 'Amlodipine', matrix: 'fb', value: 0.08, unit: 'mg/L' },
      { analyte: 'Ethanol', matrix: 'fb', value: 0, unit: 'g/L', below: true },
      { analyte: 'Ethanol', matrix: 'vh', value: 0, unit: 'g/L', below: true },
    ],
    steps: [
      { kind: 'band', analyte: 'Amlodipine', value: 0.08 },
      {
        kind: 'mc',
        q: {
          nl: 'De klinische therapeutische plasmaspiegel van amlodipine is 0,003-0,015 mg/L. Hoe verhoudt 0,08 mg/L zich daartoe?',
          en: 'The clinical therapeutic plasma range for amlodipine is 0.003-0.015 mg/L. How does 0.08 mg/L compare with that?',
        },
        options: [
          { nl: 'Ruim vijf keer boven de bovengrens, dus een duidelijke intoxicatie', en: 'More than five times the upper limit, so a clear intoxication' },
          { nl: 'Ruim vijf keer boven de bovengrens, maar dat zegt na de dood weinig', en: 'More than five times the upper limit, but that means little after death' },
          { nl: 'Binnen de therapeutische spiegel', en: 'Within the therapeutic range' },
          { nl: 'Onder de therapeutische spiegel', en: 'Below the therapeutic range' },
        ],
        answer: 1,
        why: {
          nl: 'Beide eerste antwoorden rekenen goed, maar alleen het tweede is bruikbaar. Van de 313 amlodipinegevallen in de Finse reeks is de mediaan in femoraal bloed 0,07 mg/L, terwijl die reeks maar weinig vergiftigingen bevat (3%). 0,08 mg/L is dus ongeveer de gewone postmortale waarde. Launiainen en Ojanpera gebruiken juist dit voorbeeld om te laten zien dat toetsen aan klinische plasmawaarden een normale postmortale spiegel als intoxicatie laat lijken.',
          en: 'Both of the first two answers do the arithmetic correctly, but only the second is usable. Across the 313 amlodipine cases in the Finnish series the median in femoral blood is 0.07 mg/L, and that series contains few poisonings (3%). So 0.08 mg/L is about the ordinary post-mortem value. Launiainen and Ojanpera use this very example to show that testing against clinical plasma values makes a normal post-mortem concentration look like an intoxication.',
        },
      },
      {
        kind: 'mc',
        q: { nl: 'Wat antwoord je de verzekeraar?', en: 'What do you tell the insurer?' },
        options: [
          { nl: 'De spiegel toont een intoxicatie die het ongeval verklaart', en: 'The concentration shows an intoxication that explains the crash' },
          { nl: 'De spiegel geeft geen grond om beinvloeding aan te nemen', en: 'The concentration gives no grounds to assume impairment' },
          { nl: 'De spiegel bewijst dat hij zijn medicatie niet innam', en: 'The concentration proves he was not taking his medication' },
        ],
        answer: 1,
        why: {
          nl: 'Er is geen reden om op grond van deze spiegel alleen beinvloeding aan te nemen. Dat sluit niet uit dat er iets anders speelde (bijvoorbeeld een ritmestoornis of in slaap vallen); het betekent alleen dat de toxicologie daar niets over zegt.',
          en: 'There is no reason to assume impairment from this concentration alone. That does not rule out something else (an arrhythmia, or falling asleep); it only means the toxicology says nothing about it.',
        },
      },
    ],
    lesson: {
      nl: 'Een klinische therapeutische plasmaspiegel is geen postmortale referentie. Zoek eerst op wat de gewone spiegel in femoraal bloed na de dood is.',
      en: 'A clinical therapeutic plasma range is not a post-mortem reference. First look up what the ordinary concentration in femoral blood after death is.',
    },
    sources: ['launiainen2014'],
  },

  // ---------------------------------------------------------------- 2
  {
    id: 2,
    drugs: ['Amitriptyline'],
    title: { nl: 'Lege doordrukstrips', en: 'Empty blister packs' },
    history: {
      nl: 'Een vrouw van 44 wordt thuis dood aangetroffen. Naast het bed liggen lege doordrukstrips van amitriptyline. Zij werd behandeld voor een depressie. De laatste keer dat zij levend is gezien is ongeveer een etmaal eerder.',
      en: 'A 44-year-old woman is found dead at home. Empty amitriptyline blister packs lie next to the bed. She was being treated for depression. She was last seen alive about a day earlier.',
    },
    autopsy: {
      nl: 'Geen letsel, geen ziekte die de dood verklaart. Het laboratorium heeft zowel femoraal bloed als hartbloed en lever gekregen.',
      en: 'No injury, no disease that explains the death. The laboratory received femoral blood, heart blood and liver.',
    },
    pmi: { nl: '2 dagen', en: '2 days' },
    findings: [
      { analyte: 'Amitriptyline', matrix: 'fb', value: 9.5, unit: 'mg/L' },
      { analyte: 'Amitriptyline', matrix: 'hb', value: 28, unit: 'mg/L' },
      { analyte: 'Amitriptyline', matrix: 'liver', value: 210, unit: 'mg/kg' },
      { analyte: 'Nortriptyline', matrix: 'fb', value: 4.2, unit: 'mg/L', note: { nl: 'actieve metaboliet', en: 'active metabolite' } },
    ],
    steps: [
      { kind: 'band', analyte: 'Amitriptyline', value: 9.5 },
      {
        kind: 'ratio',
        label: { nl: 'hart/femoraal (C/P)', en: 'heart/femoral (C/P)' },
        num: 28, den: 9.5, answer: 2.95, tol: 0.2,
        q: {
          nl: 'Reken de verhouding hartbloed/femoraal bloed (C/P) uit voor amitriptyline.',
          en: 'Work out the heart blood / femoral blood (C/P) ratio for amitriptyline.',
        },
        follow: {
          q: { nl: 'Wat betekent die uitkomst?', en: 'What does that result mean?' },
          options: [
            { nl: 'Het hartbloed is het betrouwbaarste monster', en: 'The heart blood is the most reliable sample' },
            { nl: 'De stof is na de dood herverdeeld; femoraal bloed is het monster om op af te gaan', en: 'The drug has redistributed after death; femoral blood is the sample to go on' },
            { nl: 'Er is geen herverdeling opgetreden', en: 'No redistribution has taken place' },
          ],
          answer: 1,
          why: {
            nl: 'Een C/P duidelijk boven 1 wijst op postmortale herverdeling naar het centrale bloed toe. Daarom is al sinds de jaren negentig de regel dat femoraal bloed de basis is voor kwantitatieve uitspraken. Had je het hartbloed gebruikt, dan had je de spiegel bijna drie keer zo hoog gerapporteerd.',
            en: 'A C/P clearly above 1 points to post-mortem redistribution towards the central blood. That is why femoral blood has been the basis for quantitative statements since the 1990s. Had you used the heart blood you would have reported a concentration nearly three times as high.',
          },
        },
      },
      {
        kind: 'ratio',
        label: { nl: 'lever/femoraal (L/P)', en: 'liver/femoral (L/P)' },
        num: 210, den: 9.5, answer: 22.1, tol: 1.5,
        q: {
          nl: 'Reken ook de verhouding lever/femoraal bloed (L/P) uit.',
          en: 'Also work out the liver / femoral blood (L/P) ratio.',
        },
        follow: {
          q: { nl: 'Wat zegt deze L/P volgens de indeling van McIntyre?', en: "What does this L/P say under McIntyre's bands?" },
          options: [
            { nl: 'Onder 5: nauwelijks of geen herverdeling', en: 'Below 5: little or no redistribution' },
            { nl: 'Tussen 5 en 20: onduidelijk', en: 'Between 5 and 20: unclear' },
            { nl: 'Boven 20-30: aanleg voor forse herverdeling', en: 'Above 20-30: prone to marked redistribution' },
          ],
          answer: 2,
          why: {
            nl: 'McIntyre (2014) vond in de literatuur dat stoffen met een L/P onder 5 nauwelijks herverdelen en stoffen met een L/P boven 20-30 juist fors. Tricyclische antidepressiva vallen duidelijk in die laatste groep. L/P en C/P wijzen hier dezelfde kant op.',
            en: 'McIntyre (2014) found in the literature that drugs with an L/P below 5 barely redistribute, while those above 20-30 do so markedly. Tricyclic antidepressants fall clearly in that second group. Here L/P and C/P point the same way.',
          },
        },
      },
      {
        kind: 'mc',
        q: { nl: 'Welke conclusie past bij het geheel?', en: 'Which conclusion fits the case as a whole?' },
        options: [
          { nl: 'Gewone therapeutische inname', en: 'Ordinary therapeutic use' },
          { nl: 'Een spiegel in het gebied van dodelijke amitriptylinevergiftigingen, passend bij de situatie ter plaatse', en: 'A concentration in the range of fatal amitriptyline poisonings, fitting the scene findings' },
          { nl: 'Alleen de lege strips bewijzen de vergiftiging; de spiegel voegt niets toe', en: 'Only the empty packs prove the poisoning; the concentration adds nothing' },
        ],
        answer: 1,
        why: {
          nl: 'In femoraal bloed ligt 9,5 mg/L boven de 97,5e percentiel (8,8 mg/L) van alle amitriptylinegevallen. Bij amitriptyline was in 27% van de gevallen een dodelijke vergiftiging met deze stof de hoofdbevinding, dus de bovenkant van die verdeling bestaat voor een flink deel uit vergiftigingen. Spiegel, metaboliet en situatie ter plaatse wijzen samen een kant op; geen van drieen doet dat alleen.',
          en: 'In femoral blood, 9.5 mg/L is above the 97.5th percentile (8.8 mg/L) of all amitriptyline cases. For amitriptyline, 27% of cases had a fatal poisoning with this drug as the main finding, so the top of that distribution consists largely of poisonings. Concentration, metabolite and scene point the same way together; none of the three does so on its own.',
        },
      },
    ],
    lesson: {
      nl: 'Vraag bij een basische stof met een hoog verdelingsvolume altijd om femoraal bloed, en reken C/P en zo mogelijk L/P uit voordat je een spiegel interpreteert.',
      en: 'For a basic drug with a high volume of distribution, always ask for femoral blood, and work out C/P and if possible L/P before interpreting a concentration.',
    },
    sources: ['launiainen2014', 'mcintyre2014', 'abdelaal2024'],
  },

  // ---------------------------------------------------------------- 3
  {
    id: 3,
    drugs: ['Citalopram'],
    title: { nl: 'Dood in bed', en: 'Found dead in bed' },
    history: {
      nl: 'Een man van 71 wordt \'s ochtends dood in bed gevonden. Hij was bekend met coronairlijden en had twee jaar eerder een infarct doorgemaakt. Hij gebruikte citalopram 20 mg per dag. De familie vraagt zich af of de antidepressiva hem fataal zijn geworden.',
      en: 'A 71-year-old man is found dead in bed in the morning. He was known to have coronary artery disease and had had a heart attack two years earlier. He took citalopram 20 mg a day. The family wonders whether the antidepressant killed him.',
    },
    autopsy: {
      nl: 'Ernstige vernauwing van twee kransslagaders en een oud litteken in de hartspier. Geen letsel.',
      en: 'Severe narrowing of two coronary arteries and an old scar in the heart muscle. No injury.',
    },
    pmi: { nl: '3 dagen', en: '3 days' },
    findings: [
      { analyte: 'Citalopram', matrix: 'fb', value: 0.45, unit: 'mg/L' },
    ],
    steps: [
      { kind: 'band', analyte: 'Citalopram', value: 0.45 },
      {
        kind: 'mc',
        q: {
          nl: 'De therapeutische plasmaspiegel is 0,05-0,11 mg/L. Waarom is 0,45 mg/L in femoraal bloed toch geen alarmsignaal?',
          en: 'The therapeutic plasma range is 0.05-0.11 mg/L. Why is 0.45 mg/L in femoral blood still not alarming?',
        },
        options: [
          { nl: 'Omdat de meetonzekerheid zo groot is', en: 'Because the measurement uncertainty is so large' },
          { nl: 'Omdat de mediane postmortale spiegel van citalopram zelf al 0,40 mg/L is, ongeveer 3,6 keer de bovengrens van de klinische spiegel', en: 'Because the median post-mortem concentration of citalopram is itself 0.40 mg/L, about 3.6 times the top of the clinical range' },
          { nl: 'Omdat citalopram niet dodelijk kan zijn', en: 'Because citalopram cannot be fatal' },
        ],
        answer: 1,
        why: {
          nl: 'Voor citalopram geven Launiainen en Ojanpera een verhouding postmortaal bloed / therapeutisch plasma van 3,6. De mediaan van 3542 gevallen is 0,40 mg/L en de 90e percentiel 1,4 mg/L. 0,45 mg/L zit dus vlak bij de mediaan. Bij citalopram was in 4% van de gevallen een dodelijke vergiftiging met deze stof de hoofdbevinding.',
          en: 'For citalopram, Launiainen and Ojanpera give a post-mortem blood / therapeutic plasma relationship of 3.6. The median of 3,542 cases is 0.40 mg/L and the 90th percentile 1.4 mg/L. So 0.45 mg/L sits close to the median. For citalopram, 4% of cases had a fatal poisoning with this drug as the main finding.',
        },
      },
      {
        kind: 'mc',
        q: { nl: 'Hoe formuleer je de conclusie?', en: 'How do you word the conclusion?' },
        options: [
          { nl: 'De citalopramspiegel verklaart het overlijden', en: 'The citalopram concentration explains the death' },
          { nl: 'De citalopramspiegel past bij gebruik volgens voorschrift en geeft geen steun aan een vergiftiging; het hart verklaart het overlijden', en: 'The citalopram concentration fits use as prescribed and gives no support for a poisoning; the heart explains the death' },
          { nl: 'Zonder hartbloed kun je niets zeggen', en: 'Without heart blood you can say nothing' },
        ],
        answer: 1,
        why: {
          nl: 'De toxicoloog zegt wat de spiegel wel en niet draagt. Hier draagt hij geen vergiftiging, en de patholoog heeft een afdoende doodsoorzaak gevonden.',
          en: 'The toxicologist says what the concentration does and does not support. Here it does not support a poisoning, and the pathologist has found a sufficient cause of death.',
        },
      },
    ],
    lesson: {
      nl: 'Bij veel basische geneesmiddelen ligt de gewone postmortale spiegel al boven de klinische therapeutische spiegel. Zoek de verhouding op voordat je "verhoogd" opschrijft.',
      en: 'For many basic drugs the ordinary post-mortem concentration already sits above the clinical therapeutic range. Look up the relationship before you write down "raised".',
    },
    sources: ['launiainen2014'],
  },

  // ---------------------------------------------------------------- 4
  {
    id: 4,
    drugs: [],
    title: { nl: 'Uit het water', en: 'Recovered from water' },
    history: {
      nl: 'Een man van 36 wordt na ongeveer zes dagen uit een stadsgracht gehaald. Hij werd voor het laatst gezien toen hij \'s avonds een cafe verliet. De politie wil weten of hij gedronken had.',
      en: 'A 36-year-old man is recovered from a city canal after about six days. He was last seen leaving a bar in the evening. The police want to know whether he had been drinking.',
    },
    autopsy: {
      nl: 'Verschijnselen van verdrinking, met duidelijke rotting. Femoraal bloed, glasvocht en urine zijn afgenomen.',
      en: 'Signs of drowning, with clear putrefaction. Femoral blood, vitreous humour and urine were taken.',
    },
    pmi: { nl: 'ongeveer 6 dagen in het water', en: 'about 6 days in the water' },
    findings: [
      { analyte: 'Ethanol', matrix: 'fb', value: 0.9, unit: 'g/L' },
      { analyte: 'Ethanol', matrix: 'vh', value: 0.2, unit: 'g/L' },
      { analyte: '1-propanol', matrix: 'fb', value: 0.05, unit: 'g/L', note: { nl: 'rottingsalcohol', en: 'putrefactive alcohol' } },
      { analyte: '1-butanol', matrix: 'fb', value: 0.02, unit: 'g/L', note: { nl: 'rottingsalcohol', en: 'putrefactive alcohol' } },
      { analyte: 'Ethylsulfaat (EtS)', matrix: 'fb', value: 0, unit: 'mg/L', below: true, note: { nl: 'metaboliet van gedronken alcohol', en: 'metabolite of ingested alcohol' } },
    ],
    steps: [
      {
        kind: 'mc',
        q: {
          nl: 'Normaal gesproken ligt de alcoholspiegel in glasvocht hoger dan in bloed. Hier is hij veel lager. Wat zegt dat?',
          en: 'Normally the alcohol concentration in vitreous humour is higher than in blood. Here it is much lower. What does that say?',
        },
        options: [
          { nl: 'Hij was aan het opnemen op het moment van overlijden', en: 'He was in the absorption phase at the time of death' },
          { nl: 'Het past bij alcohol die na de dood in het bloed is gevormd', en: 'It fits alcohol formed in the blood after death' },
          { nl: 'Het glasvocht is verkeerd afgenomen', en: 'The vitreous humour was sampled wrongly' },
        ],
        answer: 1,
        why: {
          nl: 'In een reeks van 295 alcoholpositieve gevallen lag de spiegel in glasvocht in 71% hoger dan in bloed, gemiddeld ongeveer 16% hoger (Honey e.a. 2005). Glasvocht is relatief beschermd tegen microbiele vorming, dus bloed hoog en glasvocht laag wijst eerder op vorming na de dood dan op drinken. Antwoord 1 geeft juist het omgekeerde beeld: in de opnamefase loopt het bloed voor op het glasvocht, maar dan verwacht je geen rottingsalcoholen.',
          en: 'In a series of 295 alcohol-positive cases the vitreous concentration was higher than blood in 71%, on average about 16% higher (Honey et al. 2005). Vitreous humour is relatively protected from microbial formation, so high blood with low vitreous points to formation after death rather than to drinking. Answer 1 is the opposite picture: in the absorption phase blood runs ahead of vitreous, but then you would not expect putrefactive alcohols.',
        },
      },
      {
        kind: 'mc',
        q: {
          nl: 'Wat voegen de gevonden 1-propanol en 1-butanol en het ontbreken van ethylsulfaat toe?',
          en: 'What do the 1-propanol and 1-butanol found, and the absent ethyl sulfate, add?',
        },
        options: [
          { nl: 'Niets; het zijn toevallige verontreinigingen', en: 'Nothing; they are chance contaminants' },
          { nl: 'Samen maken zij vorming na de dood veel waarschijnlijker', en: 'Together they make formation after death much more likely' },
          { nl: 'Zij bewijzen dat hij sterkedrank had gedronken', en: 'They prove he had drunk spirits' },
        ],
        answer: 1,
        why: {
          nl: 'Rottingsalcoholen ontstaan bij hetzelfde microbiele proces als ethanol. Ethylsulfaat ontstaat alleen uit alcohol die het lichaam bij leven heeft verwerkt. Oshaug e.a. (2022) vonden rottingsalcoholen in 24,4% van hun gevallen, en in de ethanolpositieve gevallen was ethylsulfaat negatief in 15,3% van het bloed. Let wel: in die groep lag de bloedspiegel in 4,2% toch op 1,0 g/kg of hoger, dus geen van beide markers beslist alleen.',
          en: 'Putrefactive alcohols arise from the same microbial process as ethanol. Ethyl sulfate only arises from alcohol the body processed while alive. Oshaug et al. (2022) found putrefactive alcohols in 24.4% of their cases, and among ethanol-positive cases ethyl sulfate was negative in 15.3% of blood samples. Note though: within that group the blood concentration was still 1.0 g/kg or higher in 4.2%, so neither marker settles it alone.',
        },
      },
      {
        kind: 'mc',
        q: { nl: 'Wat rapporteer je over het drinken?', en: 'What do you report about the drinking?' },
        options: [
          { nl: 'Een bloedalcoholgehalte van 0,9 g/L ten tijde van overlijden', en: 'A blood alcohol concentration of 0.9 g/L at the time of death' },
          { nl: 'Dat de gevonden alcohol grotendeels na de dood gevormd kan zijn en dat je het gehalte bij overlijden niet kunt vaststellen', en: 'That the alcohol found may largely have formed after death and that you cannot establish the concentration at the time of death' },
          { nl: 'Dat hij zeker nuchter was', en: 'That he was certainly sober' },
        ],
        answer: 1,
        why: {
          nl: 'Je kunt niet uitsluiten dat hij gedronken heeft, en je kunt het ook niet aantonen. Lichamen uit het water zijn hiervoor het lastigst: verdunning, rotting en een grotere kans op microbiele vorming komen samen (Kugelberg en Jones, 2007).',
          en: 'You cannot rule out that he had been drinking, and you cannot show it either. Bodies recovered from water are the hardest case: dilution, decomposition and a raised chance of microbial synthesis come together (Kugelberg and Jones, 2007).',
        },
      },
    ],
    lesson: {
      nl: 'Vraag bij alcohol na de dood altijd om een tweede matrix (glasvocht) en om markers: rottingsalcoholen en ethylsulfaat.',
      en: 'For alcohol after death, always ask for a second matrix (vitreous humour) and for markers: putrefactive alcohols and ethyl sulfate.',
    },
    sources: ['honey2005', 'oshaug2022', 'kugelberg2007'],
  },

  // ---------------------------------------------------------------- 5
  {
    id: 5,
    drugs: ['Morphine', 'Codeine'],
    title: { nl: 'Spuitgerei naast het bed', en: 'Injecting equipment by the bed' },
    history: {
      nl: 'Een man van 29 wordt dood aangetroffen in een kamer waar spuitgerei ligt. Hij gebruikte al jaren heroine en stond bekend bij de verslavingszorg. Hij was drie weken eerder uit detentie gekomen.',
      en: 'A 29-year-old man is found dead in a room with injecting equipment. He had used heroin for years and was known to addiction services. He had come out of detention three weeks earlier.',
    },
    autopsy: {
      nl: 'Zware longstuwing en oedeem, verse en oude injectieplaatsen. Geen letsel.',
      en: 'Heavy lung congestion and oedema, fresh and old injection sites. No injury.',
    },
    pmi: { nl: '1 dag', en: '1 day' },
    findings: [
      { analyte: 'Morphine', matrix: 'fb', value: 0.42, unit: 'mg/L', note: { nl: 'totaal (vrij + geconjugeerd)', en: 'total (free + conjugated)' } },
      { analyte: '6-monoacetylmorfine (6-MAM)', matrix: 'fb', value: 0.011, unit: 'mg/L' },
      { analyte: '6-monoacetylmorfine (6-MAM)', matrix: 'ur', value: 0, unit: '', positive: true },
      { analyte: 'Codeine', matrix: 'fb', value: 0.03, unit: 'mg/L' },
    ],
    steps: [
      { kind: 'band', analyte: 'Morphine', value: 0.42 },
      {
        kind: 'mc',
        q: { nl: 'Wat voegt 6-MAM toe dat morfine alleen niet geeft?', en: 'What does 6-MAM add that morphine alone does not?' },
        options: [
          { nl: 'Het toont aan dat het om heroine ging en dat de inname kort voor het overlijden lag', en: 'It shows that this was heroin and that the dose was taken shortly before death' },
          { nl: 'Het toont aan hoeveel heroine hij heeft gebruikt', en: 'It shows how much heroin he used' },
          { nl: 'Het toont aan dat hij morfine op recept kreeg', en: 'It shows he was prescribed morphine' },
        ],
        answer: 0,
        why: {
          nl: '6-MAM ontstaat alleen uit heroine en verdwijnt heel snel uit bloed. Aantonen ervan in bloed betekent dus heroine en een kort interval tussen inname en overlijden. De hoeveelheid volgt er niet uit. De codeine past bij codeine als bijmenging in illegale heroine.',
          en: '6-MAM arises only from heroin and disappears from blood very quickly. Finding it in blood therefore means heroin and a short interval between dose and death. The amount does not follow from it. The codeine fits codeine as a companion substance in illicit heroin.',
        },
      },
      {
        kind: 'mc',
        q: {
          nl: 'De morfinespiegel ligt tussen de 90e en 95e percentiel van alle morfinegevallen. Kun je daarmee een overdosis vaststellen?',
          en: 'The morphine concentration lies between the 90th and 95th percentiles of all morphine cases. Can you establish an overdose from that?',
        },
        options: [
          { nl: 'Ja, boven de 90e percentiel is het een overdosis', en: 'Yes, above the 90th percentile it is an overdose' },
          { nl: 'Nee, bij tolerantie zegt de spiegel alleen weinig; de omstandigheden en het sectiebeeld moeten mee', en: 'No, with tolerance the concentration alone says little; the circumstances and autopsy findings must come in' },
          { nl: 'Nee, want morfine herverdeelt te sterk om te meten', en: 'No, because morphine redistributes too much to measure' },
        ],
        answer: 1,
        why: {
          nl: 'Launiainen en Ojanpera schrijven dat de postmortale spiegel bij sterke opioiden met misbruikpotentieel maar een beperkte rol speelt bij het vaststellen van de doodsoorzaak, juist door tolerantie. Bij morfine was in 4% van hun gevallen een dodelijke vergiftiging met morfine de hoofdbevinding. Wel is hier relevant dat tolerantie daalt na een periode zonder gebruik, zoals detentie: dat is een omstandigheid, geen meetwaarde.',
          en: 'Launiainen and Ojanpera write that for strong opioids of abuse the post-mortem concentration plays only a limited role in assessing cause of death, precisely because of tolerance. For morphine, 4% of their cases had a fatal morphine poisoning as the main finding. What is relevant here is that tolerance falls after a period without use, such as detention: that is a circumstance, not a measurement.',
        },
      },
    ],
    lesson: {
      nl: 'Bij opioiden bepaalt tolerantie wat een spiegel betekent. Meld de spiegel, de metabolieten en de omstandigheden, en zeg erbij wat de spiegel niet kan dragen.',
      en: 'For opioids, tolerance decides what a concentration means. Report the concentration, the metabolites and the circumstances, and say what the concentration cannot support.',
    },
    sources: ['launiainen2014', 'drummer2017'],
  },

  // ---------------------------------------------------------------- 6
  {
    id: 6,
    drugs: ['Oxycodone', 'Pregabalin', 'Diazepam', 'Desmethyldiazepam'],
    title: { nl: 'Alles binnen de spiegel', en: 'Everything within range' },
    history: {
      nl: 'Een vrouw van 52 wordt thuis dood aangetroffen. Zij had chronische rugpijn en kreeg oxycodon en pregabaline voorgeschreven; diazepam kreeg zij van een huisgenoot. Op tafel staat een halflege fles wijn.',
      en: 'A 52-year-old woman is found dead at home. She had chronic back pain and was prescribed oxycodone and pregabalin; the diazepam came from a housemate. A half-empty bottle of wine stands on the table.',
    },
    autopsy: {
      nl: 'Longoedeem, geen letsel, geen ziekte die de dood verklaart. Er zijn geen aanwijzingen voor een grote inname: er zijn geen lege verpakkingen en de maag bevat geen resten tabletten.',
      en: 'Pulmonary oedema, no injury, no disease that explains the death. There is no sign of a large ingestion: no empty packaging, and the stomach contains no tablet residue.',
    },
    pmi: { nl: '2 dagen', en: '2 days' },
    findings: [
      { analyte: 'Oxycodone', matrix: 'fb', value: 0.09, unit: 'mg/L' },
      { analyte: 'Pregabalin', matrix: 'fb', value: 4.5, unit: 'mg/L' },
      { analyte: 'Diazepam', matrix: 'fb', value: 0.35, unit: 'mg/L' },
      { analyte: 'Desmethyldiazepam', matrix: 'fb', value: 0.5, unit: 'mg/L', note: { nl: 'metaboliet van diazepam', en: 'metabolite of diazepam' } },
      { analyte: 'Ethanol', matrix: 'fb', value: 1.4, unit: 'g/L' },
      { analyte: 'Ethanol', matrix: 'vh', value: 1.6, unit: 'g/L' },
    ],
    steps: [
      { kind: 'band', analyte: 'Oxycodone', value: 0.09 },
      { kind: 'band', analyte: 'Pregabalin', value: 4.5 },
      { kind: 'band', analyte: 'Diazepam', value: 0.35 },
      {
        kind: 'mc',
        q: {
          nl: 'Geen van de afzonderlijke spiegels ligt in het gebied van dodelijke vergiftigingen met die ene stof. Wat is dan de bevinding?',
          en: 'None of the individual concentrations lies in the range of fatal poisonings with that one drug. So what is the finding?',
        },
        options: [
          { nl: 'Er is toxicologisch niets aan de hand', en: 'There is nothing of note toxicologically' },
          { nl: 'Vier middelen die alle vier de ademhaling en het bewustzijn dempen, samen aanwezig', en: 'Four agents that all depress breathing and consciousness, present together' },
          { nl: 'Een van de spiegels moet verkeerd gemeten zijn', en: 'One of the concentrations must have been measured wrongly' },
        ],
        answer: 1,
        why: {
          nl: 'Een opioid, een gabapentinoide, een benzodiazepine en alcohol dempen alle vier het centrale zenuwstelsel. De bevinding is de combinatie, niet een afzonderlijke spiegel. Bij pregabaline was in 12% van de Finse gevallen een dodelijke vergiftiging met deze stof de hoofdbevinding, vaak naast opioiden.',
          en: 'An opioid, a gabapentinoid, a benzodiazepine and alcohol all depress the central nervous system. The finding is the combination, not any single concentration. For pregabalin, 12% of the Finnish cases had a fatal poisoning with this drug as the main finding, often alongside opioids.',
        },
      },
      {
        kind: 'mc',
        q: {
          nl: 'Het glasvocht bevat 1,6 g/L alcohol tegen 1,4 g/L in bloed. Wat zegt dat hier?',
          en: 'The vitreous contains 1.6 g/L alcohol against 1.4 g/L in blood. What does that say here?',
        },
        options: [
          { nl: 'Dat de alcohol na de dood gevormd is', en: 'That the alcohol formed after death' },
          { nl: 'Dat dit past bij gedronken alcohol, in de fase na de opname', en: 'That this fits ingested alcohol, in the phase after absorption' },
          { nl: 'Dat het glasvocht vervuild is', en: 'That the vitreous is contaminated' },
        ],
        answer: 1,
        why: {
          nl: 'Een glasvocht dat iets boven het bloed ligt is juist het gewone beeld bij gedronken alcohol: in 71% van de alcoholpositieve gevallen lag glasvocht hoger, gemiddeld ongeveer 16% (Honey e.a. 2005). Vergelijk dit met casus 4, waar glasvocht ver onder het bloed lag.',
          en: 'Vitreous slightly above blood is the ordinary picture for ingested alcohol: in 71% of alcohol-positive cases vitreous was higher, on average by about 16% (Honey et al. 2005). Compare this with case 4, where vitreous was far below blood.',
        },
      },
    ],
    lesson: {
      nl: 'Toets niet alleen stof voor stof. Een combinatie van dempende middelen is zelf de bevinding, ook als elke spiegel afzonderlijk gewoon lijkt.',
      en: 'Do not test only drug by drug. A combination of depressant agents is itself the finding, even when each concentration on its own looks ordinary.',
    },
    sources: ['launiainen2014', 'honey2005'],
  },

  // ---------------------------------------------------------------- 7
  {
    id: 7,
    drugs: ['Paracetamol'],
    title: { nl: 'Vier dagen later', en: 'Four days later' },
    history: {
      nl: 'Een persoon van 23 meldt zich op de spoedeisende hulp en vertelt ongeveer 30 uur eerder een onbekend aantal paracetamoltabletten te hebben ingenomen. Ondanks behandeling overlijdt deze persoon op dag vier aan leverfalen. De behandelaars vragen of de toxicologie de inname kan onderbouwen.',
      en: 'A 23-year-old presents at the emergency department and says they took an unknown number of paracetamol tablets about 30 hours earlier. Despite treatment they die on day four of liver failure. The clinicians ask whether toxicology can support the ingestion.',
    },
    autopsy: {
      nl: 'Uitgebreide levercelversterf. Het ziekenhuis heeft het plasmamonster van de opname bewaard.',
      en: 'Extensive liver cell death. The hospital kept the admission plasma sample.',
    },
    pmi: { nl: '1 dag na overlijden, 5 dagen na de inname', en: '1 day after death, 5 days after the ingestion' },
    findings: [
      { analyte: 'Paracetamol', matrix: 'am', value: 42, unit: 'mg/L', note: { nl: 'plasma bij opname, 30 uur na inname', en: 'plasma on admission, 30 h after ingestion' } },
      { analyte: 'ALAT', matrix: 'am', value: 4100, unit: 'U/L', note: { nl: 'bij opname', en: 'on admission' } },
      { analyte: 'Paracetamol', matrix: 'fb', value: 5, unit: 'mg/L', below: true, note: { nl: 'onder de bepaalbaarheidsgrens', en: 'below the limit of quantification' } },
    ],
    steps: [
      {
        kind: 'calc',
        q: {
          nl: 'Neem voor deze opgave aan dat paracetamol een halfwaardetijd van 4 uur heeft (gegeven van de casus). Reken de spiegel van 42 mg/L, 30 uur na inname, terug naar het moment van inname. Antwoord in mg/L.',
          en: 'For this exercise, take paracetamol to have a half-life of 4 hours (given by the case). Back-calculate the 42 mg/L measured 30 h after ingestion to the moment of ingestion. Answer in mg/L.',
        },
        answer: 7603, tol: 400, unit: 'mg/L',
        hint: { nl: 'C0 = Ct x 2^(t / t1/2)', en: 'C0 = Ct x 2^(t / t-half)' },
        why: {
          nl: '42 x 2^(30/4) = 42 x 181 = ongeveer 7600 mg/L. Dat is een onmogelijke spiegel: er is geen mens met 7,6 gram paracetamol per liter bloed.',
          en: '42 x 2^(30/4) = 42 x 181 = about 7,600 mg/L. That is an impossible concentration: nobody has 7.6 grams of paracetamol per litre of blood.',
        },
      },
      {
        kind: 'mc',
        q: { nl: 'Waarom loopt die terugrekening zo mis?', en: 'Why does that back-calculation go so wrong?' },
        options: [
          { nl: 'Er is een rekenfout gemaakt', en: 'An arithmetic mistake was made' },
          { nl: 'De aannames kloppen niet: bij een overdosis is de afbraak verzadigd en bij leverschade loopt de halfwaardetijd juist op, en het opgegeven tijdstip is onzeker', en: 'The assumptions do not hold: in overdose the metabolism is saturated and in liver injury the half-life lengthens, and the stated time is uncertain' },
          { nl: 'Paracetamol volgt geen eerste-orde kinetiek bij therapeutisch gebruik', en: 'Paracetamol does not follow first-order kinetics at therapeutic doses' },
        ],
        answer: 1,
        why: {
          nl: 'Een vaste halfwaardetijd geldt voor eerste-orde eliminatie bij een intacte lever. Bij een overdosis en bij levercelversterf gaat dat niet op, en het tijdstip van inname berust alleen op wat de patient zelf zei. Terugrekenen over vele halfwaardetijden vergroot elke fout exponentieel.',
          en: 'A fixed half-life holds for first-order elimination with an intact liver. In overdose and with liver cell death that does not hold, and the time of ingestion rests only on what the patient said. Back-calculating over many half-lives magnifies every error exponentially.',
        },
      },
      {
        kind: 'mc',
        q: {
          nl: 'In het postmortale femorale bloed is paracetamol niet meer aantoonbaar. Sluit dat paracetamol als doodsoorzaak uit?',
          en: 'Paracetamol is no longer detectable in the post-mortem femoral blood. Does that rule out paracetamol as the cause of death?',
        },
        options: [
          { nl: 'Ja, zonder stof geen vergiftiging', en: 'Yes, no substance means no poisoning' },
          { nl: 'Nee, de schade is het bewijs; de stof is in vijf dagen uitgescheiden en het monster van de opname draagt de inname', en: 'No, the damage is the evidence; the drug was cleared over five days, and the admission sample carries the ingestion' },
          { nl: 'Nee, maar alleen als je ook hartbloed meet', en: 'No, but only if you also measure heart blood' },
        ],
        answer: 1,
        why: {
          nl: 'Hierom is het bewaarde ziekenhuismonster goud waard. De postmortale meting is hier het minst informatieve getal van de drie; de 42 mg/L bij opname en de leverschade dragen de conclusie.',
          en: 'This is why the retained hospital sample is worth its weight in gold. The post-mortem measurement is the least informative of the three numbers here; the 42 mg/L on admission and the liver damage carry the conclusion.',
        },
      },
    ],
    lesson: {
      nl: 'Terugrekenen met een halfwaardetijd is alleen zinvol over een kort interval, bij eerste-orde eliminatie en met een betrouwbaar tijdstip. Vraag altijd naar bewaarde ziekenhuismonsters.',
      en: 'Back-calculating with a half-life only makes sense over a short interval, with first-order elimination and a reliable time point. Always ask after retained hospital samples.',
    },
    sources: ['launiainen2014', 'ferner2008'],
  },

  // ---------------------------------------------------------------- 8
  {
    id: 8,
    drugs: ['Fentanyl'],
    title: { nl: 'Pleister op de arm', en: 'Patch on the arm' },
    history: {
      nl: 'Een vrouw van 79 met uitgezaaide kanker wordt thuis dood gevonden. Zij gebruikte al vier maanden fentanylpleisters tegen de pijn, en de pleister zit nog op haar bovenarm. De huisarts twijfelt of de pleister haar fataal is geworden.',
      en: 'A 79-year-old woman with metastatic cancer is found dead at home. She had used fentanyl patches for pain for four months, and the patch is still on her upper arm. Her GP wonders whether the patch killed her.',
    },
    autopsy: {
      nl: 'Uitgebreide tumorgroei. Een pleister op de bovenarm, geen tweede pleister gevonden, geen letsel.',
      en: 'Extensive tumour growth. One patch on the upper arm, no second patch found, no injury.',
    },
    pmi: { nl: '2 dagen', en: '2 days' },
    findings: [
      { analyte: 'Fentanyl', matrix: 'fb', value: 0.009, unit: 'mg/L' },
      { analyte: 'Fentanyl', matrix: 'hb', value: 0.021, unit: 'mg/L' },
    ],
    steps: [
      { kind: 'band', analyte: 'Fentanyl', value: 0.009 },
      {
        kind: 'ratio',
        label: { nl: 'hart/femoraal (C/P)', en: 'heart/femoral (C/P)' },
        num: 0.021, den: 0.009, answer: 2.33, tol: 0.2,
        q: { nl: 'Reken de C/P uit.', en: 'Work out the C/P.' },
        follow: {
          q: { nl: 'Welke fout had je gemaakt door het hartbloed te rapporteren?', en: 'What error would reporting the heart blood have introduced?' },
          options: [
            { nl: 'Geen; beide monsters zijn gelijkwaardig', en: 'None; the two samples are equivalent' },
            { nl: 'Je had een spiegel boven de 90e percentiel gerapporteerd in plaats van een spiegel rond de mediaan', en: 'You would have reported a concentration above the 90th percentile instead of one near the median' },
            { nl: 'Je had de pleister ten onrechte vrijgepleit', en: 'You would have wrongly cleared the patch' },
          ],
          answer: 1,
          why: {
            nl: 'De 90e percentiel voor fentanyl in femoraal bloed is 0,023 mg/L en de mediaan 0,0058 mg/L. Met het hartbloed (0,021) zou je vlak onder de 90e percentiel uitkomen, met het femorale bloed (0,009) net boven de mediaan. Dat is precies het verschil tussen "hoog" en "gewoon" opschrijven.',
            en: 'The 90th percentile for fentanyl in femoral blood is 0.023 mg/L and the median 0.0058 mg/L. With the heart blood (0.021) you would land just under the 90th percentile, with the femoral blood (0.009) just above the median. That is exactly the difference between writing "high" and writing "ordinary".',
          },
        },
      },
      {
        kind: 'mc',
        q: { nl: 'Wat is je conclusie?', en: 'What is your conclusion?' },
        options: [
          { nl: 'De spiegel past bij voortgezet pleistergebruik door een tolerante patient en draagt geen vergiftiging', en: 'The concentration fits continued patch use by a tolerant patient and does not support a poisoning' },
          { nl: 'Elke fentanylspiegel boven de therapeutische plasmaspiegel is dodelijk', en: 'Any fentanyl concentration above the therapeutic plasma range is fatal' },
          { nl: 'Zonder te weten hoeveel pleisters zij droeg kun je niets zeggen', en: 'Without knowing how many patches she wore you can say nothing' },
        ],
        answer: 0,
        why: {
          nl: 'Bij fentanyl was in 12% van de Finse gevallen een dodelijke vergiftiging de hoofdbevinding, dus de stof is niet onschuldig. Maar bij iemand die er vier maanden aan gewend is, past deze spiegel bij gewoon gebruik. Het aantal pleisters blijft wel een vraag voor de plaats delict, en dat is precies het soort gegeven dat de toxicoloog nodig heeft.',
          en: 'For fentanyl, 12% of the Finnish cases had a fatal poisoning as the main finding, so the drug is not harmless. But in someone used to it for four months this concentration fits ordinary use. The number of patches does remain a question for the scene, and that is exactly the sort of information the toxicologist needs.',
        },
      },
    ],
    lesson: {
      nl: 'Bij sterke opioiden beslist de context: tolerantie, het aantal pleisters en het monster waaruit je meet.',
      en: 'For strong opioids the context decides: tolerance, the number of patches, and which sample you measure from.',
    },
    sources: ['launiainen2014', 'concheiro2018'],
  },
];

globalThis.CASES = CASES;
