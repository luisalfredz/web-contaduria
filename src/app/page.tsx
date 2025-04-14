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

const Home = () => {
  // Animation variants

  return (
    <>
      <Banner id="inicio" title={process.env.NEXT_PUBLIC_APP_NAME ?? ""} />

      <MisionVisionSection id="mision-vision" />

      <AuthoritySection id="autoridades" bgBackground />

      <StudyPlanSection id="malla-curricular" noIcon />

      <HorarioSection id="horario" noIcon bgBackground />

      <GacetaSection id="gaceta" />

      <OffertsSection id="ofertas" noIcon bgBackground />

      <PublicationsSection id="publicaciones" />

      <EventsSection id="eventos" bgBackground />

      <CallsSection id="convocatorias" />

      <CoursesSection id="cursos" bgBackground />

      <SeminarsSection id="seminarios" />

      <VideosSection id="videos" bgBackground />

      <JoinCommunitySection id="comunity" />
    </>
  );
};

export default Home;
