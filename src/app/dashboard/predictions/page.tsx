import { PredictionTool } from "@/components/dashboard/prediction-tool";

export default function PredictionsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">
          Stock Prediction Tool
        </h1>
        <p className="text-muted-foreground">
          Use our AI model to predict future stock prices based on market data.
        </p>
      </div>
      <PredictionTool />
    </div>
  );
}
