"use client";
import PdfPreviewer from "../PdfPreviewer";
import Section from "../Section";
import { motion } from "motion/react";
import SectionTitle from "../SectionTitle";
import SectionText from "../SectionText";
import DownloadButton from "../DownloadButton";
import { SectionProps } from "../../types/section.type";
import { Eye } from "lucide-react";
import CardCustom from "../CardCustom";
import { CardContent, CardFooter, CardHeader } from "../ui/card";
import { useInstitutionData } from "@/hooks/useInstitutionData";
import LoadingSection from "../LoadingSections";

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

const StudyPlanSection = ({ id, bgBackground = false }: SectionProps) => {
  const { institutionData, loading } = useInstitutionData();

  if (loading) {
    return <LoadingSection id={"id"} bgBackground={bgBackground} />;
  }

  const pathDocument = institutionData?.institucion_organigrama
    ? `${process.env.NEXT_PUBLIC_API_URL}/InstitucionUpea/${institutionData.institucion_organigrama}`
    : "/docs/plan-academico.pdf";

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
          className="w-full md:w-[70%] mx-auto order-3 md:order-none overflow-hidden transition-all duration-300 shadow-lg hover:shadow-xl group opacity-90 h-full flex flex-col"
          whileHover={{ scale: 1.02 }}
        >
          {pathDocument && (
            <a
              href={pathDocument}
              target="_blank"
              className="relative w-full my-auto overflow-hidden"
            >
              {<PdfPreviewer url={pathDocument} />}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                <Eye size={40} className="text-white" />
              </div>
            </a>
          )}
        </motion.div>
        <motion.div
          className="flex flex-col gap-5 justify-center"
          whileHover={{ scale: 1.02 }}
        >
          <CardCustom>
            <CardHeader>
              <SectionTitle className="mb-0">Plan de Estudios</SectionTitle>
            </CardHeader>
            <CardContent>
              <SectionText>
                La estructura curricular de la carrera está diseñada para
                proporcionar una base sólida en los conocimientos esenciales del
                área, al mismo tiempo que ofrece rutas de especialización según
                los intereses del estudiante. A través de una combinación de
                asignaturas obligatorias y electivas, se promueve el desarrollo
                de habilidades técnicas, analíticas y profesionales. El
                contenido del plan se renueva periódicamente para garantizar su
                pertinencia frente a los cambios tecnológicos y las exigencias
                del mercado laboral.
              </SectionText>
            </CardContent>
            <CardFooter className="flex justify-center">
              {pathDocument && <DownloadButton href={pathDocument} />}
            </CardFooter>
          </CardCustom>
        </motion.div>
      </motion.div>
    </Section>
  );
};

export default StudyPlanSection;
