"use client";
import { Separator } from "@/components/ui/separator";
import { useInstitutionData } from "@/hooks/useInstitutionData";
import {
  MapPin,
  Phone,
  Smartphone,
  Facebook,
  Instagram,
  Youtube,
  Mail,
  Music2Icon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  const { institionData } = useInstitutionData();
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Facebook,
      label: "Facebook",
      href: institionData ? institionData.institucion_facebook : "/",
    },
    {
      icon: Instagram,
      label: "Instagram",
      href: "https://www.instagram.com/ingenieriadesistemasupea/",
    },
    {
      icon: Youtube,
      label: "YouTube",
      href: "https://www.youtube.com/channel/UC0-UP3pIjdC_OoL-GIUcScQ",
    },
    {
      icon: Music2Icon,
      label: "TikTok",
      href: "https://www.tiktok.com/@ing.sistemas.upea",
    },
  ];

  const contactInfo = [
    {
      icon: MapPin,
      text: institionData?.institucion_direccion,
    },
    {
      icon: Mail,
      text: institionData?.institucion_correo1,
    },
    {
      icon: Phone,
      text: `Tel: ${institionData?.institucion_telefono1}`,
    },
    {
      icon: Smartphone,
      text: `Cel: ${institionData?.institucion_celular1}`,
    },
  ];

  const logoImages = [
    {
      src: "/img/logos/upea.png",
      alt: "Universidad Pública de El Alto",
      urlSitio: "https://www.upea.bo/",
    },
    {
      src: "/img/logos/ingenieria-de-sistemas.png",
      alt: "Ingeniería de Sistemas",
      urlSitio: "/",
    },
    { src: "/img/logos/utic.png", alt: "UTIC", urlSitio: "https://utic.upea.bo" },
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
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3825.678553338397!2d-68.19589318451965!3d-16.491806444888784!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x915ede3378ea9d6d%3A0x26cac4a2caefcb29!2sUniversidad%20P%C3%BAblica%20de%20El%20Alto!5e0!3m2!1ses!2sbo!4v1621349240107!5m2!1ses!2sbo"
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
                <item.icon className="flex-shrink-0 h-6 w-6 text-gray-400" />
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
                  <social.icon className="h-6 w-6" />
                </Link>
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-4 my-6">
              {logoImages.map((logo, index) => (
                <div
                  key={index}
                  className="bg-gray-300 dark:bg-gray-800 rounded-xl p-2"
                >
                  <Link href={logo.urlSitio} target="_blank">
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      className="w-16 h-16 object-contain"
                      width={64}
                      height={64}
                    />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-gray-800 dark:bg-gray-700" />

        <div className="text-center relative z-10">
          <p className="text-muted-foreground text-sm">
            © Universidad Pública de El Alto {currentYear} - Todos los derechos
            reservados.
          </p>
          <p className="text-muted-foreground text-sm">
            Desarrollado por{" "}
            <Link
              href={
                "https://www.linkedin.com/in/luis-alfredo-cc?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              }
              className="text-primary"
            >
              L-Canaviri
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
