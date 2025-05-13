"use client";
import { Separator } from "@/components/ui/separator";
import { useInstitutionData } from "@/hooks/useInstitutionData";
import { MapPin, Phone, Smartphone, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FaYoutube } from "react-icons/fa";
import { RiFacebookFill } from "react-icons/ri";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";
import { useExternalLinks } from "@/hooks/useExternalLinks";

const logoImages = [
  {
    src: "/img/logos/upea.webp",
    alt: "Universidad Pública de El Alto",
    urlSitio: "https://www.upea.edu.bo/",
  },
  {
    src: "/img/logos/logo.webp",
    alt: "Contaduria Pública",
    urlSitio: "/",
  },
  {
    src: "/img/logos/utic.webp",
    alt: "UTIC",
    urlSitio: "https://utic.upea.bo",
  },
];
const Footer = () => {
  const { institutionData } = useInstitutionData();
  const currentYear = new Date().getFullYear();
  const { links } = useExternalLinks();

  const socialLinks = [
    {
      icon: RiFacebookFill,
      label: "Facebook",
      href: institutionData ? institutionData.institucion_facebook : "/",
    },
    // {
    //   icon: RiInstagramFill,
    //   label: "Instagram",
    //   href: "https://www.instagram.com/ingenieriadesistemasupea/",
    // },
    {
      icon: FaYoutube,
      label: "YouTube",
      href: institutionData ? institutionData.institucion_youtube : "/",
    },
    // {
    //   icon: FaTiktok,
    //   label: "TikTok",
    //   href: "https://www.tiktok.com/@ing.sistemas.upea",
    // },
  ];

  const contactInfo = [
    {
      icon: MapPin,
      text: institutionData?.institucion_direccion,
    },
    {
      icon: Mail,
      text: institutionData?.institucion_correo1,
    },
    {
      icon: Phone,
      text: `Tel: ${institutionData?.institucion_telefono1}`,
    },
    {
      icon: Smartphone,
      text: `Cel: ${institutionData?.institucion_celular1}`,
    },
  ];

  return (
    <footer className="relative w-full bg-gray-200 dark:bg-card opacity-90">
      <div className="container relative mx-auto px-4 py-12 z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Mapa con contenedor */}
          <div className="relative h-[20rem] rounded-lg overflow-hidden border border-gray-800">
            <div className="absolute inset-0 z-20">
              <iframe
                className="w-full h-full border-0"
                src={institutionData?.institucion_api_google_map}
                allowFullScreen
                loading="lazy"
                title="Ubicación UPEA"
                style={{ pointerEvents: "auto" }}
              ></iframe>
            </div>
          </div>

          {/* Información de contacto */}
          <div className="flex flex-col space-y-6 relative z-10">
            {contactInfo.map((item, index) => (
              <div key={index} className="flex items-start gap-4">
                <item.icon className="flex-shrink-0 h-6 w-6 text-primary" />
                <p className="text-sm sm:text-base">{item.text}</p>
              </div>
            ))}
          </div>

          {/* Redes sociales y logos */}
          <div className="flex flex-col items-center relative z-10">
            <h5 className="text-xl font-semibold mb-6">Síguenos en</h5>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {socialLinks.map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  className="bg-gray-300 dark:bg-gray-800 hover:bg-gray-400 dark:hover:bg-gray-700 p-2 rounded-full transition-colors duration-200"
                >
                  <social.icon className="h-6 w-6 text-primary" />
                </Link>
              ))}
            </div>

            <div className="text-center">
              <h5 className="text-xl font-semibold mb-6">
                Nuestros Herramientas
              </h5>
              <div className="flex flex-wrap justify-center gap-4 my-6">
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
                            height={100}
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

        <Separator className="my-8 bg-gray-800 dark:bg-gray-700" />

        <div className="text-center relative z-10">
          <div className="flex flex-wrap justify-center gap-4 my-6">
            {logoImages.map((logo, index) => (
              <div
                key={index}
                className="bg-gray-300 dark:bg-gray-800 rounded-xl p-2 hover:bg-gray-400 dark:hover:bg-gray-700"
              >
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Link href={logo.urlSitio} target="_blank">
                        <Image
                          src={logo.src}
                          alt={logo.alt}
                          className="w-16 h-16 object-contain"
                          width={64}
                          height={64}
                        />
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{logo.alt}</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
            ))}
          </div>
          <p className="text-muted-foreground text-sm">
            © Universidad Pública de El Alto {currentYear} | U-TIC
          </p>
          <p className="text-muted-foreground text-sm">
            Desarrollado por:{" "}
            <Link
              href={"https://www.linkedin.com/in/luis-alfredo-cc"}
              className="text-primary"
              target="_blank"
            >
              L-Canaviri
            </Link>{" "}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
