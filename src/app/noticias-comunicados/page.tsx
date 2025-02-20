"use client";
import Banner from "@/components/Banner";
import { CustomLink } from "@/components/CustomLink";
import Section from "@/components/Section";
import SectionTitle from "@/components/SectionTitle";
import "dayjs/locale/es";
import NewsCard from "@/components/NewsCard";
import { ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import {
  comunicados,
  convocatorias,
  cursos,
  eventos,
  seminarios,
} from "@/mocks/noticiasData";

const NoticiasComunicados = () => {
  // Variantes para los contenedores de sección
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

  return (
    <>
      <Banner title="Noticias y comunicados" />

      {/* Sección para Cursos */}
      <Section id="cursos">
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
            <SectionTitle className="text-3xl font-bold">Cursos</SectionTitle>
            {cursos.length > 8 && (
              <CustomLink
                href={"/noticias-comunicados/cursos/"}
                className="group flex items-center text-primary hover:text-primary/80 transition-colors"
              >
                Ver todos
                <ChevronRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </CustomLink>
            )}
          </motion.div>
          <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cursos.slice(0, 8).map((data, _index) => (
              <motion.div
                key={`cursos-${_index}`}
                variants={cardVariants}
                whileHover={{ scale: 1.03 }}
              >
                <NewsCard
                  image={data.image}
                  title={data.title}
                  date={data.startDate}
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </Section>

      {/* Sección para Seminarios */}
      <Section id="seminarios" bgBackground>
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
              Seminarios
            </SectionTitle>
            {seminarios.length > 8 && (
              <CustomLink
                href={"/noticias-comunicados/seminarios/"}
                className="group flex items-center text-primary hover:text-primary/80 transition-colors"
              >
                Ver todos
                <ChevronRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </CustomLink>
            )}
          </motion.div>
          <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {seminarios.slice(0, 8).map((data, _index) => (
              <motion.div
                key={`seminarios-${_index}`}
                variants={cardVariants}
                whileHover={{ scale: 1.03 }}
              >
                <NewsCard
                  image={data.image}
                  title={data.title}
                  date={data.startDate}
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </Section>

      {/* Sección para Eventos */}
      <Section id="eventos">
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
            <SectionTitle className="text-3xl font-bold">Eventos</SectionTitle>
            {eventos.length > 8 && (
              <CustomLink
                href={"/noticias-comunicados/eventos"}
                className="group flex items-center text-primary hover:text-primary/80 transition-colors"
              >
                Ver todos
                <ChevronRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </CustomLink>
            )}
          </motion.div>
          <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
            {eventos.slice(0, 8).map((data, _index) => (
              <motion.div
                key={`eventos-${_index}`}
                variants={cardVariants}
                whileHover={{ scale: 1.03 }}
              >
                <NewsCard
                  image={data.image}
                  title={data.title}
                  date={data.startDate}
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </Section>

      {/* Sección para convocatorias */}
      <Section id="convocatorias" bgBackground>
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
              Convocatorias
            </SectionTitle>
            {convocatorias.length > 8 && (
              <CustomLink
                href={"/noticias-comunicados/convocatorias"}
                className="group flex items-center text-primary hover:text-primary/80 transition-colors"
              >
                Ver todas
                <ChevronRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </CustomLink>
            )}
          </motion.div>
          <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {convocatorias.slice(0, 8).map((data, _index) => (
              <motion.div
                key={`convocatoria-${_index}`}
                variants={cardVariants}
                whileHover={{ scale: 1.03 }}
              >
                <NewsCard
                  image={data.image}
                  title={data.title}
                  date={data.startDate}
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </Section>

      {/* Sección para comunicados */}
      <Section id="comunicados">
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
              Comunicados
            </SectionTitle>
            {comunicados.length > 8 && (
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
            {comunicados.slice(0, 8).map((data, _index) => (
              <motion.div
                key={`comunicados-${_index}`}
                variants={cardVariants}
                whileHover={{ scale: 1.03 }}
              >
                <NewsCard
                  image={data.image}
                  title={data.title}
                  date={data.startDate}
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </Section>
    </>
  );
};

export default NoticiasComunicados;
