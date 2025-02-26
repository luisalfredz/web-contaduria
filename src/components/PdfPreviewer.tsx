"use client";

import { useEffect, useRef, useState } from "react";
import * as pdfjsLib from "pdfjs-dist";
import { PDFDocumentProxy, RenderTask } from "pdfjs-dist";

// Configurar el worker de PDF.js
pdfjsLib.GlobalWorkerOptions.workerSrc = `/pdf.worker.min.mjs`;

interface PdfPreviewerProps {
  url: string;
}

const PdfPreviewer = ({ url }: PdfPreviewerProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const renderTaskRef = useRef<RenderTask | null>(null);
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [containerWidth, setContainerWidth] = useState<number>(0);

  useEffect(() => {
    // Observe el ancho del contenedor
    if (containerRef.current) {
      const resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          setContainerWidth(entry.contentRect.width);
        }
      });

      resizeObserver.observe(containerRef.current);
      return () => resizeObserver.disconnect();
    }
  }, []);

  useEffect(() => {
    if (!url || !containerWidth) return;

    let pdfDocument: PDFDocumentProxy | null = null;
    let isMounted = true;

    const renderPdf = async () => {
      try {
        // Cancelar cualquier tarea de renderizado en progreso
        if (renderTaskRef.current) {
          await renderTaskRef.current.cancel();
          renderTaskRef.current = null;
        }

        // Verificar si el canvas existe
        const canvas = canvasRef.current;
        if (!canvas) {
          if (isMounted) {
            setError("Error: No se pudo inicializar el canvas");
            setLoading(false);
          }
          return;
        }

        if (isMounted) {
          setLoading(true);
        }

        // Cargar el documento PDF
        pdfDocument = await pdfjsLib.getDocument(url).promise;

        // Verificar si el componente sigue montado
        if (!isMounted) return;

        // Obtener la primera página
        const page = await pdfDocument.getPage(1);

        // Verificar si el componente sigue montado
        if (!isMounted) return;

        // Calcular escala para ajustar al ancho del contenedor
        const viewport = page.getViewport({ scale: 1 });
        const scale = containerWidth / viewport.width;
        const scaledViewport = page.getViewport({ scale });

        // Configurar el canvas
        const context = canvas.getContext("2d");

        if (!context) {
          throw new Error("No se pudo obtener el contexto del canvas");
        }

        canvas.height = scaledViewport.height;
        canvas.width = scaledViewport.width;

        // Limpiar el canvas antes de renderizar
        context.clearRect(0, 0, canvas.width, canvas.height);

        // Renderizar la página y guardar la referencia a la tarea para posible cancelación
        renderTaskRef.current = page.render({
          canvasContext: context,
          viewport: scaledViewport,
        });

        await renderTaskRef.current.promise;

        // Verificar si el componente sigue montado
        if (isMounted) {
          setError("");
          setLoading(false);
        }
      } catch (err) {
        // Verificar si es un error de cancelación
        if (err instanceof Error && err.message === "RenderTask cancelled") {
          console.log("Renderizado cancelado debido a una nueva solicitud");
          return;
        }

        console.error("Error al cargar el PDF:", err);
        if (isMounted) {
          setError(
            "Error al cargar el PDF. Por favor, inténtelo de nuevo más tarde.",
          );
          setLoading(false);
        }
      }
    };

    renderPdf();

    // Cleanup
    return () => {
      isMounted = false;

      // Cancelar cualquier tarea de renderizado en progreso
      if (renderTaskRef.current) {
        renderTaskRef.current.cancel();
        renderTaskRef.current = null;
      }

      // Liberar recursos del documento PDF
      if (pdfDocument) {
        pdfDocument.destroy();
      }
    };
  }, [url, containerWidth]);

  return (
    <>
      {error ? (
        <div className="text-white text-center p-4 bg-background">{error}</div>
      ) : (
        <div
          ref={containerRef}
          className="w-full flex justify-center rounded border shadow-lg bg-white relative"
        >
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-80">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
            </div>
          )}
          <canvas ref={canvasRef} className="max-w-full" />
        </div>
      )}
    </>
  );
};

export default PdfPreviewer;
