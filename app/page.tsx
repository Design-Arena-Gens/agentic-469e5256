"use client";

import { analyzeProfile, type AnalysisResult, type UserProfile } from "@/lib/analysis";
import AnalysisForm from "@/components/AnalysisForm";
import Results from "@/components/Results";
import { useState } from "react";

export default function HomePage() {
  const [result, setResult] = useState<AnalysisResult | null>(null);

  function handleAnalyze(profile: UserProfile) {
    const r = analyzeProfile(profile);
    setResult(r);
  }

  return (
    <div className="grid gap-10">
      <section className="text-center">
        <h1 className="text-3xl md:text-5xl font-semibold tracking-tight">
          Ethical Arbitrage Intelligence for Nomad Founders
        </h1>
        <p className="text-slate-600 mt-3 max-w-2xl mx-auto">
          Scan jurisdictions for compliant opportunities, quantify AML/CIPP risks, and navigate macro shifts?without crossing red lines.
        </p>
      </section>

      <section>
        <div className="border rounded p-6">
          <h2 className="text-lg font-medium mb-4">Your profile</h2>
          <AnalysisForm onAnalyze={handleAnalyze} />
          <Results result={result} />
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        <div className="border rounded p-4">
          <h3 className="font-medium">Freemium ? Pro</h3>
          <p className="text-sm text-slate-700 mt-1">Free insights. Pro at $199/month unlocks deeper jurisdiction datasets, exportable reports, and bank-grade API access.</p>
        </div>
        <div className="border rounded p-4">
          <h3 className="font-medium">API for Banks</h3>
          <p className="text-sm text-slate-700 mt-1">Integrate risk scoring and opportunity mapping via a simple JSON API. Rate-limit and audit logs included.</p>
        </div>
        <div className="border rounded p-4">
          <h3 className="font-medium">No-Code Prototype</h3>
          <p className="text-sm text-slate-700 mt-1">Validate on Bubble for under ?20K using this flow and seed dataset before scaling.</p>
        </div>
      </section>
    </div>
  );
}
