export type UserProfile = {
  annualIncomeUsd: number;
  nomadStatus: "static" | "slowmad" | "perpetual";
  primaryCitizenship: string;
  currentResidency: string;
  businessType: "solo" | "smb" | "defi" | "saas" | "trading";
  cryptoExposure: "none" | "light" | "medium" | "heavy";
  riskTolerance: "low" | "medium" | "high";
};

export type Opportunity = {
  title: string;
  description: string;
  jurisdictions: string[];
  estimatedBenefit: string;
  prerequisites: string[];
  complianceNotes: string[];
  riskLevel: "low" | "medium" | "high";
};

export type RiskExposure = {
  category: string;
  severity: "low" | "medium" | "high";
  details: string;
  mitigations: string[];
};

export type MacroInsight = {
  headline: string;
  takeaway: string;
};

export type AnalysisResult = {
  opportunities: Opportunity[];
  risks: RiskExposure[];
  macro: MacroInsight[];
  disclaimer: string;
};

const JURIS_DATA = {
  UAE: { corpTax: 0, personalTax: 0, bankingScore: 8, amlScore: 8, privacy: 6 },
  Estonia: { corpTax: 0, personalTax: 20, bankingScore: 7, amlScore: 8, privacy: 7 },
  Georgia: { corpTax: 15, personalTax: 20, bankingScore: 6, amlScore: 6, privacy: 6 },
  Panama: { corpTax: 0, personalTax: 0, bankingScore: 6, amlScore: 6, privacy: 7 },
  Wyoming: { corpTax: 0, personalTax: 0, bankingScore: 7, amlScore: 7, privacy: 5 },
  Delaware: { corpTax: 8.7, personalTax: 0, bankingScore: 9, amlScore: 9, privacy: 4 },
  Singapore: { corpTax: 17, personalTax: 0, bankingScore: 9, amlScore: 9, privacy: 7 },
} as const;

type JurisdictionKey = keyof typeof JURIS_DATA;

function pickRecommendedJuris(profile: UserProfile): JurisdictionKey[] {
  const recs: JurisdictionKey[] = [];
  if (profile.businessType === "saas" || profile.businessType === "solo") {
    recs.push("Estonia");
  }
  if (profile.nomadStatus !== "static") {
    recs.push("UAE");
  }
  if (profile.cryptoExposure !== "none") {
    recs.push("Wyoming");
  }
  if (profile.businessType === "defi" || profile.businessType === "trading") {
    recs.push("Panama");
  }
  if (profile.annualIncomeUsd > 250000) {
    recs.push("Singapore");
  }
  return Array.from(new Set(recs));
}

function buildOpportunities(profile: UserProfile): Opportunity[] {
  const juris = pickRecommendedJuris(profile);
  const ops: Opportunity[] = [];

  if (juris.includes("UAE")) {
    ops.push({
      title: "UAE residency + 0% corp routing",
      description:
        "Establish residency and route eligible foreign-source income via UAE free-zone entity to benefit from 0% corporate tax (subject to substance and qualifying income rules).",
      jurisdictions: ["UAE"],
      estimatedBenefit: profile.annualIncomeUsd > 150000 ? "$30k?$80k/yr" : "$5k?$20k/yr",
      prerequisites: [
        "Economic substance (office/lease, director, bookkeeping)",
        "Qualifying activity under free-zone rules",
        "Tax residency certificate",
      ],
      complianceNotes: [
        "Avoid treaty abuse; document management & control",
        "CFC rules from citizenship country may apply",
      ],
      riskLevel: "medium",
    });
  }

  if (juris.includes("Estonia")) {
    ops.push({
      title: "Estonian e-Residency deferral",
      description:
        "Use Estonian O? to reinvest profits with 0% tax until distribution; ideal for SaaS/consulting with documented arm's-length ops.",
      jurisdictions: ["Estonia"],
      estimatedBenefit: "10%?20% cashflow deferral",
      prerequisites: ["e-Residency card", "EU-compliant bookkeeping", "Substance (director/service agreements)"],
      complianceNotes: ["Dividend withholding upon distribution", "Transfer pricing for related parties"],
      riskLevel: "low",
    });
  }

  if (juris.includes("Wyoming")) {
    ops.push({
      title: "Wyoming LLC wrapper for crypto ops",
      description:
        "Operate compliant crypto activities via disregarded LLC; improves exchange onboarding and liability shielding while maintaining passthrough reporting.",
      jurisdictions: ["Wyoming"],
      estimatedBenefit: "Onboarding success + liability protection",
      prerequisites: ["Registered agent", "EIN", "KYC policy"],
      complianceNotes: ["State/federal MSB triggers; assess with counsel", "Sales/use tax for NFT/commerce"],
      riskLevel: profile.cryptoExposure === "heavy" ? "medium" : "low",
    });
  }

  if (juris.includes("Panama")) {
    ops.push({
      title: "Territorial tax segregation",
      description:
        "Segregate foreign-source income under Panama's territorial regime; maintain robust source documentation and arm's-length contracts.",
      jurisdictions: ["Panama"],
      estimatedBenefit: "Potentially 0% on foreign-source income",
      prerequisites: ["Local counsel", "Substance + director services", "Banking KYC package"],
      complianceNotes: ["Economic substance evolving; monitor BEPS 2.0", "CRS reporting still applies via banks"],
      riskLevel: "medium",
    });
  }

  if (juris.includes("Singapore")) {
    ops.push({
      title: "Singapore HQ with global banking",
      description:
        "Establish Singapore entity for credibility, treaty access, and elite banking; combine with regional ops for blended effective rate.",
      jurisdictions: ["Singapore"],
      estimatedBenefit: "Financing edge + 5%?12% effective rate",
      prerequisites: ["Local director", "Office lease", "Transfer pricing master file"],
      complianceNotes: ["Substance strictly reviewed", "Robust AML expectations"],
      riskLevel: "low",
    });
  }

  // Arbitrage exemplar
  if (profile.cryptoExposure !== "none" && profile.riskTolerance !== "low") {
    ops.push({
      title: "Credit-to-yield spread (2% vs 12%)",
      description:
        "Source 2% offshore credit secured by receivables or stablecoins; deploy to diversified on-chain credit with insured/trust-minimized vaults targeting 8%?12%.",
      jurisdictions: ["UAE", "Singapore", "Wyoming"],
      estimatedBenefit: "Net spread 4%?8% after hedging",
      prerequisites: ["Derisked venue list", "Counterparty limits", "On-chain audit feeds"],
      complianceNotes: ["KYC/AML on both legs", "OFAC screening", "Document UBO and source of funds"],
      riskLevel: "high",
    });
  }

  return ops;
}

