import NewsCard from "@/components/NewsCard";
import Section from "@/components/Section";
import SectionTitle from "@/components/SectionTitle";
import { seminarios } from "@/mocks/noticiasData";

const Seminarios = () => {
  return (
    <Section>
      <SectionTitle>Seminarios</SectionTitle>
      <div className="grid grid-cols-4 mt-8 gap-6">
        {seminarios.map((data, _index) => (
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

export default Seminarios;
