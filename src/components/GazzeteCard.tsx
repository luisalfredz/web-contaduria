"use client";
import { Gazette } from "@/types/gazette";
import { CardDescription, CardHeader, CardTitle } from "./ui/card";
import { CalendarIcon, Eye } from "lucide-react";
import PdfPreviewer from "./PdfPreviewer";
import { formatDate } from "@/util/formatDate";
import { motion } from "motion/react";
import CardCustom from "./CardCustom";
import { Badge } from "./ui/badge";
import CardTitleCustom from "./CardTitleCustom";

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
        <a
          href={`${basePdfURL}/Gaceta/${data.gaceta_documento}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="relative w-full overflow-hidden">
            <PdfPreviewer
              url={`${basePdfURL}/Gaceta/${data.gaceta_documento}`}
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
              <Eye size={40} className="text-white" />
            </div>
          </div>
        </a>
        <CardHeader className="mt-0">
          <div className="flex">
            <Badge className="dark:text-secondary">{data.gaceta_tipo}</Badge>
          </div>
          <CardTitleCustom>
            {data.gaceta_titulo}
          </CardTitleCustom>
          <div className="flex  justify-between">
            <CardDescription className="flex gap-1 items-center">
              <CalendarIcon className="h-4 w-4 text-primary" />
              {formatDate(data.gaceta_fecha)}
            </CardDescription>
          </div>
        </CardHeader>
      </CardCustom>
    </motion.div>
  );
};

export default GazetteCard;
