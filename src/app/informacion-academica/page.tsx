import Banner from "@/components/Banner";
import PdfPreviewer from "@/components/PdfPreviewer";
import TitleSection from "@/components/TitleSection";

const InformacionAcademica = () => {
  return (
    <>
      <Banner title="Información Academica" />
      <section className=" py-[6rem]">
        <div className="container mx-auto flex flex-col gap-14">
          <TitleSection title="Plan de Estudios" />
          <div className="flex flex-col sm:flex-row gap-8">
            <div className="w-full md:w-[20rem]">
              <PdfPreviewer url="https://serviciopagina.upea.bo/Gaceta/cc17f87c-7dc0-49d0-8b69-fc85c96cee74.pdf" />
            </div>
            <div className="flex items-center">
              <p className="text-lg">
                El plan de estudio de la carrera ofrece una sólida formación en
                las áreas fundamentales de la disciplina, así como opciones de
                especialización. Los estudiantes cursarán materias obligatorias
                y electivas que les permitirán adquirir conocimientos y
                habilidades necesarios para su desarrollo profesional. El plan
                se actualiza periódicamente para reflejar los avances en la
                materia y las demandas del mercado laboral.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className=" py-[6rem]">
        <div className="container mx-auto flex flex-col gap-14">
          <TitleSection title="Horario Academico" />
          <div className="flex flex-col sm:flex-row gap-8">
            <div className="w-full md:w-[20rem]">
              <PdfPreviewer url="https://serviciopagina.upea.bo/Gaceta/cc17f87c-7dc0-49d0-8b69-fc85c96cee74.pdf" />
            </div>
            <div className="flex items-center">
              <p className="text-lg">
                El plan de estudio de la carrera ofrece una sólida formación en
                las áreas fundamentales de la disciplina, así como opciones de
                especialización. Los estudiantes cursarán materias obligatorias
                y electivas que les permitirán adquirir conocimientos y
                habilidades necesarios para su desarrollo profesional. El plan
                se actualiza periódicamente para reflejar los avances en la
                materia y las demandas del mercado laboral.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className=" py-[6rem]">
        <div className="container mx-auto flex flex-col gap-14">
          <TitleSection title="Calendario academico" />
          <div className="flex flex-col sm:flex-row gap-8">
            <div className="w-full md:w-[20rem]">
              <PdfPreviewer url="https://serviciopagina.upea.bo/Gaceta/cc17f87c-7dc0-49d0-8b69-fc85c96cee74.pdf" />
            </div>
            <div className="flex items-center">
              <p className="text-lg">
                El calendario académico de la Universidad Pública de El Alto
                está diseñado para ofrecer a los estudiantes una estructura
                clara de fechas importantes, como el inicio y finalización de
                semestres, períodos de inscripción, exámenes parciales y
                finales, vacaciones y otros eventos relevantes. Los calendarios
                se publican con anticipación para que los estudiantes puedan
                planificar sus actividades académicas con tiempo suficiente.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className=" py-[6rem]">
        <div className="container mx-auto flex flex-col gap-14">
          <TitleSection title="Reglamento y Modalidad de graduación" />
          <div className="flex flex-col sm:flex-row gap-8">
            <div className="w-full md:w-[20rem]">
              <PdfPreviewer url="https://serviciopagina.upea.bo/Gaceta/cc17f87c-7dc0-49d0-8b69-fc85c96cee74.pdf" />
            </div>
            <div className="flex items-center">
              <p className="text-lg">
                El plan de estudio de la carrera ofrece una sólida formación en
                las áreas fundamentales de la disciplina, así como opciones de
                especialización. Los estudiantes cursarán materias obligatorias
                y electivas que les permitirán adquirir conocimientos y
                habilidades necesarios para su desarrollo profesional. El plan
                se actualiza periódicamente para reflejar los avances en la
                materia y las demandas del mercado laboral.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default InformacionAcademica;
