import Banner from "@/components/Banner";
import Section from "@/components/Section";
import SectionTitle from "@/components/SectionTitle";

const Contactos = () => {
  return (
    <>
      <Banner title="Contactos" />;{/* seccion para redes sociales */}
      <Section>
        <SectionTitle>Redes Sociales</SectionTitle>
      </Section>
      {/* seccion para la ubicacion */}
      <Section bgBackground>
        <SectionTitle>Ubicación</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>Aqui desce</div>
          <div className="h-[30rem]">
            <iframe
              className="w-full h-full rounded-lg border-0"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3825.678553338397!2d-68.19589318451965!3d-16.491806444888784!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x915ede3378ea9d6d%3A0x26cac4a2caefcb29!2sUniversidad%20P%C3%BAblica%20de%20El%20Alto!5e0!3m2!1ses!2sbo!4v1621349240107!5m2!1ses!2sbo"
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </Section>
    </>
  );
};

export default Contactos;
