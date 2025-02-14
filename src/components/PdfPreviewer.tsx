"use client";

import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import "react-pdf/dist/esm/Page/TextLayer.css";

// Configure PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

interface PdfPreviewerProps {
  url: string;
}

const PdfPreviewer = ({ url }: PdfPreviewerProps) => {
  const [error, setError] = useState<string>("");
  const [containerWidth, setContainerWidth] = useState<number>(0);
  // const [pdfOriginalWidth, setPdfOriginalWidth] = useState<number>(0);

  const onDocumentLoadSuccess = () => {
    setError("");
  };

  // const onPageLoadSuccess = ({ width }: { width: number }) => {
  //   setPdfOriginalWidth(width);
  // };

  const onDocumentLoadError = () => {
    setError(
      "Error al cargar el PDF. Por favor, inténtelo de nuevo más tarde."
    );
  };

  return (
    <>
      {error ? (
        <div className="text-white text-center p-4 bg-background">{error}</div>
      ) : (
        <div 
          className="w-full flex justify-center rounded border shadow-lg bg-white"
          ref={(div) => {
            if (div) {
              const resizeObserver = new ResizeObserver(entries => {
                for (const entry of entries) {
                  setContainerWidth(entry.contentRect.width);
                }
              });
              resizeObserver.observe(div);
              return () => resizeObserver.disconnect();
            }
          }}
        >
          <Document
            file={url}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={onDocumentLoadError}
            loading={
              <div className="flex items-center justify-center p-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
              </div>
            }
          >
            <Page
              pageNumber={1}
              width={containerWidth || undefined}
              // onLoadSuccess={onPageLoadSuccess}
              className="max-w-full"
              renderTextLayer={true}
              renderAnnotationLayer={true}
            />
          </Document>
        </div>
      )}
    </>
  );
};

export default PdfPreviewer;