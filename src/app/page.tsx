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

const Home = () => {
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
        <h2 className="text-3xl font-bold mb-4">
          Forma tu futuro en el mundo digital
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
          La carrera de Ingeniería de Sistemas te prepara para liderar la
          transformación digital y desarrollar soluciones tecnológicas
          innovadoras que impacten en la sociedad.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6 rounded-lg shadow-lg">
            <Code2 className="w-12 h-12 mb-4 text-primary" />
            <CardTitle className="text-lg font-semibold mb-2">
              Desarrollo de Software
            </CardTitle>
            <CardDescription>
              Aprende a crear aplicaciones y sistemas utilizando las últimas
              tecnologías.
            </CardDescription>
          </Card>
          <Card className="p-6 rounded-lg shadow-lg">
            <BrainCircuit className="w-12 h-12 mb-4 text-primary" />
            <CardTitle className="text-lg font-semibold mb-2">
              Inteligencia Artificial
            </CardTitle>
            <CardDescription>
              Explora el futuro con machine learning y sistemas inteligentes.
            </CardDescription>
          </Card>
          <Card className="p-6 rounded-lg shadow-lg">
            <Laptop className="w-12 h-12 mb-4 text-primary" />
            <CardTitle className="text-lg font-semibold mb-2">
              Infraestructura TI
            </CardTitle>
            <CardDescription>
              Diseña y gestiona sistemas y redes empresariales.
            </CardDescription>
          </Card>
        </div>
      </Section>

      {/* Sección ¿Por qué estudiar con nosotros? */}
      <Section>
        <h2 className="text-3xl font-bold mb-8">
          ¿Por qué estudiar con nosotros?
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="flex items-start gap-4">
            <Trophy className="w-8 h-8 text-yellow-500 flex-shrink-0" />
            <div>
              <h3 className="text-xl font-semibold mb-2">Acreditación</h3>
              <p className="text-gray-600 dark:text-gray-300">
                La carrera de Ingenieria de Sistema esta acreditada ante el
                Consejo Edicativo Boliviano (CEUB)
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Users className="w-8 h-8 text-green-500 flex-shrink-0" />
            <div>
              <h3 className="text-xl font-semibold mb-2">Docentes Expertos</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Aprende de profesionales con amplia experiencia en la industria
                tecnológica.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <BookOpen className="w-8 h-8 text-purple-500 flex-shrink-0" />
            <div>
              <h3 className="text-xl font-semibold mb-2">
                Plan de Estudios Actualizado
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Currícula alineada con las últimas tendencias tecnológicas y
                demandas del mercado.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Laptop className="w-8 h-8 text-blue-500 flex-shrink-0" />
            <div>
              <h3 className="text-xl font-semibold mb-2">
                Laboratorios Modernos
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Acceso a equipamiento y software de última generación para tu
                formación práctica.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Sección de Estadísticas */}
      <Section>
        <h2 className="text-3xl font-bold mb-8 text-center">
          Nuestra Carrera en Números
        </h2>
        <div className="grid md:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-4xl font-bold text-primary mb-2">95%</p>
            <p className="text-gray-600 dark:text-gray-300">Empleabilidad</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-primary mb-2">+50</p>
            <p className="text-gray-600 dark:text-gray-300">
              Convenios Empresariales
            </p>
          </div>
          <div>
            <p className="text-4xl font-bold text-primary mb-2">+1000</p>
            <p className="text-gray-600 dark:text-gray-300">
              Egresados Exitosos
            </p>
          </div>
          <div>
            <p className="text-4xl font-bold text-primary mb-2">+20</p>
            <p className="text-gray-600 dark:text-gray-300">
              Años de Experiencia
            </p>
          </div>
        </div>
      </Section>

      {/* Nueva Sección de Videos */}
      <Section>
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Videos Destacados</h2>
          <button className="text-blue-600 hover:text-blue-800 flex items-center gap-2">
            Ver todos <Play size={16} />
          </button>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {videos.map((video) => (
            <Card key={video.id} className="overflow-hidden shadow-lg">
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
          ))}
        </div>
      </Section>

      {/* Nueva Sección de Proyectos y Documentos */}
      <Section>
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Proyectos y Documentos</h2>
          <button className="text-blue-600 hover:text-blue-800 flex items-center gap-2">
            Repositorio <Github size={16} />
          </button>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Card key={project.id} className="rounded-lg p-6 shadow-lg">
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
          ))}
        </div>
      </Section>

      {/* Sección CTA permanece igual... */}
      <Section>
        <h2 className="text-3xl font-bold mb-4">
          ¿Listo para comenzar tu futuro?
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
          Únete a nuestra comunidad de futuros ingenieros de sistemas
        </p>
        <iframe
          src="https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Ftu_pagina%2Fposts%2FID_DE_PUBLICACION"
          width="500"
          height="600"
          className="border: none; overflow: hidden;"
          scrolling="no"
        ></iframe>
      </Section>
    </>
  );
};

export default Home;
