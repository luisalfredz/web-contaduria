"use client";
import Section from "../Section";
import SectionTitle from "../SectionTitle";
import { SectionProps } from "../../types/section.type";
import PublicationCard from "../PublicationCard";
import { useCalls } from "@/hooks/useCalls";
import { Skeleton } from "../ui/skeleton";
import SeeAll from "../SeeAll";
import ResponsiveCardGrid from "../ResponsiveCardGrid";

const maxItems = 4;

const CallsSection = ({ id, bgBackground = false }: SectionProps) => {
  const { calls, loading } = useCalls();
  const itemsToShow = calls ? calls.slice(0, maxItems) : [];
  const itemCount = itemsToShow.length;

  if (loading) {
    return (
      <Section id={id} bgBackground={bgBackground}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-4">
          {[...Array(maxItems)].map((_, index) => (
            <Skeleton
              key={`skeleton-${index}`}
              className="h-[20rem] rounded-xl"
            />
          ))}
        </div>
      </Section>
    );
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
        <SeeAll href="/noticias-eventos/convocatorias" />
      )}
    </Section>
  );
};

export default CallsSection;
