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
import { usePathname } from "next/navigation";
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
import { useState } from "react";
import DrawerLink from "../DrawerLink";

const Navbar = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const isActive =
  "rounded-none border-b-4 border-b-[var(--primary)] dark:border-b-[var(--primary)]";

  // Función auxiliar para manejar la navegación
  const handleNavigation = () => {
    setIsOpen(false);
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
                Principal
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
                    <Link href="/informacion-academica">
                      Recursos virtuales
                    </Link>
                  </MenubarItem>
                  <MenubarItem>
                    <Link href="/informacion-academica">Plan de estudios</Link>
                  </MenubarItem>
                  <MenubarItem>
                    <Link href="/informacion-academica">
                      Horarios Académicos
                    </Link>
                  </MenubarItem>
                  <MenubarItem>
                    <Link href="/informacion-academica">
                      Calendario Academico
                    </Link>
                  </MenubarItem>
                  <MenubarItem>
                    <Link href="/informacion-academica">
                      Reglamentos y Modalidad de Graduación
                    </Link>
                  </MenubarItem>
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
                    <Link href="/acerca-de">Historia</Link>
                  </MenubarItem>
                  <MenubarItem>
                    <Link href="/acerca-de">Mision, visión y objetivos</Link>
                  </MenubarItem>
                  <MenubarItem>
                    <Link href="/acerca-de">Autoridades</Link>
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
                    <Link href="/noticias-comunicados">Cursos</Link>
                  </MenubarItem>
                  <MenubarItem>
                    <Link href="/noticias-comunicados">Seminarios</Link>
                  </MenubarItem>
                  <MenubarItem>
                    <Link href="/noticias-comunicados">Eventos</Link>
                  </MenubarItem>
                  <MenubarItem>
                    <Link href="/noticias-comunicados">Convocatorias</Link>
                  </MenubarItem>
                  <MenubarItem>
                    <Link href="/noticias-comunicados">Comunicados</Link>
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
                    onNavigate={handleNavigation}
                    className={`${
                      pathname === "/" ? "text-blue-600 dark:text-blue-400" : ""
                    } text-lg font-medium`}
                  >
                    Principal
                  </DrawerLink>

                  <Separator />

                  {/* Información Académica Section */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold">Información Académica</h3>
                    <div className="flex flex-col space-y-2 pl-4">
                      <DrawerLink
                        href="/informacion-academica"
                        onNavigate={handleNavigation}
                      >
                        Recursos virtuales
                      </DrawerLink>
                      <DrawerLink
                        href="/informacion-academica"
                        onNavigate={handleNavigation}
                      >
                        Plan de estudios
                      </DrawerLink>
                      <DrawerLink
                        href="/informacion-academica"
                        onNavigate={handleNavigation}
                      >
                        Horarios Académicos
                      </DrawerLink>
                      <DrawerLink
                        href="/informacion-academica"
                        onNavigate={handleNavigation}
                      >
                        Calendario Academico
                      </DrawerLink>
                      <DrawerLink
                        href="/informacion-academica"
                        onNavigate={handleNavigation}
                      >
                        Reglamentos y Modalidad de Graduación
                      </DrawerLink>
                    </div>
                  </div>

                  <Separator />

                  {/* Acerca de la carrera Section */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold">Acerca de la carrera</h3>
                    <div className="flex flex-col space-y-2 pl-4">
                      <DrawerLink
                        href="/acerca-de"
                        onNavigate={handleNavigation}
                      >
                        Historia
                      </DrawerLink>
                      <DrawerLink
                        href="/acerca-de"
                        onNavigate={handleNavigation}
                      >
                        Mision, visión y objetivos
                      </DrawerLink>
                      <DrawerLink
                        href="/acerca-de"
                        onNavigate={handleNavigation}
                      >
                        Autoridades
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
                        href="/noticias-comunicados"
                        onNavigate={handleNavigation}
                      >
                        Cursos
                      </DrawerLink>
                      <DrawerLink
                        href="/noticias-comunicados"
                        onNavigate={handleNavigation}
                      >
                        Seminarios
                      </DrawerLink>
                      <DrawerLink
                        href="/noticias-comunicados"
                        onNavigate={handleNavigation}
                      >
                        Eventos
                      </DrawerLink>
                      <DrawerLink
                        href="/noticias-comunicados"
                        onNavigate={handleNavigation}
                      >
                        Convocatorias
                      </DrawerLink>
                      <DrawerLink
                        href="/noticias-comunicados"
                        onNavigate={handleNavigation}
                      >
                        Comunicados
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
