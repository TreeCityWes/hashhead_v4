import CopyCommand from "./CopyCommand";

export interface InstallStep {
  label: string;
  code: string;
  note?: React.ReactNode;
}

export default function InstallSteps({ steps }: { steps: InstallStep[] }) {
  return (
    <ol className="min-w-0 space-y-4">
      {steps.map((step, i) => (
        <li
          key={step.label}
          className="min-w-0 border-t border-cyan/10 pt-4 first:border-t-0 first:pt-0"
        >
          <p className="text-[10px] text-cyan uppercase tracking-wider mb-2">
            {String(i + 1).padStart(2, "0")} :: {step.label}
          </p>
          <CopyCommand code={step.code} label={step.label} />
          {step.note && (
            <p className="text-xs text-dim leading-relaxed mt-3">{step.note}</p>
          )}
        </li>
      ))}
    </ol>
  );
}
