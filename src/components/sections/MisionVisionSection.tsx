"use client";
import { EyeIcon, FlagIcon, TargetIcon } from "lucide-react";
import Section from "../Section";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { SectionProps } from "../../types/section.type";
import { motion } from "motion/react";
import SectionText from "../SectionText";
import { useInstitutionData } from "@/hooks/useInstitutionData";
import LoadingSection from "../LoadingSections";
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
        className="grid grid-cols-1 lg:grid-cols-2 gap-5"
        initial="hidden"
        whileInView="visible"
        viewport={{ margin: "-100px", once: true }}
        variants={containerVariants}
      >
        <motion.div variants={cardVariants} whileHover={{ scale: 1.08 }}>
          <Card className="h-full shadow-xl bg-primary text-secondary lg:from-blue-950 lg:to-blue-900 opacity-90">
            <CardHeader>
              <CardTitle className="flex">
                <FlagIcon className="w-6 h-6 mr-2" /> Misión
              </CardTitle>
            </CardHeader>
            <CardContent>
              <SectionText className="text-foreground dark:text-gray-300">
                {institutionData?.institucion_mision}
              </SectionText>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={cardVariants} whileHover={{ scale: 1.08 }}>
          <Card className="h-full shadow-xl border-none opacity-90 bg-secondary">
            <CardHeader>
              <CardTitle className="flex text-primary">
                <EyeIcon className="w-6 h-6 mr-2" /> Visión
              </CardTitle>
            </CardHeader>
            <CardContent>
              <SectionText>{institutionData?.institucion_vision}</SectionText>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          variants={cardVariants}
          whileHover={{ scale: 1.08 }}
          className="lg:col-span-2"
        >
          <Card className="shadow-xl border-none opacity-90">
            <CardHeader>
              <CardTitle className="flex">
                <TargetIcon className="w-6 h-6 mr-2" /> Objetivos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <SectionText>
                {institutionData?.institucion_objetivos}
              </SectionText>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </Section>
  );
};

export default MisionVisionSection;
