"use client";

import { useState } from "react";
import { UserProfile } from "@/lib/analysis";

export type AnalysisFormProps = {
  onAnalyze: (profile: UserProfile) => void;
};

export default function AnalysisForm({ onAnalyze }: AnalysisFormProps) {
  const [form, setForm] = useState<UserProfile>({
    annualIncomeUsd: 120000,
    nomadStatus: "slowmad",
    primaryCitizenship: "US",
    currentResidency: "UAE",
    businessType: "saas",
    cryptoExposure: "light",
    riskTolerance: "medium",
  });

  function update<K extends keyof UserProfile>(key: K, value: UserProfile[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  return (
    <form
      className="grid gap-6 md:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        onAnalyze(form);
      }}
    >
      <div>
        <label className="block text-sm font-medium mb-1">Annual income (USD)</label>
        <input
          type="number"
          className="w-full rounded border px-3 py-2"
          value={form.annualIncomeUsd}
          onChange={(e) => update("annualIncomeUsd", Number(e.target.value))}
          min={0}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Nomad status</label>
        <select
          className="w-full rounded border px-3 py-2"
          value={form.nomadStatus}
          onChange={(e) => update("nomadStatus", e.target.value as any)}
        >
          <option value="static">Static</option>
          <option value="slowmad">Slowmad</option>
          <option value="perpetual">Perpetual</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Primary citizenship</label>
        <input
          className="w-full rounded border px-3 py-2"
          value={form.primaryCitizenship}
          onChange={(e) => update("primaryCitizenship", e.target.value)}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Current residency</label>
        <input
          className="w-full rounded border px-3 py-2"
          value={form.currentResidency}
          onChange={(e) => update("currentResidency", e.target.value)}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Business type</label>
        <select
          className="w-full rounded border px-3 py-2"
          value={form.businessType}
          onChange={(e) => update("businessType", e.target.value as any)}
        >
          <option value="solo">Solo/Consulting</option>
          <option value="smb">SMB/Commerce</option>
          <option value="saas">SaaS</option>
          <option value="trading">Trading</option>
          <option value="defi">DeFi/Crypto-native</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Crypto exposure</label>
        <select
          className="w-full rounded border px-3 py-2"
          value={form.cryptoExposure}
          onChange={(e) => update("cryptoExposure", e.target.value as any)}
        >
          <option value="none">None</option>
          <option value="light">Light</option>
          <option value="medium">Medium</option>
          <option value="heavy">Heavy</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Risk tolerance</label>
        <select
          className="w-full rounded border px-3 py-2"
          value={form.riskTolerance}
          onChange={(e) => update("riskTolerance", e.target.value as any)}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <div className="md:col-span-2 flex gap-3">
        <button
          type="submit"
          className="rounded bg-brand-600 text-white px-4 py-2 hover:bg-brand-700"
        >
          Analyze ethically
        </button>
        <a href="/pricing" className="px-4 py-2 rounded border">Upgrade to Pro</a>
      </div>
    </form>
  );
}
