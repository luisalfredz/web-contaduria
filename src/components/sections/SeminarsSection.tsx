"use client";
import Section from "../Section";
import SectionTitle from "../SectionTitle";
import { SectionProps } from "../../types/section.type";
import PublicationCard from "../PublicationCard";
import SeeAll from "../SeeAll";
import ResponsiveCardGrid from "../ResponsiveCardGrid";
import LoadingSection from "../LoadingSections";
import { useSeminars } from "@/hooks/useSeminars";

const maxItems = 4;

const SeminarsSection = ({ id, bgBackground = false }: SectionProps) => {
  const { seminars, loading } = useSeminars();
  const itemsToShow = seminars ? seminars.slice(0, maxItems) : [];
  const itemCount = itemsToShow.length;

  if (loading) {
    return <LoadingSection id={id} bgBackground={bgBackground} />;
  }

  return (
    <Section id={id} bgBackground={bgBackground}>
      <SectionTitle>Seminarios</SectionTitle>
      <ResponsiveCardGrid itemCount={itemCount}>
        {itemsToShow.map((dataItem, _index) => (
          <PublicationCard key={`seminarItem-${_index}`} seminar={dataItem} />
        ))}
      </ResponsiveCardGrid>
      {seminars && seminars.length > maxItems && (
        <SeeAll href="/anuncios/seminarios/" />
      )}
    </Section>
  );
};

export default SeminarsSection;
