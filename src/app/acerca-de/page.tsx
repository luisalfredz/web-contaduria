"use client";
import Banner from "@/components/Banner";
import Section from "@/components/Section";
import SectionText from "@/components/SectionText";
import SectionTitle from "@/components/SectionTitle";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
              El Alto, 21 oct.- Con la presencia del Rector de la Universidad
              Pública de El Alto (UPEA), Dr. Carlos Condori la Carrera de
              Ingeniería de Sistemas expuso ante los medios de comunicación
              diferentes innovaciones, una mano robótica, traductor del alfabeto
              dactilológico y una poderosa aplicación de realidad aumentada
              dirigido al campo de salud. “Felicitamos a la Dirección de
              Ingeniería de Sistemas, también a su Centro de Estudiantes. Nos
              sentimos orgullosos que nuestra UPEA muestre ante la sociedad sus
              producciones en ciencia y tecnología, su impacto social a nivel
              nacional e internacional es lo más importante”, manifestó el
              Rector, Dr. Carlos Condori, al momento de ser entrevistado por los
              medios de comunicación institucionales. Por su parte, el Ing.
              David Mamani, Director de Carrera dijo que Ingeniería de Sistemas
              posee dos menciones, Informática y Comunicaciones, Gestión y
              Producción (impresiones 3D y robots). El Univ. Ramiro Nina,
              impulsor de proyectos de Ingeniería de Sistemas insistió en la
              utilidad que posee la máquina de control numérico (plásticos). “Se
              pueden construir muchas cosas dependiendo la imaginación de cada
              persona, el trabajo se hizo mediante el sistema arduino”,
              concluyó.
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
            whileTap={{ scale: 0.5 }}
            className=" lg:my-auto lg:h-3/4 order-2 lg:order-none"
          >
            <Card className="h-full shadow-lg bg-blue-950 lg:bg-background">
              <CardHeader>
                <CardTitle className="text-blue-100 lg:text-foreground">
                  Visión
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

          <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.5 }}>
            <Card className="bg-none lg:bg-blue-950  h-full shadow-lg">
              <CardHeader>
                <CardTitle className="lg:text-blue-100">Misión</CardTitle>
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
            whileTap={{ scale: 0.5 }}
            className=" lg:my-auto lg:h-3/4 order-3 lg:order-none"
          >
            <Card className="h-full lg:my-auto shadow-lg">
              <CardHeader>
                <CardTitle>Objetivos</CardTitle>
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
          <Card>
            <CardHeader>
              <CardTitle>Ing. RAMIRO kANTUTA lIMACHI</CardTitle>
              <CardDescription>ASOCIACIÓN DE DOCENTES</CardDescription>
            </CardHeader>
            <CardContent>
              <SectionText>Formar</SectionText>
            </CardContent>
            <CardFooter>redes sociales</CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Ing. WILLIAM ROQUE ROQUE</CardTitle>
              <CardDescription>DIRECTOR DE CARRERA</CardDescription>
            </CardHeader>
            <CardContent>
              <SectionText>Lograr</SectionText>
            </CardContent>
            <CardFooter>redes sociales</CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Univ. NAYRA LESLIE PACO VILLAN</CardTitle>
              <CardDescription>CENTRO DE ESTUDIANTES</CardDescription>
            </CardHeader>
            <CardContent>
              <SectionText>Formar</SectionText>
            </CardContent>
            <CardFooter>redes sociales</CardFooter>
          </Card>
        </div>
      </Section>

      {/* Seccion para investigacion y desarrollo */}
      <Section bgBackground>
        <SectionTitle>Investigación y desarrollo</SectionTitle>
        <Carousel className="mt-5 w-3/4 md:w-full mx-auto">
          <CarouselContent>
            {Array.from({ length: 5 }).map((_, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card>
                    <CardContent className="flex w-full aspect-square items-center justify-center h-[20rem]">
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
      </Section>
    </>
  );
};

export default AcercaDe;
