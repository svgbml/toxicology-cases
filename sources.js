'use strict';
// Every reference the tool relies on. The app shows these under "Bronnen"
// and each case lists the keys it uses.

const SOURCES = {
  launiainen2014: {
    cite: 'Launiainen T, Ojanpera I. Drug concentrations in post-mortem femoral blood compared with therapeutic concentrations in plasma. Drug Test Anal 2014;6(4):308-316.',
    doi: '10.1002/dta.1507',
    licence: 'CC BY-NC-ND 4.0',
    use: {
      nl: 'De hele referentietabel: mediaan en percentielen in femoraal bloed van 129 stoffen uit 57.903 Finse obducties, met de therapeutische plasmaspiegel en het aandeel dodelijke vergiftigingen. Tabel 2 is ongewijzigd overgenomen.',
      en: 'The whole reference table: median and percentiles in femoral blood for 129 drugs from 57,903 Finnish autopsies, with the therapeutic plasma range and the proportion of fatal poisonings. Table 2 is reproduced unchanged.',
    },
  },
  mcintyre2014: {
    cite: 'McIntyre IM. Liver and peripheral blood concentration ratio (L/P) as a marker of postmortem drug redistribution: a literature review. Forensic Sci Med Pathol 2014;10(1):91-96.',
    doi: '10.1007/s12024-013-9503-x',
    use: {
      nl: 'De grenzen voor de L/P-verhouding: onder 5 nauwelijks of geen herverdeling, boven 20-30 aanleg voor forse herverdeling.',
      en: 'The bands for the L/P ratio: below 5 little or no redistribution, above 20-30 prone to marked redistribution.',
    },
  },
  abdelaal2024: {
    cite: 'Abdelaal GMM, Hegazy NI, Etewa RL, Elmesallamy GEA. Postmortem redistribution of drugs: a literature review. Forensic Sci Med Pathol 2024;20(4):1483-1490.',
    doi: '10.1007/s12024-023-00709-z',
    use: {
      nl: 'De mechanismen van postmortale herverdeling en de markers die ervoor worden gebruikt (C/P, L/P en andere).',
      en: 'The mechanisms of post-mortem redistribution and the markers used for it (C/P, L/P and others).',
    },
  },
  honey2005: {
    cite: 'Honey D, Caylor C, Luthi R, Kerrigan S. Comparative alcohol concentrations in blood and vitreous fluid with illustrative case studies. J Anal Toxicol 2005;29(5):365-369.',
    doi: '10.1093/jat/29.5.365',
    use: {
      nl: 'De verhouding glasvocht/bloed voor alcohol: in 209 van 295 alcoholpositieve gevallen (71%) lag glasvocht hoger dan bloed, bij die gevallen ongeveer 16% hoger, met een spreiding van 1,01 tot 2,20.',
      en: 'The vitreous/blood ratio for alcohol: in 209 of 295 alcohol-positive cases (71%) vitreous was higher than blood, in those cases by about 16%, with a range of 1.01 to 2.20.',
    },
  },
  oshaug2022: {
    cite: 'Oshaug K, Kronstrand R, Kugelberg FC, Kristoffersen L, Morland J, Hoiseth G. Frequency of postmortem ethanol formation in blood, urine and vitreous humor - Improving diagnostic accuracy with the use of ethylsulphate and putrefactive alcohols. Forensic Sci Int 2022;331:111152.',
    doi: '10.1016/j.forsciint.2021.111152',
    use: {
      nl: 'Hoe vaak alcohol na de dood wordt gevormd: rottingsalcoholen in 24,4% van de gevallen, ethylsulfaat negatief in 15,3% (bloed), 9,4% (urine) en 7,4% (glasvocht) van de ethanolpositieve gevallen. In de ethylsulfaatnegatieve groep lag het bloedgehalte in 4,2% toch op 1,0 g/kg of hoger.',
      en: 'How often alcohol forms after death: putrefactive alcohols in 24.4% of cases, ethyl sulfate negative in 15.3% (blood), 9.4% (urine) and 7.4% (vitreous) of ethanol-positive cases. Within the ethyl-sulfate-negative group the blood concentration was still 1.0 g/kg or higher in 4.2%.',
    },
  },
  kugelberg2007: {
    cite: 'Kugelberg FC, Jones AW. Interpreting results of ethanol analysis in postmortem specimens: a review of the literature. Forensic Sci Int 2007;165(1):10-29.',
    doi: '10.1016/j.forsciint.2006.05.004',
    use: {
      nl: 'De algemene valkuilen bij alcohol na de dood, waaronder lichamen uit het water, diffusie vanuit de maag en de aanbeveling om glasvocht te gebruiken.',
      en: 'The general pitfalls of alcohol after death, including bodies recovered from water, diffusion from the stomach, and the recommendation to use vitreous humour.',
    },
  },
  concheiro2018: {
    cite: 'Concheiro M, Chesser R, Pardi J, Cooper G. Postmortem toxicology of new synthetic opioids. Front Pharmacol 2018;9:1210.',
    doi: '10.3389/fphar.2018.01210',
    licence: 'CC BY 4.0',
    use: {
      nl: 'Achtergrond bij fentanyl en verwante opioiden na de dood: herverdeling, stabiliteit en de rol van tolerantie.',
      en: 'Background on fentanyl and related opioids after death: redistribution, stability and the part tolerance plays.',
    },
  },
  drummer2017: {
    cite: 'Drummer OH. Good practices in forensic toxicology. Curr Pharm Des 2017;23(36):5437-5441.',
    doi: '10.2174/1381612823666170704123836',
    use: {
      nl: 'Welke gegevens een toxicoloog nodig heeft om te interpreteren: toedieningsweg, chronisch gebruik en tolerantie, gecombineerde werking en erfelijke factoren.',
      en: 'What a toxicologist needs in order to interpret: route of administration, chronic use and tolerance, combined effects and genetic factors.',
    },
  },
  ferner2008: {
    cite: 'Ferner RE. Post-mortem clinical pharmacology. Br J Clin Pharmacol 2008;66(4):430-443.',
    doi: '10.1111/j.1365-2125.2008.03231.x',
    use: {
      nl: 'Waarom postmortale veranderingen de aannames van de klinische farmacologie grotendeels ongeldig maken, waarom spiegels niet zonder meer terug te rekenen zijn, en waarom lijsten met "dodelijke spiegels" misleidend zijn.',
      en: 'Why post-mortem changes render the assumptions of clinical pharmacology largely invalid, why concentrations cannot simply be back-calculated, and why compilations of "lethal concentrations" are misleading.',
    },
  },
};

globalThis.SOURCES = SOURCES;
