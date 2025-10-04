import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { portfolioData } from "@/lib/data";
import { PlusCircle } from "lucide-react";

export default function PortfolioPage() {
  const totalValue = portfolioData
    .reduce((acc, stock) => acc + stock.value, 0)
    .toFixed(2);
  const totalDayChange = portfolioData
    .reduce((acc, stock) => acc + stock.change * stock.quantity, 0)
    .toFixed(2);
  const isPositiveChange = parseFloat(totalDayChange) >= 0;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold font-headline">My Portfolio</h1>
          <p className="text-muted-foreground">
            Track and manage your stock investments.
          </p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Stock
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Value</CardTitle>
            <span className="text-muted-foreground">$</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalValue}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Day's Gain/Loss</CardTitle>
            <span
              className={`text-sm font-medium ${
                isPositiveChange ? "text-accent" : "text-destructive"
              }`}
            >
              {isPositiveChange ? "▲" : "▼"}
            </span>
          </CardHeader>
          <CardContent>
            <div
              className={`text-2xl font-bold ${
                isPositiveChange ? "text-accent" : "text-destructive"
              }`}
            >
              ${Math.abs(parseFloat(totalDayChange))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Holdings</CardTitle>
          <CardDescription>
            A detailed list of your current stock holdings.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Ticker</TableHead>
                <TableHead>Company</TableHead>
                <TableHead className="text-right">Quantity</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead className="text-right">Day's Change</TableHead>
                <TableHead className="text-right">Total Value</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {portfolioData.map((stock) => (
                <TableRow key={stock.ticker}>
                  <TableCell className="font-medium">{stock.ticker}</TableCell>
                  <TableCell>{stock.name}</TableCell>
                  <TableCell className="text-right">{stock.quantity}</TableCell>
                  <TableCell className="text-right">
                    ${stock.price.toFixed(2)}
                  </TableCell>
                  <TableCell
                    className={`text-right ${
                      stock.change >= 0 ? "text-accent" : "text-destructive"
                    }`}
                  >
                    {stock.change >= 0 ? "+" : ""}
                    {stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}
                    %)
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    ${stock.value.toFixed(2)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
