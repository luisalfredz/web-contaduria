import NewsCard from "@/components/NewsCard";
import Section from "@/components/Section";
import SectionTitle from "@/components/SectionTitle";
import { eventos } from "@/mocks/noticiasData";

const Eventos = () => {
  return (
    <Section>
      <SectionTitle>Eventos</SectionTitle>
      <div className="grid grid-cols-4 mt-8 gap-6">
        {eventos.map((data, _index) => (
          <NewsCard
            key={`evento-${_index}`}
            date={data.startDate}
            image={data.image}
            title={data.title}
          />
        ))}
      </div>
    </Section>
  );
};

export default Eventos;
