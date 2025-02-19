import { cn } from "@/lib/utils";

interface SectionText {
  className?: string;
  children: React.ReactNode;
}

const SectionText = ({ children, className }: SectionText) => {
  return (
    <p className={cn(className, "text-gray-600 dark:text-gray-400 text-justify text-base/8")}>
      {children}
    </p>
  );
};

export default SectionText;
