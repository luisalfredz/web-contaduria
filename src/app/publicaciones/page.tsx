"use client";
import Banner from "@/components/Banner";
import PublicationCard from "@/components/PublicationCard";
import Section from "@/components/Section";
import SectionTitle from "@/components/SectionTitle";
import { usePublication } from "@/hooks/usePublications";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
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

const Publicaciones = () => {
    const { publication } = usePublication();

    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.3 });

    return (
        <>
            <Banner title="Publicaciones" />
            <Section>
                <motion.div
                    ref={ref}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={titleAnimation}
                >
                    <SectionTitle>Publicaciones</SectionTitle>
                </motion.div>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mt-8 gap-6"
                    variants={container}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                >
                    {publication &&
                        publication.map((data, _index) => (
                            <motion.div
                                key={`evento-${_index}`}
                                variants={item}
                                whileHover={{
                                    scale: 1.03,
                                    transition: { duration: 0.2 },
                                }}
                            >
                                <PublicationCard publication={data} />
                            </motion.div>
                        ))}
                </motion.div>
            </Section>
        </>
    );
};

export default Publicaciones;
