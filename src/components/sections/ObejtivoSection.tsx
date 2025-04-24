"use client";
import { TargetIcon } from "lucide-react";
import { CardContent, CardHeader, CardTitle } from "../ui/card";
import { motion } from "motion/react";
import SectionText from "../SectionText";
import { useInstitutionData } from "@/hooks/useInstitutionData";
import LoadingSection from "../LoadingSections";
import { SectionProps } from "@/types/section.type";
import Section from "../Section";
import CardCustom from "../CardCustom";
import SectionTitle from "../SectionTitle";


const containerVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const ObjetiveSection = ({ id, bgBackground = false }: SectionProps) => {
  const { institutionData, loading } = useInstitutionData();
  if (loading) {
    return <LoadingSection id="objetive" bgBackground />;
  }
  return (
    <Section id={id} bgBackground={bgBackground}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ margin: "-100px", once: true }}
        variants={containerVariants}
        whileHover={{ scale: 1.02 }}
      >
        <CardCustom className="shadow-xl border-none opacity-90 ">
          <CardHeader>
            <SectionTitle className="flex text-primary mx-auto mb-0 items-center">
              <TargetIcon className="w-6 h-6 mr-2" /> Objetivos
            </SectionTitle>
          </CardHeader>
          <CardContent>
            <SectionText>{institutionData?.institucion_objetivos}</SectionText>
          </CardContent>
        </CardCustom>
      </motion.div>
    </Section>
  );
};

export default ObjetiveSection;
