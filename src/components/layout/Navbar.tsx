"use client";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";
import ModeToggle from "../ThemeModeToggle";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../ui/drawer";
import { ChevronDown, CircleX, Menu } from "lucide-react";
import { Separator } from "../ui/separator";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { usePathname, useRouter } from "next/navigation";
import { useInstitutionData } from "@/hooks/useInstitutionData";

// Definimos los tipos para nuestros items del menú
interface SubMenuItem {
  title: string;
  url: string;
}

interface MenuItem {
  title: string;
  url: string;
  subMenu?: SubMenuItem[];
}

// Definimos los tipos para los props de nuestros componentes
interface DrawerLinkProps {
  href: string;
  children: React.ReactNode;
  onNavigate?: () => void;
  className?: string;
}

// Clave para almacenar la sección objetivo en localStorage
const TARGET_SECTION_KEY = "navbar_target_section";

// Modificamos los menuItems para usar anclajes en lugar de rutas
const menuItems: MenuItem[] = [
  {
    title: "Inicio",
    url: "#inicio",
  },
  {
    title: "Acerca de",
    url: "#acerca-de",
    subMenu: [
      {
        title: "Mision y vision",
        url: "#mision-vision",
      },
      {
        title: "Objetivos",
        url: "#objetivos",
      },
      {
        title: "Autoridades",
        url: "#autoridades",
      },
    ],
  },
  {
    title: "Información Académica",
    url: "#info-academica",
    subMenu: [
      {
        title: "Malla Curricular",
        url: "#malla-curricular",
      },
      // {
      //   title: "Horario",
      //   url: "#horario",
      // },
      {
        title: "Gaceta",
        url: "#gaceta",
      },
    ],
  },
  {
    title: "Anuncios",
    url: "#anuncios",
    subMenu: [
      {
        title: "Ofertas academicas",
        url: "#ofertas",
      },
      {
        title: "Publicaciones",
        url: "#publicaciones",
      },
      {
        title: "Eventos",
        url: "#eventos",
      },
      {
        title: "Convocatorias",
        url: "#convocatorias",
      },
      {
        title: "Cursos",
        url: "#cursos",
      },
      {
        title: "Seminarios",
        url: "#seminarios",
      },
      {
        title: "Videos",
        url: "#videos",
      },
    ],
  },
];

