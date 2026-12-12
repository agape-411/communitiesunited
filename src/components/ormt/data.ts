
export type StandardStatus = "Pending" | "Met" | "Not Met";

export interface Standard {
  number: string;
  label: string;
  claim: string;
  ask: string;
  evidence: string[];
  status: StandardStatus;
}

// "Met" is used internally for the source's YES status.
// It means KDC has agreed in writing and in principle;
// it does not mean the commitments are already legally binding.
export const standards: Standard[] = [
  {
    number: "01",
    label: "Developer Pays",
    claim:
      "Every project cost carried by the developer, not taxpayers or ratepayers.",
    ask:
      "The developer pays for the roads, power lines, water lines and utility upgrades the project needs. Rocky Mount taxpayers and ratepayers don’t.",
    evidence: [
      "Infrastructure and utility costs assigned to the developer in a signed agreement",
      "An annual public accounting of those costs",
      "A decommissioning bond, so the site can be restored",
    ],
    status: "Met",
  },
  {
    number: "02",
    label: "Grid Protected",
    claim: "No new load or cost on Rocky Mount’s electric system.",
    ask:
      "The project adds no new load or cost to Rocky Mount’s electric system. City electric customers don’t carry it on their bills.",
    evidence: [
      "A written commitment of no new load on the City’s electric system",
      "No project costs passed to the City’s electric customers",
      "Public reporting that shows both, every year",
    ],
    status: "Met",
  },
  {
    number: "03",
    label: "Local Jobs",
    claim: "Paid training and local hiring.",
    ask:
      "Rocky Mount residents get paid training and a fair shot at the jobs. Local hiring is checked against certified payroll, not taken on trust.",
    evidence: [
      "Paid training funded in a signed agreement",
      "A local hiring commitment for construction and permanent jobs",
      "Certified payroll reports, published",
    ],
    status: "Met",
  },
  {
    number: "04",
    label: "Limits Monitored",
    claim: "Air, noise and water quality measured and published.",
    ask:
      "Air, noise and water quality are measured before construction starts and after the campus opens. The limits are enforceable at the property line, and the results are public.",
    evidence: [
      "A baseline study before construction",
      "Independent monitoring of air, noise and water quality",
      "Enforceable limits at the property line, with results on a public dashboard",
    ],
    status: "Met",
  },
  {
    number: "05",
    label: "Community Voice",
    claim:
      "Public meetings before every vote, and a way to raise problems after it.",
    ask:
      "Residents get a say before every vote and a way to raise problems after it. This scorecard stays current until every commitment is met.",
    evidence: [
      "Public meetings before every vote",
      "A standing way for residents to raise problems after approval",
      "This scorecard kept current",
    ],
    status: "Met",
  },
  {
    number: "06",
    label: "Water Protected",
    claim: "No drinking or non-potable water used for cooling or power.",
    ask:
      "A project runs without drawing on local water. No drinking water and no non-potable water, including reclaimed, river and well water, is used for cooling or for making power.",
    evidence: [
      "A signed commitment to use no drinking or non-potable water for cooling or power",
      "Any one-time fill of a sealed cooling system, and any water for restrooms or fire safety, disclosed before the vote and metered",
      "Meter readings published, with penalties for breaking the limit",
    ],
    status: "Met",
  },
];

export const projectSteps = [
  {
    number: "STEP 1",
    title: "Application filed",
    description:
      "Filed by the City, as landowner, December 15, 2026. It’s a public record anyone can read.",
    residentsCanSpeak: false,
  },
  {
    number: "STEP 2",
    title: "City staff review",
    description:
      "Planning staff check it against City rules and write a report.",
    residentsCanSpeak: false,
  },
  {
    number: "STEP 3",
    title: "Planning Board public hearing",
    description:
      "The board hears from the public and makes a recommendation to Council.",
    residentsCanSpeak: true,
  },
  {
    number: "STEP 4",
    title: "City Council vote",
    description:
      "Council holds a public hearing, then makes the decision.",
    residentsCanSpeak: true,
  },
];

