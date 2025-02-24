"use client";
import NewsCard from "@/components/NewsCard";
import Section from "@/components/Section";
import SectionTitle from "@/components/SectionTitle";
import { useCoursesSeminars } from "@/hooks/useCoursesSeminars";
import { useInView } from "motion/react";
import { useRef } from "react";
import { motion } from "framer-motion";

const Cursos = () => {
  const { courses } = useCoursesSeminars();

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: {
      opacity: 0,
      y: 20,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };

  const titleAnimation = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <Section>
      <motion.div
        ref={ref}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={titleAnimation}
      >
        <SectionTitle>Convocatorias</SectionTitle>
      </motion.div>

      <motion.div
        className="grid grid-cols-4 mt-8 gap-6"
        variants={container}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        {courses &&
          courses.map((data, _index) => (
            <motion.div
              key={`evento-${_index}`}
              variants={item}
              whileHover={{
                scale: 1.03,
                transition: { duration: 0.2 },
              }}
            >
              <NewsCard
                date={data.det_fecha_ini}
                image={`${process.env.NEXT_PUBLIC_API_URL}/Cursos/${data.det_img_portada}`}
                title={data.det_titulo}
              />
            </motion.div>
          ))}
      </motion.div>
    </Section>
  );
};

export default Cursos;