const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { institutionData } = useInstitutionData();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>("");

  // Comprobar si estamos en la página principal (home)
  const isHomePage = pathname === "/" || pathname === "";

  // Función para manejar el desplazamiento suave
  const handleSmoothScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string,
  ): void => {
    e.preventDefault();

    // Si no estamos en la página principal, primero navegamos al home y guardamos el target
    if (!isHomePage) {
      // Eliminamos el # para obtener el ID limpio
      const sectionId = targetId.replace("#", "");

      // Guardamos la sección objetivo en localStorage
      try {
        localStorage.setItem(TARGET_SECTION_KEY, sectionId);
      } catch (error) {
        console.error("Error saving to localStorage:", error);
      }

      // Redirigir a la página principal sin parámetros
      router.push("/");
      return;
    }

    // Si estamos en la página principal, hacemos scroll a la sección
    const targetElement = document.getElementById(targetId.replace("#", ""));

    if (targetElement) {
      // Calcula la posición correcta teniendo en cuenta la barra de navegación
      const navbarHeight = 80; // Altura aproximada de tu navbar (5rem)
      const targetPosition =
        targetElement.getBoundingClientRect().top +
        window.pageYOffset -
        navbarHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });

      // Actualiza la URL con el ancla (opcional)
      window.history.pushState(null, "", targetId);

      // Cierra el drawer en móvil si está abierto
      setIsOpen(false);
    }
  };

  // Detectar la sección activa durante el scroll
  useEffect(() => {
    const handleScroll = (): void => {
      // Solo detectamos la sección activa si estamos en la página principal
      if (!isHomePage) return;

      const sections = menuItems.flatMap((item) =>
        item.subMenu ? [item, ...item.subMenu] : [item],
      );

      // Encuentra la sección que está actualmente en la vista
      const currentSection = sections.find((section) => {
        const element = document.getElementById(section.url.replace("#", ""));
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });

      if (currentSection) {
        setActiveSection(currentSection.url);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial position

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isHomePage]);

  // Efecto para manejar el scroll a una sección después de redirigir desde otra página
  useEffect(() => {
    // Verifica si estamos en home y busca la sección objetivo en localStorage
    if (isHomePage) {
      try {
        const targetSection = localStorage.getItem(TARGET_SECTION_KEY);

        if (targetSection) {
          // Elimina la sección objetivo de localStorage inmediatamente para evitar redireccionamientos no deseados
          localStorage.removeItem(TARGET_SECTION_KEY);

          // Esperar un poco para que se cargue la página completamente
          setTimeout(() => {
            const targetElement = document.getElementById(targetSection);
            if (targetElement) {
              const navbarHeight = 80;
              const targetPosition =
                targetElement.getBoundingClientRect().top +
                window.pageYOffset -
                navbarHeight;

              window.scrollTo({
                top: targetPosition,
                behavior: "smooth",
              });

              // Actualiza la URL con el ancla
              window.history.pushState(null, "", `#${targetSection}`);
            }
          }, 300); // Reducimos a 300ms para una respuesta más rápida
        }
      } catch (error) {
        console.error("Error accessing localStorage:", error);
      }
    }
  }, [isHomePage, pathname]);

  const activeClasses =
    "border-b-4 border-b-[var(--primary)] text-primary dark:text-primary dark:border-b-[var(--primary)]";

  // Componente para enlaces del drawer
  const DrawerLink: React.FC<DrawerLinkProps> = ({
    href,
    children,
    onNavigate,
    className,
  }) => {
    return (
      <a
        href={href}
        className={className || "text-foreground hover:text-primary"}
        onClick={(e) => {
          handleSmoothScroll(e, href);
          if (onNavigate) onNavigate();
        }}
      >
        {children}
      </a>
    );
  };

  return (
    <div className="fixed z-[40] top-0 left-0 right-0 bg-background border-b opacity-95">
      <div className="container mx-auto flex items-center justify-between h-[5rem] ">
        {/* Logo section */}
        <div className="flex items-center">
          <Image
            src={`${process.env.NEXT_PUBLIC_API_URL}/InstitucionUpea/${institutionData?.institucion_logo}`}
            alt="Logo"
            className="mr-2 w-12 lg:w-[4rem] 2xl:w-16 rounded-xl"
            width={100}
            height={50}
          />
          <h1 className="uppercase font-bold 2xl:text-xl">
            {process.env.NEXT_PUBLIC_APP_NAME}
          </h1>
        </div>
        {/* Navigation section */}
        <div className="flex items-center gap-2">
          <Menubar className="border-none hidden lg:inline">
            <div className="flex items-center">
              {menuItems.map((data, _index) =>
                !data.subMenu ? (
                  <a
                    key={`menu-${_index}`}
                    href={data.url}
                    onClick={(e) => handleSmoothScroll(e, data.url)}
                    className={cn(
                      "mx-3 py-1.5 rounded-none text-sm bg-background uppercase 2xl:text-[18px] border-b-4 border-b-transparent hover:text-primary hover:dark:text-primary hover:border-b-primary",
                      activeSection === data.url && activeClasses,
                    )}
                  >
                    {data.title}
                  </a>
                ) : (
                  <MenubarMenu key={`menu-${_index}`}>
                    <MenubarTrigger
                      className={cn(
                        "uppercase 2xl:text-[18px] px-1 mx-3 rounded-none border-b-4 border-b-transparent text-foreground dark:text-gray-300 hover:text-primary hover:dark:text-primary hover:border-b-primary cursor-pointer",
                        (activeSection === data.url ||
                          (data.subMenu &&
                            data.subMenu.some(
                              (sub) => activeSection === sub.url,
                            ))) &&
                          activeClasses,
                        "[&[data-state=open]]:bg-background [&[data-state=open]]:dark:bg-background",
                        "[&[data-state=open]]:hover:bg-background[&[data-state=open]]:hover:dark:bg-brackground",
                      )}
                    >
                      {data.title} <ChevronDown size={20} />
                    </MenubarTrigger>
                    <MenubarContent>
                      {data.subMenu &&
                        data.subMenu.map((subData, _subIndex) => (
                          <MenubarItem
                            key={`subMenu-${_subIndex}`}
                            className={cn(
                              `2xl:text-lg `,
                              activeSection === subData.url && activeClasses,
                              "border-b-0",
                            )}
                          >
                            <a
                              href={subData.url}
                              className="block w-full h-full"
                              onClick={(e) =>
                                handleSmoothScroll(e, subData.url)
                              }
                            >
                              {subData.title}
                            </a>
                          </MenubarItem>
                        ))}
                    </MenubarContent>
                  </MenubarMenu>
                ),
              )}
            </div>
          </Menubar>
          <ModeToggle />

          {/* para dispositivos mobiles y tables */}
          <Drawer open={isOpen} onOpenChange={setIsOpen}>
            <DrawerTrigger className="lg:hidden">
              <Menu />
            </DrawerTrigger>
            <DrawerContent className="h-[75%] ">
              <DrawerHeader className="overflow-y-auto max-h-[calc(75vh-4rem)]">
                <DrawerTitle className="text-2xl mb-4">
                  Menú de Navegación
                </DrawerTitle>
                <div className="flex flex-col space-y-4">
                  {menuItems.map((data, index) =>
                    !data.subMenu ? (
                      <React.Fragment key={`menu-${index}`}>
                        <DrawerLink
                          href={data.url}
                          onNavigate={() => setIsOpen(false)}
                          className={`${
                            activeSection === data.url
                              ? "text-blue-600 dark:text-blue-400"
                              : ""
                          } text-lg font-medium`}
                        >
                          {data.title}
                        </DrawerLink>
                        <Separator />
                      </React.Fragment>
                    ) : (
                      <React.Fragment key={`menu-${index}`}>
                        <div className="space-y-2">
                          <h3 className="text-lg font-bold">{data.title}</h3>
                          <div className="flex flex-col space-y-2 pl-4">
                            {data.subMenu &&
                              data.subMenu.map((subData, subIndex) => (
                                <DrawerLink
                                  key={`subMenu-${subIndex}`}
                                  href={subData.url}
                                  onNavigate={() => setIsOpen(false)}
                                >
                                  {subData.title}
                                </DrawerLink>
                              ))}
                          </div>
                        </div>
                        <Separator />
                      </React.Fragment>
                    ),
                  )}
                </div>
              </DrawerHeader>
              <DrawerFooter>
                <DrawerClose className="flex justify-center">
                  <CircleX size={30} />
                </DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
