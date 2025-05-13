"use client";
import { EyeIcon, FlagIcon } from "lucide-react";
import Section from "../Section";
import { CardContent, CardHeader } from "../ui/card";
import { SectionProps } from "../../types/section.type";
import { motion } from "motion/react";
import SectionText from "../SectionText";
import { useInstitutionData } from "@/hooks/useInstitutionData";
import LoadingSection from "../LoadingSections";
import CardCustom from "../CardCustom";
import Image from "next/image";
import SectionTitle from "../SectionTitle";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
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
const MisionVisionSection = ({ id, bgBackground = false }: SectionProps) => {
  const { institutionData, loading } = useInstitutionData();
  if (loading) {
    return (
      <LoadingSection
        id={id}
        bgBackground={bgBackground}
        className="lg:grid-cols-2"
      />
    );
  }
  return (
    <Section id={id} bgBackground={bgBackground}>
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-5 gap-y-28"
        initial="hidden"
        whileInView="visible"
        viewport={{ margin: "-100px", once: true }}
        variants={containerVariants}
      >
        <motion.div
          variants={cardVariants}
          whileHover={{ scale: 1.02 }}
          className="my-auto"
        >
          <CardCustom>
            <CardHeader>
              <SectionTitle className="flex justify-center items-center mb-0">
                <FlagIcon className="w-6 h-6 mr-2" /> Misión
              </SectionTitle>
            </CardHeader>
            <CardContent>
              <SectionText className="text-foreground dark:text-gray-300">
                {institutionData?.institucion_mision}
              </SectionText>
            </CardContent>
          </CardCustom>
        </motion.div>

        <motion.div
          variants={cardVariants}
          whileHover={{ y: -10 }}
          className="hidden md:block my-auto"
        >
          <Image
            src="/imgs/img_2.jpg"
            alt=""
            width={800}
            height={500}
            className="w-100 lg:w-[80%] mx-auto rounded-lg"
          />
        </motion.div>

        <motion.div
          variants={cardVariants}
          whileHover={{ y: -10 }}
          className="hidden md:block my-auto"
        >
          <Image
            src="/imgs/institucion.jpg"
            width={800}
            height={500}
            alt=""
            className="w-100 lg:w-[80%] mx-auto rounded-lg"
          />
        </motion.div>

        <motion.div
          variants={cardVariants}
          whileHover={{ scale: 1.02 }}
          className="my-auto"
        >
          <CardCustom>
            <CardHeader>
              <SectionTitle className="flex items-center mb-0 justify-center">
                <EyeIcon className="w-6 h-6 mr-2" /> Visión
              </SectionTitle>
            </CardHeader>
            <CardContent>
              <SectionText>{institutionData?.institucion_vision}</SectionText>
            </CardContent>
          </CardCustom>
        </motion.div>
      </motion.div>
    </Section>
  );
};

export default MisionVisionSection;
