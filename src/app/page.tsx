"use client";
import Banner from "@/components/Banner";
import Section from "@/components/Section";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import {
  Code2,
  BookOpen,
  Users,
  Laptop,
  Trophy,
  BrainCircuit,
  FileText,
  Play,
  Github,
} from "lucide-react";
import { motion } from "motion/react";

const Home = () => {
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

  const statVariants = {
    hidden: { opacity: 0, scale: 0.5 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
      },
    },
  };

  // Datos de ejemplo para videos
  const videos = [
    {
      id: 1,
      title: "Inauguración del Laboratorio de IA",
      thumbnail: "/api/placeholder/400/225",
      duration: "5:30",
      date: "2024-02-15",
    },
    {
      id: 2,
      title: "Feria de Proyectos 2024",
      thumbnail: "/api/placeholder/400/225",
      duration: "8:45",
      date: "2024-01-20",
    },
    {
      id: 3,
      title: "Charla: El futuro de la Programación",
      thumbnail: "/api/placeholder/400/225",
      duration: "15:20",
      date: "2024-01-10",
    },
  ];

  // Datos de ejemplo para proyectos/documentos
  const projects = [
    {
      id: 1,
      title: "Sistema de Gestión Hospitalaria",
      type: "Proyecto",
      description:
        "Desarrollo de un sistema integral para la gestión de hospitales usando React y Node.js",
      authors: "Equipo de estudiantes 2024",
      link: "#",
    },
    {
      id: 2,
      title: "Machine Learning en Agricultura",
      type: "Investigación",
      description:
        "Investigación sobre la aplicación de ML en la optimización de cultivos",
      authors: "Dr. García y estudiantes",
      link: "#",
    },
    {
      id: 3,
      title: "Plan Curricular 2024",
      type: "Documento",
      description:
        "Plan de estudios actualizado de la carrera de Ingeniería de Sistemas",
      authors: "Comité Académico",
      link: "#",
    },
  ];

  return (
    <>
      <Banner title="Ingeniería de Sistemas" />

      {/* Sección de Bienvenida */}
      <Section>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.h2
            variants={itemVariants}
            className="text-3xl font-bold mb-4"
          >
            Forma tu futuro en el mundo digital
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 dark:text-gray-300 mb-6"
          >
            La carrera de Ingeniería de Sistemas te prepara para liderar la
            transformación digital y desarrollar soluciones tecnológicas
            innovadoras que impacten en la sociedad.
          </motion.p>
          <motion.div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <Code2 className="w-12 h-12 mb-4 text-primary" />,
                title: "Desarrollo de Software",
                description:
                  "Aprende a crear aplicaciones y sistemas utilizando las últimas tecnologías.",
              },
              {
                icon: <BrainCircuit className="w-12 h-12 mb-4 text-primary" />,
                title: "Inteligencia Artificial",
                description:
                  "Explora el futuro con machine learning y sistemas inteligentes.",
              },
              {
                icon: <Laptop className="w-12 h-12 mb-4 text-primary" />,
                title: "Infraestructura TI",
                description:
                  "Diseña y gestiona sistemas y redes empresariales.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ scale: 1.05 }}
              >
                <Card className="p-6 rounded-lg shadow-lg">
                  {item.icon}
                  <CardTitle className="text-lg font-semibold mb-2">
                    {item.title}
                  </CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </Section>

      {/* Sección ¿Por qué estudiar con nosotros? */}
      <Section>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.h2
            variants={itemVariants}
            className="text-3xl font-bold mb-8"
          >
            ¿Por qué estudiar con nosotros?
          </motion.h2>
          <motion.div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: (
                  <Trophy className="w-8 h-8 text-yellow-500 flex-shrink-0" />
                ),
                title: "Acreditación",
                description:
                  "La carrera de Ingenieria de Sistema esta acreditada ante el Consejo Edicativo Boliviano (CEUB)",
              },
              {
                icon: (
                  <Users className="w-8 h-8 text-green-500 flex-shrink-0" />
                ),
                title: "Docentes Expertos",
                description:
                  "Aprende de profesionales con amplia experiencia en la industria tecnológica.",
              },
              {
                icon: (
                  <BookOpen className="w-8 h-8 text-purple-500 flex-shrink-0" />
                ),
                title: "Plan de Estudios Actualizado",
                description:
                  "Currícula alineada con las últimas tendencias tecnológicas y demandas del mercado.",
              },
              {
                icon: (
                  <Laptop className="w-8 h-8 text-blue-500 flex-shrink-0" />
                ),
                title: "Laboratorios Modernos",
                description:
                  "Acceso a equipamiento y software de última generación para tu formación práctica.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="flex items-start gap-4"
                whileHover={{ x: 10 }}
              >
                {item.icon}
                <div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </Section>

      {/* Sección de Estadísticas */}
      <Section>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.h2
            variants={itemVariants}
            className="text-3xl font-bold mb-8 text-center"
          >
            Nuestra Carrera en Números
          </motion.h2>
          <motion.div className="grid md:grid-cols-4 gap-6 text-center">
            {[
              { value: "95%", label: "Empleabilidad" },
              { value: "+50", label: "Convenios Empresariales" },
              { value: "+1000", label: "Egresados Exitosos" },
              { value: "+20", label: "Años de Experiencia" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={statVariants}
                whileHover={{ scale: 1.1 }}
              >
                <p className="text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </p>
                <p className="text-gray-600 dark:text-gray-300">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </Section>

      {/* Nueva Sección de Videos */}
      <Section>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ margin: "-100px" }}
          variants={containerVariants}
        >
          <div className="flex justify-between items-center mb-8">
            <motion.h2 variants={itemVariants} className="text-3xl font-bold">
              Videos Destacados
            </motion.h2>
            <motion.button
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className="text-blue-600 hover:text-blue-800 flex items-center gap-2"
            >
              Ver todos <Play size={16} />
            </motion.button>
          </div>
          <motion.div className="grid md:grid-cols-3 gap-6">
            {videos.map((video) => (
              <motion.div
                key={video.id}
                variants={cardVariants}
                whileHover={{ y: -10 }}
              >
                <Card className="overflow-hidden shadow-lg">
                  <div className="relative">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-48 object-cover"
                    />
                    <span className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                      {video.duration}
                    </span>
                  </div>
                  <CardContent>
                    <CardTitle className="text-lg">{video.title}</CardTitle>
                    <CardDescription>
                      {new Date(video.date).toLocaleDateString()}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </Section>

      {/* Nueva Sección de Proyectos y Documentos */}
      <Section>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ margin: "-100px" }}
          variants={containerVariants}
        >
          <div className="flex justify-between items-center mb-8">
            <motion.h2 variants={itemVariants} className="text-3xl font-bold">
              Proyectos y Documentos
            </motion.h2>
            <motion.button
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className="text-blue-600 hover:text-blue-800 flex items-center gap-2"
            >
              Repositorio <Github size={16} />
            </motion.button>
          </div>
          <motion.div className="grid md:grid-cols-3 gap-6">
            {projects.map((project) => (
              <motion.div
                key={project.id}
                variants={cardVariants}
                whileHover={{ y: -10 }}
              >
                <Card className="rounded-lg p-6 shadow-lg">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className="inline-block px-3 py-1 text-sm rounded-full bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 mb-2">
                        {project.type}
                      </span>
                      <h3 className="font-semibold text-lg">{project.title}</h3>
                    </div>
                    <FileText className="text-gray-400" size={24} />
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                    {project.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {project.authors}
                    </span>
                    <a
                      href={project.link}
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                    >
                      Ver más →
                    </a>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </Section>

      {/* Sección CTA */}
      <Section>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.h2
            variants={itemVariants}
            className="text-3xl font-bold mb-4"
          >
            ¿Listo para comenzar tu futuro?
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 dark:text-gray-300 mb-6"
          >
            Únete a nuestra comunidad de futuros ingenieros de sistemas
          </motion.p>
          <motion.iframe
            variants={itemVariants}
            src="https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Ftu_pagina%2Fposts%2FID_DE_PUBLICACION"
            width="500"
            height="600"
            className="border: none; overflow: hidden;"
            scrolling="no"
          ></motion.iframe>
        </motion.div>
      </Section>
    </>
  );
};

export default Home;