export const projectFAQs = [
  {
    question: "Is this a done deal?",
    answer:
      "No. The City Council approved a non-binding option in September 2026 that lets the developer lease the land if the project wins its approvals. The rezoning still needs public hearings and a Council vote, and the power plant needs state air permits.",
  },
  {
    question: "Why is the City filing the application?",
    answer:
      "Because it owns the land. Under state law, the owner has to ask for a conditional zoning district. That means the City is the landowner, the applicant and the decision-maker, so it matters that the terms are public and that residents are heard at both hearings before Council votes.",
  },
  {
    question: "Will this raise my electric bill?",
    answer:
      "The campus would make its own power and wouldn’t draw from the City’s electric system. KDC has agreed to that in writing and in principle, and to pass none of the project’s costs to City electric customers.",
  },
  {
    question: "Will it use our water?",
    answer:
      "Not for cooling or making power. KDC has agreed in writing and in principle to use no drinking water and no non-potable water for either. Any other use, such as restrooms or fire safety, must be disclosed and metered.",
  },
  {
    question: "Why does it need a gas power plant?",
    answer:
      "A data center needs a large, constant supply of electricity. Making it on site keeps that demand off the City’s electric system. The tradeoff is local emissions and sound, which is why we’re asking for strict limits and public monitoring.",
  },
  {
    question: "Is the City selling the land?",
    answer:
      "No. The developer would lease it, and the City would keep ownership.",
  },
  {
    question: "Does the developer get a tax break?",
    answer:
      "Not from the City, under the proposal: the developer would pay full City property taxes on what it builds. Any county incentive would be decided by the county at its own public hearing. North Carolina also has a sales tax exemption for qualifying data centers, which is a state program.",
  },
  {
    question: "Are you for or against the project?",
    answer:
      "We support it because KDC has agreed to all six standards in writing and in principle. If the formal applications or final agreements drop or weaken any of them, we’ll say so publicly and withdraw our support.",
  },
  {
    question: "Who is behind this campaign?",
    answer:
      "On Rocky Mount’s Terms is a public education and advocacy campaign run by Garvey Labs and funded by Carolinas Gateway Partnership, which works to create jobs, investment and economic opportunity in Edgecombe County, Rocky Mount and Tarboro. The developer does not fund the campaign. Our About page has the details.",
  },
  {
    question: "Who makes the final decision?",
    answer:
      "The Rocky Mount City Council decides the rezoning, after a Planning Board recommendation. Residents can speak at both hearings. The state decides the air permits.",
  },
  {
    question: "How do I know the scorecard is honest?",
    answer:
      "A yes means KDC has agreed in writing and in principle. We’ll post the formal applications and the final agreements on our Sources page so you can check each score yourself. If they fall short, we’ll change the score.",
  },
];

export const hearingTips = [
  "Say your name and that you live in Rocky Mount. Council members weigh residents first.",
  "Pick one standard that matters to you, and ask for it to be written into the agreement.",
  "Bring a printed copy and hand it to the clerk, so your words go in the record.",
];

export const hearingGuidance = {
  signUp:
    "The City’s notice for each hearing will say how to sign up. We’ll post the instructions here and email them to everyone on our list.",
  timeLimit:
    "Plan for three minutes, the limit the City has used for public comment at Council meetings. Check the hearing notice in case it differs.",
};

export const emailTemplate = {
  subject: "Please write the six standards into the final agreement",
  body:
    "I’m a Rocky Mount resident. Before you vote on any major development, please make sure all six standards are written into the final agreement: the developer pays, our electric system is protected, local jobs, monitored limits, community voice, and no use of our drinking or non-potable water. Thank you.",
};

export const applicationFiledDate = "December 15, 2026";
export const lastUpdatedDate = "December 15, 2026";

