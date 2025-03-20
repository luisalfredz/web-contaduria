"use client";
import Banner from "@/components/Banner";
import StudyPlanSection from "@/components/sections/StudyPlanSection";
import HorarioSection from "@/components/sections/HorarioSection";
import AcademicCalendarSection from "@/components/sections/AcademicCalendarSection";
import OffertsSection from "@/components/sections/OffertsSection";
import CoursesSection from "@/components/sections/CoursesSection";
import { useCoursesSeminars } from "@/hooks/useCoursesSeminars";
import SeminarsSection from "@/components/sections/SeminarsSection";

const InformacionAcademica = () => {
  const { courses, seminars, loading } = useCoursesSeminars();

  return (
    <>
      <Banner title="Información Academica" />

      <OffertsSection id="ofertas" />

      <StudyPlanSection id="plan-estudios" bgBackground />

      <HorarioSection id="horarios" />

      <AcademicCalendarSection id="calendario" bgBackground />

      <CoursesSection id="cursos" data={courses} loading={loading} />

      <SeminarsSection id="seminarios" data={seminars} loading={loading} bgBackground />
    </>
  );
};

export default InformacionAcademica;
