import Banner from "@/components/Banner";

const Home = () => {
  return (
    <>
      {/* Banner que ocupa la mitad de la pantalla */}
      <Banner title="Ingenieria de sistemas" />

      {/* Contenido principal */}
      <div className="container mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-4">Bienvenidos</h2>
        {/* Más contenido aquí */}
      </div>
    </>
  );
};

export default Home;
