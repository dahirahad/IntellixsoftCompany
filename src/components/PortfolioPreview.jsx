/**
 * Crisp bespoke vector UI mockup illustrations for portfolio concept showcases.
 * Built strictly in Intellixsoft's palette — zero broken external image dependencies.
 */
export function PortfolioPreview({ type }) {
  if (type === 'browser') {
    return (
      <div className="h-52 w-full rounded-xl bg-[#17152b] p-4 flex flex-col justify-between border border-white/10 overflow-hidden relative">
        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#a8e10c]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
          <span className="h-2 w-24 rounded-full bg-white/10" />
        </div>
        <div className="grid grid-cols-3 gap-2.5 mt-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className={`rounded-lg p-2.5 border ${i === 1 ? 'bg-[#a8e10c] border-[#d6ff5c] text-[#17152b]' : 'bg-[#25213f] border-white/10'}`}>
              <div className={`h-14 rounded-md mb-2 ${i === 1 ? 'bg-[#17152b]/15' : 'bg-white/10'}`} />
              <div className={`h-2 w-3/4 rounded-full ${i === 1 ? 'bg-[#17152b]/60' : 'bg-white/25'}`} />
              <div className={`h-1.5 w-1/2 rounded-full mt-1.5 ${i === 1 ? 'bg-[#17152b]/35' : 'bg-white/10'}`} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'analytics') {
    const bars = [32, 48, 42, 68, 60, 82, 74, 92];
    return (
      <div className="h-52 w-full rounded-xl bg-[#17152b] p-4 flex flex-col justify-between border border-white/10">
        <div className="flex items-center justify-between text-xs text-[#c9c6da]">
          <span className="font-bold text-[#a8e10c]">Forecast Model</span>
          <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono">demo.ipynb</span>
        </div>
        <div className="flex items-end gap-2 h-28 pt-4">
          {bars.map((h, i) => (
            <div
              key={i}
              className={`flex-1 rounded-t-md transition-all ${i >= 5 ? 'bg-[#a8e10c]' : 'bg-[#2e2a58] border border-white/10'}`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <div className="flex justify-between text-[10px] font-mono text-[#c9c6da]/60">
          <span>Historical</span>
          <span className="text-[#a8e10c]">Projected Window →</span>
        </div>
      </div>
    );
  }

  if (type === 'brand') {
    return (
      <div className="h-52 w-full rounded-xl bg-[#17152b] p-4 grid grid-cols-2 gap-3 border border-white/10">
        <div className="rounded-lg bg-[#a8e10c] text-[#17152b] p-3 flex flex-col justify-between">
          <span className="text-3xl font-extrabold tracking-tighter leading-none">Aa</span>
          <span className="text-[11px] font-bold uppercase tracking-wider">Type System</span>
        </div>
        <div className="flex flex-col gap-2.5">
          <div className="flex-1 rounded-lg bg-[#2e2a58] border border-white/15 p-2.5 flex items-center justify-center">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#17152b] text-[#a8e10c] text-xs font-extrabold shadow-[-3px_3px_0_#a8e10c]">IX</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 h-10">
            <span className="rounded-md bg-[#f3efe6]" />
            <span className="rounded-md bg-[#a8e10c]" />
            <span className="rounded-md bg-[#25213f] border border-white/15" />
          </div>
        </div>
      </div>
    );
  }

  if (type === 'funnel') {
    return (
      <div className="h-52 w-full rounded-xl bg-[#17152b] p-4 flex flex-col justify-center gap-2.5 border border-white/10">
        {[
          { label: 'Search & Paid Reach', w: '100%', c: 'bg-[#2e2a58] text-[#f3efe6]' },
          { label: 'Targeted Landing Page', w: '78%', c: 'bg-[#25213f] border border-white/15 text-[#f3efe6]' },
          { label: 'Qualified Enquiries', w: '56%', c: 'bg-[#a8e10c] text-[#17152b]' },
        ].map((step) => (
          <div key={step.label} className="mx-auto text-center rounded-lg py-2.5 px-3 text-xs font-bold tracking-tight" style={{ width: step.w }}>
            <div className={`rounded-lg py-2.5 px-2 ${step.c}`}>{step.label}</div>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'video') {
    return (
      <div className="h-52 w-full rounded-xl bg-[#17152b] p-4 flex flex-col justify-between border border-white/10">
        <div className="flex-1 rounded-lg bg-[#25213f] border border-white/10 grid place-items-center relative overflow-hidden">
          <div className="h-12 w-12 rounded-full bg-[#a8e10c] text-[#17152b] grid place-items-center shadow-lg">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 ml-0.5" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
          <span className="absolute bottom-2 right-2 rounded bg-[#17152b]/90 px-1.5 py-0.5 text-[10px] font-mono text-[#c9c6da]">16:9</span>
        </div>
        <div className="mt-3 flex gap-1.5">
          <div className="h-3 w-1/4 rounded bg-[#a8e10c]" />
          <div className="h-3 w-2/5 rounded bg-[#2e2a58]" />
          <div className="h-3 w-1/3 rounded bg-white/15" />
        </div>
      </div>
    );
  }

  return (
    <div className="h-52 w-full rounded-xl bg-[#17152b] p-4 flex flex-col justify-center gap-2.5 border border-white/10">
      <div className="self-start max-w-[78%] rounded-2xl rounded-bl-sm bg-[#25213f] border border-white/10 px-3.5 py-2 text-xs text-[#f3efe6]">
        Hi, what services do you offer?
      </div>
      <div className="self-end max-w-[82%] rounded-2xl rounded-br-sm bg-[#a8e10c] px-3.5 py-2 text-xs font-bold text-[#17152b]">
        Instant reply: Web, ML, Design, Marketing &amp; Automation. Want a quick quote?
      </div>
      <div className="self-start max-w-[68%] rounded-2xl rounded-bl-sm bg-[#2e2a58] border border-white/10 px-3.5 py-2 text-[11px] text-[#c9c6da]">
        Handoff ready → Team notified
      </div>
    </div>
  );
}
