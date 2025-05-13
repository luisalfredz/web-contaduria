"use client";
import CardVideo from "@/components/CardVideo";
import Section from "@/components/Section";
import SectionTitle from "@/components/SectionTitle";
import { useVideos } from "@/hooks/useVideos";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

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

const VideosPage = () => {
  const { videos } = useVideos();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  return (
    <Section id="videos">
      <motion.div
        ref={ref}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={titleAnimation}
      >
        <SectionTitle>Videos</SectionTitle>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-8 gap-6"
        variants={container}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        {videos &&
          videos.map((data, _index) => (
            <motion.div
              key={`evento-${_index}`}
              variants={item}
              whileHover={{
                scale: 1.03,
                transition: { duration: 0.2 },
              }}
            >
              <CardVideo video={data} />
            </motion.div>
          ))}
      </motion.div>
    </Section>
  );
};

export default VideosPage;
