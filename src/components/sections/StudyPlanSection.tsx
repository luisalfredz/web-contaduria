"use client";
import PdfPreviewer from "../PdfPreviewer";
import Section from "../Section";
import { motion } from "motion/react";
import SectionTitle from "../SectionTitle";
import SectionText from "../SectionText";
import DownloadButton from "../DownloadButton";
import { useAcademicData } from "@/hooks/useAcademicData";
import { SectionProps } from "../../types/section.type";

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
  const {
    academicData: { planEstudio },
  } = useAcademicData();

  return (
    <Section id={id} bgBackground={bgBackground}>
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-0"
        initial="hidden"
        whileInView="visible"
        viewport={{ margin: "-100px" }}
        variants={sectionVariants}
      >
        <motion.div
          className="w-full md:w-[20rem] mx-auto order-3 md:order-none"
          whileHover={{ scale: 1.02 }}
        >
          <PdfPreviewer
            url={
              planEstudio
                ? `${process.env.NEXT_PUBLIC_API_URL}/Gaceta/${planEstudio.gaceta_documento}`
                : "/img/informacion-academica/plan-academico.pdf"
            }
          />
        </motion.div>
        <motion.div
          className="flex flex-col gap-5 justify-center"
          variants={sectionVariants}
        >
          <SectionTitle>
            {planEstudio ? planEstudio.gaceta_titulo : "Plan de Estudios"}
          </SectionTitle>
          <SectionText>
            El plan de estudio de la carrera ofrece una sólida formación en las
            áreas fundamentales de la disciplina, así como opciones de
            especialización. Los estudiantes cursarán materias obligatorias y
            electivas que les permitirán adquirir conocimientos y habilidades
            necesarios para su desarrollo profesional. El plan se actualiza
            periódicamente para reflejar los avances en la materia y las
            demandas del mercado laboral.
          </SectionText>
          <motion.div className="flex" whileHover={{ scale: 1.05 }}>
            <DownloadButton
              href={
                planEstudio
                  ? `${process.env.NEXT_PUBLIC_API_URL}/Gaceta/${planEstudio.gaceta_documento}`
                  : "/img/informacion-academica/plan-academico.pdf"
              }
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </Section>
  );
};

export default StudyPlanSection;
