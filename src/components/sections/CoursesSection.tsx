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

const CoursesSection = ({ id, bgBackground = false }: SectionProps) => {
  const { courses, loading } = useCourses();

  const itemsToShow = courses ? courses.slice(0, maxItems) : [];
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
      <SectionTitle>Cursos</SectionTitle>
      <ResponsiveCardGrid itemCount={itemCount}>
        {itemsToShow.map((dataItem) => (
          <PublicationCard
            key={`course-${dataItem.iddetalle_cursos_academicos}`}
            course={dataItem}
          />
        ))}
      </ResponsiveCardGrid>
      {courses && courses.length > maxItems && (
        <SeeAll href="/academico/cursos/" />
      )}
    </Section>
  );
};

export default CoursesSection;
