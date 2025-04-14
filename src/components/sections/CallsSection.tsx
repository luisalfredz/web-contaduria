"use client";
import Section from "../Section";
import SectionTitle from "../SectionTitle";
import { SectionProps } from "../../types/section.type";
import PublicationCard from "../PublicationCard";
import { useCalls } from "@/hooks/useCalls";
import SeeAll from "../SeeAll";
import ResponsiveCardGrid from "../ResponsiveCardGrid";
import LoadingSection from "../LoadingSections";

const maxItems = 4;

const CallsSection = ({ id, bgBackground = false }: SectionProps) => {
  const { calls, loading } = useCalls();
  const itemsToShow = calls ? calls.slice(0, maxItems) : [];
  const itemCount = itemsToShow.length;

  if (loading) {
    return <LoadingSection id={id} bgBackground={bgBackground} />;
  }

  return (
    <Section id={id} bgBackground={bgBackground}>
      <SectionTitle>Convocatorias</SectionTitle>
      <ResponsiveCardGrid itemCount={itemCount}>
        {itemsToShow.map((data) => (
          <PublicationCard key={`call-${data.idconvocatorias}`} call={data} />
        ))}
      </ResponsiveCardGrid>
      {calls && calls.length > maxItems && (
        <SeeAll href="/anuncios/convocatorias" />
      )}
    </Section>
  );
};

export default CallsSection;
