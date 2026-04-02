import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { StockChart } from "@/components/dashboard/stock-chart";
import { historicalStockData, portfolioData, newsData, topMovers } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  DollarSign, 
  TrendingUp, 
  Sparkles, 
  ShieldCheck, 
  ArrowUpRight, 
  ArrowDownRight,
  Activity,
  Zap
} from "lucide-react";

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
    <div className="flex flex-col gap-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold font-headline tracking-tight">Market Overview</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back. Your portfolio is up <span className="text-accent font-semibold">2.4%</span> today.
          </p>
        </div>
        <div className="flex gap-3">
          <Badge variant="secondary" className="px-4 py-2 flex gap-2 items-center bg-card border-none">
            <Activity className="h-4 w-4 text-primary" />
            <span className="text-xs font-semibold uppercase tracking-wider">Market Open</span>
          </Badge>
          <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Zap className="mr-2 h-4 w-4" /> Upgrade Pro
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-none shadow-lg bg-gradient-to-br from-card to-card/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              Portfolio Value
            </CardTitle>
            <div className="p-2 bg-primary/10 rounded-full">
              <DollarSign className="h-4 w-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-headline">
              $
              {totalValue.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </div>
            <div className={`flex items-center gap-1 mt-1 text-sm ${totalDayChange >= 0 ? "text-accent" : "text-destructive"}`}>
              {totalDayChange >= 0 ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
              <span>
                {totalDayChange >= 0 ? "+" : ""}{Math.abs(totalDayChange).toFixed(2)} ({totalDayChangePercent.toFixed(2)}%)
              </span>
              <span className="text-muted-foreground ml-1">today</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-lg bg-gradient-to-br from-card to-card/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              Market Sentiment
            </CardTitle>
            <div className="p-2 bg-accent/10 rounded-full">
              <Sparkles className="h-4 w-4 text-accent" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-headline text-accent">Bullish</div>
            <p className="text-xs text-muted-foreground mt-2">
              Based on news and high-volume trading activity.
            </p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-lg bg-gradient-to-br from-card to-card/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              Account Status
            </CardTitle>
            <div className="p-2 bg-primary/10 rounded-full">
              <ShieldCheck className="h-4 w-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-headline">Active</div>
            <p className="text-xs text-muted-foreground mt-2">
              All tools and real-time feeds are operational.
            </p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-lg bg-gradient-to-br from-card to-card/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              Total Assets
            </CardTitle>
            <div className="p-2 bg-primary/10 rounded-full">
              <TrendingUp className="h-4 w-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-headline">{portfolioData.length} Stocks</div>
            <p className="text-xs text-muted-foreground mt-2">
              Diversified across tech and retail sectors.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          <StockChart
            data={historicalStockData}
            title="Apple Inc. (AAPL)"
            description="30-day performance analysis"
            footer="+5.2% this month"
          />

          <Card className="border-none shadow-xl bg-card/50 backdrop-blur-md">
            <CardHeader>
              <CardTitle className="text-xl font-headline">Top Market Movers</CardTitle>
              <CardDescription>Stocks with significant price action today.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topMovers.map((stock) => (
                  <div key={stock.ticker} className="flex items-center justify-between p-3 rounded-xl bg-background/50 hover:bg-background/80 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${stock.status === 'up' ? 'bg-accent/10 text-accent' : 'bg-destructive/10 text-destructive'}`}>
                        {stock.status === 'up' ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                      </div>
                      <div>
                        <div className="font-bold">{stock.ticker}</div>
                        <div className="text-xs text-muted-foreground">${stock.price}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`font-semibold ${stock.status === 'up' ? 'text-accent' : 'text-destructive'}`}>
                        {stock.status === 'up' ? '+' : ''}{stock.changePercent}%
                      </div>
                      <div className="text-xs text-muted-foreground">{stock.status === 'up' ? '+' : ''}{stock.change}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          <Card className="border-none shadow-xl bg-card/50 backdrop-blur-md">
            <CardHeader>
              <CardTitle className="text-xl font-headline">AI Analysis</CardTitle>
              <CardDescription>Instant insights for your next move.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <Link href="/dashboard/predictions">
                <Button variant="outline" className="w-full justify-between h-14 bg-background/50 border-none hover:bg-accent hover:text-accent-foreground group">
                  <div className="flex items-center">
                    <TrendingUp className="mr-3 h-5 w-5 text-primary group-hover:text-accent-foreground" />
                    <span className="font-semibold">Price Prediction</span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 opacity-50" />
                </Button>
              </Link>
              <Link href="/dashboard/recommendations">
                <Button variant="outline" className="w-full justify-between h-14 bg-background/50 border-none hover:bg-accent hover:text-accent-foreground group">
                  <div className="flex items-center">
                    <Sparkles className="mr-3 h-5 w-5 text-primary group-hover:text-accent-foreground" />
                    <span className="font-semibold">AI Strategy</span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 opacity-50" />
                </Button>
              </Link>
              <Link href="/dashboard/risk-assessment">
                <Button variant="outline" className="w-full justify-between h-14 bg-background/50 border-none hover:bg-accent hover:text-accent-foreground group">
                  <div className="flex items-center">
                    <ShieldCheck className="mr-3 h-5 w-5 text-primary group-hover:text-accent-foreground" />
                    <span className="font-semibold">Risk Report</span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 opacity-50" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl bg-card/50 backdrop-blur-md overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between pb-4">
              <div>
                <CardTitle className="text-xl font-headline">Market News</CardTitle>
                <CardDescription>Latest financial updates.</CardDescription>
              </div>
              <Link
                href="/dashboard/market-news"
                className="text-sm text-primary hover:text-accent transition-colors font-medium"
              >
                View all
              </Link>
            </CardHeader>
            <CardContent className="px-0">
              <div className="space-y-0">
                {newsData.slice(0, 3).map((article) => {
                  const img = getImage(article.imageUrl);
                  return (
                    <div key={article.id} className="flex items-center gap-4 px-6 py-4 hover:bg-background/40 transition-colors border-b last:border-0 border-border/50">
                      {img && (
                        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg">
                          <Image
                            src={img.imageUrl}
                            alt={article.title}
                            fill
                            className="object-cover"
                            data-ai-hint={img.imageHint}
                          />
                        </div>
                      )}
                      <div>
                        <h4 className="text-sm font-semibold leading-snug line-clamp-2">
                          {article.title}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[10px] uppercase font-bold text-primary">{article.source}</span>
                          <span className="text-[10px] text-muted-foreground">{article.time}</span>
                        </div>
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