"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  generateStockPrediction,
  GenerateStockPredictionOutput,
} from "@/ai/flows/generate-stock-prediction";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Loader2, TrendingUp, Percent } from "lucide-react";
import { Skeleton } from "../ui/skeleton";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  ticker: z
    .string()
    .min(1, "Ticker symbol is required.")
    .max(5, "Ticker symbol is too long.")
    .toUpperCase(),
});

export function PredictionTool() {
  const [prediction, setPrediction] =
    useState<GenerateStockPredictionOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ticker: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setPrediction(null);
    try {
      const result = await generateStockPrediction({ ticker: values.ticker });
      setPrediction(result);
    } catch (error) {
      console.error("Error generating prediction:", error);
      toast({
        variant: "destructive",
        title: "Prediction Failed",
        description: "Could not generate a prediction. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Enter Stock Ticker</CardTitle>
          <CardDescription>
            Provide a stock ticker to get an AI-powered price prediction.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="ticker"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Ticker Symbol</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., AAPL" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <TrendingUp className="mr-2 h-4 w-4" />
                )}
                Predict Price
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Prediction Result</CardTitle>
          <CardDescription>
            The AI's prediction will appear below.
          </CardDescription>
        </CardHeader>
        <CardContent className="min-h-[250px]">
          {isLoading && (
            <div className="space-y-4">
              <Skeleton className="h-8 w-1/2" />
              <Skeleton className="h-6 w-1/4" />
              <Skeleton className="h-20 w-full" />
            </div>
          )}
          {prediction && !isLoading && (
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Predicted Price</p>
                <p className="text-3xl font-bold text-primary">
                  ${prediction.predictedPrice.toFixed(2)}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Confidence</p>
                <div className="flex items-center gap-2">
                  <Percent className="h-4 w-4 text-muted-foreground" />
                  <p className="text-xl font-semibold">
                    {(prediction.confidence * 100).toFixed(0)}%
                  </p>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Rationale</p>
                <p className="text-sm">{prediction.rationale}</p>
              </div>
            </div>
          )}
          {!prediction && !isLoading && (
            <div className="flex flex-col items-center justify-center text-center h-full p-8">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                <TrendingUp className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground">
                Your prediction will be displayed here.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
