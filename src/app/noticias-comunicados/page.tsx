"use client";
import Banner from "@/components/Banner";
import "dayjs/locale/es";
import { useCoursesSeminars } from "@/hooks/useCoursesSeminars";
import CoursesSection from "@/components/sections/CoursesSection";
import SeminarsSection from "@/components/sections/SeminarsSection";
import EventsSection from "@/components/sections/EventsSection";
import CallsSection from "@/components/sections/CallsSection";
import OffertsSection from "@/components/sections/OffertsSection";
import PublicationsSection from "@/components/sections/PublicationsSection";

const NoticiasComunicados = () => {
  const { courses, seminars, loading } = useCoursesSeminars();

  return (
    <>
      <Banner title="Noticias y comunicados" />

      {/* Sección para Cursos */}
      <CoursesSection id="cursos" data={courses} loading={loading} />

      {/* Sección para Seminarios */}
      <SeminarsSection
        id="seminarios"
        bgBackground
        data={seminars}
        loading={loading}
      />

      {/* Sección para Eventos */}
      <EventsSection id="eventos" />

      {/* Sección para convocatorias */}
      <CallsSection id="convocatorias" bgBackground />

      {/* Sección para ofertas */}
      <OffertsSection id="ofertas" />

      {/* Sección para publicaciones */}
      <PublicationsSection id="publicaciones" bgBackground />
    </>
  );
};

export default NoticiasComunicados;
