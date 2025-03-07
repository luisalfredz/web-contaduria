import { cn } from "@/lib/utils";
import parse from "html-react-parser";

interface SectionTextProps {
  className?: string;
  // Cambiamos el tipo para aceptar string | ReactNode
  children?: string | React.ReactNode;
}

const SectionText = ({ children, className }: SectionTextProps) => {
  // Si children es un string, lo parseamos como HTML
  if (typeof children === "string") {
    return (
      <div
        className={cn(
          "text-gray-600 dark:text-gray-400 text-justify text-base/8",
          className,
        )}
      >
        {parse(children)}
      </div>
    );
  }

  // Si no es string, lo renderizamos directamente
  return (
    <div
      className={cn(
        "text-gray-600 dark:text-gray-400 text-justify text-base/8",
        className,
      )}
    >
      {children}
    </div>
  );
};

export default SectionText;
