'use client'
import Section from "../Section";
import SectionTitle from "../SectionTitle";
import { EventSectionProps } from "../../types/section.type";
import PublicationCard from "../PublicationCard";
import { useEvents } from "@/hooks/useEvents";
import { Skeleton } from "../ui/skeleton";
import SeeAll from "../SeeAll";
import ResponsiveCardGrid from "../ResponsiveCardGrid";

const maxItems = 4;

const EventsSection = ({
  id,
  bgBackground = false,
  type = "carrera",
}: EventSectionProps) => {
  const { events, postgrado, investigación, loading } = useEvents();
  let eventsData;
  if (type === "postgrado") {
    eventsData = postgrado;
  } else if (type === "instituto-investigación") {
    eventsData = investigación;
  } else if (type === "carrera") {
    eventsData = events;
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

  const itemsToShow = eventsData ? eventsData.slice(0, maxItems) : [];
  const itemCount = itemsToShow.length;

  return (
    <Section id={id} bgBackground={bgBackground}>
      <SectionTitle>Eventos</SectionTitle>
      <ResponsiveCardGrid itemCount={itemCount}>
        {itemsToShow.map((data) => (
          <PublicationCard key={`events-${data.evento_id}`} event={data} />
        ))}
      </ResponsiveCardGrid>
      {events && events.length > maxItems && (
        <SeeAll href="/noticias-eventos/eventos" />
      )}
    </Section>
  );
};

export default EventsSection;
