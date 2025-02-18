import Banner from "@/components/Banner";
import NewsCard from "@/components/NewsCard";
import Section from "@/components/Section";
import SectionTitle from "@/components/SectionTitle";
import { comunicados } from "@/mocks/noticiasData";

const Comunicados = () => {
  return (
    <>
    <Banner title="Comunidados"/>
      <Section>
        <SectionTitle>Comunicados</SectionTitle>
        <div className="grid grid-cols-4 mt-8 gap-6">
          {comunicados.map((data, _index) => (
            <NewsCard
              key={`evento-${_index}`}
              date={data.startDate}
              image={data.image}
              title={data.title}
            />
          ))}
        </div>
      </Section>
    </>
  );
};

export default Comunicados;
