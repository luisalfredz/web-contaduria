interface BannerProps {
  title: string;
}
const Banner = ({ title }: BannerProps) => {
  return (
    <div className="relative h-[80vh] w-full dark:bg-[url(/portada.jpeg)] bg-[url(/portada-light.jpeg)] bg-cover bg-center">
      {/* <img
      src="portada.jpeg"
      alt="Banner"
      className="w-full h-full object-cover"
    /> */}

      <div className="absolute inset-0 bg-black/40">
        <div className="relative pt-48 container mx-auto px-4">
          <h1 className="text-5xl font-bold text-white mb-4">{title}</h1>
          <p className="text-xl text-white/90">Aqui el lema de la carrera</p>
        </div>
      </div>
    </div>
  );
};

export default Banner;
