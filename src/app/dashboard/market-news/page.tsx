import { Card, CardContent } from "@/components/ui/card";
import { newsData } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

export default function MarketNewsPage() {
  const getImage = (id: string) => {
    return PlaceHolderImages.find((img) => img.id === id);
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Market News</h1>
        <p className="text-muted-foreground">
          Stay updated with the latest financial news from around the globe.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {newsData.map((article) => {
          const image = getImage(article.imageUrl);
          return (
            <Card key={article.id} className="overflow-hidden flex flex-col">
              {image && (
                <div className="relative h-48 w-full">
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    fill
                    className="object-cover"
                    data-ai-hint={image.imageHint}
                  />
                </div>
              )}
              <CardContent className="p-4 flex flex-col flex-1">
                <p className="text-sm text-muted-foreground">
                  {article.source} &middot; {article.time}
                </p>
                <h3 className="text-lg font-semibold mt-2 mb-2 leading-tight flex-1">
                  {article.title}
                </h3>
                <a
                  href="#"
                  className="text-sm font-medium text-primary hover:underline mt-2"
                >
                  Read More &rarr;
                </a>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
