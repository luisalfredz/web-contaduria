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
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const InformacionAcademica = () => {
  const { links: externalLinks } = useExternalLinks();
  const {
    academicData: { horario, calendario, planEstudio },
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

  const headerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <>
      <Banner title="Información Academica" />
      <Section id="recursos-virtuales">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ margin: "-100px" }}
          variants={sectionVariants}
        >
          <motion.div
            className="flex justify-between items-center mb-8"
            variants={headerVariants}
          >
            <SectionTitle className="text-3xl font-bold">
              Recursos virtuales
            </SectionTitle>
          </motion.div>
          <motion.div
            className="flex flex-wrap gap-4 mt-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ margin: "-100px" }}
          >
            <Carousel
              plugins={[
                Autoplay({
                  stopOnFocusIn: true,
                  stopOnInteraction: true,
                  playOnInit: true,
                  delay: 2000 
                }),
              ]}
              className="w-full h-full"
            >
              <CarouselContent>
                {externalLinks?.map((data) => (
                  <CarouselItem
                    key={`external-links-${data.ei_id}`}
                    className="basis-1/2 md:basic-1/4"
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
                          className={buttonVariants({
                            className: "font-bold",
                          })}
                          target="_blank"
                        >
                          Visitar ahora
                          <ArrowRightIcon className="ml-2 h-4 w-4" />
                        </Link>
                      </CardFooter>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </motion.div>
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
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ margin: "-100px" }}
          variants={sectionVariants}
        >
          <motion.div
            className="flex flex-col gap-5 justify-center bg-background p-6 rounded-lg shadow-md"
            variants={sectionVariants}
          >
            <SectionTitle>Nivel Académico</SectionTitle>
            <SectionText>
              <div className="mb-4">
                <h3 className="font-bold text-lg mb-2">Nivel Académico</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Licenciatura en Ingeniería de Sistemas</li>
                  <li>Técnico en análisis de sistemas</li>
                </ul>
              </div>

              <div className="mb-4">
                <h3 className="font-bold text-lg mb-2">
                  Tiempo de profesionalización
                </h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>10 semestres</li>
                </ul>
              </div>

              <div className="mb-4">
                <h3 className="font-bold text-lg mb-2">
                  Aptitudes requeridas del postulante
                </h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Conocimiento sobre sistemas computacionales</li>
                  <li>Bases metodológicas de investigación</li>
                  <li>Capacidad creativa</li>
                  <li>Capacidad para analizar y sintetizar información</li>
                  <li>Habilidades matemáticas</li>
                  <li>Trabajo en equipo</li>
                  <li>
                    Habilidad para la compresión de dibujos técnicos y diagramas
                  </li>
                  <li>Mostrar capacidad lógica al realizar el trabajo</li>
                  <li>
                    Desarrollar la capacidad para hallar soluciones a los
                    esquemas matemáticos
                  </li>
                  <li>
                    Debe poseer un perfecto dominio de un idioma o lenguaje
                    técnico en la profesión
                  </li>
                  <li>Capacidad para el pensamiento divergente y programas</li>
                  <li>
                    Poseer habilidades de organización, así como aptitud de
                    liderazgo
                  </li>
                  <li>
                    Debe manejar con aptitud los conocimientos de requisitos
                    legales y normativas de seguridad
                  </li>
                </ul>
              </div>

              <div className="mb-4">
                <h3 className="font-bold text-lg mb-2">
                  Modalidad de admisión
                </h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>
                    Curso preuniversitario, prueba de suficiencia académica,
                    excelencia académica y/o admisión especial
                  </li>
                </ul>
              </div>

              <div className="mb-4">
                <h3 className="font-bold text-lg mb-2">
                  Modalidad de Graduación
                </h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Tesis de grado</li>
                  <li>Proyecto de grado</li>
                  <li>Trabajo dirigido</li>
                  <li>Excelencia académica por rendimiento</li>
                </ul>
              </div>
            </SectionText>
            {/* <motion.div className="flex mt-2" whileHover={{ scale: 1.05 }}>
              <DownloadButton
                href={"/img/informacion-academica/calendario.jpg"}
              />
            </motion.div> */}
          </motion.div>
          <motion.div
            className="flex flex-col gap-5 bg-background p-6 rounded-lg shadow-md"
            whileHover={{ scale: 1.01 }}
          >
            <SectionTitle>Perfil Profesional</SectionTitle>
            <SectionText>
              <div className="mb-4">
                <h3 className="font-bold text-lg mb-2">
                  El Licenciado en Ingeniería de Sistemas será capaz de
                  desempeñarse como:
                </h3>
                <ul className="list-disc pl-5 space-y-2 max-h-[400px] overflow-y-auto pr-2">
                  <li>
                    Gerente de sistemas de una empresa moderna caracterizada por
                    la automatización de sus procesos.
                  </li>
                  <li>
                    Administrador de los recursos computacionales tanto de datos
                    como equipamientos instalados en la empresa.
                  </li>
                  <li>Experto en desarrollo de sistemas informáticos.</li>
                  <li>
                    Planificador y diseñador de sistemas administrativos, así
                    como sistemas de comunicación por redes.
                  </li>
                  <li>
                    Asesor para la adquisición de nuevas tecnologías
                    informáticas.
                  </li>
                  <li>
                    Consultor en el área tecnológica, diseñador, implementador y
                    administrador de infraestructuras de red a la medida de la
                    empresa.
                  </li>
                  <li>
                    Desarrollador de aplicaciones utilizando tecnología de
                    vanguardia que resuelvan problemas en la ciencia, la
                    industria, la educación y el entretenimiento.
                  </li>
                  <li>
                    Modelar y simular sistemas complejos para dar solución a
                    problemas del mundo real aplicando ciencia y tecnología
                    actualizada.
                  </li>
                  <li>
                    Analizar, Diseñar, Desarrollar, Implementar y actualizar
                    sistemas informáticos en el área de las tecnologías de
                    información y comunicación.
                  </li>
                  <li>
                    Diseñar, implementar, mantener y administrar Base de Datos.
                  </li>
                  <li>
                    Investigar, desarrollar, actualizar, supervisar,
                    administrar, transferir y contextualizar nuevas tecnologías.
                  </li>
                  <li>
                    Gestionar proyectos de tecnologías de información y
                    comunicación.
                  </li>
                  <li>
                    Emprender proyectos propios con base tecnológica que vayan
                    en beneficio de la sociedad.
                  </li>
                  <li>
                    Ser creativo e innovador en el desempeño de sus actividades
                    profesionales.
                  </li>
                  <li>
                    Trabajar en equipos multi y trans-disciplinarios, con
                    liderazgo en elaboración y ejecución de proyectos.
                  </li>
                </ul>
              </div>
            </SectionText>
            {/* <div className="mt-4 w-full flex justify-center">
              <PdfPreviewer url="https://serviciopagina.upea.bo/Gaceta/cc17f87c-7dc0-49d0-8b69-fc85c96cee74.pdf" />
            </div> */}
          </motion.div>
        </motion.div>
      </Section>
    </>
  );
};

export default InformacionAcademica;
