"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  assessStockRisk,
  AssessStockRiskOutput,
} from "@/ai/flows/assess-stock-risk";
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
import { Loader2, ShieldCheck } from "lucide-react";
import { Skeleton } from "../ui/skeleton";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  ticker: z
    .string()
    .min(1, "Ticker symbol is required.")
    .max(5, "Ticker symbol is too long.")
    .toUpperCase(),
});

export function RiskAssessmentTool() {
  const [assessment, setAssessment] = useState<AssessStockRiskOutput | null>(
    null
  );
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
    setAssessment(null);
    try {
      const result = await assessStockRisk({ ticker: values.ticker });
      setAssessment(result);
    } catch (error) {
      console.error("Error assessing risk:", error);
      toast({
        variant: "destructive",
        title: "Assessment Failed",
        description: "Could not generate a risk assessment. Please try again.",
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
            Provide a stock ticker to get an AI-powered risk assessment.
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
                      <Input placeholder="e.g., TSLA" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <ShieldCheck className="mr-2 h-4 w-4" />
                )}
                Assess Risk
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Risk Assessment</CardTitle>
          <CardDescription>
            The AI's assessment will appear below.
          </CardDescription>
        </CardHeader>
        <CardContent className="min-h-[250px]">
          {isLoading && (
            <div className="space-y-4">
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-16 w-full" />
            </div>
          )}
          {assessment && !isLoading && (
            <div className="space-y-4">
              <p className="text-sm whitespace-pre-wrap">
                {assessment.riskAssessment}
              </p>
            </div>
          )}
          {!assessment && !isLoading && (
            <div className="flex flex-col items-center justify-center text-center h-full p-8">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                <ShieldCheck className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground">
                Your risk assessment will be displayed here.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
