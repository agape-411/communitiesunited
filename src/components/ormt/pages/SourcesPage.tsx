
const filedDate = "December 15, 2026";

const sources = [
  {
    id: "s1",
    claim: "Starting size of the data center",
    figure: "500 megawatts",
    source: "Developer’s proposal and rezoning application",
    linkText: "[LINK TO CITY DOCUMENT]",
    href: null,
    accessed: filedDate,
  },
  {
    id: "s2",
    claim: "Estimated construction jobs on the campus",
    figure: "500 to 1,000",
    source: "Developer’s estimate, City fact sheet",
    linkText: "[LINK TO CITY DOCUMENT]",
    href: null,
    accessed: filedDate,
  },
  {
    id: "s3",
    claim:
      "Workers at a typical data center building in Virginia: at the peak of construction, and once it’s open",
    figure: "About 1,500, then about 50",
    source:
      "Joint Legislative Audit and Review Commission (JLARC), Virginia, 2024",
    linkText: "Report summary",
    href: "https://jlarc.virginia.gov/pdfs/summary/Rpt598Sum-1.pdf",
    accessed: "Dec 9, 2026",
  },
  {
    id: "s4",
    claim:
      "Possible added monthly generation and transmission costs for a typical Dominion Energy home in Virginia by 2040",
    figure: "$14 to $37",
    source: "JLARC, 2024",
    linkText: "Report summary",
    href: "https://jlarc.virginia.gov/pdfs/summary/Rpt598Sum-1.pdf",
    accessed: "Dec 9, 2026",
  },
  {
    id: "s5",
    claim:
      "Value of Virginia’s sales tax exemption for data centers in fiscal year 2023",
    figure: "$928 million",
    source: "JLARC, 2024",
    linkText: "Report summary",
    href: "https://jlarc.virginia.gov/pdfs/summary/Rpt598Sum-1.pdf",
    accessed: "Dec 9, 2026",
  },
  {
    id: "s6",
    claim:
      "State comment period and final air permits for a Richmond County, NC data center and its temporary power engines",
    figure: "30 days",
    source:
      "N.C. Department of Environmental Quality, August 28, 2026",
    linkText: "Press release",
    href: "https://www.deq.nc.gov/news/press-releases/2026/08/28/ncdeqs-division-air-quality-requires-additional-monitoring-testing-final-air-quality-permits-amazon",
    accessed: "Dec 9, 2026",
  },
  {
    id: "s7",
    claim:
      "A conditional zoning district must be requested by the property’s owner, and its conditions need the applicant’s written consent",
    figure: "N.C.G.S. 160D-703",
    source: "North Carolina General Assembly",
    linkText: "Statute",
    href: "https://ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_160D/GS_160D-703.html",
    accessed: "Dec 9, 2026",
  },
  {
    id: "s8",
    claim:
      "Time limit for public comment at a Rocky Mount City Council meeting",
    figure: "3 minutes",
    source: "City of Rocky Mount, Council agenda, May 22, 2023",
    linkText: "Agenda",
    href: "https://rockymountnc.gov/RockyMountNC/Documents/CityClerk/CouncilMeetings/2023/Action/2023-05-22%20-%20Action%20Agenda.pdf",
    accessed: "Dec 9, 2026",
  },
  {
    id: "s9",
    claim:
      "KDC has agreed to all six standards in writing and in principle",
    figure: "6 of 6",
    source:
      "KDC’s agreement in principle. To be checked against the formal applications and the final agreements.",
    linkText: "Each document will be linked here when it’s public",
    href: null,
    accessed: filedDate,
  },
];

const email = "contact@rockymountonourterms.com";

