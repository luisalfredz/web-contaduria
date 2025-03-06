import Banner from "@/components/Banner";
import VirtualResourcesSection from "@/components/sections/VirtualResourcesSection";
import StudyPlanSection from "@/components/sections/StudyPlanSection";
import HorarioSection from "@/components/sections/HorarioSection";
import AcademicCalendarSection from "@/components/sections/AcademicCalendarSection";
import RegulationsSection from "@/components/sections/RegulationsSection";

const InformacionAcademica = () => {

  return (
    <>
      <Banner title="Información Academica" />

      <VirtualResourcesSection id="recursos-virtuales" />

      <StudyPlanSection id="plan-estudios" bgBackground />

      <HorarioSection id="horarios" />

      <AcademicCalendarSection id="calendario" bgBackground />

      {/* <RegulationsSection id="reglamentos" /> */}
    </>
  );
};

export default InformacionAcademica;
