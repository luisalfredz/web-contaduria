import { useState } from "react";
import { Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

interface DownloadButtonProps {
  href: string;
  text?: string;
}

const DownloadButton = ({ href, text = "Descargar" }: DownloadButtonProps) => {
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    try {
      setLoading(true);
      const response = await fetch(href, { mode: "cors" });

      if (!response.ok) {
        throw new Error("Error al descargar el archivo");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = href.split("/").pop() || "archivo"; // Nombre del archivo
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error descargando el archivo:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleDownload}
      className={cn(buttonVariants({ variant: "default" }), "font-bold")}
      disabled={loading}
    >
      {loading ? (
        "Descargando..."
      ) : (
        <>
          <Download /> {text}
        </>
      )}
    </button>
  );
};

export default DownloadButton;
