"use client";
import Banner from "@/components/Banner";
import Section from "@/components/Section";
import SectionText from "@/components/SectionText";
import SectionTitle from "@/components/SectionTitle";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { motion } from "motion/react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import { EyeIcon, FlagIcon, TargetIcon } from "lucide-react";
import { useInstitutionData } from "@/hooks/useInstitutionData";

const historia = [
  {
    urlImage: "/img/historia/_1.jpg",
  },
  {
    urlImage: "/img/historia/_2.jpg",
  },
  {
    urlImage: "/img/historia/_3.jpg",
  },
  {
    urlImage: "/img/historia/_4.jpg",
  },
  {
    urlImage: "/img/historia/_5.jpg",
  },
];

const AcercaDe = () => {
  const { institionData } = useInstitutionData();

  // Variantes para animaciones de texto y contenido
  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  // Variantes para animaciones de tarjetas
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

  // Variantes para el contenedor de autoridades
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  return (
    <>
      <Banner title="Acerca de la Carrera" />

      {/* seccion para la historia */}
      <Section id="historia">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.div
            className="flex flex-col gap-5 justify-center bg-background opacity-85"
            variants={textVariants}
          >
            <SectionTitle>Histora de la carrera</SectionTitle>
            <SectionText>{institionData?.institucion_historia}</SectionText>
          </motion.div>
          <motion.div variants={cardVariants} className="w-full h-full">
            <Carousel
              plugins={[
                Autoplay({
                  delay: 3000,
                }),
              ]}
              className="w-full h-full"
            >
              <CarouselContent>
                {historia.map((data, index) => (
                  <CarouselItem key={index} className="rounded-xl w-full">
                    <Image
                      src={data.urlImage}
                      alt=""
                      width={1000}
                      height={3000}
                      className="w-full h-[20rem] lg:h-[40rem] object-cover rounded-xl"
                      priority
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </motion.div>
        </motion.div>
      </Section>

      {/* Seccion para la mision vision y objetivos */}
      <Section id="mision-vision" bgBackground>
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.div
            variants={cardVariants}
            whileHover={{ scale: 1.08 }}
            className="lg:my-auto lg:h-3/4 order-2 lg:order-none"
          >
            <Card className="h-full shadow-xl border-none opacity-90">
              <CardHeader>
                <CardTitle className="text-blue-100 lg:text-foreground flex">
                  <EyeIcon className="w-6 h-6 mr-2" /> Visión
                </CardTitle>
              </CardHeader>
              <CardContent>
                <SectionText>{institionData?.institucion_vision}</SectionText>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={cardVariants} whileHover={{ scale: 1.08 }}>
            <Card className="h-full shadow-xl bg-primary text-white lg:from-blue-950 lg:to-blue-900 opacity-90">
              <CardHeader>
                <CardTitle className="flex">
                  <FlagIcon className="w-6 h-6 mr-2" /> Misión
                </CardTitle>
              </CardHeader>
              <CardContent>
                <SectionText className="text-gray-300 dark:text-gray-300">{institionData?.institucion_mision}</SectionText>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            variants={cardVariants}
            whileHover={{ scale: 1.08 }}
            className="lg:my-auto lg:h-3/4 order-3 lg:order-none"
          >
            <Card className="h-full shadow-xl border-none opacity-90">
              <CardHeader>
                <CardTitle className="flex">
                  <TargetIcon className="w-6 h-6 mr-2" /> Objetivos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <SectionText>
                  {institionData?.institucion_objetivos}
                </SectionText>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </Section>

      {/* Seccion para las autoridades */}
      <Section id="autoridades">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.div variants={textVariants}>
            <SectionTitle>Autoridades</SectionTitle>
          </motion.div>
          <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
            {institionData?.autoridad.map((data, _index) => (
              <motion.div
                key={`autoridad-${_index}`}
                variants={cardVariants}
                whileHover={{ scale: 1.05 }}
              >
                <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg group opacity-90">
                  <div className="relative h-[25rem] overflow-hidden">
                    <img
                      src={`${process.env.NEXT_PUBLIC_API_URL}/InstitucionUpea/Autoridad/${data.foto_autoridad}`}
                      alt={`Fotografía del ${data.nombre_autoridad}`}
                      width={500}
                      height={300}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <CardHeader className="text-center">
                    <CardTitle className="text-xl font-bold">
                      {data.nombre_autoridad}
                    </CardTitle>
                    <CardDescription className="font-medium">
                      {data.cargo_autoridad}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </Section>
    </>
  );
};

export default AcercaDe;
