import Banner from "@/components/Banner";
import PdfPreviewer from "@/components/PdfPreviewer";
import Section from "@/components/Section";
import SectionText from "@/components/SectionText";
import SectionTitle from "@/components/SectionTitle";

const InformacionAcademica = () => {
  return (
    <>
      <Banner title="Información Academica" />
      <Section>
        <div className="grid grid-cols-2">
          <div className="w-full md:w-[20rem] mx-auto">
            <PdfPreviewer url="https://serviciopagina.upea.bo/Gaceta/cc17f87c-7dc0-49d0-8b69-fc85c96cee74.pdf" />
          </div>
          <div className="flex flex-col gap-5 justify-center">
            <SectionTitle title="Plan de Estudios" />
            <SectionText>
              El plan de estudio de la carrera ofrece una sólida formación en
              las áreas fundamentales de la disciplina, así como opciones de
              especialización. Los estudiantes cursarán materias obligatorias y
              electivas que les permitirán adquirir conocimientos y habilidades
              necesarios para su desarrollo profesional. El plan se actualiza
              periódicamente para reflejar los avances en la materia y las
              demandas del mercado laboral.
            </SectionText>
          </div>
        </div>
      </Section>

      <Section bgBackground>
        <div className="grid grid-cols-2">
          <div className="flex flex-col gap-5 justify-center">
            <SectionTitle title="Horario Academico" />
            <SectionText>
              El plan de estudio de la carrera ofrece una sólida formación en
              las áreas fundamentales de la disciplina, así como opciones de
              especialización. Los estudiantes cursarán materias obligatorias y
              electivas que les permitirán adquirir conocimientos y habilidades
              necesarios para su desarrollo profesional. El plan se actualiza
              periódicamente para reflejar los avances en la materia y las
              demandas del mercado laboral.
            </SectionText>
          </div>
          <div className="w-full md:w-[20rem] mx-auto">
            <PdfPreviewer url="https://serviciopagina.upea.bo/Gaceta/cc17f87c-7dc0-49d0-8b69-fc85c96cee74.pdf" />
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid grid-cols-2">
          <div className="w-full md:w-[20rem] mx-auto">
            <PdfPreviewer url="https://serviciopagina.upea.bo/Gaceta/cc17f87c-7dc0-49d0-8b69-fc85c96cee74.pdf" />
          </div>
          <div className="flex flex-col gap-5 justify-center">
            <SectionTitle title="Calendario academico" />
            <SectionText>
              El calendario académico de la Universidad Pública de El Alto está
              diseñado para ofrecer a los estudiantes una estructura clara de
              fechas importantes, como el inicio y finalización de semestres,
              períodos de inscripción, exámenes parciales y finales, vacaciones
              y otros eventos relevantes. Los calendarios se publican con
              anticipación para que los estudiantes puedan planificar sus
              actividades académicas con tiempo suficiente.
            </SectionText>
          </div>
        </div>
      </Section>

      <Section bgBackground>
        <div className="grid grid-cols-2">
          <div className="flex flex-col gap-5 justify-center">
            <SectionTitle title="Reglamento y Modalidad de graduación" />
            <SectionText>
              El plan de estudio de la carrera ofrece una sólida formación en
              las áreas fundamentales de la disciplina, así como opciones de
              especialización. Los estudiantes cursarán materias obligatorias y
              electivas que les permitirán adquirir conocimientos y habilidades
              necesarios para su desarrollo profesional. El plan se actualiza
              periódicamente para reflejar los avances en la materia y las
              demandas del mercado laboral.
            </SectionText>
          </div>
          <div className="w-full md:w-[20rem] mx-auto">
            <PdfPreviewer url="https://serviciopagina.upea.bo/Gaceta/cc17f87c-7dc0-49d0-8b69-fc85c96cee74.pdf" />
          </div>
        </div>
      </Section>
    </>
  );
};

export default InformacionAcademica;
