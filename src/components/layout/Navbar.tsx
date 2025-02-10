import React from "react";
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

const Navbar = () => {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 px-4 py-4">
      <div className="flex items-center justify-between px-8 border rounded-xl  h-[4rem] max-w-[1920px] mx-auto bg-background">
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
        {/* Menu items */}
        <Menubar className="border-none">
          <div className="flex items-center">
            <Link
              href="/"
              className="px-3 py-1.5 rounded-md text-sm font-medium font-bold bg-background"
            >
              Principal
            </Link>

            <MenubarMenu>
              <MenubarTrigger className="font-bold">
                Información Académica
              </MenubarTrigger>
              <MenubarContent>
                <MenubarItem>
                  <Link href="/informacion-academica">Plan de estudios</Link>
                </MenubarItem>
                <MenubarItem>Horarios Académicos</MenubarItem>
                <MenubarItem>Calendario Academico</MenubarItem>
                <MenubarItem>Reglamentos y Modalidad de Graduación</MenubarItem>
              </MenubarContent>
            </MenubarMenu>

            <MenubarMenu>
              <MenubarTrigger className="font-bold">
                Acerca de la carrera
              </MenubarTrigger>
              <MenubarContent>
                <MenubarItem>Historia</MenubarItem>
                <MenubarItem>Mision, visión y objetivos</MenubarItem>
                <MenubarItem>Autoridades</MenubarItem>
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
              <MenubarTrigger className="font-bold">
                Noticias y comunicados
              </MenubarTrigger>
              <MenubarContent>
                <MenubarItem>Convocatorias</MenubarItem>
                <MenubarItem>Comunicados</MenubarItem>
                <MenubarItem>Avisos</MenubarItem>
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
