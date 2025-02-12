interface BannerProps {
  title: string;
}
const Banner = ({ title }: BannerProps) => {
  return (
    <div className="pt-16">
      <div className="h-[70vh] w-full dark:bg-[url(/portada.jpeg)] bg-[url(/portada-light.jpeg)] bg-cover bg-center">
        <div className="h-full inset-0 bg-black/40">
          <div className="relative pt-48 container mx-auto px-4">
            <h1 className="text-6xl font-bold text-white mb-4">{title}</h1>
            <p className="text-xl text-white/90">Aqui el lema de la carrera</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
