"use client";

import { useEffect, useState } from "react";

type Network = { difficulty: number | null } | "loading";

const pad = (n: number) => String(n).padStart(2, "0");

/** XUNI finds count from :55 to :05 around each hour. */
function xuniWindow(now: Date) {
  const second = now.getUTCMinutes() * 60 + now.getUTCSeconds();
  const open = second >= 55 * 60 || second < 5 * 60;
  const target = second < 5 * 60 ? 5 * 60 : second < 55 * 60 ? 55 * 60 : 65 * 60;
  const left = target - second;
  return { open, left: `${pad(Math.floor(left / 60))}:${pad(left % 60)}` };
}

export default function NetworkStatus() {
  const [network, setNetwork] = useState<Network>("loading");
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    let live = true;
    const load = () =>
      fetch("/api/network")
        .then((res) => (res.ok ? res.json() : Promise.reject(new Error("bad status"))))
        .then((data: { difficulty: number | null }) => live && setNetwork(data))
        .catch(() => live && setNetwork({ difficulty: null }));
    load();
    const poll = setInterval(load, 60_000);
    const clock = setInterval(() => setNow(new Date()), 1000);
    return () => {
      live = false;
      clearInterval(poll);
      clearInterval(clock);
    };
  }, []);

  const loading = network === "loading";
  const difficulty = loading ? null : network.difficulty;
  const xuni = now && xuniWindow(now);

  const facts = [
    {
      label: "Difficulty",
      value: loading ? "..." : (difficulty?.toLocaleString("en-US") ?? "n/a"),
      hint: "network target",
      tone: difficulty ? "text-green" : "text-dim",
    },
    {
      label: "XenBlocks",
      value: loading ? "..." : difficulty ? "ONLINE" : "NO REPLY",
      hint: "central server",
      tone: loading ? "text-dim" : difficulty ? "text-green" : "text-amber",
    },
    {
      label: "XUNI window",
      value: xuni?.left ?? "--:--",
      hint: xuni?.open ? "until it closes" : "until it opens",
      tone: xuni?.open ? "text-green" : "text-foreground",
    },
  ];

  return (
    <section aria-label="XenBlocks network right now">
      <p className="text-[10px] text-dim tracking-[0.16em] uppercase mb-3">
        LIVE :: XENBLOCKS_NETWORK
      </p>
      <dl className="grid grid-cols-1 sm:grid-cols-3 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10">
        {facts.map((fact) => (
          <div key={fact.label} className="bg-[rgba(6,14,22,0.88)] px-4 py-4">
            <dt className="text-[10px] tracking-[0.12em] text-dim uppercase">{fact.label}</dt>
            <dd className={`text-2xl font-semibold font-display tabular-nums ${fact.tone}`}>
              {fact.value}
            </dd>
            <dd className="text-[10px] text-dim">{fact.hint}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
