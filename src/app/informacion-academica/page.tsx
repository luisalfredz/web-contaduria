import Banner from "@/components/Banner";
import PdfPreviewer from "@/components/PdfPreviewer";
import Section from "@/components/Section";
import SectionText from "@/components/SectionText";
import SectionTitle from "@/components/SectionTitle";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { recursosVirtuales } from "../../mocks/recursos-virtuales";
import Link from "next/link";
import Image from "next/image";
import DownloadButton from "@/components/DownloadButton";
import { ArrowRightIcon } from "lucide-react";

const InformacionAcademica = () => {
  return (
    <>
      <Banner title="Información Academica" />
      <Section id="recursos-virtuales">
        {/* <SectionTitle title="Recursos virtuales" /> */}
        <div className="flex flex-wrap gap-4">
          {recursosVirtuales.map((data) => (
            <Card
              key={`recurso-${data.id}`}
              className="mx-auto transition-shadow duration-300 hover:shadow-lg flex-grow basis-[300px] max-w-sm opacity-80"
            >
              <CardHeader className="pb-1">
                <CardTitle className="text-center">{data.name}</CardTitle>
              </CardHeader>
              <CardContent className="py-0 px-1">
                <div className="relative overflow-hidden rounded-md h-48">
                  <Image
                    src={data.logo}
                    alt={`Logo de ${data.name}`}
                    fill
                    className="object-contain transition-transform duration-300 hover:scale-105"
                  />
                </div>
              </CardContent>
              <CardFooter className="flex justify-center">
                <Link
                  href={data.url}
                  className={buttonVariants({ className: "font-bold" })}
                  target="_blank"
                >
                  Visitar ahora
                  <ArrowRightIcon className="ml-2 h-4 w-4" />
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="plan-estudios" bgBackground>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-0">
          <div className="w-full md:w-[20rem] mx-auto order-3 md:order-none">
            <PdfPreviewer url="/img/informacion-academica/plan-academico.pdf" />
          </div>
          <div className="flex flex-col gap-5 justify-center">
            <SectionTitle>Plan de Estudios</SectionTitle>
            <SectionText>
              El plan de estudio de la carrera ofrece una sólida formación en
              las áreas fundamentales de la disciplina, así como opciones de
              especialización. Los estudiantes cursarán materias obligatorias y
              electivas que les permitirán adquirir conocimientos y habilidades
              necesarios para su desarrollo profesional. El plan se actualiza
              periódicamente para reflejar los avances en la materia y las
              demandas del mercado laboral.
            </SectionText>
            <div className="flex">
              <DownloadButton
                href={"/img/informacion-academica/plan-academico.pdf"}
              />
            </div>
          </div>
        </div>
      </Section>

      <Section id="horarios">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-0">
          <div className="flex flex-col gap-5 justify-center bg-background opacity-85">
            <SectionTitle>Horario Academico</SectionTitle>
            <SectionText>
              El plan de estudio de la carrera ofrece una sólida formación en
              las áreas fundamentales de la disciplina, así como opciones de
              especialización. Los estudiantes cursarán materias obligatorias y
              electivas que les permitirán adquirir conocimientos y habilidades
              necesarios para su desarrollo profesional. El plan se actualiza
              periódicamente para reflejar los avances en la materia y las
              demandas del mercado laboral.
            </SectionText>
            <div className="flex">
              <DownloadButton href={"/img/informacion-academica/horario.pdf"} />
            </div>
          </div>
          <div className="w-full md:w-[20rem] mx-auto">
            <PdfPreviewer url="/img/informacion-academica/horario.pdf" />
          </div>
        </div>
      </Section>

      <Section id="calendario" bgBackground>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-0">
          <div className="flex items-center justify-center order-3 order-3 md:order-none">
            <Image
              src="/img/informacion-academica/calendario.jpg"
              width={350}
              height={200}
              alt="calendario academico"
            />
          </div>
          <div className="flex flex-col gap-5 justify-center">
            <SectionTitle>Calendario academico</SectionTitle>
            <SectionText>
              El calendario académico de la Universidad Pública de El Alto está
              diseñado para ofrecer a los estudiantes una estructura clara de
              fechas importantes, como el inicio y finalización de semestres,
              períodos de inscripción, exámenes parciales y finales, vacaciones
              y otros eventos relevantes. Los calendarios se publican con
              anticipación para que los estudiantes puedan planificar sus
              actividades académicas con tiempo suficiente.
            </SectionText>
            <div className="flex">
              <DownloadButton
                href={"/img/informacion-academica/calendario.jpg"}
              />
            </div>
          </div>
        </div>
      </Section>

      <Section id="reglamentos">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-0">
          <div className="flex flex-col gap-5 justify-center bg-background opacity-85">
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
            <div className="flex">
              <DownloadButton
                href={"/img/informacion-academica/calendario.jpg"}
              />
            </div>
          </div>
          <div className="flex items-center w-full md:w-[20rem] mx-auto">
            <PdfPreviewer url="https://serviciopagina.upea.bo/Gaceta/cc17f87c-7dc0-49d0-8b69-fc85c96cee74.pdf" />
          </div>
        </div>
      </Section>
    </>
  );
};

export default InformacionAcademica;
