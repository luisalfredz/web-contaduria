"use client";
import Section from "../Section";
import SectionTitle from "../SectionTitle";
import { PublicationSectionProps } from "../../types/section.type";
import PublicationCard from "../PublicationCard";
import { usePublication } from "@/hooks/usePublications";
import { Skeleton } from "../ui/skeleton";
import SeeAll from "../SeeAll";
import ResponsiveCardGrid from "../ResponsiveCardGrid";

const maxItems = 4;

const PublicationsSection = ({
  id,
  bgBackground = false,
  type = "carrera",
}: PublicationSectionProps) => {
  const { publication, postgrado, investigacion, loading } = usePublication();
  // Determine how many items we have to show

  let publicationData;
  if (type === "postgrado") {
    publicationData = postgrado;
  } else if (type === "instituto-investigación") {
    publicationData = investigacion;
  } else if (type === "carrera") {
    publicationData = publication;
  }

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
  const itemsToShow = publicationData ? publicationData.slice(0, maxItems) : [];
  const itemCount = itemsToShow.length;

  return (
    <Section id={id} bgBackground={bgBackground}>
      <SectionTitle>Publicaciones</SectionTitle>
      <ResponsiveCardGrid itemCount={itemCount}>
        {itemsToShow.map((data) => (
          <PublicationCard
            key={`public-${data.publicaciones_id}`}
            publication={data}
          />
        ))}
      </ResponsiveCardGrid>
      {publicationData && publicationData?.length > maxItems && (
        <SeeAll href="/noticias-eventos/publicaciones/" />
      )}
    </Section>
  );
};

export default PublicationsSection;
