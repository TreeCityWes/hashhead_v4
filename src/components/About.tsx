"use client";

import { motion } from "framer-motion";
import { SOCIAL_LINKS } from "@/lib/constants";
import SectionHeader from "./SectionHeader";

const socials = [
  { cmd: "open --twitter", handle: "@treecitywes", url: SOCIAL_LINKS.twitter },
  { cmd: "open --github", handle: "TreeCityWes", url: SOCIAL_LINKS.github },
  { cmd: "open --telegram", handle: "TreeRootCity", url: SOCIAL_LINKS.telegram },
  { cmd: "open --youtube", handle: "@treecitywes", url: SOCIAL_LINKS.youtube },
];

export default function About() {
  return (
    <section className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader number="03" title="ABOUT" subtitle="whoami" />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.25 }}
          className="panel p-6 md:p-8 grid lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] gap-x-12"
        >
          <div>
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 border border-cyan/45 rounded-xl flex items-center justify-center text-green text-lg font-bold shrink-0">
                W
              </div>
              <div>
                <h3 className="text-2xl font-semibold glitch-text font-display">
                  TreeCityWes
                </h3>
                <p className="text-dim text-xs tracking-wider uppercase">
                  miner // screener // hashhead
                </p>
              </div>
            </div>

            <div className="space-y-3 mb-7 lg:mb-0 text-sm text-dim leading-relaxed">
              <p>
                <span className="text-green">&gt;</span> Builder behind HashHead.io —
                focused on XenBlocks mining and X1 blockchain tooling.
              </p>
              <p>
                <span className="text-green">&gt;</span> Last six months:{" "}
                <a href="#treeminer" className="text-cyan hover:text-foreground">
                  TreeMiner
                </a>{" "}
                (outage-proof GPU miner) and{" "}
                <a
                  href="https://x1.ninja"
                  className="text-cyan hover:text-foreground"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  x1.ninja
                </a>{" "}
                (premier DEX screener for X1).
              </p>
              <p>
                <span className="text-green">&gt;</span> Open-source operator tools for
                XNM/XUNI mining, XDEX analytics, token launch, and community agents.
              </p>
            </div>

          </div>

          <div className="border-t border-cyan/20 pt-4 lg:border-t-0 lg:pt-0 lg:border-l lg:pl-10 self-center">
            {socials.map((s) => (
              <a
                key={s.cmd}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 py-2 px-3 -mx-1.5 text-sm rounded-lg hover:bg-cyan/8 group"
              >
                <span className="text-green">$</span>
                <span className="text-dim group-hover:text-cyan">{s.cmd}</span>
                <span className="text-cyan">{s.handle}</span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
