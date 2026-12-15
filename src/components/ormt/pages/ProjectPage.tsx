const filedDate = "December 15, 2026";

const comparisonRows = [
  {
    issue: "Power",
    elsewhere:
      "Data centers usually draw from the shared grid. Virginia’s legislative auditor estimated that demand growth could add $14 to $37 a month to a typical Dominion home’s costs there by 2040.",
    elsewhereSource: "s4",
    campus:
      "The campus would make its own power and draw none from the City’s electric system.",
    status: "In the proposal",
    agreed: false,
  },
  {
    issue: "Water",
    elsewhere:
      "Use varies widely. Many use no more than a large office building, and a few use far more, often for cooling.",
    campus:
      "No drinking water and no non-potable water for cooling or power.",
    status: "KDC agreed",
    agreed: true,
  },
  {
    issue: "Taxes",
    elsewhere:
      "Tax breaks are common. Virginia’s sales tax exemption for data centers was worth $928 million in one year.",
    elsewhereSource: "s5",
    campus:
      "The developer would pay full City property taxes on its buildings, power plant and equipment, plus rent for the City’s land. State and county tax terms are separate decisions.",
    status: "In the proposal",
    agreed: false,
  },
  {
    issue: "Land",
    elsewhere: "The developer often buys the site.",
    campus: "The City would keep the land and collect rent.",
    status: "In the proposal",
    agreed: false,
  },
  {
    issue: "Jobs",
    elsewhere:
      "A typical Virginia data center building has about 1,500 workers at peak construction and about 50 once open.",
    elsewhereSource: "s3",
    campus:
      "Paid training, plus local hiring checked against certified payroll.",
    status: "KDC agreed",
    agreed: true,
  },
  {
    issue: "Accountability",
    elsewhere:
      "Commitments can sit in announcements or side letters that bind no one.",
    campus:
      "Six standards agreed to in writing and in principle, with independent monitoring and public results.",
    status: "KDC agreed",
    agreed: true,
  },
];

const protections = [
  {
    icon: "01",
    title: "Your wallet",
    items: [
      { agreed: true, text: "The developer pays for the roads, lines and upgrades the campus needs" },
      { agreed: true, text: "A yearly public accounting of those costs" },
      { agreed: true, text: "A bond that pays to restore the site" },
    ],
  },
  {
    icon: "02",
    title: "Your electric service",
    items: [
      { agreed: true, text: "No new load and no project costs on the City’s electric system" },
      { agreed: true, text: "Public reporting every year" },
      { agreed: false, text: "Backup power for vital City services in an emergency, at no cost to residents" },
      { agreed: false, text: "Help for the City on peak demand days" },
    ],
  },
  {
    icon: "06",
    title: "Your water",
    items: [
      { agreed: true, text: "No drinking or non-potable water for cooling or power" },
      { agreed: true, text: "Any other water use disclosed, metered and published" },
      { agreed: false, text: "A baseline study of nearby wells and streams" },
    ],
  },
  {
    icon: "04",
    title: "Your air",
    items: [
      { agreed: true, text: "Independent air monitoring, with results on a public dashboard" },
      { agreed: true, text: "Enforceable limits at the property line" },
      { agreed: false, text: "No temporary or mobile turbines, and a firm cap on how many are installed" },
      { agreed: false, text: "Modern emissions controls on every turbine" },
    ],
  },
  {
    icon: "04",
    title: "Your peace and quiet",
    items: [
      { agreed: true, text: "Enforceable sound limits at the property line, independently monitored" },
      { agreed: false, text: "Separate day and night limits at the nearest homes" },
      { agreed: false, text: "A wooded buffer, and power equipment placed away from homes" },
    ],
  },
  {
    icon: "05",
    title: "Your say",
    items: [
      { agreed: true, text: "Public meetings before every vote" },
      { agreed: true, text: "A standing way to raise problems after approval" },
      { agreed: false, text: "A 24-hour complaint line and a public log of every complaint" },
      { agreed: false, text: "Terms that bind any future owner, operator or tenant" },
    ],
  },
];

const shortTermBenefits = [
  {
    title: "Construction jobs",
    description: "An estimated 500 to 1,000 jobs while the campus is built.",
    status: "In the proposal",
    source: "s2",
  },
  {
    title: "Paid training",
    description:
      "Training for Rocky Mount residents, so they’re ready when hiring begins.",
    status: "KDC agreed",
  },
  {
    title: "Work for local businesses",
    description:
      "Job and business fairs, hosted by KDC or its general contractor, to connect local contractors and tradespeople with the work.",
    status: "Planned",
  },
  {
    title: "Infrastructure paid for by the developer",
    description:
      "The roads, lines and utility upgrades the project needs, at no cost to taxpayers or ratepayers.",
    status: "KDC agreed",
  },
];

const longTermBenefits = [
  {
    title: "City property taxes and rent",
    description:
      "Taxes on the buildings, power plant and equipment, and rent on land the City still owns.",
    status: "In the proposal",
  },
  {
    title: "A stronger City in emergencies",
    description:
      "On-site power that can support vital services in an outage and the City on peak days.",
    status: "Our ask",
  },
  {
    title: "Careers that carry over",
    description:
      "Skills in electrical work, pipefitting, cooling, controls and plant operations that other employers need too.",
    status: "KDC agreed",
  },
];

