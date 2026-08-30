/**
 * Vertical step-flow diagram used to illustrate "how this ingredient acts
 * on the skin" as a simple numbered sequence (成分 → 肌表面に広がる → ... )
 * instead of a wall of text.
 */
export default function StepFlowDiagram({ steps }: { steps: string[] }) {
  if (steps.length === 0) return null;

  return (
    <ol className="relative ml-4 border-l-2 border-emerald-200">
      {steps.map((step, index) => (
        <li key={index} className="mb-6 ml-6 last:mb-0">
          <span className="absolute -left-4 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-sm font-bold text-white ring-4 ring-white">
            {index + 1}
          </span>
          <p className="pt-1 text-slate-700">{step}</p>
        </li>
      ))}
    </ol>
  );
}
