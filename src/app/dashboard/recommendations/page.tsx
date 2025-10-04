import { RecommendationTool } from "@/components/dashboard/recommendation-tool";

export default function RecommendationsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">
          Personalized Recommendations
        </h1>
        <p className="text-muted-foreground">
          Get stock recommendations tailored to your portfolio and risk
          tolerance.
        </p>
      </div>
      <RecommendationTool />
    </div>
  );
}
