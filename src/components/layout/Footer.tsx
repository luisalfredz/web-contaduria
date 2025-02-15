import { Separator } from "@/components/ui/separator";
import {
  MapPin,
  Phone,
  Smartphone,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Twitter,
  Mail,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Facebook, label: "Facebook", href: "#" },
    { icon: Instagram, label: "Instagram", href: "#" },
    { icon: Linkedin, label: "LinkedIn", href: "#" },
    { icon: Youtube, label: "YouTube", href: "#" },
    { icon: Twitter, label: "Twitter", href: "#" },
  ];

  const contactInfo = [
    {
      icon: MapPin,
      text: "Av. Sucre Z. Villa Esperanza, Campus Upea Edificio Tecnológico Torre A",
    },
    { icon: Mail, text: "ing.sistemas@upea.bo" },
    { icon: Phone, text: "Tel: 2115224" },
    { icon: Smartphone, text: "Cel: +591 7483647" },
  ];

  const logoImages = [
    {
      src: "/img/logos/ingenieria-de-sistemas.png",
      alt: "Ingeniería de Sistemas",
    },
    {
      src: "/img/logos/ingenieria-de-sistemas.png",
      alt: "Ingeniería de Sistemas",
    },
    { src: "/img/logos/utic.png", alt: "UTIC" },
  ];

  return (
    <footer className="w-full mt-8 bg-blue-950 dark:bg-background dark:bg-white/5 text-white dark:text-gray-200">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Mapa */}
          <div className="h-[20rem] rounded-lg overflow-hidden">
            <iframe
              className="w-full h-full border-0"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3825.678553338397!2d-68.19589318451965!3d-16.491806444888784!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x915ede3378ea9d6d%3A0x26cac4a2caefcb29!2sUniversidad%20P%C3%BAblica%20de%20El%20Alto!5e0!3m2!1ses!2sbo!4v1621349240107!5m2!1ses!2sbo"
              allowFullScreen
              loading="lazy"
              title="Ubicación UPEA"
            ></iframe>
          </div>

          {/* Información de contacto */}
          <div className="flex flex-col space-y-6">
            {contactInfo.map((item, index) => (
              <div key={index} className="flex items-start gap-4">
                <item.icon className="flex-shrink-0 h-6 w-6 text-blue-300" />
                <p className="text-sm sm:text-base">{item.text}</p>
              </div>
            ))}
          </div>

          {/* Redes sociales y logos */}
          <div className="flex flex-col items-center">
            <h5 className="text-xl font-semibold mb-6">Síguenos en</h5>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {socialLinks.map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="bg-blue-900 dark:bg-gray-800 hover:bg-blue-800 dark:hover:bg-gray-700 p-2 rounded-full transition-colors duration-200"
                >
                  <social.icon className="h-6 w-6" />
                </Link>
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-4 my-6">
              {logoImages.map((logo, index) => (
                <div key={index} className="bg-white rounded-xl p-2">
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    className="w-16 h-16 object-contain"
                    width={64}
                    height={64}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-blue-800 dark:bg-gray-700" />

        <div className="text-center">
          <p className="text-sm text-blue-200 dark:text-gray-400">
            © Universidad Pública de El Alto {currentYear} - Todos los derechos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
