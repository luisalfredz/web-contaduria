"use client";
import NewsCard from "@/components/NewsCard";
import Section from "@/components/Section";
import SectionTitle from "@/components/SectionTitle";
import { usePublication } from "@/hooks/usePublications";

const Publicaciones = () => {
  const { publication } = usePublication();
  return (
    <>
      <Section>
        <SectionTitle>Publicaciones</SectionTitle>
        <div className="grid grid-cols-4 mt-8 gap-6">
          {publication &&
            publication.map((data, _index) => (
              <NewsCard
                key={`publicacion-${_index}`}
                date={data.publicaciones_fecha}
                image={`${process.env.NEXT_PUBLIC_API_URL}/Publicaciones/${data.publicaciones_imagen}`}
                title={data.publicaciones_titulo}
              />
            ))}
        </div>
      </Section>
    </>
  );
};

export default Publicaciones;
