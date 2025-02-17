import { cn } from "@/lib/utils";
import { Play } from "lucide-react";

interface TitleSectionProps {
  children: React.ReactNode;
  className?: string;
}

const SectionTitle = ({ children, className }: TitleSectionProps) => {
  return (
    <div className="flex items-center gap-2">
      <Play />
      <h2 className={cn("font-bold text-2xl md:text-3xl flex", className)}>{children}</h2>
    </div>
  );
};

export default SectionTitle;
