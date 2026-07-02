import { Calendar, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ImagePlaceholder } from "@/components/ui/placeholder";
import type { NewsItem } from "@/data/news";

export function NewsCard({ item }: { item: NewsItem }) {
  return (
    <Card className="flex flex-col overflow-hidden py-0">
      <ImagePlaceholder className="h-44 w-full" />
      <CardContent className="flex flex-1 flex-col p-5">
        <Badge variant="soft" className="mb-3 w-fit">
          {item.category}
        </Badge>
        <h3 className="mb-2 line-clamp-2 text-base font-bold leading-snug text-gray-900">
          {item.title}
        </h3>
        <p className="mb-4 line-clamp-2 flex-1 text-sm text-gray-600">{item.excerpt}</p>
        <div className="flex items-center justify-between border-t border-gray-100 pt-3 text-xs">
          <span className="flex items-center gap-1 text-gray-500">
            <Calendar className="h-3.5 w-3.5" /> {item.date}
          </span>
          <span className="flex items-center gap-1 font-semibold text-nu-green">
            Baca Selengkapnya <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
