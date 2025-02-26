"use client";
import CardVideo from "@/components/CardVideo";
import Section from "@/components/Section";
import SectionTitle from "@/components/SectionTitle";
import { useVideos } from "@/hooks/useVideos";
import { Play } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

const VideosPage = () => {
  const { videos } = useVideos();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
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
    <Section bgBackground>
      <motion.div
        ref={ref}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={titleAnimation}
      >
        <SectionTitle>Galeria de videos</SectionTitle>
      </motion.div>
      <motion.div className="grid md:grid-cols-3 gap-6 mt-8">
        {videos?.slice(0, 3).map((video, _index) => (
          <motion.div
            key={`video-${_index}`}
            variants={cardVariants}
            whileHover={{ y: -10 }}
          >
            <CardVideo video={video} />
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
};

export default VideosPage;
