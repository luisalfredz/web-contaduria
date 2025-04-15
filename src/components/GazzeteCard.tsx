"use client";
import { Gazette } from "@/types/gazette";
import { CardDescription, CardHeader, CardTitle } from "./ui/card";
import { CalendarIcon, Download } from "lucide-react";
import PdfPreviewer from "./PdfPreviewer";
import { formatDate } from "@/util/formatDate";
import { handleDownload } from "@/util/documentDownload";
import { motion } from "motion/react";
import CardCustom from "./CardCustom";

const cardVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
    },
  },
};

interface GazetteCardProps {
  data: Gazette;
}

const GazetteCard = ({ data }: GazetteCardProps) => {
  const basePdfURL = process.env.NEXT_PUBLIC_API_URL;

  return (
    <motion.div variants={cardVariants} whileHover={{ scale: 1.03 }}>
      <CardCustom className="overflow-hidden transition-all duration-300 shadow-lg hover:shadow-xl group opacity-90 h-full flex flex-col">
        <div className="relative h-64 overflow-hidden">
          <PdfPreviewer url={`${basePdfURL}/Gaceta/${data.gaceta_documento}`} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        </div>
        <CardHeader className="mt-0">
          <div className="flex  justify-between">
            <CardDescription className="flex gap-1 items-center">
              <CalendarIcon className="h-4 w-4" />
              {formatDate(data.gaceta_fecha)}
            </CardDescription>
            <Download
              className="text-primary cursor-pointer"
              size={21}
              onClick={() =>
                handleDownload(`${basePdfURL}/Gaceta/${data.gaceta_documento}`)
              }
            />
          </div>
          <CardTitle className="uppercase text-lg line-clamp-2">
            {data.gaceta_titulo}
          </CardTitle>
        </CardHeader>
      </CardCustom>
    </motion.div>
  );
};

export default GazetteCard;
