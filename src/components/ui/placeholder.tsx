import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function ImagePlaceholder({
  className,
  icon = true,
}: {
  className?: string;
  icon?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-center bg-linear-to-br from-green-100 via-green-50 to-amber-50 text-nu-green/40",
        className
      )}
    >
      {icon && <ImageIcon className="h-8 w-8" strokeWidth={1.5} />}
    </div>
  );
}
