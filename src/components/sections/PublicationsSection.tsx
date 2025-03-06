"use client";
import { ChevronRight } from "lucide-react";
import { CustomLink } from "../CustomLink";
import Section from "../Section";
import SectionTitle from "../SectionTitle";
import { SectionProps } from "../../types/section.type";
import { motion } from "motion/react";
import PublicationCard from "../PublicationCard";
import { usePublication } from "@/hooks/usePublications";
import { Skeleton } from "../ui/skeleton";

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};
// Variantes para los elementos de encabezado
const headerVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

// Variantes para las tarjetas
const cardVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
    },
  },
};

const maxItems = 8;

const PublicationsSection = ({ id, bgBackground = false }: SectionProps) => {
  const { publication, loading } = usePublication();

  if (loading) {
    return (
      <Section id={id} bgBackground={bgBackground}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-4">
          {[...Array(maxItems)].map((_, index) => (
            <Skeleton
              key={`skeleton-${index}`}
              className="h-[20rem] rounded-xl"
            />
          ))}
        </div>
      </Section>
    );
  }

  return (
    <Section id={id} bgBackground={bgBackground}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ margin: "-100px" }}
        variants={sectionVariants}
      >
        <motion.div
          className="flex justify-between items-center mb-8"
          variants={headerVariants}
        >
          <SectionTitle className="text-3xl font-bold">
            Publicaciones
          </SectionTitle>
          {publication && publication.length > maxItems && (
            <CustomLink
              href={"/noticias-comunicados/comunicados/"}
              className="group flex items-center text-primary hover:text-primary/80 transition-colors"
            >
              Ver todos
              <ChevronRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </CustomLink>
          )}
        </motion.div>
        <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {publication &&
            publication.slice(0, maxItems).map((data, _index) => (
              <motion.div
                key={`comunicados-${_index}`}
                variants={cardVariants}
                whileHover={{ scale: 1.03 }}
              >
                <PublicationCard publication={data} />
              </motion.div>
            ))}
        </motion.div>
      </motion.div>
    </Section>
  );
};

export default PublicationsSection;
