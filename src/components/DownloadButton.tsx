import { cn } from "@/lib/utils";
import { buttonVariants } from "./ui/button";
import { Download } from "lucide-react";

interface DownloadButtonProps {
  href: string;
  text?: string;
}

const DownloadButton = ({ href, text = "Descargar" }: DownloadButtonProps) => {
  return (
    <a
      href={href}
      className={cn(buttonVariants({ variant: "default" }), "font-bold")}
      download
    >
      <Download /> {text}
    </a>
  );
};

export default DownloadButton;
