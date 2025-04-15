import Banner from "@/components/Banner";
import OffertsSection from "@/components/sections/OffertsSection";
import StudyPlanSection from "@/components/sections/StudyPlanSection";
import HorarioSection from "@/components/sections/HorarioSection";
import MisionVisionSection from "@/components/sections/MisionVisionSection";
import AuthoritySection from "@/components/sections/AuthoritySection";
import GacetaSection from "@/components/sections/GazetteSection";
import PublicationsSection from "@/components/sections/PublicationsSection";
import EventsSection from "@/components/sections/EventsSection";
import CallsSection from "@/components/sections/CallsSection";
import CoursesSection from "@/components/sections/CoursesSection";
import SeminarsSection from "@/components/sections/SeminarsSection";
import VideosSection from "@/components/sections/VideosSection";
import JoinCommunitySection from "@/components/sections/JoinCommunitySection";
import ObjetiveSection from "@/components/sections/ObejtivoSection";

const Home = () => {
  // Animation variants

  return (
    <>
      <Banner id="inicio" title={process.env.NEXT_PUBLIC_APP_NAME ?? ""} />

      <MisionVisionSection id="mision-vision" />

      <ObjetiveSection id="objetivos" bgBackground />

      <AuthoritySection id="autoridades" />

      <StudyPlanSection id="malla-curricular" bgBackground />

      <HorarioSection id="horario" />

      <GacetaSection id="gaceta" bgBackground />

      <OffertsSection id="ofertas" />

      <PublicationsSection id="publicaciones" bgBackground />

      <EventsSection id="eventos" />

      <CallsSection id="convocatorias" bgBackground />

      <CoursesSection id="cursos" />

      <SeminarsSection id="seminarios" bgBackground />

      <VideosSection id="videos" />

      <JoinCommunitySection id="comunity" bgBackground />
    </>
  );
};

export default Home;
