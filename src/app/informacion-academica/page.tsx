"use client";
import Banner from "@/components/Banner";
import PdfPreviewer from "@/components/PdfPreviewer";
import Section from "@/components/Section";
import SectionText from "@/components/SectionText";
import SectionTitle from "@/components/SectionTitle";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import Image from "next/image";
import DownloadButton from "@/components/DownloadButton";
import { ArrowRightIcon } from "lucide-react";
import { motion } from "motion/react";
import { useExternalLinks } from "@/hooks/useExternalLinks";
import { useAcademicData } from "@/hooks/useAcademicData";

const InformacionAcademica = () => {
  const { links: externalLinks, error: linksError } = useExternalLinks();
  const {
    academicData: { horario, calendario, planEstudio },
    error: academicError,
  } = useAcademicData();

  // Variantes para animaciones de contenedores
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  // Variantes para las tarjetas
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  // Variantes para secciones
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
  return (
    <>
      <Banner title="Información Academica" />
      <Section id="recursos-virtuales">
        <motion.div
          className="flex flex-wrap gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ margin: "-100px" }}
        >
          {externalLinks?.map((data) => (
            <motion.div
              key={`recurso-${data.ei_id}`}
              variants={cardVariants}
              whileHover={{ scale: 1.02 }}
              className="flex-grow basis-[300px] max-w-sm"
            >
              <Card className="mx-auto transition-shadow duration-300 hover:shadow-lg opacity-80">
                <CardHeader className="pb-1">
                  <CardTitle className="text-center">
                    {data.ei_nombre}
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-0">
                  <div className="relative overflow-hidden rounded-md h-48 flex">
                    <img
                      src={`${process.env.NEXT_PUBLIC_API_URL}/InstitucionUpea/LinksExternos/${data.ei_imagen}`}
                      alt={`Logo de ${data.ei_tipo}`}
                      className="object-contain transition-transform duration-300 hover:scale-105 m-auto"
                    />
                  </div>
                </CardContent>
                <CardFooter className="flex justify-center">
                  <Link
                    href={data.ei_link}
                    className={buttonVariants({ className: "font-bold" })}
                    target="_blank"
                  >
                    Visitar ahora
                    <ArrowRightIcon className="ml-2 h-4 w-4" />
                  </Link>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      <Section id="plan-estudios" bgBackground>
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
              El plan de estudio de la carrera ofrece una sólida formación en
              las áreas fundamentales de la disciplina, así como opciones de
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

      <Section id="horarios">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-0"
          initial="hidden"
          whileInView="visible"
          viewport={{ margin: "-100px" }}
          variants={sectionVariants}
        >
          <motion.div
            className="flex flex-col gap-5 justify-center bg-background opacity-85"
            variants={sectionVariants}
          >
            <SectionTitle>
              {horario ? horario.gaceta_titulo : "Horario Academico"}
            </SectionTitle>
            <SectionText>
              El plan de estudio de la carrera ofrece una sólida formación en
              las áreas fundamentales de la disciplina, así como opciones de
              especialización. Los estudiantes cursarán materias obligatorias y
              electivas que les permitirán adquirir conocimientos y habilidades
              necesarios para su desarrollo profesional. El plan se actualiza
              periódicamente para reflejar los avances en la materia y las
              demandas del mercado laboral.
            </SectionText>
            <motion.div className="flex" whileHover={{ scale: 1.05 }}>
              <DownloadButton
                href={
                  horario
                    ? `${process.env.NEXT_PUBLIC_API_URL}/Gaceta/${horario.gaceta_documento}`
                    : "/img/informacion-academica/horario.pdf"
                }
              />
            </motion.div>
          </motion.div>
          <motion.div
            className="w-full md:w-[20rem] mx-auto"
            whileHover={{ scale: 1.02 }}
          >
            <PdfPreviewer
              url={
                horario
                  ? `${process.env.NEXT_PUBLIC_API_URL}/Gaceta/${horario.gaceta_documento}`
                  : "/img/informacion-academica/horario.pdf"
              }
            />
          </motion.div>
        </motion.div>
      </Section>

      <Section id="calendario" bgBackground>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-0"
          initial="hidden"
          whileInView="visible"
          viewport={{ margin: "-100px" }}
          variants={sectionVariants}
        >
          <motion.div
            className="flex items-center justify-center order-3 md:order-none"
            whileHover={{ scale: 1.05 }}
          >
            <Image
              src="/img/informacion-academica/calendario.jpg"
              width={350}
              height={200}
              alt="calendario academico"
            />
          </motion.div>
          <motion.div
            className="flex flex-col gap-5 justify-center"
            variants={sectionVariants}
          >
            <SectionTitle>
              {calendario ? calendario.gaceta_titulo : "Calendario academico"}
            </SectionTitle>
            <SectionText>
              El calendario académico de la Universidad Pública de El Alto está
              diseñado para ofrecer a los estudiantes una estructura clara de
              fechas importantes, como el inicio y finalización de semestres,
              períodos de inscripción, exámenes parciales y finales, vacaciones
              y otros eventos relevantes. Los calendarios se publican con
              anticipación para que los estudiantes puedan planificar sus
              actividades académicas con tiempo suficiente.
            </SectionText>
            <motion.div className="flex" whileHover={{ scale: 1.05 }}>
              <DownloadButton
                href={
                  calendario
                    ? `${process.env.NEXT_PUBLIC_API_URL}/Gaceta/${calendario?.gaceta_documento}`
                    : "/img/informacion-academica/calendario.jpg"
                }
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </Section>

      <Section id="reglamentos">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-0"
          initial="hidden"
          whileInView="visible"
          viewport={{ margin: "-100px" }}
          variants={sectionVariants}
        >
          <motion.div
            className="flex flex-col gap-5 justify-center bg-background opacity-85"
            variants={sectionVariants}
          >
            <SectionTitle>Reglamento y Modalidad de graduación</SectionTitle>
            <SectionText>
              El plan de estudio de la carrera ofrece una sólida formación en
              las áreas fundamentales de la disciplina, así como opciones de
              especialización. Los estudiantes cursarán materias obligatorias y
              electivas que les permitirán adquirir conocimientos y habilidades
              necesarios para su desarrollo profesional. El plan se actualiza
              periódicamente para reflejar los avances en la materia y las
              demandas del mercado laboral.
            </SectionText>
            <motion.div className="flex" whileHover={{ scale: 1.05 }}>
              <DownloadButton
                href={"/img/informacion-academica/calendario.jpg"}
              />
            </motion.div>
          </motion.div>
          <motion.div
            className="flex items-center w-full md:w-[20rem] mx-auto"
            whileHover={{ scale: 1.02 }}
          >
            <PdfPreviewer url="https://serviciopagina.upea.bo/Gaceta/cc17f87c-7dc0-49d0-8b69-fc85c96cee74.pdf" />
          </motion.div>
        </motion.div>
      </Section>
    </>
  );
};

export default InformacionAcademica;
