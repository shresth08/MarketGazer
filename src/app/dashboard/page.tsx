import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { StockChart } from "@/components/dashboard/stock-chart";
import { historicalStockData, portfolioData, newsData } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { DollarSign, TrendingUp, Sparkles, ShieldCheck } from "lucide-react";

export default function DashboardPage() {
  const totalValue = portfolioData.reduce((acc, stock) => acc + stock.value, 0);
  const totalDayChange = portfolioData.reduce(
    (acc, stock) => acc + stock.change * stock.quantity,
    0
  );
  const totalDayChangePercent =
    (totalDayChange / (totalValue - totalDayChange)) * 100;

  const getImage = (id: string) => {
    return PlaceHolderImages.find((img) => img.id === id);
  };

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Portfolio Value
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              $
              {totalValue.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </div>
            <p
              className={`text-xs ${
                totalDayChange >= 0 ? "text-accent" : "text-destructive"
              }`}
            >
              {totalDayChange >= 0 ? "+" : ""}
              {totalDayChange.toFixed(2)} ({totalDayChangePercent.toFixed(2)}%)
              today
            </p>
          </CardContent>
        </Card>
        {/* More stats cards could go here */}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <StockChart
            data={historicalStockData}
            title="Apple Inc. (AAPL)"
            description="Showing stock performance for the last 30 days."
            footer="Trending up by 5.2% this month"
          />
        </div>
        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              <Link href="/dashboard/predictions">
                <Button variant="outline" className="w-full justify-start">
                  <TrendingUp className="mr-2 h-4 w-4" />
                  Stock Prediction
                </Button>
              </Link>
              <Link href="/dashboard/recommendations">
                <Button variant="outline" className="w-full justify-start">
                  <Sparkles className="mr-2 h-4 w-4" />
                  AI Recommendations
                </Button>
              </Link>
              <Link href="/dashboard/risk-assessment">
                <Button variant="outline" className="w-full justify-start">
                  <ShieldCheck className="mr-2 h-4 w-4" />
                  Risk Assessment
                </Button>
              </Link>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-md font-medium">Market News</CardTitle>
              <Link
                href="/dashboard/market-news"
                className="text-sm text-muted-foreground hover:text-primary"
              >
                View all
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {newsData.slice(0, 2).map((article) => {
                  const img = getImage(article.imageUrl);
                  return (
                    <div key={article.id} className="flex items-center gap-4">
                      {img && (
                        <Image
                          src={img.imageUrl}
                          alt={article.title}
                          width={64}
                          height={64}
                          className="rounded-md object-cover h-16 w-16"
                          data-ai-hint={img.imageHint}
                        />
                      )}
                      <div>
                        <h4 className="text-sm font-semibold">
                          {article.title}
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          {article.source}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
