"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Award } from "lucide-react";
import { useInstitutionData } from "@/hooks/useInstitutionData";
import Image from "next/image";

interface BannerProps {
  title: string;
}

const Banner = ({ title }: BannerProps) => {
  const { institionData } = useInstitutionData();
  const [randomBackground, setRandomBackground] = useState<string>("");
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.5 });
  const titleArray = title.split("");

  // Seleccionar una imagen de fondo aleatoria cuando el componente se monta
  useEffect(() => {
    if (
      institionData &&
      institionData.portada &&
      institionData.portada.length > 0
    ) {
      const randomIndex = Math.floor(
        Math.random() * institionData.portada.length
      );
      setRandomBackground(institionData.portada[randomIndex].portada_imagen);
    }
  }, [institionData]);

  const repeatAnimation = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.5,
        repeat: Infinity,
        repeatDelay: 4,
      },
    },
  };

  const repeatChild = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="pt-16 relative">
      <div
        ref={ref}
        className="h-[100vh] bg-cover bg-center"
        style={{
          backgroundImage: `url(${process.env.NEXT_PUBLIC_API_URL}/InstitucionUpea/Portada/${randomBackground})`,
        }}
      >
        {/* Etiqueta de acreditación */}
        <div className="absolute mt-[10rem] md:mt-[15rem] lg:mt-[4rem] sm:top-34 right-0 lg:right-4  left-0 lg:left-auto z-20 mx-auto text-white py-3 px-4 rounded-lg shadow text-center space-x-2 cursor-default">
          <Image
            src="/ceubLogo.png"
            width={500}
            height={400}
            className="mx-auto w-16 md:w-24 contrast-150"
            alt="acreditación CEUB"
          />
          <span className="font-bold text-sm md:text-base text-yellow-500">
            CARRERA ACREDITADA
          </span>
        </div>
        <div className="h-full inset-0 bg-black/55 flex">
          <div className="container mx-auto my-auto lg:px-4">
            <motion.div
              variants={repeatAnimation}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="text-center lg:text-start text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4"
            >
              {titleArray.map((letter, index) => (
                <motion.span key={index} variants={repeatChild}>
                  {letter}
                </motion.span>
              ))}
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{
                delay: 1.5,
                repeat: Infinity,
                repeatDelay: 4,
              }}
              className="text-center lg:text-start text-lg md:text-xl text-white/90"
            >
              La Universidad Pública de El Alto, forjando profesionales para el
              desarrollo de Bolivia.
            </motion.p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