function buildRisks(profile: UserProfile): RiskExposure[] {
  const risks: RiskExposure[] = [];

  // AML/CFT
  risks.push({
    category: "AML/CFT",
    severity: profile.cryptoExposure === "heavy" ? "high" : profile.cryptoExposure === "none" ? "low" : "medium",
    details:
      "Bank de-risking and exchange offboarding risk driven by opaque flows; maintain KYC files and transaction narratives.",
    mitigations: [
      "Centralize KYC artifacts (UBO IDs, proof of funds)",
      "Travel Rule compliant VASPs",
      "Continuous blockchain analytics on counterparties",
    ],
  });

  // CFC/Residence conflicts
  risks.push({
    category: "CFC & Tax Residence",
    severity: profile.primaryCitizenship.match(/US|CA|FR|DE|UK/i) ? "high" : "medium",
    details:
      "Controlled Foreign Corporation rules and tie-breaker tests can negate benefits; manage place of effective management.",
    mitigations: [
      "Board minutes and management/control logs",
      "Substance: leased office, payroll, local director",
      "Avoid personal presence thresholds if nomad",
    ],
  });

  // Privacy/data
  risks.push({
    category: "Privacy & Data",
    severity: profile.nomadStatus === "perpetual" ? "medium" : "low",
    details:
      "CRS/FATCA data flows and digital residency footprints can expose structures; align with CIPP best practices.",
    mitigations: ["Minimize data sharing", "Use privacy-respecting banks", "Segment email/phone IDs"],
  });

  return risks;
}

function buildMacro(profile: UserProfile): MacroInsight[] {
  const insights: MacroInsight[] = [];
  insights.push({
    headline: "QE distortions support risk assets but raise policy risk",
    takeaway:
      "Expect episodic liquidity squeezes; keep 6?12 months runway in top-tier banks and ladder T-bills for ballast.",
  });
  if (profile.cryptoExposure !== "none") {
    insights.push({
      headline: "CBDC/Stablecoin bridges are tightening compliance perimeters",
      takeaway:
        "Prefer regulated stablecoin issuers and travel-rule ready venues; design for attestations and proof-of-reserves feeds.",
    });
  }
  insights.push({
    headline: "Jurisdictional competition intensifies",
    takeaway:
      "UAE, Singapore, and select EU states race to attract founders; incentives tied to substance and innovation outputs.",
  });
  return insights;
}

export function analyzeProfile(profile: UserProfile): AnalysisResult {
  const opportunities = buildOpportunities(profile);
  const risks = buildRisks(profile);
  const macro = buildMacro(profile);
  const disclaimer =
    "This is general educational information, not legal, tax, investment, or compliance advice. Consult qualified counsel in each jurisdiction.";
  return { opportunities, risks, macro, disclaimer };
}
