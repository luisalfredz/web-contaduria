"use client";
import NewsCard from "@/components/NewsCard";
import Section from "@/components/Section";
import SectionTitle from "@/components/SectionTitle";
import { useOffers } from "@/hooks/useOffers";


const Ofertas = () => {
  const { offers } = useOffers();
  return (
    <>
      <Section>
        <SectionTitle>Ofertas académicas</SectionTitle>
        <div className="grid grid-cols-4 mt-8 gap-6">
          {offers &&
            offers.map((data, _index) => (
              <NewsCard
                key={`oferta-${_index}`}
                date={data.ofertas_fecha_creacion}
                image={`${process.env.NEXT_PUBLIC_API_URL}/Carrera/OfertasAcademicas/${data.ofertas_imagen}`}
                title={data.ofertas_titulo}
              />
            ))}
        </div>
      </Section>
    </>
  );
};

export default Ofertas;
