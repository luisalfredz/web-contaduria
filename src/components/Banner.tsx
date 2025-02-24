"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award } from "lucide-react";

interface BannerProps {
  title: string;
}

const Banner = ({ title }: BannerProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.5 });
  const titleArray = title.split("");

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

  const badgeAnimation = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        delay: 1.2,
      },
    },
  };

  return (
    <div className="pt-16 relative">
      <div
        ref={ref}
        className="h-[50vh] lg:h-[100vh] bg-[url(/_5.jpg)] bg-cover bg-center"
      >
        {/* Etiqueta de acreditación */}

        <div className="absolute top-4 right-4 z-20 top-20 bg-yellow-600 text-white py-3 px-4 rounded-lg shadow-lg flex items-center space-x-2 cursor-default mt-20">
          <Award className="w-5 h-5" />
          <span className="font-bold text-sm md:text-base">
            ACREDITADO POR CEUB
          </span>
        </div>

        <div className="h-full inset-0 bg-black/55 flex">
          <div className="container mx-auto my-auto lg:px-4">
            <motion.div
              variants={repeatAnimation}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="text-center lg:text-start text-4xl md:text-6xl font-bold text-white mb-4"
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
              Aqui el lema de la carrera
            </motion.p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
