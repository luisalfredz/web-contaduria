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
    <div className="flex flex-col items-center text-center md:flex-row md:items-start md:text-left gap-2">
      {!noIcon && <Play className="hidden md:inline my-auto" />}
      <h2 className={cn("font-bold text-2xl md:text-3xl", className)}>
        {children}
      </h2>
    </div>
  );
};

export default SectionTitle;
