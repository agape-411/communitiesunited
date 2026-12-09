
export type StandardStatus = "Pending" | "Met" | "Not Met";

export interface Standard {
  number: string;
  label: string;
  claim: string;
  ask: string;
  evidence: string[];
  status: StandardStatus;
}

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
    status: "Pending",
  },
  {
    number: "02",
    label: "Grid Protected",
    claim:
      "No new load or cost on Rocky Mount’s electric system.",
    ask:
      "The project adds no new load or cost to Rocky Mount’s electric system. City electric customers don’t carry it on their bills.",
    evidence: [
      "A written commitment of no new load on the City’s electric system",
      "No project costs passed to the City’s electric customers",
      "Public reporting that shows both, every year",
    ],
    status: "Pending",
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
    status: "Pending",
  },
  {
    number: "04",
    label: "Limits Monitored",
    claim: "Air, noise and water measured and published.",
    ask:
      "Air, noise and water are measured before construction starts and after the campus opens. The limits are enforceable at the property line, and the results are public.",
    evidence: [
      "A baseline study before construction",
      "Independent monitoring of air, noise and water",
      "Enforceable limits at the property line, with results on a public dashboard",
    ],
    status: "Pending",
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
    status: "Pending",
  },
];

export const councilMembers = [
  {
    seat: "MAYOR · AT LARGE",
    name: "C. Saunders Roberson, Jr.",
  },
  { seat: "WARD 1", name: "Andre Knight" },
  { seat: "WARD 2", name: "Reuben C. Blackwell, IV" },
  { seat: "WARD 3", name: "Charles Roberson" },
  { seat: "WARD 4", name: "T.J. Walker" },
  { seat: "WARD 5", name: "Lige Daughtridge" },
  { seat: "WARD 6", name: "Tom Harris" },
  {
    seat: "WARD 7 · MAYOR PRO TEM",
    name: "Jabaris D. Walker",
  },
];

export const projectSteps = [
  {
    number: "STEP 1",
    title: "Application filed",
    description:
      "The developer asks the City to rezone the land. We post the application here.",
    residentsCanSpeak: false,
  },
  {
    number: "STEP 2",
    title: "City staff review",
    description:
      "City planning staff check the application against City rules and write a report.",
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
    question: "Who is behind this campaign?",
    answer:
      "On Rocky Mount’s Terms is a public education and advocacy campaign run by Garvey Labs and funded by Carolinas Gateway Partnership. The developer does not fund it. Our About page has the details.",
  },
  {
    question: "Are you for or against the project?",
    answer:
      "We support a project only if it meets the five standards in writing. If it doesn’t, we’ll say so publicly and won’t support it.",
  },
  {
    question: "Will this raise my electric bill?",
    answer:
      "Our second standard asks that the project add no new load or cost to Rocky Mount’s electric system. We’ll mark it met only when that is written into a signed agreement.",
  },
  {
    question: "Where would it go?",
    answer:
      "On city-owned land in Rocky Mount. The City and the developer haven’t announced the site yet. We’ll post it here when they do.",
  },
  {
    question: "Who makes the final decision?",
    answer:
      "The Rocky Mount City Council, after a public hearing at the Planning Board. Residents can speak at both.",
  },
  {
    question: "How do I know the scorecard is honest?",
    answer:
      "We mark a standard met only when it’s in a signed agreement, and every number on this site links to its source.",
  },
];

export const hearingTips = [
  "Say your name and that you live in Rocky Mount. Council members weigh residents first.",
  "Pick one standard that matters to you, and ask for it to be written into the agreement.",
  "Bring a printed copy and hand it to the clerk, so your words go in the record.",
];

export const emailTemplate = {
  subject: "Please write the five standards into the agreement",
  body:
    "I’m a Rocky Mount resident. Before you vote on any major development, please make sure the five Grid-Positive standards are written into the agreement: the developer pays, local jobs, monitored limits, community voice, and protection for our grid and ratepayers. Thank you.",
};

export const projectDates = [
  {
    event: "Information session",
    date: "To be announced",
  },
  {
    event: "Planning Board hearing",
    date: "To be announced",
  },
  {
    event: "City Council vote",
    date: "To be announced",
  },
];

export const councilPageUrl =
  "https://www.rockymountnc.gov/408/City-Council";
