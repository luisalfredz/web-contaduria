import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { X, GitBranch, ScanFace } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full mt-8 p-6 bg-gray-100 dark:bg-gray-900">
      <Separator className="mb-4" />

      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
        {/* Texto y derechos reservados */}
        <p className="text-sm text-gray-600 dark:text-gray-400">
          © {new Date().getFullYear()} {process.env.NEXT_PUBLIC_APP_NAME}. Todos
          los derechos reservados.
        </p>

        {/* Enlaces de redes sociales */}
        <div className="flex space-x-4 mt-4 md:mt-0">
          <Button variant="ghost" size="icon">
            <ScanFace className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <X className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <GitBranch className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
