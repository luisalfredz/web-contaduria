"use client";
import { EyeIcon, FlagIcon } from "lucide-react";
import Section from "../Section";
import { CardContent, CardHeader, CardTitle } from "../ui/card";
import { SectionProps } from "../../types/section.type";
import { motion } from "motion/react";
import SectionText from "../SectionText";
import { useInstitutionData } from "@/hooks/useInstitutionData";
import LoadingSection from "../LoadingSections";
import CardCustom from "../CardCustom";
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
        className="grid grid-cols-1 lg:grid-cols-2 gap-5 gap-y-28"
        initial="hidden"
        whileInView="visible"
        viewport={{ margin: "-100px", once: true }}
        variants={containerVariants}
      >
        <motion.div variants={cardVariants} whileHover={{ scale: 1.04 }} className="my-auto">
          <CardCustom>
            <CardHeader>
              <CardTitle className="flex text-primary">
                <FlagIcon className="w-6 h-6 mr-2" /> Misión
              </CardTitle>
            </CardHeader>
            <CardContent>
              <SectionText className="text-foreground dark:text-gray-300">
                {institutionData?.institucion_mision}
              </SectionText>
            </CardContent>
          </CardCustom>
        </motion.div>

        <div>
          <img src="/institucion.jpg" alt="" className="w-[80%] mx-auto rounded-lg" />
        </div>

        <div>
          <img src="img_2.jpg" alt="" className="w-[80%] mx-auto rounded-lg" />
        </div>
        <motion.div variants={cardVariants} whileHover={{ scale: 1.04 }} className="my-auto">
          <CardCustom>
            <CardHeader>
              <CardTitle className="flex text-primary">
                <EyeIcon className="w-6 h-6 mr-2" /> Visión
              </CardTitle>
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
