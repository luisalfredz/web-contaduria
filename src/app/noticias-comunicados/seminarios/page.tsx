"use client";
import NewsCard from "@/components/NewsCard";
import Section from "@/components/Section";
import SectionTitle from "@/components/SectionTitle";
import { useCoursesSeminars } from "@/hooks/useCoursesSeminars";

const Seminarios = () => {
  const { seminars } = useCoursesSeminars();
  return (
    <Section>
      <SectionTitle>Seminarios</SectionTitle>
      <div className="grid grid-cols-4 mt-8 gap-6">
        {seminars &&
          seminars.map((data, _index) => (
            <NewsCard
              key={`evento-${_index}`}
              date={data.det_fecha_ini}
              image={`${process.env.NEXT_PUBLIC_API_URL}/Cursos/${data.det_img_portada}`}
              title={data.det_titulo}
            />
          ))}
      </div>
    </Section>
  );
};

export default Seminarios;
