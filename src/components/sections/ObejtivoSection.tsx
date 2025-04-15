'use client'
import { TargetIcon } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { motion } from "motion/react";
import SectionText from "../SectionText";
import { useInstitutionData } from "@/hooks/useInstitutionData";
import LoadingSection from "../LoadingSections";
import { SectionProps } from "@/types/section.type";
import Section from "../Section";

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

const ObjetiveSection = ({ id, bgBackground = false }: SectionProps) => {
    const { institutionData, loading } = useInstitutionData()
    if (loading) {
        return (
            <LoadingSection id="objetive" bgBackground />
        )
    }
    return (
        <Section id={id} bgBackground={bgBackground} >
            <motion.div
                variants={cardVariants}
                whileHover={{ scale: 1.04 }}
                className="lg:col-span-2"
            >
                <Card className="shadow-xl border-none opacity-90">
                    <CardHeader>
                        <CardTitle className="flex text-primary">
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
        </Section>
    )
}

export default ObjetiveSection