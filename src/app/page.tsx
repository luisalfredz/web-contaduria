"use client";
import Banner from "@/components/Banner";
import Section from "@/components/Section";
import { motion } from "motion/react";
import SectionTitle from "@/components/SectionTitle";
import OffertsSection from "@/components/sections/OffertsSection";
import Image from "next/image";
import StudyPlanSection from "@/components/sections/StudyPlanSection";
import HorarioSection from "@/components/sections/HorarioSection";
import VirtualResourcesSection from "@/components/sections/VirtualResourcesSection";
import MisionVisionSection from "@/components/sections/MisionVisionSection";
import { institutionData } from "@/mocks/institucion";
import AuthoritySection from "@/components/sections/AuthoritySection";
import GacetaSection from "@/components/sections/GazetteSection";
import PublicationsSection from "@/components/sections/PublicationsSection";
import EventsSection from "@/components/sections/EventsSection";
import CallsSection from "@/components/sections/CallsSection";
import CoursesSection from "@/components/sections/CoursesSection";
import { useCourses } from "@/hooks/useCourses";
import SeminarsSection from "@/components/sections/SeminarsSection";
import VideosSection from "@/components/sections/VideosSection";

const Home = () => {
  const { courses, seminars } = useCourses();

  // Animation variants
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

  return (
    <>
      <Banner title={process.env.NEXT_PUBLIC_APP_NAME ?? ""} />

      <VirtualResourcesSection id="recursos-virtuales" noIcon />

      <MisionVisionSection id="mision" data={institutionData} />

      <AuthoritySection id="autoridades" data={institutionData} />

      <StudyPlanSection id="plan-estudios" noIcon />

      <HorarioSection id="horarios" noIcon bgBackground />

      <GacetaSection id="gaceta" />

      <OffertsSection id="ofertas" noIcon bgBackground />

      <PublicationsSection id="publicaciones" />

      <EventsSection id="events" />

      <CallsSection id="convocatorias" />

      <CoursesSection id="cursos" data={courses} />

      <SeminarsSection id="seminarios" data={seminars} />

      <VideosSection />

      <Section bgBackground>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ margin: "-100px", once: true }}
          variants={containerVariants}
        >
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            <div className="my-auto">
              <SectionTitle noIcon className="text-3xl mx-auto font-bold mb-4">
                ¿Listo para futuro?
              </SectionTitle>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                Únete a nuestra comunidad de futuros ingenieros de sistemas
              </p>
            </div>
            <motion.div
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="col-span-2"
            >
              <Image
                src={"/img/historia/_5.webp"}
                alt="comunidad"
                width={600}
                height={300}
                className="w-3/4 mx-auto shadown-xl rounded-lg"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </Section>
    </>
  );
};

export default Home;
