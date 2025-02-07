import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CircleAlert } from "lucide-react";

const NotFoundPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 px-4">
      <div className="flex flex-col items-center space-y-6 max-w-md text-center">
        <CircleAlert className="w-16 h-16 text-yellow-500 dark:text-yellow-400" />

        <h1 className="text-6xl font-extrabold text-gray-900 dark:text-white">
          <span className="text-red-500 dark:text-red-400">404</span>
        </h1>

        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
          Página no encontrada
        </h2>

        <p className="text-lg text-gray-600 dark:text-gray-400">
          Lo sentimos, la página que estás buscando no existe o ha sido movida.
        </p>

        <Button
          asChild
          className="mt-8 px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300"
          variant="default"
        >
          <Link href="/">Volver al inicio</Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFoundPage;
