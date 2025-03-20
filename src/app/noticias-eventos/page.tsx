import Banner from "@/components/Banner";
import "dayjs/locale/es";
import EventsSection from "@/components/sections/EventsSection";
import CallsSection from "@/components/sections/CallsSection";
import PublicationsSection from "@/components/sections/PublicationsSection";
import GacetaSection from "@/components/sections/GazetteSection";

const NoticiasComunicados = () => {
  return (
    <>
      <Banner title="Noticias y comunicados" />

      {/* Sección para publicaciones */}
      <PublicationsSection id="publicaciones" />

      <GacetaSection id="gaceta" bgBackground />

      {/* Sección para Eventos */}
      <EventsSection id="eventos" />

      {/* Sección para convocatorias */}
      <CallsSection id="convocatorias" bgBackground />
    </>
  );
};

export default NoticiasComunicados;
