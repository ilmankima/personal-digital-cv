import { marqueeRowOne, marqueeRowTwo } from '@/data/portfolioData';

export function Marquee() {
  const rowOneLoop = [...marqueeRowOne, ...marqueeRowOne];
  const rowTwoLoop = [...marqueeRowTwo, ...marqueeRowTwo];

  return (
    <section
      id="marquee"
      aria-label="Sorotan kompetensi"
      className="marquee-wrapper relative overflow-x-clip bg-[var(--paper)] py-6"
    >
      <div className="-rotate-[0.8deg] scale-[1.01] space-y-0">
        {/* Top Row: Light Sky text on Soft Slate */}
        <div className="overflow-hidden border-y border-[var(--line-dark)] bg-[var(--night)] py-4">
          <div className="animate-marquee-top flex w-max items-center gap-8 whitespace-nowrap font-mono text-sm font-semibold tracking-[0.18em] text-[#BAE6FD] uppercase sm:text-base">
            {rowOneLoop.map((item, idx) => (
              <span key={`r1-${idx}`} className="inline-flex items-center gap-8">
                <span>{item}</span>
                <span aria-hidden="true" className="text-[var(--sky)]">
                  {'/'}
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Row: Slate Ink text on Mist Sky */}
        <div className="overflow-hidden border-b border-[var(--line)] bg-[#BAE6FD] py-4">
          <div className="animate-marquee-bottom flex w-max items-center gap-8 whitespace-nowrap font-mono text-sm font-bold tracking-[0.18em] text-[var(--night)] uppercase sm:text-base">
            {rowTwoLoop.map((item, idx) => (
              <span key={`r2-${idx}`} className="inline-flex items-center gap-8">
                <span>{item}</span>
                <span aria-hidden="true" className="text-[var(--blue-deep)]">
                  •
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
