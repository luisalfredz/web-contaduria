"use client";
import Section from "../Section";
import SectionTitle from "../SectionTitle";
import { SectionProps } from "../../types/section.type";
import PublicationCard from "../PublicationCard";
import { Skeleton } from "../ui/skeleton";
import SeeAll from "../SeeAll";
import { useCourses } from "@/hooks/useCourses";
import ResponsiveCardGrid from "../ResponsiveCardGrid";

const maxItems = 4;

const SeminarsSection = ({ id, bgBackground = false }: SectionProps) => {
  const { seminars, loading } = useCourses();
  const itemsToShow = seminars ? seminars.slice(0, maxItems) : [];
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
      <SectionTitle>Seminarios</SectionTitle>
      <ResponsiveCardGrid itemCount={itemCount}>
        {itemsToShow.map((dataItem, _index) => (
          <PublicationCard key={`seminarItem-${_index}`} seminar={dataItem} />
        ))}
      </ResponsiveCardGrid>
      {seminars && seminars.length > maxItems && (
        <SeeAll href="/academico/seminarios/" />
      )}
    </Section>
  );
};

export default SeminarsSection;
