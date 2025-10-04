import { RiskAssessmentTool } from "@/components/dashboard/risk-assessment-tool";

export default function RiskAssessmentPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Risk Assessment</h1>
        <p className="text-muted-foreground">
          Assess the risk of a stock based on market volatility and news
          sentiment.
        </p>
      </div>
      <RiskAssessmentTool />
    </div>
  );
}
