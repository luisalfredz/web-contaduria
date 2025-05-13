"use client";
import Section from "../Section";
import { motion } from "motion/react";
import SectionTitle from "../SectionTitle";
import SectionText from "../SectionText";
import DownloadButton from "../DownloadButton";
import PdfPreviewer from "../PdfPreviewer";
import { SectionProps } from "../../types/section.type";
import { Eye } from "lucide-react";
import CardCustom from "../CardCustom";
import { CardContent, CardFooter, CardHeader } from "../ui/card";

const sectionVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
    },
  },
};

const pathDocument = "/docs/plan-academico.pdf";

const HorarioSection = ({ id, bgBackground = false }: SectionProps) => {
  return (
    <Section id={id} bgBackground={bgBackground}>
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-0"
        initial="hidden"
        whileInView="visible"
        viewport={{ margin: "-100px", once: true }}
        variants={sectionVariants}
      >
        <motion.div
          className="flex flex-col gap-5 justify-center opacity-85"
          whileHover={{ scale: 1.02 }}
        >
          <CardCustom>
            <CardHeader>
              <SectionTitle className="mb-0">Horario Academico</SectionTitle>
            </CardHeader>
            <CardContent>
              <SectionText>
                El plan de estudios está orientado a formar profesionales con
                una base sólida en los pilares fundamentales de la carrera,
                complementada con opciones de especialización que responden a
                los intereses y proyecciones de cada estudiante. La malla
                curricular incluye asignaturas obligatorias y electivas que
                fortalecen tanto el conocimiento teórico como las competencias
                prácticas. Además, se revisa y ajusta de manera continua para
                adaptarse a los avances del sector y a las exigencias del
                entorno laboral.
              </SectionText>
            </CardContent>
            <CardFooter className="flex justify-center">
              <DownloadButton href={pathDocument} />
            </CardFooter>
          </CardCustom>
        </motion.div>
        <motion.div
          className="w-full md:w-[70%] mx-auto overflow-hidden transition-all duration-300 shadow-lg hover:shadow-xl group opacity-90 h-full flex flex-col"
          whileHover={{ scale: 1.02 }}
        >
          <a
            href={pathDocument}
            className="relative w-full my-auto overflow-hidden"
            target="_blank"
          >
            <PdfPreviewer url={pathDocument} />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
              <Eye size={40} className="text-white" />
            </div>
          </a>
        </motion.div>
      </motion.div>
    </Section>
  );
};

export default HorarioSection;
