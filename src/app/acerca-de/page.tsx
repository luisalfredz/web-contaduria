"use client";
import Banner from "@/components/Banner";
import { useInstitutionData } from "@/hooks/useInstitutionData";
import HistorySection from "@/components/sections/HistorySection";
import AuthoritySection from "@/components/sections/AuthoritySection";
import MisionVisionSection from "@/components/sections/MisionVisionSection";
import GacetaSection from "@/components/sections/GazetteSection";

const AcercaDe = () => {
  const { institionData, loading } = useInstitutionData();

  return (
    <>
      <Banner title="Acerca de la Carrera" />

      {/* seccion para la historia */}
      <HistorySection id="historia" data={institionData} loading={loading} />

      {/* Seccion para la mision vision y objetivos */}
      <MisionVisionSection
        id="mision-vision"
        data={institionData}
        bgBackground
        loading={loading}
      />

      {/* Seccion para las autoridades */}
      <AuthoritySection
        id="autoridades"
        data={institionData}
        loading={loading}
      />

      {/* seccion para las gaceta de la carrera */}
      <GacetaSection id="gaceta" bgBackground />
    </>
  );
};

export default AcercaDe;
