
export default function SourcesPage() {
  return (
    <section className="py-[72px] pb-24">
      <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-7 px-6 sm:px-8">
        <p className="font-mono text-[14px] font-semibold uppercase tracking-[0.14em] text-gold-deep">Sources</p>
        <h1 className="max-w-[850px] font-display text-[clamp(38px,4.5vw,60px)] font-black leading-[0.98] tracking-[-0.005em] text-forest [font-stretch:112%]">
  Every number, with its source.
</h1>
        <p className="max-w-[38em] text-[20px] leading-[1.55] text-ink-2">No number appears on this site without a row on this page. Wherever we use one, it links here.</p>

        <div className="mt-3 overflow-x-auto rounded-md border border-rule bg-white">
          <table className="w-full min-w-[760px] border-collapse text-left text-[16px]">
            <caption className="sr-only">Statistics and quotes used on this site, with sources</caption>
            <thead className="bg-forest text-parchment">
              <tr>
                {["Claim", "Figure", "Source", "Link", "Date accessed"].map((heading) => (
                  <th key={heading} scope="col" className="px-4 py-4 text-[14px] font-extrabold uppercase tracking-[0.04em] sm:px-5">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr id="s1">
                <td className="px-4 py-5 text-ink-2 sm:px-5">[CLAIM, as worded on the page]</td>
                <td className="px-4 py-5 font-mono text-[15px] text-ink-3 sm:px-5">[FIGURE]</td>
                <td className="px-4 py-5 text-ink-2 sm:px-5">[SOURCE NAME]</td>
                <td className="px-4 py-5 sm:px-5">
                  <a href="#sources" className="font-bold text-forest underline underline-offset-4">[LINK]</a>
                </td>
                <td className="px-4 py-5 font-mono text-[15px] text-ink-3 sm:px-5">[DATE]</td>
              </tr>
              <tr className="bg-[#F9F6F0]">
                <td colSpan={5} className="px-4 py-4 text-[16px] leading-relaxed text-ink-3 sm:px-5">We add a row here before any new number appears on the site. Each row has an anchor, so a page can link straight to it.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-2 flex flex-wrap gap-5">
          <article className="flex min-w-0 flex-[1_1_340px] flex-col gap-2 rounded-md border border-rule bg-white p-6">
            <h2 className="font-display text-[19px] font-extrabold text-forest">Found an error?</h2>
            <p className="text-[16px] leading-relaxed text-ink-2">Email us at <strong className="text-forest">[CONTACT EMAIL]</strong>. We correct mistakes in the open and note the change on this page.</p>
          </article>
          <article className="flex min-w-0 flex-[1_1_340px] flex-col gap-2 rounded-md border border-rule bg-white p-6">
            <h2 className="font-display text-[19px] font-extrabold text-forest">Documents we score</h2>
            <p className="text-[16px] leading-relaxed text-ink-2">When an application or agreement is filed, we’ll link the official copy here next to its score.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
