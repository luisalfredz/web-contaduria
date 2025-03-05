"use client";
import Banner from "@/components/Banner";
import { useInstitutionData } from "@/hooks/useInstitutionData";
import HistorySection from "@/components/sections/HistorySection";
import AuthoritySection from "@/components/sections/AuthoritySection";

const AcercaDe = () => {
  const { institionData } = useInstitutionData();

  return (
    <>
      <Banner title="Acerca de la Carrera" />

      {/* seccion para la historia */}
      <HistorySection id="historia" data={institionData} />

      {/* Seccion para la mision vision y objetivos */}
      <HistorySection id="mision-vision" data={institionData} bgBackground />

      {/* Seccion para las autoridades */}
      <AuthoritySection id="mision-vision" data={institionData} />
    </>
  );
};

export default AcercaDe;
