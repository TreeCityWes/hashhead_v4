import { RIG } from "@/lib/rig";

const low = Math.min(...RIG.sample);
const high = Math.max(...RIG.sample);
const spark = RIG.sample
  .map((rate, i) => {
    const x = (i / (RIG.sample.length - 1)) * 324;
    const y = 34 - ((rate - low) / (high - low)) * 28;
    return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
  })
  .join(" ");

export default function TreeMinerDashboard() {
  return (
    <div className="miner-frame text-left">
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-green/20">
        <div className="flex items-center gap-3 min-w-0">
          <span className="w-7 h-7 rounded-md bg-green text-[#041019] font-bold grid place-items-center font-display">
            T
          </span>
          <div className="min-w-0">
            <p className="text-[11px] tracking-[0.18em] uppercase text-foreground">
              HASHHEAD // TREEMINER
            </p>
            <p className="text-[10px] text-dim font-mono truncate">LOCAL_OPS::42069</p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden sm:flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#52d5ff]" />
            <span className="w-2 h-2 rounded-full bg-[#ff7ad9]" />
            <span className="w-2 h-2 rounded-full bg-green" />
          </span>
          <span className="badge">
            <span className="status-online" />
            NETWORK ONLINE
          </span>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-4 p-4 md:p-5">
        <div>
          <p className="text-[10px] text-dim tracking-[0.16em] uppercase mb-2">
            [01] :: ACTIVE_RIG
          </p>
          <h3 className="text-3xl sm:text-4xl font-semibold glitch-text font-display mb-2">
            TREEMINER
          </h3>
          <p className="text-[10px] text-dim font-mono break-all">
            0xYourAddress · http://127.0.0.1:42069
          </p>
        </div>
        <div className="lg:text-right">
          <p className="text-[10px] text-dim tracking-[0.16em] uppercase mb-1">
            Combined throughput
          </p>
          <p className="text-4xl sm:text-5xl font-semibold text-green font-display leading-none">
            {RIG.hashrate}
            <span className="text-lg text-dim ml-2">kH/s</span>
          </p>
          <p className="text-[10px] text-dim font-mono mt-2">
            GPU {RIG.hashrate} kH/s // CPU 0.00 kH/s
          </p>
        </div>
      </div>

      <div className="px-4 md:px-5 pb-4">
        <div className="flex items-center justify-between text-[10px] text-dim font-mono mb-1">
          <span>THROUGHPUT // 1 MIN</span>
          <span>{low.toFixed(2)} — {high.toFixed(2)} kH/s</span>
        </div>
        <svg
          viewBox="0 0 324 40"
          preserveAspectRatio="none"
          className="w-full h-10 overflow-visible"
          aria-hidden="true"
        >
          <path d={spark} fill="none" stroke="rgba(111,244,196,0.9)" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-cyan/10 border-y border-cyan/10">
        {[
          ["DIFFICULTY", RIG.difficulty, "network target"],
          ["XNM FINDS", RIG.xnm, "this session"],
          ["XUNI FINDS", RIG.xuni, "this session"],
          ["Q_XNM", RIG.queuedXnm, "secured locally"],
          ["Q_XUNI", RIG.queuedXuni, "secured locally"],
          ["UPTIME", RIG.uptime, "current process"],
        ].map(([label, value, hint]) => (
          <div key={label} className="bg-[rgba(8,16,24,0.9)] px-3 py-3">
            <p className="text-[9px] tracking-[0.14em] text-dim uppercase">{label}</p>
            <p className="text-lg text-green font-semibold font-display">{value}</p>
            <p className="text-[9px] text-dim/80">{hint}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1.5fr_0.5fr] gap-0">
        <div className="p-4 md:p-5 overflow-x-auto">
          <p className="text-[10px] text-dim tracking-[0.16em] uppercase mb-3">
            [02] :: ENGINE — CUDA STREAM TELEMETRY
          </p>
          <table className="w-full text-[11px] font-mono min-w-[460px]">
            <thead className="text-dim">
              <tr className="border-b border-cyan/15">
                <th className="text-left font-normal py-2 pr-3">DEVICE</th>
                <th className="text-left font-normal py-2 pr-3">STREAM</th>
                <th className="text-left font-normal py-2 pr-3">MEMORY</th>
                <th className="text-left font-normal py-2 pr-3">HASHRATE</th>
                <th className="text-left font-normal py-2">WORK</th>
              </tr>
            </thead>
            <tbody className="text-foreground">
              {RIG.gpus.flatMap((gpu) =>
                gpu.streams.map((rate, stream) => (
                  <tr
                    key={`${gpu.id}-${stream}`}
                    className="border-b border-cyan/10 last:border-b-0"
                  >
                    <td className="py-2.5 pr-3">{gpu.name}</td>
                    <td className="pr-3 text-green">{stream}</td>
                    <td className="pr-3">{RIG.streamMemory}</td>
                    <td className="pr-3 text-green">{rate} kH/s</td>
                    <td>live</td>
                  </tr>
                )),
              )}
            </tbody>
          </table>
        </div>
        <div className="p-4 md:p-5 border-t lg:border-t-0 lg:border-l border-cyan/10 space-y-2.5 text-[11px]">
          <p className="text-[10px] text-dim tracking-[0.16em] uppercase mb-3">DELIVERY CHANNEL</p>
          {[
            ["Network", "ONLINE"],
            ["Last submission", "ACCEPTED"],
            ["Secured queue", "0 finds"],
            ["CPU sidecar", "0 workers"],
            ["CUDA streams", "4"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-center justify-between gap-3">
              <span className="text-dim">{k}</span>
              <span className="text-green font-mono">{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