const trainingGoals = [
  {
    title: "See the work",
    number: "Several hundred to 1,000+",
    description:
      "Site tours, career days and job shadowing for high school career and technical education (CTE) students.",
  },
  {
    title: "Earn a credential",
    number: "300 to 500 people",
    description:
      "Short courses ending in certificates employers recognize, such as OSHA 10, NCCER Core, welding, and electrical or HVAC basics. Through public schools, community colleges and OIC.",
  },
  {
    title: "Get hired",
    number: "100 to 200 people",
    description:
      "Paid apprentices and entry-level hires on the project, starting careers in licensed skilled trades. Checked against certified payroll.",
  },
];

const localBusinessAsks = [
  {
    title: "A local vendor list",
    description:
      "A public list of local contractors and suppliers, built from the business and job fairs, that KDC and its contractors check before buying elsewhere.",
  },
  {
    title: "Notice before bidding",
    description:
      "Local firms told about upcoming work packages early enough to bid, with smaller packages where that’s practical.",
  },
  {
    title: "Reported spending",
    description:
      "The share of construction spending that goes to local businesses, published regularly so residents can track it.",
  },
];

const tradeoffs = [
  {
    title: "It burns natural gas",
    description:
      "The power plant would release air pollution, including nitrogen oxides, and carbon dioxide. Controls reduce the pollution but don’t remove it. The state must issue air permits before it can run.",
  },
  {
    title: "It makes sound day and night",
    description:
      "Turbines and cooling equipment run around the clock. The nearest neighbors have the most at stake, so limits should be set and measured at their homes.",
  },
  {
    title: "Construction is disruptive",
    description: "Expect trucks, dust and noise while it’s being built.",
  },
  {
    title: "Most of the jobs are in construction",
    description:
      "Data centers need far more people to build than to run. Training should lead to skills that transfer to other employers.",
  },
];

const citySteps = [
  {
    number: "STEP 1",
    title: "Application filed",
    description: `Filed by KDC, with the City’s written authorization as landowner, ${filedDate}. It’s a public record anyone can read.`,
    canSpeak: false,
  },
  {
    number: "STEP 2",
    title: "City staff review",
    description:
      "Planning staff check it against City rules and write a report.",
    canSpeak: false,
  },
  {
    number: "STEP 3",
    title: "Planning Board public hearing",
    description:
      "The board hears from the public and makes a recommendation to Council.",
    canSpeak: true,
  },
  {
    number: "STEP 4",
    title: "City Council vote",
    description: "Council holds a public hearing, then makes the decision.",
    canSpeak: true,
  },
];

const keyDates = [
  { event: "Rezoning application filed", date: filedDate },
  { event: "Information session", date: "To be announced" },
  { event: "Planning Board hearing", date: "To be announced" },
  { event: "City Council hearing and vote", date: "To be announced" },
  { event: "State air permit comment period", date: "To be announced" },
];

