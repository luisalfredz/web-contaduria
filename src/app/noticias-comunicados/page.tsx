import Banner from "@/components/Banner";
import { CustomLink } from "@/components/CustomLink";
import Section from "@/components/Section";
import SectionTitle from "@/components/SectionTitle";
import { Card } from "@/components/ui/card";

const NoticiasComunicados = () => {
  const convocatorias = Array(8).fill(null);
  const comunicados = Array(7).fill(null);
  const avisos = Array(3).fill(null);
  const cursos = Array(5).fill(null);
  const seminarios = Array(5).fill(null);

  return (
    <>
      <Banner title="Noticias y comunicados" />

      {/* seccion para convocatorias */}
      <Section>
        <SectionTitle>Convocatorias</SectionTitle>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {convocatorias.map((_, _index) => (
            <Card key={`convocatoria-${_index}`} className="h-48">
              {_index}
            </Card>
          ))}
        </div>
        <CustomLink href={"/"}>Ver más</CustomLink>
      </Section>

      {/* seccion para comunicados */}
      <Section bgBackground>
        <SectionTitle>Comunicados</SectionTitle>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {comunicados.map((_, _index) => (
            <Card key={`comunicado-${_index}`} className="h-48">
              {_index}
            </Card>
          ))}
        </div>
        <CustomLink href={"/"}>Ver más</CustomLink>
      </Section>

      {/* seccion para avisos */}
      <Section>
        <SectionTitle>Avisos</SectionTitle>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {avisos.map((_, _index) => (
            <Card key={`aviso-${_index}`} className="h-48">
              {_index}
            </Card>
          ))}
        </div>
        <CustomLink href={"/"}>Ver más</CustomLink>
      </Section>

      {/* seccion para Cursos */}
      <Section bgBackground>
        <SectionTitle>Cursos</SectionTitle>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {cursos.map((_, _index) => (
            <Card key={`curso-${_index}`} className="h-48">
              {_index}
            </Card>
          ))}
        </div>
        <CustomLink href={"/"}>Ver más</CustomLink>
      </Section>

      {/* seccion para Seminarios */}
      <Section>
        <SectionTitle>Seminarios</SectionTitle>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {seminarios.map((_, _index) => (
            <Card key={`seminario-${_index}`} className="h-48">
              {_index}
            </Card>
          ))}
        </div>
        <CustomLink href={"/"}>Ver más</CustomLink>
      </Section>
    </>
  );
};

export default NoticiasComunicados;
