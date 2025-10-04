"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  personalizedStockRecommendations,
  PersonalizedStockRecommendationsOutput,
} from "@/ai/flows/personalized-stock-recommendations";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Loader2, Sparkles } from "lucide-react";
import { Skeleton } from "../ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";

const formSchema = z.object({
  portfolio: z
    .string()
    .min(10, "Please provide more details about your portfolio."),
  riskPreferences: z.enum(["low", "medium", "high"], {
    required_error: "You need to select a risk preference.",
  }),
});

export function RecommendationTool() {
  const [recommendation, setRecommendation] =
    useState<PersonalizedStockRecommendationsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      portfolio: "e.g., 10 shares of AAPL, 5 shares of GOOGL",
      riskPreferences: "medium",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setRecommendation(null);
    try {
      const result = await personalizedStockRecommendations(values);
      setRecommendation(result);
    } catch (error) {
      console.error("Error generating recommendation:", error);
      toast({
        variant: "destructive",
        title: "Recommendation Failed",
        description: "Could not generate recommendations. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Your Profile</CardTitle>
          <CardDescription>
            Tell us about your investments and risk tolerance.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="portfolio"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Portfolio</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe your current stock holdings..."
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="riskPreferences"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>Risk Preference</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                      >
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="low" />
                          </FormControl>
                          <FormLabel className="font-normal">Low</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="medium" />
                          </FormControl>
                          <FormLabel className="font-normal">Medium</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="high" />
                          </FormControl>
                          <FormLabel className="font-normal">High</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Get Recommendations
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>AI Recommendations</CardTitle>
          <CardDescription>
            Personalized stock suggestions will appear below.
          </CardDescription>
        </CardHeader>
        <CardContent className="min-h-[250px]">
          {isLoading && (
            <div className="space-y-4">
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-32 w-full" />
            </div>
          )}
          {recommendation && !isLoading && (
            <div className="space-y-6 text-sm">
              <div>
                <h4 className="font-semibold text-primary mb-2">
                  Recommended Stocks
                </h4>
                <p className="whitespace-pre-wrap">
                  {recommendation.recommendations}
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-primary mb-2">Reasoning</h4>
                <p className="whitespace-pre-wrap">
                  {recommendation.reasoning}
                </p>
              </div>
            </div>
          )}
          {!recommendation && !isLoading && (
            <div className="flex flex-col items-center justify-center text-center h-full p-8">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                <Sparkles className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground">
                Your recommendations will be displayed here.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
