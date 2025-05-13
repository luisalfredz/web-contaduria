"use client";
import { useRef } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Carousel, CarouselContent, CarouselItem } from "./ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import Fade from "embla-carousel-fade";
import { useExternalLinks } from "@/hooks/useExternalLinks";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";
import { useInstitutionData } from "@/hooks/useInstitutionData";

interface BannerProps {
  title: string;
  id: string;
}

const Banner = ({ title, id }: BannerProps) => {
  const { links } = useExternalLinks();
  const { institutionData } = useInstitutionData();
  const ref = useRef(null);
  const pathname = usePathname();
  const titleWords = title.split(" ");
  const isAcredited = process.env.NEXT_PUBLIC_ACREDITACION === "true";

  return (
    <header className="relative pt-[5rem]" id={id}>
      <Carousel
        className="h-full w-full"
        plugins={[Autoplay({ delay: 10000 }), Fade()]}
        opts={{
          loop: true,
          align: "center",
          containScroll: "trimSnaps",
          skipSnaps: false,
          dragFree: false,
        }}
      >
        <CarouselContent>
          {institutionData?.portada?.map((data) => (
            <CarouselItem key={`external-links-${data.portada_id}`}>
              <div
                ref={ref}
                className="h-[calc(100vh-5rem)] bg-cover bg-center"
                style={{
                  backgroundImage: `url(${process.env.NEXT_PUBLIC_API_URL}/InstitucionUpea/Portada/${data.portada_imagen})`,
                }}
              >
                <div className="inset-0 mx-auto flex h-full flex-col items-center justify-between bg-black/55 px-[1rem] pt-10 md:pt-20 lg:flex-row lg:px-[2rem] lg:pt-0 2xl:px-[9rem]">
                  <div className="container my-auto">
                    <div className="lg:max-w-[60%]">
                      {isAcredited && (
                        <div className="mb-8 flex items-center justify-center lg:justify-start">
                          <Image
                            src="/imgs/ceubLogo.webp"
                            width={500}
                            height={400}
                            className="w-16 contrast-150 2xl:w-20"
                            alt="acreditación CEUB"
                          />
                          <span className="ml-4 font-fraunces text-sm font-bold text-yellow-500 md:text-base lg:text-xl 2xl:text-2xl">
                            CARRERA ACREDITADA
                          </span>
                        </div>
                      )}

                      <div className="mb-4 flex justify-center text-center font-fraunces text-3xl font-bold text-white animate-pulse delay-1000 sm:text-4xl md:text-6xl lg:justify-start lg:text-left 2xl:text-7xl">
                        {titleWords.map((word, index) => (
                          <span
                            key={index}
                            className={
                              index === 0 && pathname === "/"
                                ? "rounded bg-secondary px-2 text-primary opacity-90"
                                : "mr-2"
                            }
                          >
                            {word}
                          </span>
                        ))}
                      </div>

                      <p className="mt-8 text-center text-lg text-white/90 md:text-xl lg:text-start xl:text-xl">
                        La Universidad Pública de El Alto, forjando
                        profesionales para el desarrollo de Bolivia.
                      </p>
                    </div>

                    <div className="flex gap-6 flex-wrap mt-20">
                      {links?.map((data) => (
                        <TooltipProvider key={`link-${data.ei_id}`}>
                          <Tooltip>
                            <TooltipTrigger className="h-12 duration-300">
                              <a
                                href={data.ei_link}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <Image
                                  src={`${process.env.NEXT_PUBLIC_API_URL}/InstitucionUpea/LinksExternos/${data.ei_imagen}`}
                                  alt={`${data.ei_nombre}`}
                                  width={200}
                                  height={300}
                                  className="max-h-full max-w-full object-contain transition-transform duration-300 hover:scale-105 rounded-lg"
                                />
                              </a>
                              <TooltipContent>
                                <p>{data.ei_nombre}</p>
                              </TooltipContent>
                            </TooltipTrigger>
                          </Tooltip>
                        </TooltipProvider>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </header>
  );
};

export default Banner;