const questions = [
  {
    question: "Is this a done deal?",
    answer:
      "No. The City Council approved a non-binding option in September 2026 that lets the developer lease the land if the project wins its approvals. The rezoning still needs public hearings and a Council vote, and the power plant needs state air permits.",
  },
  {
    question: "Why does the City have to authorize the application?",
    answer:
      "Because it owns the land. Under state law, a conditional zoning district has to be requested by the property’s owner, so KDC applies with the City’s written authorization as landowner. The City is both the landowner and the decision-maker, so it matters that the terms are public and that residents are heard at both hearings before Council votes.",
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
      "On Rocky Mount’s Terms is a public education and advocacy campaign run by Garvey Labs. Carolinas Gateway Partnership, which works to create jobs, investment and economic opportunity in Edgecombe County, Rocky Mount and Tarboro, initiated it and funds it. The developer does not fund the campaign. Our About page has the details.",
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

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="flex max-w-[780px] flex-col gap-3">
      {eyebrow && (
        <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-gold-deep">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-[clamp(28px,3.2vw,42px)] leading-[1.08] font-black tracking-tight text-forest">
        {title}
      </h2>
      {description && (
        <p className="max-w-[54em] text-[16px] leading-relaxed text-ink-2 sm:text-[18px]">
          {description}
        </p>
      )}
    </div>
  );
}

function StatusTag({
  children,
  agreed = false,
}: {
  children: React.ReactNode;
  agreed?: boolean;
}) {
  return (
    <span
      className={`inline-flex w-fit items-center rounded-sm px-2.5 py-1 font-mono text-[11px] font-bold ${
        agreed
          ? "bg-gold text-forest-deep"
          : "bg-sand text-ink-2"
      }`}
    >
      {children}
    </span>
  );
}

function CampusDiagram() {
  return (
    <figure className="m-0">
      <svg
        className="hidden h-auto w-full md:block"
        viewBox="0 0 1200 440"
        role="img"
        aria-label="Natural gas arrives by pipeline and feeds an on-site power plant. The plant powers the data center. City power and water continue to serve the city and do not feed the campus for power or cooling."
      >
        <rect width="1200" height="440" rx="8" fill="#EAE2D3" />
        <rect y="300" width="1200" height="140" fill="#D3C6AC" />
        <rect y="300" width="1200" height="7" fill="#4F7360" />

        <rect x="196" y="62" width="686" height="238" rx="10" fill="#F5F0E8" />
        <rect
          x="196"
          y="62"
          width="686"
          height="238"
          rx="10"
          fill="none"
          stroke="#1B3A2D"
          strokeWidth="2.5"
          strokeDasharray="9 8"
        />

        <text x="539" y="44" textAnchor="middle" fill="#1B3A2D" fontSize="19" fontWeight="700">
          The campus, on City-owned land
        </text>

        <text x="89" y="130" textAnchor="middle" fill="#1B3A2D" fontSize="21" fontWeight="800">
          Natural gas
        </text>
        <g transform="translate(38 164)">
          <rect x="0" y="65" width="102" height="71" rx="5" fill="#4F7360" />
          <path d="M20 65V25h62v40" fill="#A9BDAF" stroke="#1B3A2D" strokeWidth="3" />
          <path d="M30 25V0h42v25" fill="#1B3A2D" />
          <path d="M43 0V-15h16V0" fill="#C8963E" />
          <path d="M12 85h78M12 101h78M12 117h78" stroke="#F5F0E8" strokeWidth="4" />
        </g>

        <text x="384" y="105" textAnchor="middle" fill="#1B3A2D" fontSize="21" fontWeight="800">
          On-site power plant
        </text>
        <g transform="translate(222 130)">
          <rect x="0" y="72" width="323" height="98" fill="#1B3A2D" />
          {[30, 135, 240].map((x) => (
            <g key={x}>
              <rect x={x} y="0" width="22" height="75" fill="#4F7360" />
              <rect x={x + 7} y="0" width="6" height="75" fill="#A9BDAF" />
              <rect x={x - 2} y="12" width="26" height="6" fill="#C8963E" />
            </g>
          ))}
          {[18, 85, 152, 219].map((x) => (
            <rect key={x} x={x} y="94" width="42" height="52" rx="2" fill="#4F7360" />
          ))}
          <rect x="255" y="112" width="26" height="38" rx="2" fill="#F5F0E8" stroke="#1B3A2D" strokeWidth="3" />
          <rect x="290" y="112" width="26" height="38" rx="2" fill="#F5F0E8" stroke="#1B3A2D" strokeWidth="3" />
        </g>

        <text x="725" y="105" textAnchor="middle" fill="#1B3A2D" fontSize="21" fontWeight="800">
          Data center
        </text>
        <g transform="translate(582 130)">
          <rect x="0" y="52" width="287" height="118" fill="#1B3A2D" />
          <rect x="0" y="46" width="287" height="9" fill="#4F7360" />
          {[14, 63, 112, 161, 210].map((x) => (
            <g key={x}>
              <rect x={x} y="18" width="38" height="28" rx="2" fill="#A9BDAF" />
              {[0, 1, 2].map((n) => (
                <rect key={n} x={x + 6 + n * 10} y="28" width="6" height="10" fill="#4F7360" />
              ))}
              <rect x={x} y="78" width="38" height="58" rx="2" fill="#4F7360" />
            </g>
          ))}
          <rect x="116" y="138" width="44" height="32" fill="#F5F0E8" />
        </g>

        <text x="1056" y="105" textAnchor="middle" fill="#1B3A2D" fontSize="21" fontWeight="800">
          City power and water
        </text>
        <g transform="translate(920 132)">
          <rect x="92" y="48" width="58" height="112" fill="#4F7360" />
          <rect x="92" y="43" width="58" height="6" fill="#1B3A2D" />
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2].map((col) => (
              <rect
                key={`${row}-${col}`}
                x={101 + col * 15}
                y={60 + row * 21}
                width="9"
                height="12"
                fill={(row + col) % 2 ? "#F5F0E8" : "#C8963E"}
              />
            )),
          )}
          <path d="M8 110L44 80l43 30v50H8z" fill="#FFFFFF" />
          <path d="M1 110L44 80l43 30" fill="none" stroke="#1B3A2D" strokeWidth="4" />
          <rect x="177" y="114" width="80" height="46" fill="#F5F0E8" />
          <path d="M177 114l40-30 40 30" fill="#8A5E1A" />
        </g>

        <path d="M0 352H384V312" fill="none" stroke="#C8963E" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M0 352H384V312" fill="none" stroke="#F5F0E8" strokeWidth="3.5" strokeDasharray="10 14" />
        <path d="M450 312V352H725V312" fill="none" stroke="#C8963E" strokeWidth="12" strokeLinejoin="round" />
        <path d="M450 312V352H725V312" fill="none" stroke="#F5F0E8" strokeWidth="3.5" strokeDasharray="10 14" />
        <path d="M1200 352H956V312" fill="none" stroke="#3E7C93" strokeWidth="12" strokeLinejoin="round" />
        <path d="M1200 352H956V312" fill="none" stroke="#F5F0E8" strokeWidth="3.5" strokeDasharray="10 14" />

        <text x="190" y="396" textAnchor="middle" fill="#1B3A2D" fontSize="18" fontWeight="600">
          Gas comes in by pipeline
        </text>
        <text x="588" y="396" textAnchor="middle" fill="#1B3A2D" fontSize="18" fontWeight="600">
          Power is made and used on site
        </text>
        <text x="1056" y="396" textAnchor="middle" fill="#1B3A2D" fontSize="18" fontWeight="600">
          Serve the city as they do now
        </text>
        <text x="20" y="428" fill="#1B3A2D" fontSize="15">
          Illustration, not to scale
        </text>
      </svg>

      <svg
        className="mx-auto block h-auto w-full max-w-[440px] md:hidden"
        viewBox="0 0 360 1010"
        role="img"
        aria-label="Mobile diagram showing natural gas entering the campus, the on-site power plant supplying the data center, and City power and water continuing to serve the city."
      >
        <rect width="360" height="1010" rx="8" fill="#EAE2D3" />
        <text x="20" y="40" fill="#1B3A2D" fontSize="20" fontWeight="800">
          Natural gas
        </text>
        <text x="20" y="64" fill="#1B3A2D" fontSize="16" fontWeight="600">
          Comes in by pipeline
        </text>
        <g transform="translate(218 20)">
          <rect x="0" y="60" width="99" height="72" rx="5" fill="#4F7360" />
          <path d="M18 60V25h63v35" fill="#A9BDAF" stroke="#1B3A2D" strokeWidth="3" />
          <path d="M30 25V0h39v25" fill="#1B3A2D" />
          <path d="M42 0v-10h15V0" fill="#C8963E" />
        </g>
        <rect y="152" width="360" height="5" fill="#4F7360" />

        <path d="M180 172V222" stroke="#C8963E" strokeWidth="12" />
        <path d="M180 172V222" stroke="#F5F0E8" strokeWidth="3.5" strokeDasharray="10 14" />
        <path d="M164 222h32l-16 18z" fill="#C8963E" />

        <rect x="14" y="250" width="332" height="490" rx="10" fill="#F5F0E8" stroke="#1B3A2D" strokeWidth="2" strokeDasharray="8 7" />
        <text x="180" y="282" textAnchor="middle" fill="#1B3A2D" fontSize="16" fontWeight="700">
          The campus, on City-owned land
        </text>
        <text x="180" y="320" textAnchor="middle" fill="#1B3A2D" fontSize="20" fontWeight="800">
          On-site power plant
        </text>
        <g transform="translate(38 330)">
          <rect x="0" y="72" width="285" height="78" fill="#1B3A2D" />
          {[25, 115, 205].map((x) => (
            <rect key={x} x={x} y="0" width="18" height="75" fill="#4F7360" />
          ))}
          {[15, 85, 155, 225].map((x) => (
            <rect key={x} x={x} y="95" width="42" height="45" fill="#4F7360" />
          ))}
        </g>
        <rect x="28" y="480" width="304" height="5" fill="#4F7360" />
        <path d="M180 498V524" stroke="#C8963E" strokeWidth="12" />
        <path d="M180 498V524" stroke="#F5F0E8" strokeWidth="3.5" strokeDasharray="10 14" />
        <path d="M164 524h32l-16 18z" fill="#C8963E" />

        <text x="180" y="570" textAnchor="middle" fill="#1B3A2D" fontSize="20" fontWeight="800">
          Data center
        </text>
        <g transform="translate(52 570)">
          <rect x="0" y="0" width="256" height="152" fill="#1B3A2D" />
          <rect x="0" y="0" width="256" height="9" fill="#4F7360" />
          {[12, 60, 108, 156, 204].map((x) => (
            <g key={x}>
              <rect x={x} y="25" width="38" height="20" rx="2" fill="#A9BDAF" />
              <rect x={x} y="65" width="38" height="54" rx="2" fill="#4F7360" />
            </g>
          ))}
          <rect x="98" y="128" width="44" height="24" fill="#F5F0E8" />
        </g>
        <rect x="28" y="722" width="304" height="5" fill="#4F7360" />

        <text x="180" y="790" textAnchor="middle" fill="#1B3A2D" fontSize="20" fontWeight="800">
          City power and water
        </text>
        <text x="180" y="814" textAnchor="middle" fill="#1B3A2D" fontSize="16" fontWeight="600">
          Serve the city as they do now
        </text>
        <g transform="translate(50 820)">
          <rect x="92" y="0" width="58" height="140" fill="#4F7360" />
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2].map((col) => (
              <rect
                key={`${row}-${col}`}
                x={101 + col * 15}
                y={12 + row * 25}
                width="9"
                height="12"
                fill={(row + col) % 2 ? "#F5F0E8" : "#C8963E"}
              />
            )),
          )}
          <path d="M8 110l36-30 43 30v50H8z" fill="#FFFFFF" />
          <path d="M177 114l40-30 40 30v46h-80z" fill="#F5F0E8" />
        </g>
        <rect y="980" width="360" height="30" fill="#D3C6AC" />
        <rect y="980" width="360" height="5" fill="#4F7360" />
        <text x="20" y="1002" fill="#1B3A2D" fontSize="14">
          Illustration, not to scale
        </text>
      </svg>

      <figcaption className="mt-3 max-w-[54em] text-[15px] leading-relaxed text-ink-2 sm:text-[16px]">
        Illustration only. It isn’t a site plan and isn’t to scale. The plant
        would use gas turbines, with batteries for the data center, which
        would start at 500 megawatts{" "}
        <a href="#s1" className="font-bold underline underline-offset-4">
          (source)
        </a>
        . The gas would come from Piedmont Natural Gas. Any water for
        restrooms, fire safety or a one-time cooling system fill would be
        disclosed and metered.
      </figcaption>
    </figure>
  );
}

