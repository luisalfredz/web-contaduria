import { cn } from "@/lib/utils";
import { Play } from "lucide-react";

interface TitleSectionProps {
  title: string;
  className?: string;
}

const SectionTitle = ({ title, className }: TitleSectionProps) => {
  return (
    <div className="flex items-center gap-2">
      <Play />
      <h2 className={cn("font-bold text-3xl flex", className)}>{title}</h2>
    </div>
  );
};

export default SectionTitle;
