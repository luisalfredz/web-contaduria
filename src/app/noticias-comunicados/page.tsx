import Banner from "@/components/Banner";
import { CustomLink } from "@/components/CustomLink";
import Section from "@/components/Section";
import SectionTitle from "@/components/SectionTitle";
import "dayjs/locale/es";
import NewsCard from "@/components/NewsCard";
import { ChevronRight } from "lucide-react";
import {
  comunicados,
  convocatorias,
  cursos,
  eventos,
  seminarios,
} from "@/mocks/noticiasData";

const NoticiasComunicados = () => {
  return (
    <>
      <Banner title="Noticias y comunicados" />

      {/* Sección para Cursos */}
      <Section id="cursos">
        <div className="flex justify-between items-center mb-8">
          <SectionTitle className="text-3xl font-bold">Cursos</SectionTitle>
          {cursos.length > 8 && (
            <CustomLink
              href={"/noticias-comunicados/cursos/"}
              className="group flex items-center text-primary hover:text-primary/80 transition-colors"
            >
              Ver todos
              <ChevronRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </CustomLink>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cursos.slice(0, 8).map((data, _index) => (
            <NewsCard
              key={`cursos-${_index}`}
              image={data.image}
              title={data.title}
              date={data.startDate}
            />
          ))}
        </div>
      </Section>

      {/* Sección para Seminarios */}
      <Section id="seminarios" bgBackground>
        <div className="flex justify-between items-center mb-8">
          <SectionTitle className="text-3xl font-bold">Seminarios</SectionTitle>
          {seminarios.length > 8 && (
            <CustomLink
              href={"/noticias-comunicados/seminarios/"}
              className="group flex items-center text-primary hover:text-primary/80 transition-colors"
            >
              Ver todos
              <ChevronRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </CustomLink>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {seminarios.slice(0, 8).map((data, _index) => (
            <NewsCard
              key={`seminarios-${_index}`}
              image={data.image}
              title={data.title}
              date={data.startDate}
            />
          ))}
        </div>
      </Section>

      {/* Sección para Seminarios */}
      <Section id="eventos">
        <div className="flex justify-between items-center mb-8">
          <SectionTitle className="text-3xl font-bold">Eventos</SectionTitle>
          {eventos.length > 8 && (
            <CustomLink
              href={"/noticias-comunicados/eventos"}
              className="group flex items-center text-primary hover:text-primary/80 transition-colors"
            >
              Ver todos
              <ChevronRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </CustomLink>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
          {eventos.slice(0, 8).map((data, _index) => (
            <NewsCard
              key={`seminarios-${_index}`}
              image={data.image}
              title={data.title}
              date={data.startDate}
            />
          ))}
        </div>
      </Section>

      {/* Sección para convocatorias */}
      <Section id="convocatorias" bgBackground>
        <div className="flex justify-between items-center mb-8">
          <SectionTitle className="text-3xl font-bold">
            Convocatorias
          </SectionTitle>
          {convocatorias.length > 8 && (
            <CustomLink
              href={"/noticias-comunicados/convocatorias"}
              className="group flex items-center text-primary hover:text-primary/80 transition-colors"
            >
              Ver todas
              <ChevronRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </CustomLink>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {convocatorias.slice(0, 8).map((data, _index) => (
            <NewsCard
              key={`convocatoria-${_index}`}
              image={data.image}
              title={data.title}
              date={data.startDate}
            />
          ))}
        </div>
      </Section>

      {/* Sección para comunicados */}
      <Section id="comunicados">
        <div className="flex justify-between items-center mb-8">
          <SectionTitle className="text-3xl font-bold">
            Comunicados
          </SectionTitle>
          {comunicados.length > 8 && (
            <CustomLink
              href={"/noticias-comunicados/comunicados/"}
              className="group flex items-center text-primary hover:text-primary/80 transition-colors"
            >
              Ver todos
              <ChevronRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </CustomLink>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {comunicados.slice(0,8).map((data, _index) => (
            <NewsCard
              key={`comunicados-${_index}`}
              image={data.image}
              title={data.title}
              date={data.startDate}
            />
          ))}
        </div>
      </Section>
    </>
  );
};

export default NoticiasComunicados;
