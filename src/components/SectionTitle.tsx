import { cn } from "@/lib/utils";
import { Play } from "lucide-react";

interface TitleSectionProps {
  children: React.ReactNode;
  className?: string;
  noIcon?: boolean;
}

const SectionTitle = ({
  children,
  className,
  noIcon = false,
}: TitleSectionProps) => {
  return (
    <div className="flex items-center gap-2">
      {!noIcon && <Play className="hidden md:inline" />}

      <h2 className={cn("font-bold text-2xl md:text-3xl flex", className)}>
        {children}
      </h2>
    </div>
  );
};

export default SectionTitle;
