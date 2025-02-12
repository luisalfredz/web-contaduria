interface BannerProps {
  title: string;
}
const Banner = ({ title }: BannerProps) => {
  return (
    <div className="pt-16">
      <div className="h-[80vh] w-full bg-[url(/banner.jpg)] bg-cover bg-center">
        <div className="h-full inset-0 bg-black/40">
          <div className=" pt-48 container mx-auto px-4">
            <h1 className="text-6xl font-bold text-white mb-4">{title}</h1>
            <p className="text-xl text-white/90">Aqui el lema de la carrera</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