export default function SourcesPage() {
  return (
    <main className="bg-[var(--parchment)] text-[var(--ink)]">
      <section className="px-5 pt-[72px] pb-24 sm:px-8 lg:px-12">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7">
          <div className="font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--gold-deep)]">
            Sources
          </div>

          <h1 className="max-w-[1000px] text-[clamp(38px,4.8vw,64px)] leading-[1.04] font-extrabold tracking-[-0.035em]">
            Every number, with its source.
          </h1>

          <p className="max-w-[760px] text-[18px] leading-[1.55] text-[var(--ink-2)] sm:text-[20px]">
            No number appears on this site without a row on this page.
            Wherever we use one, it links here.
          </p>

          {/* Sources table */}
          <div className="mt-3 w-full overflow-x-auto rounded-[4px] border border-[var(--rule)] bg-white">
            <table className="w-full min-w-[950px] border-collapse text-left text-[14px] leading-[1.5]">
              <caption className="sr-only">
                Statistics and quotes used on this site, with sources
              </caption>

              <thead className="bg-[var(--forest)] text-[var(--parchment)]">
                <tr>
                  {["Claim", "Figure", "Source", "Link", "Date accessed"].map(
                    (heading) => (
                      <th
                        key={heading}
                        scope="col"
                        className="border-b border-[var(--forest-line)] px-4 py-4 text-[11px] font-semibold uppercase tracking-[0.12em]"
                      >
                        {heading}
                      </th>
                    )
                  )}
                </tr>
              </thead>

              <tbody>
                {sources.map((item) => (
                  <tr
                    key={item.id}
                    id={item.id}
                    className="scroll-mt-[110px] border-b border-[var(--rule)] align-top last:border-b-0 hover:bg-[var(--parchment)]/60"
                  >
                    <td className="w-[27%] px-4 py-5 font-semibold text-[var(--ink)]">
                      {item.claim}
                    </td>

                    <td className="w-[15%] px-4 py-5 font-mono text-[13px] font-semibold text-[var(--forest)]">
                      {item.figure}
                    </td>

                    <td className="w-[24%] px-4 py-5 text-[var(--ink-2)]">
                      {item.source}
                    </td>

                    <td className="w-[18%] px-4 py-5">
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[var(--forest)] underline decoration-[var(--gold)] decoration-2 underline-offset-4 transition-colors hover:text-[var(--gold-deep)]"
                        >
                          {item.linkText}
                        </a>
                      ) : (
                        <span className="font-mono text-[11px] text-[var(--gold-deep)]">
                          {item.linkText}
                        </span>
                      )}
                    </td>

                    <td className="whitespace-nowrap px-4 py-5 font-mono text-[11px] text-[var(--ink-3)]">
                      {item.accessed}
                    </td>
                  </tr>
                ))}

                <tr className="bg-[var(--sand)]">
                  <td
                    colSpan={5}
                    className="px-4 py-5 text-[13px] leading-[1.6] text-[var(--ink-2)]"
                  >
                    We add a row here before any new number appears on the
                    site. Each row has an anchor, so a page can link straight
                    to it.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-[12px] text-[var(--ink-3)] sm:hidden">
            Swipe horizontally across the table to view all five columns.
          </p>

          {/* Supporting information cards */}
          <div className="mt-3 grid grid-cols-1 gap-5 md:grid-cols-2">
            <article className="flex min-w-0 flex-col gap-3 border border-[var(--rule)] bg-white p-6 sm:p-7">
              <h2 className="text-[19px] font-extrabold tracking-[-0.02em]">
                Found an error?
              </h2>

              <p className="text-[15px] leading-[1.65] text-[var(--ink-2)]">
                Email us at{" "}
                <strong className="break-all">
                  <a
                    href={`mailto:${email}`}
                    className="text-[var(--forest)] underline decoration-[var(--gold)] decoration-2 underline-offset-4"
                  >
                    {email}
                  </a>
                </strong>
                . We correct mistakes in the open and note the change on this
                page.
              </p>
            </article>

            <article className="flex min-w-0 flex-col gap-3 border border-[var(--rule)] bg-white p-6 sm:p-7">
              <h2 className="text-[19px] font-extrabold tracking-[-0.02em]">
                Documents we score
              </h2>

              <p className="text-[15px] leading-[1.65] text-[var(--ink-2)]">
                We’ll link the official copy of the rezoning application, the
                City’s agreements and the state air permits here as each one
                is public.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
