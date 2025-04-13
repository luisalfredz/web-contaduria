'use client'
import { useVideos } from "@/hooks/useVideos";
import { motion } from "motion/react";
import SectionTitle from "../SectionTitle";
import SeeAll from "../SeeAll";
import CardVideo from "../CardVideo";
import Section from "../Section";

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

const VideosSection = () => {
  const { videos } = useVideos();
  return (
    <Section>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ margin: "-100px", once: true }}
        variants={containerVariants}
      >
        <div
          className={`flex items-center mb-8 ${
            videos && videos?.length > 3
              ? "justify-between"
              : "justify-center md:justify-start"
          }`}
        >
          <motion.div variants={itemVariants}>
            <SectionTitle noIcon>Videos Destacados</SectionTitle>
          </motion.div>
          {videos && videos?.length > 3 && (
            <SeeAll href="/noticias-comunicados/videos/" />
          )}
        </div>
        <motion.div className="grid md:grid-cols-3 gap-6">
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
      </motion.div>
    </Section>
  );
};

export default VideosSection;
