export default function PlaybooksPage() {
  return (
    <div className="grid gap-8 max-w-3xl">
      <h1 className="text-2xl font-semibold">Playbooks</h1>

      <section className="border rounded p-4">
        <h2 className="font-medium">Prototype under ?20K (No-code)</h2>
        <ol className="list-decimal pl-6 text-sm text-slate-700 mt-2">
          <li>Bubble front-end with profile form and result cards.</li>
          <li>Use simple rule engine for 5 jurisdictions.</li>
          <li>Stripe for $199/month subscription gating.</li>
          <li>Zapier to generate PDF reports and email.</li>
        </ol>
      </section>

      <section className="border rounded p-4">
        <h2 className="font-medium">Growth: X marketing + UAE base</h2>
        <ul className="list-disc pl-6 text-sm text-slate-700 mt-2">
          <li>Daily 30s clips breaking down ethical arbitrage case studies.</li>
          <li>Host monthly UAE roundtable with banks and law firms.</li>
          <li>Lead magnet: "Nomad Substance Checklist" PDF.</li>
        </ul>
      </section>

      <section className="border rounded p-4">
        <h2 className="font-medium">Pivots: REE/CBDC integrations</h2>
        <ul className="list-disc pl-6 text-sm text-slate-700 mt-2">
          <li>Rare earth export (REE) compliance scoring for trade finance.</li>
          <li>CBDC rails with travel-rule attestations and proof-of-reserve hooks.</li>
          <li>Bank partner API to pre-screen clients for onboarding.</li>
        </ul>
      </section>
    </div>
  );
}
