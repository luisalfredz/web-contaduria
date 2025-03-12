"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { useInstitutionData } from "@/hooks/useInstitutionData";
import Image from "next/image";
import { usePathname } from "next/navigation";
interface BannerProps {
  title: string;
}

const Banner = ({ title }: BannerProps) => {
  const { institionData } = useInstitutionData();
  const [randomBackground, setRandomBackground] = useState<string>("");
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.5 });
  const pathname = usePathname();

  // Dividir el título en palabras en lugar de letras
  const titleWords = title.split(" ");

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
    <div className="pt-[5rem] relative">
      <div
        ref={ref}
        className="h-[100vh] xl:h-[80vh] bg-cover bg-center"
        style={{
          backgroundImage: `url(${process.env.NEXT_PUBLIC_API_URL}/InstitucionUpea/Portada/${randomBackground})`,
        }}
      >
        <div className="flex pt-[1rem] md:pt-0 flex-col lg:flex-row center lg:px-[9rem] px-[1rem] mx-auto  justify-between h-full inset-0 bg-black/55 bg-center">
          <div className="my-auto lg:px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: 1,
              }}
              className="flex items-center justify-center lg:justify-start mb-12"
            >
              <Image
                src="/ceubLogo.png"
                width={500}
                height={400}
                className=" w-16 md:w-20 contrast-150"
                alt="acreditación CEUB"
              />
              <span className="font-bold ml-4 text-sm md:text-base xl:text-2xl text-yellow-500">
                CARRERA ACREDITADA
              </span>
            </motion.div>

            <motion.div
              variants={repeatAnimation}
              initial="hidden"
              animate={"visible"}
              className="flex justify-center font-mono animate-pulse delay-1000 text-center lg:text-start text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4"
            >
              {titleWords.map((word, index) => (
                <motion.span
                  key={index}
                  variants={repeatChild}
                  className={
                    index === titleWords.length - 1 && pathname == "/"
                      ? "text-blue-900 bg-gray-100/85 px-2 ml-2 rounded opacity-90"
                      : "mr-2"
                  }
                >
                  {word}
                </motion.span>
              ))}{" "}
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 1,
              }}
              className="font-mono justify-center text-center lg:text-start text-lg xl:text-xl md:text-xl text-white/90 mt-8"
            >
              La Universidad Pública de El Alto, forjando profesionales para el
              desarrollo de Bolivia.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: 1,
            }}
          >
            <div className="h-[40rem] flex items-center justify-center">
              <motion.div
                className="w-[10rem] h-[10rem] md:w-[20rem] md:h-[20rem] lg:w-[30rem] lg:h-[30rem]"
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1,
                  ease: "easeInOut",
                }}
              >
                <Image
                  src={"/robot.png"}
                  alt=""
                  width={1000}
                  height={1000}
                  className="w-full h-full drop-shadow-[0_0_50px_rgba(116,212,255,0.5)]"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
