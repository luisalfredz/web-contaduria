'use client'
import NewsCard from "@/components/NewsCard";
import Section from "@/components/Section";
import SectionTitle from "@/components/SectionTitle";
import { useEvents } from "@/hooks/useEvents";

const Eventos = () => {
  const { events } = useEvents();
  return (
    <Section>
      <SectionTitle>Eventos</SectionTitle>
      <div className="grid grid-cols-4 mt-8 gap-6">
        {events &&
          events.map((data, _index) => (
            <NewsCard
              key={`evento-${_index}`}
              date={data.evento_fecha}
              image={`${process.env.NEXT_PUBLIC_API_URL}/Eventos/${data.evento_imagen}`}
              title={data.evento_titulo}
            />
          ))}
      </div>
    </Section>
  );
};

export default Eventos;
