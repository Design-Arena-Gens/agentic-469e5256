import { AnalysisResult } from "@/lib/analysis";

export default function Results({ result }: { result: AnalysisResult | null }) {
  if (!result) return null;
  return (
    <div className="mt-10 grid gap-10">
      <section>
        <h2 className="text-xl font-semibold mb-3">Opportunities</h2>
        <div className="grid gap-4">
          {result.opportunities.map((o, i) => (
            <div key={i} className="border rounded p-4">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-medium">{o.title}</h3>
                <span className={`text-xs px-2 py-0.5 rounded bg-slate-100`}>{o.riskLevel}</span>
              </div>
              <p className="text-sm text-slate-700 mb-2">{o.description}</p>
              <div className="text-xs text-slate-600 flex flex-wrap gap-2 mb-2">
                {o.jurisdictions.map((j) => (
                  <span key={j} className="rounded bg-slate-100 px-2 py-0.5">{j}</span>
                ))}
              </div>
              <p className="text-sm"><span className="font-medium">Estimated benefit:</span> {o.estimatedBenefit}</p>
              <p className="text-sm mt-2"><span className="font-medium">Prerequisites:</span> {o.prerequisites.join(", ")}</p>
              <p className="text-sm mt-1"><span className="font-medium">Compliance notes:</span> {o.complianceNotes.join(", ")}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">Risk Exposures</h2>
        <div className="grid gap-4">
          {result.risks.map((r, i) => (
            <div key={i} className="border rounded p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">{r.category}</h3>
                <span className="text-xs px-2 py-0.5 rounded bg-slate-100">{r.severity}</span>
              </div>
              <p className="text-sm text-slate-700 mt-1">{r.details}</p>
              <p className="text-sm mt-2"><span className="font-medium">Mitigations:</span> {r.mitigations.join(", ")}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">Macro Insights</h2>
        <ul className="list-disc pl-5 text-sm text-slate-700">
          {result.macro.map((m, i) => (
            <li key={i}>
              <span className="font-medium">{m.headline}:</span> {m.takeaway}
            </li>
          ))}
        </ul>
      </section>

      <p className="text-xs text-slate-500 border-t pt-4">{result.disclaimer}</p>
    </div>
  );
}
