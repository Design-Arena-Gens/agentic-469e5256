export default function PricingPage() {
  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-semibold">Pricing</h1>
      <p className="text-slate-600 mt-2">Choose a plan that scales with you.</p>

      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <div className="border rounded p-6">
          <h2 className="font-medium">Free</h2>
          <ul className="text-sm list-disc pl-5 mt-2 text-slate-700">
            <li>Profile analysis (basic dataset)</li>
            <li>Top 3 opportunities</li>
            <li>Risk highlights</li>
          </ul>
          <button className="mt-4 px-4 py-2 rounded border">Get started</button>
        </div>
        <div className="border rounded p-6">
          <h2 className="font-medium">Pro ? $199/month</h2>
          <ul className="text-sm list-disc pl-5 mt-2 text-slate-700">
            <li>Full jurisdiction dataset and updates</li>
            <li>Exportable compliance-ready PDF reports</li>
            <li>API access with audit logs</li>
            <li>Email support with domain experts</li>
          </ul>
          <button className="mt-4 px-4 py-2 rounded bg-brand-600 text-white">Upgrade</button>
        </div>
      </div>
    </div>
  );
}
