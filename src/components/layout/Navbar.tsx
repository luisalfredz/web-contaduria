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
import React, { JSX, useEffect, useState } from "react";
import DrawerLink from "../DrawerLink";

const menuItems = [
  {
    title: "Inicio",
    url: "/",
  },
  {
    title: "Acerca de",
    url: "/acerca-de",
    subMenu: [
      {
        title: "Historia",
        sectionId: "historia",
      },
      {
        title: "Mision vision y objetivos",
        sectionId: "mision-vision",
      },
      {
        title: "Autoridades",
        sectionId: "autoridades",
      },
      {
        title: "Recursos virtuales",
        sectionId: "recursos-virtuales",
      },
    ],
  },
  {
    title: "Académico",
    url: "/academico",
    subMenu: [
      {
        title: "Ofertas academicas",
        sectionId: "ofertas",
      },
      {
        title: "Plan de estudios",
        sectionId: "plan-estudios",
      },
      {
        title: "Horario academico",
        sectionId: "horarios",
      },
      {
        title: "Calendario academico",
        sectionId: "calendario",
      },
      {
        title: "Cursos",
        sectionId: "cursos",
      },
      {
        title: "Seminarios",
        sectionId: "seminarios",
      },
    ],
  },
  {
    title: "Noticias y eventos",
    url: "/noticias-eventos",
    subMenu: [
      {
        title: "Publicaciones",
        sectionId: "publicaciones",
      },
      {
        title: "Gaceta",
        sectionId: "gaceta",
      },
      {
        title: "Eventos",
        sectionId: "eventos",
      },
      {
        title: "Convocatorias",
        sectionId: "convocatorias",
      },
    ],
  },
  {
    title: "Postgrado",
    url: "/postgrado",
  },
  {
    title: "Instituto de Investigacion",
    url: "/instituto-investigacion",
  },
];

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

    if (pathname === href) {
      e.preventDefault();
      // Actualiza la URL con un hash en lugar de un parámetro de búsqueda
      window.history.pushState({}, "", `${href}#${sectionId}`);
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
    const fullHref = `${href}#${sectionId}`;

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
      <div className="container mx-auto flex items-center justify-between h-[5rem] ">
        {/* Logo section */}
        <div className="flex items-center">
          <Image
            src="/img/logos/ingenieria-de-sistemas.webp"
            alt="Logo"
            className="mr-2 w-12 lg:w-20 2xl:w-16 rounded-xl"
            width={100}
            height={50}
          />
          <h1 className="uppercase font-bold 2xl:text-xl">{process.env.NEXT_PUBLIC_APP_NAME}</h1>
        </div>
        {/* Navigation section */}
        <div className="flex items-center gap-2">
          <Menubar className="border-none hidden lg:inline">
            <div className="flex items-center">
              {menuItems.map((data, _index) =>
                !data.subMenu ? (
                  <Link
                    key={`menu-${_index}`}
                    href={data.url}
                    className={`${
                      pathname === data.url && isActive
                    } px-3 py-1.5 rounded-md text-sm bg-background uppercase 2xl:text-xl`}
                  >
                    {data.title}
                  </Link>
                ) : (
                  <MenubarMenu key={`menu-${_index}`}>
                    <MenubarTrigger
                      className={`${
                        pathname === data.url && isActive
                      } uppercase 2xl:text-lg`}
                    >
                      {data.title}
                    </MenubarTrigger>
                    <MenubarContent>
                      {data.subMenu.map((subData, _subIndex) => (
                        <MenubarItem
                          key={`subMenu-${_subIndex}`}
                          className="2xl:text-lg"
                        >
                          {createSectionLink(
                            data.url,
                            subData.sectionId,
                            subData.title,
                            500
                          )}
                        </MenubarItem>
                      ))}
                    </MenubarContent>
                  </MenubarMenu>
                )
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
                            pathname === data.url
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
                            {data.subMenu.map((subData, subIndex) => (
                              <DrawerLink
                                key={`subMenu-${subIndex}`}
                                href={`${data.url}#${subData.sectionId}`}
                                onNavigate={(e) =>
                                  handleNavigation(
                                    data.url,
                                    subData.sectionId,
                                    e,
                                    500
                                  )
                                }
                              >
                                {subData.title}
                              </DrawerLink>
                            ))}
                          </div>
                        </div>
                        <Separator />
                      </React.Fragment>
                    )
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
