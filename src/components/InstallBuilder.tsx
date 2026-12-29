"use client";

import { useState } from "react";
import { TREEMINER, isEvmAddress } from "@/lib/constants";
import { BUILD_TOOLS, DEFAULT_INSTALL, installSteps } from "@/lib/install";
import type { Gpu, Reach, Tuning } from "@/lib/install";
import InstallSteps from "./InstallSteps";

function Choice<T extends string>({
  legend,
  name,
  value,
  options,
  onChange,
  help,
}: {
  legend: string;
  name: string;
  value: T;
  options: readonly (readonly [T, string])[];
  onChange: (value: T) => void;
  help?: string;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="text-xs text-foreground mb-2">{legend}</legend>
      <div className="segmented w-full">
        {options.map(([id, label]) => (
          <label key={id}>
            <input
              type="radio"
              className="sr-only"
              name={name}
              value={id}
              checked={value === id}
              onChange={() => onChange(id)}
            />
            {label}
          </label>
        ))}
      </div>
      {help && <p className="text-xs text-dim leading-relaxed mt-2">{help}</p>}
    </fieldset>
  );
}

export default function InstallBuilder() {
  const [gpu, setGpu] = useState<Gpu>("nvidia");
  const [address, setAddress] = useState("");
  const [reach, setReach] = useState<Reach>("local");
  const [stats, setStats] = useState<"off" | "on">("off");
  const [tuning, setTuning] = useState<Tuning>("default");

  const trimmed = address.trim();
  const valid = isEvmAddress(trimmed);
  const invalid = trimmed !== "" && !valid;

  const [clone, configure, build, mine] = installSteps({
    gpu,
    address: valid ? trimmed : DEFAULT_INSTALL.address,
    reach,
    upload: stats === "on",
    tuning,
  });

  const steps = [
    {
      ...BUILD_TOOLS,
      note:
        gpu === "nvidia"
          ? "Ubuntu, Debian or WSL2. You also need the CUDA toolkit, version 12 or 13. RTX 50 cards need 12.8 or newer."
          : "Ubuntu or Debian. You also need ROCm 5.7 or newer with HIP, and CMake 3.21 or newer.",
    },
    clone,
    configure,
    { ...build, note: "The first build also compiles the libraries it depends on." },
    {
      ...mine,
      note: valid
        ? `Then open ${TREEMINER.dashboardUrl} on the mining machine.`
        : "Add your mining address to complete this command.",
    },
  ];

  return (
    <div className="grid gap-8 lg:gap-12 lg:grid-cols-[20rem_minmax(0,1fr)]">
      <div className="grid content-start gap-6">
        <Choice
          legend="Your GPU"
          name="gpu"
          value={gpu}
          options={[
            ["nvidia", "NVIDIA"],
            ["amd", "AMD"],
          ]}
          onChange={setGpu}
        />
        <div>
          <label htmlFor="miner-address" className="block text-xs text-foreground mb-2">
            Mining address
          </label>
          <input
            id="miner-address"
            className="field"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            placeholder="0x..."
            autoComplete="off"
            spellCheck={false}
            aria-invalid={invalid}
            aria-describedby="miner-address-help"
          />
          <p
            id="miner-address-help"
            role="status"
            className={`text-xs leading-relaxed mt-2 ${invalid ? "text-amber" : "text-dim"}`}
          >
            {invalid
              ? "Not a full address yet. It should be 0x followed by 40 letters and numbers."
              : "Filled into the last command. It never leaves this page."}
          </p>
        </div>
        <Choice
          legend="Open the console from"
          name="reach"
          value={reach}
          options={[
            ["local", "This machine"],
            ["lan", "My network"],
          ]}
          onChange={setReach}
          help={
            reach === "lan"
              ? `The console has no login. Firewall port ${TREEMINER.dashboardPort} so only your network can reach it.`
              : undefined
          }
        />
        <Choice
          legend="Stats upload"
          name="stats"
          value={stats}
          options={[
            ["off", "Off"],
            ["on", "On"],
          ]}
          onChange={setStats}
          help={
            stats === "on"
              ? "Sends rig stats, machine ID and your wallet address to woodyminer.com about every 60 seconds."
              : undefined
          }
        />
        {gpu === "nvidia" && (
          <Choice
            legend="Tuning"
            name="tuning"
            value={tuning}
            options={[
              ["default", "Default"],
              ["streams", "2 streams"],
              ["rtx3060", "RTX 3060"],
            ]}
            onChange={setTuning}
            help={
              tuning === "rtx3060"
                ? "The settings our two RTX 3060 12 GB cards run."
                : undefined
            }
          />
        )}
      </div>
      <InstallSteps steps={steps} />
    </div>
  );
}