function BenefitList({
  items,
}: {
  items: {
    title: string;
    description: string;
    status: string;
    source?: string;
  }[];
}) {
  return (
    <ul className="m-0 list-none p-0">
      {items.map((item) => (
        <li
          key={item.title}
          className="border-t border-rule-soft py-4 first:border-t-0"
        >
          <div className="flex flex-wrap items-center gap-2">
            <strong className="text-[17px] text-forest">{item.title}</strong>
            <StatusTag agreed={item.status === "KDC agreed"}>
              {item.status}
            </StatusTag>
          </div>
          <p className="mt-1 text-[15px] leading-relaxed text-ink-2 sm:text-[16px]">
            {item.description}
            {item.source && (
              <>
                {" "}
                <a
                  href={`#${item.source}`}
                  className="font-bold underline underline-offset-4"
                >
                  (source)
                </a>
              </>
            )}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function ProjectPage() {
  return (
    <>
      {/* Campus overview */}
      <section className="py-14 sm:py-16 lg:py-[72px]">
        <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-6 px-6 sm:px-8">
          <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-gold-deep">
            The Campus
          </p>

          <h1 className="max-w-[15em] font-display text-[clamp(38px,4.8vw,64px)] leading-[1.02] font-black  tracking-tight text-forest">
            Rocky Mount Technology &amp; Energy Campus
          </h1>

          <div className="flex flex-col items-start gap-6 lg:flex-row lg:gap-8">
            <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-4">
              <p className="font-display text-[23px] font-bold leading-snug text-forest sm:text-[26px]">
                A proposed data center campus on City-owned land, powered by
                its own natural gas plant on the site.
              </p>
              <p className="text-[16px] leading-relaxed text-ink-2 sm:text-[18px]">
                KDC, the developer, has applied to rezone the land, with
                the City’s written authorization as landowner. KDC would
                lease the land, and the City would keep ownership. Nothing
                has been approved. This page covers what is proposed, how it
                differs from other data center projects, what would protect
                residents, and what Rocky Mount could gain.
              </p>
              <p className="text-[15px] leading-relaxed text-ink-3">
                <strong>
                  This is not the City’s website or the developer’s.
                </strong>{" "}
                It’s a page of On Rocky Mount’s Terms, a campaign run by
                Garvey Labs and initiated and funded by Carolinas Gateway
                Partnership.{" "}
                <a
                  href="#about"
                  className="font-bold underline underline-offset-4"
                >
                  Who we are
                </a>
              </p>
            </div>

            <aside className="flex min-w-0 flex-[1_1_340px] flex-col gap-4 rounded-md bg-forest p-6 text-parchment sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-mono text-[13px] font-semibold uppercase tracking-wider text-gold">
                  Where it stands
                </h2>
                <span className="inline-flex items-center rounded-full border border-parchment px-3 py-1 font-mono text-[11px] font-bold tracking-wider text-parchment">
                  IN REVIEW
                </span>
              </div>
              <p className="text-[16px] leading-relaxed text-parchment sm:text-[17px]">
                KDC filed the rezoning application, with the City’s
                authorization as landowner, on {filedDate}. City staff
                review comes next, then two public hearings.
              </p>
              <p className="text-[15px] leading-relaxed text-on-forest-2">
                Score today: 6 of 6 yes. KDC has agreed to every standard in
                writing and in principle, and they will be reflected in the
                formal applications and final agreements.
              </p>
              <a
                href="#terms"
                className="font-bold text-parchment underline underline-offset-4"
              >
                See the six terms
              </a>
            </aside>
          </div>

          <nav aria-label="On this page" className="flex flex-wrap gap-2">
            {[
              ["How it’s different", "#different"],
              ["Protections", "#protections"],
              ["Benefits", "#benefits"],
              ["Tradeoffs", "#tradeoffs"],
              ["How it’s decided", "#decision"],
              ["Questions", "#questions"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="inline-flex min-h-11 items-center rounded-full border-[1.5px] border-forest px-4 text-[14px] font-bold text-forest transition-colors hover:bg-forest hover:text-parchment sm:text-[16px]"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* How the campus would run */}
      <section className="border-y border-rule bg-white py-14 sm:py-16 lg:py-[72px]">
        <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-8 px-6 sm:px-8">
          <SectionHeading
            title="How the campus would run"
            description="It would make its own electricity and use no local water for cooling or power."
          />

          <CampusDiagram />

          <div className="grid grid-cols-1 gap-4 border-t-2 border-forest sm:grid-cols-2 xl:grid-cols-3">
            <article className="flex gap-4 py-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sand font-mono font-bold text-forest">
                01
              </div>
              <div>
                <h3 className="font-bold text-forest">City electric system</h3>
                <p className="mt-1 text-[15px] text-ink-2">
                  No power drawn from it.
                </p>
                <StatusTag>In the proposal</StatusTag>
              </div>
            </article>
            <article className="flex gap-4 py-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sand font-mono font-bold text-forest">
                02
              </div>
              <div>
                <h3 className="font-bold text-forest">
                  Drinking and non-potable water
                </h3>
                <p className="mt-1 text-[15px] text-ink-2">
                  None used for cooling or making power.
                </p>
                <StatusTag agreed>KDC agreed</StatusTag>
              </div>
            </article>
            <article className="flex gap-4 py-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sand font-mono font-bold text-forest">
                03
              </div>
              <div>
                <h3 className="font-bold text-forest">City-owned land</h3>
                <p className="mt-1 text-[15px] text-ink-2">
                  Leased, not sold. The City would stay the owner.
                </p>
                <StatusTag>In the proposal</StatusTag>
              </div>
            </article>
          </div>

          <div className="flex flex-col gap-3 border-t border-rule pt-5 text-[14px] leading-relaxed text-ink-2 sm:text-[15px]">
            <p>
              <StatusTag agreed>KDC agreed</StatusTag> Part of the six
              standards. KDC has agreed to it in writing and in principle,
              and it will be reflected in the formal applications and final
              agreements.{" "}
              <a href="#s9" className="font-bold underline underline-offset-4">
                (source)
              </a>
            </p>
            <p>
              <StatusTag>In the proposal</StatusTag> Part of the project as
              the developer has proposed it.
            </p>
            <p>
              <StatusTag>Our ask</StatusTag> Goes beyond the six standards.
              We want it added to the final agreements.
            </p>
            <p className="font-bold text-forest">
              None of this is binding until the final agreements are signed.
            </p>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section
        id="different"
        className="scroll-mt-28 border-b border-rule bg-sand py-14 sm:py-16 lg:py-[72px]"
      >
        <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-8 px-6 sm:px-8">
          <SectionHeading
            title="How it’s different from other data center projects"
            description="Many communities learn the terms after the deal is done. Rocky Mount can set them first, using the Grid-Positive Community Integration Framework."
          />

          {/* Desktop and tablet comparison table */}
          <div className="hidden overflow-hidden rounded-md border border-rule bg-white md:block">
            <table className="w-full table-fixed border-collapse text-left">
              <thead className="bg-sand">
                <tr>
                  <th className="w-[17%] px-4 py-4 text-[14px] font-extrabold text-forest lg:px-5">
                    Issue
                  </th>
                  <th className="w-[41.5%] px-4 py-4 text-[14px] font-extrabold text-forest lg:px-5">
                    Elsewhere
                  </th>
                  <th className="w-[41.5%] px-4 py-4 text-[14px] font-extrabold text-forest lg:px-5">
                    In Rocky Mount
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((item) => (
                  <tr
                    key={item.issue}
                    className="border-t border-rule-soft align-top"
                  >
                    <th className="px-4 py-5 text-[17px] font-extrabold text-forest lg:px-5">
                      {item.issue}
                    </th>
                    <td className="px-4 py-5 text-[14px] leading-relaxed text-ink-2 lg:px-5 lg:text-[15px]">
                      {item.elsewhere}
                      {item.elsewhereSource && (
                        <>
                          {" "}
                          <a
                            href={`#${item.elsewhereSource}`}
                            className="font-bold underline underline-offset-4"
                          >
                            (source)
                          </a>
                        </>
                      )}
                    </td>
                    <td className="bg-[#F9F6F0] px-4 py-5 text-[14px] leading-relaxed text-forest lg:px-5 lg:text-[15px]">
                      {item.campus}
                      <div className="mt-3">
                        <StatusTag agreed={item.agreed}>
                          {item.status}
                        </StatusTag>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile comparison cards */}
          <div className="flex flex-col gap-3 md:hidden">
            {comparisonRows.map((item) => (
              <article
                key={item.issue}
                className="overflow-hidden rounded-md border border-rule bg-white"
              >
                <h3 className="border-b border-rule bg-sand px-4 py-3 font-display text-[19px] font-extrabold text-forest">
                  {item.issue}
                </h3>
                <div className="flex flex-col gap-2 p-4">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink-3">
                    Elsewhere
                  </p>
                  <p className="text-[14px] leading-relaxed text-ink-2">
                    {item.elsewhere}
                    {item.elsewhereSource && (
                      <>
                        {" "}
                        <a
                          href={`#${item.elsewhereSource}`}
                          className="font-bold underline underline-offset-4"
                        >
                          (source)
                        </a>
                      </>
                    )}
                  </p>
                </div>
                <div className="flex flex-col gap-2 border-t border-rule-soft bg-[#F9F6F0] p-4">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-forest">
                    In Rocky Mount
                  </p>
                  <p className="text-[14px] font-medium leading-relaxed text-forest">
                    {item.campus}
                  </p>
                  <StatusTag agreed={item.agreed}>{item.status}</StatusTag>
                </div>
              </article>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="flex flex-col gap-3">
              <h3 className="font-display text-[23px] font-black text-forest">
                What the Framework is
              </h3>
              <p className="text-[16px] leading-relaxed text-ink-2">
                Garvey Labs wrote the Grid-Positive Community Integration
                Framework to spell out what a community should require
                before it says yes to a data center. It covers who pays,
                power, jobs, the environment and public accountability.
              </p>
              <p className="text-[16px] leading-relaxed text-ink-2">
                It treats water as part of the environment. In Rocky Mount
                we’ve made water its own standard, with a stricter rule.
                That’s why this scorecard has six.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="font-display text-[23px] font-black text-forest">
                What it changes
              </h3>
              <ul className="flex list-none flex-col gap-3 p-0">
                {[
                  "The terms are public before the vote.",
                  "Each promise is checked against the applications and final agreements.",
                  "Each commitment needs a way to measure it and a consequence for breaking it.",
                  "Scoring continues after approval.",
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-[16px] leading-relaxed text-ink-2">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-sm bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Resident protections */}
      <section
        id="protections"
        className="scroll-mt-28 bg-forest py-14 text-parchment sm:py-16 lg:py-[72px]"
      >
        <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-8 px-6 sm:px-8">
          <SectionHeading
            title="Protections for residents"
            description="KDC has agreed in writing and in principle to the items with a check. We’re asking for the others too. All of them belong in the final zoning conditions, lease or development agreement."
          />

          <div className="grid grid-cols-1 gap-x-12 gap-y-9 md:grid-cols-2">
            {protections.map((item) => (
              <section
                key={item.title}
                className="border-t border-forest-line pt-5"
              >
                <h3 className="mb-4 flex items-center gap-3 font-display text-[21px] font-extrabold text-parchment sm:text-[22px]">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-forest-line font-mono text-[12px] font-bold text-gold">
                    {item.icon}
                  </span>
                  {item.title}
                </h3>
                <ul className="flex list-none flex-col gap-3 p-0">
                  {item.items.map((point) => (
                    <li
                      key={point.text}
                      className="flex items-start gap-3 text-[15px] leading-relaxed text-on-forest-2 sm:text-[16px]"
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[12px] font-black ${
                          point.agreed
                            ? "bg-gold text-forest-deep"
                            : "border border-parchment text-parchment"
                        }`}
                      >
                        {point.agreed ? "✓" : "+"}
                      </span>
                      <span>
                        <span className="sr-only">
                          {point.agreed ? "KDC agreed: " : "Our ask: "}
                        </span>
                        {point.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <p className="max-w-[46em] text-[15px] leading-relaxed text-on-forest-2 sm:text-[17px]">
            Where a promise is written matters. Under North Carolina law,
            site-specific conditions need a conditional zoning district,
            and the applicant must agree to them in writing{" "}
            <a
              href="#s7"
              className="font-bold text-parchment underline underline-offset-4"
            >
              (source)
            </a>
            . Here KDC is the applicant, with the City’s written
            authorization as landowner, so KDC’s written agreement to
            the conditions binds it. The commitments also belong in the
            lease and development agreement that KDC signs.
          </p>
        </div>
      </section>

            {/* Benefits */}
      <section
        id="benefits"
        className="scroll-mt-28 py-14 sm:py-16 lg:py-[72px]"
      >
        <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-8 px-6 sm:px-8">
          <SectionHeading
            title="What Rocky Mount could gain"
            description="These depend on the project being approved and built, and on what gets signed."
          />

          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            <article className="rounded-md border border-rule bg-white p-5 sm:p-7">
              <h3 className="font-display text-[27px] font-black text-forest">
                Short term
              </h3>
              <p className="mb-4 mt-1 text-[15px] text-ink-3">
                From approval through construction
              </p>
              <BenefitList items={shortTermBenefits} />
            </article>
            <article className="rounded-md border border-rule bg-white p-5 sm:p-7">
              <h3 className="font-display text-[27px] font-black text-forest">
                Long term
              </h3>
              <p className="mb-4 mt-1 text-[15px] text-ink-3">
                Once the campus is running
              </p>
              <BenefitList items={longTermBenefits} />
            </article>
          </div>

          <div id="training" className="scroll-mt-28 flex flex-col gap-4">
            <h3 className="font-display text-[23px] font-black text-forest">
              Training goals for local residents
            </h3>
            <p className="max-w-[50em] text-[15px] leading-relaxed text-ink-2 sm:text-[17px]">
              Construction would bring an estimated 500 to 1,000 jobs{" "}
              <a
                href="#s2"
                className="font-bold underline underline-offset-4"
              >
                (source)
              </a>
              . These are the campaign’s goals for preparing local people
              for that work during the two to three years of building. They
              are goals, not signed commitments. We’ll update the numbers
              once KDC and the training partners confirm them.
            </p>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {trainingGoals.map((item, index) => (
                <article
                  key={item.title}
                  className={`flex flex-col items-start gap-3 rounded-md border bg-white p-5 sm:p-6 ${
                    index === 1
                      ? "border-2 border-forest"
                      : "border-rule"
                  }`}
                >
                  <StatusTag>Our goal</StatusTag>
                  <h4 className="font-display text-[22px] font-black text-forest">
                    {item.title}
                  </h4>
                  <p className="font-display text-[26px] font-black leading-tight text-gold-deep">
                    {item.number}
                  </p>
                  <p className="text-[15px] leading-relaxed text-ink-2">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>

            <h3 className="mt-6 font-display text-[23px] font-black text-forest">
              Local businesses and suppliers
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {localBusinessAsks.map((item) => (
                <article
                  key={item.title}
                  className="flex flex-col items-start gap-3 rounded-md border border-rule bg-white p-5 sm:p-6"
                >
                  <StatusTag>Our ask</StatusTag>
                  <h4 className="font-display text-[21px] font-black text-forest">
                    {item.title}
                  </h4>
                  <p className="text-[15px] leading-relaxed text-ink-2">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-md bg-forest p-6 text-parchment sm:flex-row sm:items-center sm:gap-12 sm:p-8">
            <h3 className="min-w-0 flex-[1_1_280px] font-display text-[clamp(30px,4.4vw,50px)] font-black leading-none text-parchment">
              Property taxes and rent
            </h3>
            <p className="min-w-0 flex-[999_1_420px] text-[15px] leading-relaxed text-on-forest-2 sm:text-[17px]">
              The developer would pay full City property taxes on
              everything it builds, including the buildings, the power
              plant and the equipment inside, and rent on land the City
              still owns. We’ll post the expected amounts here when they’re
              confirmed and public. None of this is binding yet.
            </p>
          </div>

          <p className="max-w-[48em] text-[15px] leading-relaxed text-ink-2 sm:text-[17px]">
            <strong>What about schools?</strong> Public schools get their
            local funding mainly through the county, not the City. How much
            this project adds depends on the county’s tax terms with the
            developer. Any county incentive would be the county’s
            decision, made at its own public hearing.
          </p>
        </div>
      </section>

      {/* Tradeoffs */}
      <section
        id="tradeoffs"
        className="scroll-mt-28 border-y border-rule bg-white py-14 sm:py-16 lg:py-[72px]"
      >
        <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 gap-8 px-6 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div className="flex flex-col gap-4">
            <SectionHeading
              title="The tradeoffs"
              description="A project this size changes things. You should weigh these along with the benefits."
            />
          </div>
          <dl className="m-0 border-t-2 border-forest">
            {tradeoffs.map((item) => (
              <div
                key={item.title}
                className="border-b border-rule py-5"
              >
                <dt className="mb-1 text-[19px] font-extrabold text-forest sm:text-[20px]">
                  {item.title}
                </dt>
                <dd className="m-0 text-[15px] leading-relaxed text-ink-2 sm:text-[17px]">
                  {item.description}
                  {item.title === "Most of the jobs are in construction" && (
                    <>
                      {" "}
                      <a
                        href="#training"
                        className="font-bold underline underline-offset-4"
                      >
                        See the training goals
                      </a>
                      .
                    </>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Decisions */}
      <section
        id="decision"
        className="scroll-mt-28 bg-sand py-14 sm:py-16 lg:py-[72px]"
      >
        <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-8 px-6 sm:px-8">
          <SectionHeading
            title="Two decisions, and you can weigh in on both"
            description="The City decides the rezoning. The State decides the air permits. The campus can’t operate without both."
          />

          <h3 className="font-display text-[22px] font-extrabold text-forest">
            City of Rocky Mount: rezoning
          </h3>
          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {citySteps.map((step) => (
              <li
                key={step.number}
                className={`flex min-h-[210px] flex-col gap-3 rounded-md border-t-[6px] p-5 sm:p-6 ${
                  step.canSpeak
                    ? "border-gold bg-forest text-parchment"
                    : "border-forest bg-parchment text-forest"
                }`}
              >
                <span
                  className={`font-mono text-[13px] font-semibold ${
                    step.canSpeak ? "text-gold" : "text-gold-deep"
                  }`}
                >
                  {step.number}
                </span>
                <h4 className="font-display text-[20px] font-extrabold leading-snug">
                  {step.title}
                </h4>
                <p
                  className={`text-[15px] leading-relaxed ${
                    step.canSpeak
                      ? "text-on-forest-2"
                      : "text-ink-2"
                  }`}
                >
                  {step.description}
                </p>
                {step.canSpeak && (
                  <span className="mt-auto text-[14px] font-bold text-parchment">
                    Residents can speak
                  </span>
                )}
              </li>
            ))}
          </ol>

          <h3 className="mt-4 font-display text-[22px] font-extrabold text-forest">
            State of North Carolina: air permits
          </h3>
          <div className="flex flex-col gap-3 rounded-md border-t-[6px] border-gold bg-parchment p-5 sm:p-7">
            <p className="text-[15px] leading-relaxed text-ink-2 sm:text-[17px]">
              The N.C. Department of Environmental Quality reviews the
              power plant’s emissions and takes public comment on the
              draft permit. Comments can make a difference: in August
              2026, after a hearing and a 30-day comment period, the
              state’s final permits for a Richmond County data center and
              its temporary power engines added recordkeeping and
              reporting requirements{" "}
              <a
                href="#s6"
                className="font-bold underline underline-offset-4"
              >
                (source)
              </a>
              .
            </p>
            <a
              href="https://deq.nc.gov/about/divisions/air-quality/air-quality-outreach-education/air-quality-public-engagement"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-forest underline underline-offset-4"
            >
              State air permit notices and comment periods
            </a>
          </div>

          <div className="overflow-x-auto rounded-md border border-rule bg-white">
            <table className="w-full min-w-[420px] border-collapse text-left">
              <caption className="sr-only">Key dates</caption>
              <thead className="bg-sand">
                <tr>
                  <th className="px-4 py-4 text-[14px] font-extrabold text-forest sm:px-5">
                    Key dates
                  </th>
                  <th className="px-4 py-4 text-[14px] font-extrabold text-forest sm:px-5">
                    When
                  </th>
                </tr>
              </thead>
              <tbody>
                {keyDates.map((item) => (
                  <tr
                    key={item.event}
                    className="border-t border-rule-soft"
                  >
                    <th className="px-4 py-4 text-left text-[14px] font-semibold text-ink-2 sm:px-5 sm:text-[16px]">
                      {item.event}
                    </th>
                    <td className="px-4 py-4 font-mono text-[12px] text-ink-3 sm:px-5 sm:text-[14px]">
                      {item.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-[15px] leading-relaxed text-ink-2 sm:text-[17px]">
            <a
              href="#signup"
              className="font-bold underline underline-offset-4"
            >
              Sign up
            </a>{" "}
            and we’ll email you as soon as a date is set.{" "}
            <a
              href="#speak"
              className="font-bold underline underline-offset-4"
            >
              How to speak at a hearing
            </a>
          </p>
        </div>
      </section>

            {/* Questions */}
      <section
        id="questions"
        className="scroll-mt-28 py-14 sm:py-16 lg:py-[72px]"
      >
        <div className="mx-auto flex w-full max-w-[860px] flex-col gap-7 px-6 sm:px-8">
          <SectionHeading title="Questions and answers" />

          <div className="flex flex-col gap-2.5">
            {questions.map((item) => (
              <details
                key={item.question}
                className="rounded-md border border-rule bg-white"
              >
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display text-[17px] font-extrabold text-forest marker:hidden sm:px-6 sm:text-[19px] [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-[25px] font-normal"
                  >
                    +
                  </span>
                </summary>
                <p className="px-5 pb-5 text-[15px] leading-relaxed text-ink-2 sm:px-6 sm:text-[17px]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>

          <div className="flex flex-col items-start gap-4">
            <p className="text-[16px] leading-relaxed text-ink-2 sm:text-[18px]">
              Don’t see your question? Ask it here. If we don’t have a
              published answer, you can send it to us and a person will
              read it.
            </p>
            <button
              type="button"
              data-ask-open
              className="inline-flex min-h-[48px] items-center justify-center rounded-md border-2 border-forest px-6 font-bold text-forest transition-colors hover:bg-forest hover:text-parchment"
            >
              Ask a question
            </button>
          </div>
        </div>
      </section>
    </>
  );
}