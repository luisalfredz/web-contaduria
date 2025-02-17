"use client";
import Banner from "@/components/Banner";
import Section from "@/components/Section";
import SectionText from "@/components/SectionText";
import SectionTitle from "@/components/SectionTitle";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { motion } from "motion/react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import { EyeIcon, FlagIcon, TargetIcon } from "lucide-react";

const autoridades = [
  {
    name: "Ing. WILLIAM ROQUE ROQUE",
    position: "DIRECTOR DE CARRERA",
    photo: "/img/autoridades/photo.webp",
  },
  {
    name: "Ing. RAMIRO kANTUTA lIMACHI",
    position: "ASOCIACIÓN DE DOCENTES",
    photo: "/img/autoridades/photo.webp",
  },
  {
    name: "Univ. NAYRA LESLIE PACO VILLAN",
    position: "CENTRO DE ESTUDIANTES",
    photo: "/img/autoridades/photo.webp",
  },
];

const AcercaDe = () => {
  return (
    <>
      <Banner title="Acerca de la Carrera" />

      {/* seccion para la historia */}
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="flex flex-col gap-5 justify-center">
            <SectionTitle>Histora de la carrera</SectionTitle>
            <SectionText>
              <b>El Alto, 21 oct.-</b> Con la presencia del Rector de la
              Universidad Pública de El Alto (UPEA), Dr. Carlos Condori la
              Carrera de Ingeniería de Sistemas expuso ante los medios de
              comunicación diferentes innovaciones, una mano robótica, traductor
              del alfabeto dactilológico y una poderosa aplicación de realidad
              aumentada dirigido al campo de salud.
            </SectionText>
            <SectionText>
              “Felicitamos a la Dirección de Ingeniería de Sistemas, también a
              su Centro de Estudiantes. Nos sentimos orgullosos que nuestra UPEA
              muestre ante la sociedad sus producciones en ciencia y tecnología,
              su impacto social a nivel nacional e internacional es lo más
              importante”, manifestó el Rector, Dr. Carlos Condori, al momento
              de ser entrevistado por los medios de comunicación
              institucionales.
            </SectionText>
            <SectionText>
              Por su parte, el Ing. David Mamani, Director de Carrera dijo que
              Ingeniería de Sistemas posee dos menciones, Informática y
              Comunicaciones, Gestión y Producción (impresiones 3D y robots).
            </SectionText>
            <SectionText>
              El Univ. Ramiro Nina, impulsor de proyectos de Ingeniería de
              Sistemas insistió en la utilidad que posee la máquina de control
              numérico (plásticos). “Se pueden construir muchas cosas
              dependiendo la imaginación de cada persona, el trabajo se hizo
              mediante el sistema arduino”, concluyó.
            </SectionText>
          </div>
          <Carousel
            className="w-3/4 mx-auto"
            plugins={[
              Autoplay({
                delay: 3000,
              }),
            ]}
          >
            <CarouselContent>
              {Array.from({ length: 5 }).map((_, index) => (
                <CarouselItem key={index}>
                  <div className="p-1">
                    <Card>
                      <CardContent className="flex aspect-square items-center justify-center p-6">
                        <span className="text-4xl font-semibold">
                          {index + 1}
                        </span>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </Section>

      {/* Seccion para la mision vision y objetivos */}
      <Section bgBackground>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <motion.div
            whileHover={{ scale: 1.08 }}
            className=" lg:my-auto lg:h-3/4 order-2 lg:order-none"
          >
            <Card className="h-full shadow-xl bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 border-none">
              <CardHeader>
                <CardTitle className="text-blue-100 lg:text-foreground flex">
                  <EyeIcon className="w-6 h-6 mr-2" /> Visión
                </CardTitle>
              </CardHeader>
              <CardContent>
                <SectionText>
                  Lograr una carrera con excelencia académica, a través de la
                  investigación e innovación en el campo de la tecnología
                  informática y gestión producción, con amplios conocimientos en
                  el área.
                </SectionText>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div whileHover={{ scale: 1.08 }}>
            <Card className="h-full shadow-xl bg-gradient-to-br from-blue-950 to-blue-900 lg:from-blue-950 lg:to-blue-900 text-white border-none">
              <CardHeader>
                <CardTitle className="lg:text-blue-100 flex">
                  <FlagIcon className="w-6 h-6 mr-2" /> Misión
                </CardTitle>
              </CardHeader>
              <CardContent>
                <SectionText>
                  Formar profesionales íntegros y emprendedores altamente
                  competitivos de excelente nivel académico en pre-grado y
                  post-grado, con amplio conocimiento científico y tecnológico,
                  capaces de resolver problemas con soluciones ingenieriles en
                  todas las áreas, a través de un trabajo interdisciplinario en
                  el ámbito de sus competencias, mediante programas académicos
                  actualizados, proyectos de investigación e interacción social
                  con identidad pluricultural, para responder a las necesidades
                  actuales y futuras de nuestra sociedad en el área productiva
                </SectionText>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.08 }}
            className=" lg:my-auto lg:h-3/4 order-3 lg:order-none"
          >
            <Card className="h-full shadow-xl bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 border-none">
              <CardHeader>
                <CardTitle className="flex">
                  <TargetIcon className="w-6 h-6 mr-2" /> Objetivos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <SectionText>
                  Formar Ingenieros de Sistemas en las áreas de: informática
                  comunicaciones Y gestión Y Y producción, capaces de
                  desarrollar sistemas tecnológicos adecuados para solucionar la
                  problemática planteada en las empresas e instituciones,
                  contando con una formación integral en las áreas de sistemas,
                  redes de comunicaciones y un manejo de modernas y eficaces
                </SectionText>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </Section>

      {/* Seccion para las autoridades */}
      <Section>
        <SectionTitle>Autoridades</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
          {autoridades.map((data, _index) => (
            <Card
              key={`autoridad-${_index}`}
              className="overflow-hidden transition-all duration-300 hover:shadow-lg group"
            >
              <div className="relative h-[25rem] overflow-hidden">
                <Image
                  src={data.photo}
                  alt="Fotografía del Ing. William Roque Roque"
                  width={500}
                  height={300}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <CardHeader className="text-center bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
                <CardTitle className="text-xl font-bold text-primary">
                  {data.name}
                </CardTitle>
                <CardDescription className="font-medium text-gray-600 dark:text-gray-300">
                  {data.position}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
};

export default AcercaDe;
