"use client";
import React, { useEffect } from "react";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/components/ui/menubar";
import Link from "next/link";
import ModeToggle from "../ThemeModeToggle";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();
  const isActive =
    "rounded-none border-b-4 border-b-blue-900 dark:border-b-blue-300";

  return (
    <div className="fixed z-[10000] top-0 left-0 right-0">
      <div className="flex items-center justify-between h-[4rem] bg-background">
        {/* Logo section */}
        <div className="flex items-center">
          <img
            src="/sistemaslogo.png"
            alt="Logo"
            className="mr-2 w-10 rounded-xl"
          />
          Ingenieria de Sistemas
        </div>
        {/* Navigation section */}
        <Menubar className="border-none">
          <div className="flex items-center">
            <Link
              href="/"
              className={`${
                pathname === "/" && isActive
              } px-3 py-1.5 rounded-md text-sm font-medium font-bold bg-background`}
            >
              Principal
            </Link>

            <MenubarMenu>
              <MenubarTrigger
                className={`${
                  pathname === "/informacion-academica" && isActive
                } font-bold`}
              >
                Información Académica
              </MenubarTrigger>
              <MenubarContent>
                <MenubarItem>
                  <Link href="/informacion-academica">Plan de estudios</Link>
                </MenubarItem>
                <MenubarItem>
                  <Link href="/informacion-academica">Horarios Académicos</Link>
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
                className={`${pathname === "/acerca-de" && isActive} font-bold`}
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
                <MenubarSub>
                  <MenubarSubTrigger>
                    Investigación y desarrollo
                  </MenubarSubTrigger>
                  <MenubarSubContent>
                    <MenubarItem>Pasantias</MenubarItem>
                    <MenubarItem>Convenios</MenubarItem>
                    <MenubarItem>Trabajos dirigidos</MenubarItem>
                    <MenubarItem>Instituto de investigación</MenubarItem>
                  </MenubarSubContent>
                </MenubarSub>
              </MenubarContent>
            </MenubarMenu>

            <MenubarMenu>
              <MenubarTrigger
                className={`${
                  pathname === "/noticias-comunicados" && isActive
                } font-bold`}
              >
                Noticias y comunicados
              </MenubarTrigger>
              <MenubarContent>
                <MenubarItem>
                  <Link href="/noticias-comunicados">Convocatorias</Link>
                </MenubarItem>
                <MenubarItem>
                  <Link href="/noticias-comunicados">Comunicados</Link>
                </MenubarItem>
                <MenubarItem>
                  <Link href="/noticias-comunicados">Avisos</Link>
                </MenubarItem>
                <MenubarSub>
                  <MenubarSubTrigger>Eventos</MenubarSubTrigger>
                  <MenubarSubContent>
                    <MenubarItem>Cursos</MenubarItem>
                    <MenubarItem>Seminarios</MenubarItem>
                  </MenubarSubContent>
                </MenubarSub>
              </MenubarContent>
            </MenubarMenu>

            <MenubarMenu>
              <MenubarTrigger className="font-bold">
                Recursos Virtuales
              </MenubarTrigger>
              <MenubarContent>
                <MenubarItem>Campus Virtual</MenubarItem>
                <MenubarItem>Repositorio</MenubarItem>
                <MenubarItem>Biblioteca Upea</MenubarItem>
                <MenubarItem>Biblioteca Virtual</MenubarItem>
                <MenubarItem>Sistema de incripciones</MenubarItem>
                <MenubarItem>Videoteca</MenubarItem>
              </MenubarContent>
            </MenubarMenu>

            <MenubarMenu>
              <MenubarTrigger className="font-bold">Contacto</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>Información de contacto</MenubarItem>
                <MenubarItem>Ubicación</MenubarItem>
                <MenubarItem>Redes sociales</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
            <ModeToggle />
          </div>
        </Menubar>
      </div>
    </div>
  );
};

export default Navbar;
