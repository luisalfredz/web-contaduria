"use client";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";
import Link from "next/link";
import ModeToggle from "../ThemeModeToggle";
import { usePathname, useSearchParams } from "next/navigation";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../ui/drawer";
import { CircleX, Menu } from "lucide-react";
import { Separator } from "../ui/separator";
import Image from "next/image";
import { JSX, useEffect, useState } from "react";
import DrawerLink from "../DrawerLink";

const Navbar = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);
  const isActive =
    "rounded-none border-b-4 border-b-[var(--primary)] dark:border-b-[var(--primary)]";

  const scrollToSection = (sectionId: string, delay: number = 0): void => {
    // Use setTimeout to delay the scroll
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "auto", block: "start" });
      }
    }, delay);
  };

  // Función para manejar la navegación y el scroll
  const handleNavigation = (
    href: string,
    sectionId: string,
    e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
    delay: number = 0
  ): void => {
    setIsOpen(false);

    // Si estamos en la misma página, prevenimos la navegación
    if (pathname === href) {
      e.preventDefault();
      scrollToSection(sectionId, delay);
    }
  };

  // Efecto para manejar el scroll inicial cuando se carga la página
  useEffect(() => {
    const section = searchParams.get("section");
    if (section) {
      scrollToSection(section);
    }
  }, [pathname, searchParams]);

  const createSectionLink = (
    href: string,
    sectionId: string,
    text: string,
    scrollDelay: number = 0
  ): JSX.Element => {
    const fullHref = `${href}${
      pathname !== href ? `?section=${sectionId}` : ""
    }`;

    return (
      <Link
        href={fullHref}
        onClick={(e) => handleNavigation(href, sectionId, e, scrollDelay)}
        className="block w-full h-full"
      >
        {text}
      </Link>
    );
  };
  return (
    <div className="fixed z-[10000] top-0 left-0 right-0 bg-background border-b opacity-90">
      <div className="container mx-auto flex items-center justify-between h-[4rem] ">
        {/* Logo section */}
        <div className="flex items-center uppercase font-bold">
          <Image
            src="/img/logos/ingenieria-de-sistemas.png"
            alt="Logo"
            className="mr-2 w-12 rounded-xl"
            width={100}
            height={50}
          />
          {process.env.NEXT_PUBLIC_APP_NAME}
        </div>
        {/* Navigation section */}
        <div className="flex items-center gap-2">
          <Menubar className="border-none hidden lg:inline">
            <div className="flex items-center">
              <Link
                href="/"
                className={`${
                  pathname === "/" && isActive
                } px-3 py-1.5 rounded-md text-sm font-medium bg-background uppercase`}
              >
                Inicio
              </Link>

              <MenubarMenu>
                <MenubarTrigger
                  className={`${
                    pathname === "/informacion-academica" && isActive
                  } uppercase`}
                >
                  Información Académica
                </MenubarTrigger>
                <MenubarContent>
                  <MenubarItem>
                    {createSectionLink(
                      "/informacion-academica",
                      "recursos-virtuales",
                      "Recursos virtuales",
                      500
                    )}
                  </MenubarItem>
                  <MenubarItem>
                    {createSectionLink(
                      "/informacion-academica",
                      "plan-estudios",
                      "Plan de estudios"
                    )}
                  </MenubarItem>
                  <MenubarItem>
                    {createSectionLink(
                      "/informacion-academica",
                      "horarios",
                      "Horarios Académicos"
                    )}
                  </MenubarItem>
                  <MenubarItem>
                    {createSectionLink(
                      "/informacion-academica",
                      "calendario",
                      "Calendario Academico"
                    )}
                  </MenubarItem>
                  {/* <MenubarItem>
                    {createSectionLink(
                      "/informacion-academica",
                      "reglamentos",
                      "Reglamentos y Modalidad de Graduación"
                    )}
                  </MenubarItem> */}
                </MenubarContent>
              </MenubarMenu>

              <MenubarMenu>
                <MenubarTrigger
                  className={`${
                    pathname === "/acerca-de" && isActive
                  } uppercase`}
                >
                  Acerca de la carrera
                </MenubarTrigger>
                <MenubarContent>
                  <MenubarItem>
                    {createSectionLink("/acerca-de", "historia", "Historia")}
                  </MenubarItem>
                  <MenubarItem>
                    {createSectionLink(
                      "/acerca-de",
                      "mision-vision",
                      "Misión visión y objetivos"
                    )}
                  </MenubarItem>
                  <MenubarItem>
                    {createSectionLink(
                      "/acerca-de",
                      "autoridades",
                      "Autoridades"
                    )}
                  </MenubarItem>
                  <MenubarItem>
                    {createSectionLink(
                      "/acerca-de",
                      "gaceta",
                      "Gaceta"
                    )}
                  </MenubarItem>
                  {/* <MenubarSub>
                    <MenubarSubTrigger>
                      Investigación y desarrollo
                    </MenubarSubTrigger>
                    <MenubarSubContent>
                      <MenubarItem>Pasantias</MenubarItem>
                      <MenubarItem>Convenios</MenubarItem>
                      <MenubarItem>Trabajos dirigidos</MenubarItem>
                      <MenubarItem>Instituto de investigación</MenubarItem>
                    </MenubarSubContent>
                  </MenubarSub> */}
                </MenubarContent>
              </MenubarMenu>

              <MenubarMenu>
                <MenubarTrigger
                  className={`${
                    pathname.includes("/noticias-comunicados") && isActive
                  } uppercase`}
                >
                  Noticias y comunicados
                </MenubarTrigger>
                <MenubarContent>
                  <MenubarItem>
                    {createSectionLink(
                      "/noticias-comunicados",
                      "cursos",
                      "Cursos",
                      500
                    )}
                  </MenubarItem>
                  <MenubarItem>
                    {createSectionLink(
                      "/noticias-comunicados",
                      "seminarios",
                      "Seminarios"
                    )}
                  </MenubarItem>
                  <MenubarItem>
                    {createSectionLink(
                      "/noticias-comunicados",
                      "eventos",
                      "Eventos"
                    )}
                  </MenubarItem>
                  <MenubarItem>
                    {createSectionLink(
                      "/noticias-comunicados",
                      "convocatorias",
                      "Convocatorias"
                    )}
                  </MenubarItem>
                  <MenubarItem>
                    {createSectionLink(
                      "/noticias-comunicados",
                      "ofertas",
                      "Ofertas académicas"
                    )}
                  </MenubarItem>
                  <MenubarItem>
                    {createSectionLink(
                      "/noticias-comunicados",
                      "publicaciones",
                      "Publicaciones"
                    )}
                  </MenubarItem>
                </MenubarContent>
              </MenubarMenu>
            </div>
          </Menubar>
          <ModeToggle />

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
                  <DrawerLink
                    href="/"
                    onNavigate={() => setIsOpen(false)}
                    className={`${
                      pathname === "/" ? "text-blue-600 dark:text-blue-400" : ""
                    } text-lg font-medium`}
                  >
                    Inicio
                  </DrawerLink>

                  <Separator />

                  {/* Información Académica Section */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold">Información Académica</h3>
                    <div className="flex flex-col space-y-2 pl-4">
                      <DrawerLink
                        href="/informacion-academica?section=recursos-virtuales"
                        onNavigate={(e) =>
                          handleNavigation(
                            "/informacion-academica",
                            "recursos-virtuales",
                            e,
                            500
                          )
                        }
                      >
                        Recursos virtuales
                      </DrawerLink>
                      <DrawerLink
                        href="/informacion-academica?section=plan-estudios"
                        onNavigate={(e) =>
                          handleNavigation(
                            "/informacion-academcia",
                            "plan-estudios",
                            e
                          )
                        }
                      >
                        Plan de estudios
                      </DrawerLink>
                      <DrawerLink
                        href="/informacion-academica?section=horarios"
                        onNavigate={(e) =>
                          handleNavigation(
                            "/informacion-academica",
                            "horarios",
                            e
                          )
                        }
                      >
                        Horarios Académicos
                      </DrawerLink>
                      <DrawerLink
                        href="/informacion-academica?section=calendario"
                        onNavigate={(e) =>
                          handleNavigation(
                            "/informacion-academica",
                            "calendario",
                            e
                          )
                        }
                      >
                        Calendario Academico
                      </DrawerLink>
                      {/* <DrawerLink
                        href="/informacion-academica?section=reglamentos"
                        onNavigate={(e) =>
                          handleNavigation(
                            "/informacion-academica",
                            "reglamentos",
                            e
                          )
                        }
                      >
                        Reglamentos y Modalidad de Graduación
                      </DrawerLink> */}
                    </div>
                  </div>

                  <Separator />

                  {/* Acerca de la carrera Section */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold">Acerca de la carrera</h3>
                    <div className="flex flex-col space-y-2 pl-4">
                      <DrawerLink
                        href="/acerca-de?section=historia"
                        onNavigate={(e) =>
                          handleNavigation("/acerca-de", "historia", e)
                        }
                      >
                        Historia
                      </DrawerLink>
                      <DrawerLink
                        href="/acerca-de?section=mision-vision"
                        onNavigate={(e) =>
                          handleNavigation("/acerca-de", "mision-vision", e)
                        }
                      >
                        Mision, visión y objetivos
                      </DrawerLink>
                      <DrawerLink
                        href="/acerca-de?section=autoridades"
                        onNavigate={(e) =>
                          handleNavigation("/acerca-de", "autoridades", e)
                        }
                      >
                        Autoridades
                      </DrawerLink>
                      <DrawerLink
                        href="/acerca-de?section=gaceta"
                        onNavigate={(e) =>
                          handleNavigation("/acerca-de", "gaceta", e)
                        }
                      >
                        Gaceta
                      </DrawerLink>
                    </div>
                  </div>

                  <Separator />

                  {/* Noticias y comunicados Section */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold">
                      Noticias y comunicados
                    </h3>
                    <div className="flex flex-col space-y-2 pl-4">
                      <DrawerLink
                        href="/noticias-comunicados?section=cursos"
                        onNavigate={(e) =>
                          handleNavigation(
                            "/noticias-comunicados",
                            "cursos",
                            e,
                            500
                          )
                        }
                      >
                        Cursos
                      </DrawerLink>
                      <DrawerLink
                        href="/noticias-comunicados?section=seminarios"
                        onNavigate={(e) =>
                          handleNavigation(
                            "/noticias-comunicados",
                            "seminarios",
                            e
                          )
                        }
                      >
                        Seminarios
                      </DrawerLink>
                      <DrawerLink
                        href="/noticias-comunicados?section=eventos"
                        onNavigate={(e) =>
                          handleNavigation(
                            "/noticias-comunicados",
                            "eventos",
                            e
                          )
                        }
                      >
                        Eventos
                      </DrawerLink>
                      <DrawerLink
                        href="/noticias-comunicados?section=convocatorias"
                        onNavigate={(e) =>
                          handleNavigation(
                            "/noticias-comunicados",
                            "convocatorias",
                            e
                          )
                        }
                      >
                        Convocatorias
                      </DrawerLink>
                      <DrawerLink
                        href="/noticias-comunicados?section=ofertas"
                        onNavigate={(e) =>
                          handleNavigation(
                            "/noticias-comunicados",
                            "ofertas",
                            e
                          )
                        }
                      >
                        Ofertas académicas
                      </DrawerLink>
                      <DrawerLink
                        href="/noticias-comunicados?section=publicaciones"
                        onNavigate={(e) =>
                          handleNavigation(
                            "/noticias-comunicados",
                            "publicaciones",
                            e
                          )
                        }
                      >
                        Publicaciones
                      </DrawerLink>
                    </div>
                  </div>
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