export const projectDates = [
  {
    event: "Rezoning application filed",
    date: applicationFiledDate,
  },
  {
    event: "Information session",
    date: "To be announced",
  },
  {
    event: "Planning Board hearing",
    date: "To be announced",
  },
  {
    event: "City Council hearing and vote",
    date: "To be announced",
  },
  {
    event: "State air permit comment period",
    date: "To be announced",
  },
];

export interface SourceRecord {
  id: string;
  claim: string;
  figure: string;
  source: string;
  linkLabel: string;
  url?: string;
  dateAccessed: string;
}

export const sourceRecords: SourceRecord[] = [
  {
    id: "s1",
    claim: "Starting size of the data center",
    figure: "500 megawatts",
    source: "Developer’s proposal and rezoning application",
    linkLabel: "[LINK TO CITY DOCUMENT]",
    dateAccessed: applicationFiledDate,
  },
  {
    id: "s2",
    claim: "Estimated construction jobs on the campus",
    figure: "500 to 1,000",
    source: "Developer’s estimate, City fact sheet",
    linkLabel: "[LINK TO CITY DOCUMENT]",
    dateAccessed: applicationFiledDate,
  },
  {
    id: "s3",
    claim:
      "Workers at a typical data center building in Virginia: at the peak of construction, and once it’s open",
    figure: "About 1,500, then about 50",
    source:
      "Joint Legislative Audit and Review Commission (JLARC), Virginia, 2024",
    linkLabel: "Report summary",
    url: "https://jlarc.virginia.gov/pdfs/summary/Rpt598Sum-1.pdf",
    dateAccessed: "Dec 9, 2026",
  },
  {
    id: "s4",
    claim:
      "Possible added monthly generation and transmission costs for a typical Dominion Energy home in Virginia by 2040",
    figure: "$14 to $37",
    source: "JLARC, 2024",
    linkLabel: "Report summary",
    url: "https://jlarc.virginia.gov/pdfs/summary/Rpt598Sum-1.pdf",
    dateAccessed: "Dec 9, 2026",
  },
  {
    id: "s5",
    claim:
      "Value of Virginia’s sales tax exemption for data centers in fiscal year 2023",
    figure: "$928 million",
    source: "JLARC, 2024",
    linkLabel: "Report summary",
    url: "https://jlarc.virginia.gov/pdfs/summary/Rpt598Sum-1.pdf",
    dateAccessed: "Dec 9, 2026",
  },
  {
    id: "s6",
    claim:
      "State comment period and final air permits for a Richmond County, NC data center and its temporary power engines",
    figure: "30 days",
    source:
      "N.C. Department of Environmental Quality, August 28, 2026",
    linkLabel: "Press release",
    url:
      "https://www.deq.nc.gov/news/press-releases/2026/08/28/ncdeqs-division-air-quality-requires-additional-monitoring-testing-final-air-quality-permits-amazon",
    dateAccessed: "Dec 9, 2026",
  },
  {
    id: "s7",
    claim:
      "A conditional zoning district must be requested by the property’s owner, and its conditions need the applicant’s written consent",
    figure: "N.C.G.S. 160D-703",
    source: "North Carolina General Assembly",
    linkLabel: "Statute",
    url:
      "https://ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_160D/GS_160D-703.html",
    dateAccessed: "Dec 9, 2026",
  },
  {
    id: "s8",
    claim: "Time limit for public comment at a Rocky Mount City Council meeting",
    figure: "3 minutes",
    source: "City of Rocky Mount, Council agenda, May 22, 2023",
    linkLabel: "Agenda",
    url:
      "https://rockymountnc.gov/RockyMountNC/Documents/CityClerk/CouncilMeetings/2023/Action/2023-05-22%20-%20Action%20Agenda.pdf",
    dateAccessed: "Dec 9, 2026",
  },
  {
    id: "s9",
    claim: "KDC has agreed to all six standards in writing and in principle",
    figure: "6 of 6",
    source:
      "KDC’s agreement in principle. To be checked against the formal applications and the final agreements.",
    linkLabel: "Each document will be linked here when it’s public",
    dateAccessed: "",
  },
];
