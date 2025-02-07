import React from "react";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";
import Link from "next/link";
import ModeToggle from "../ThemeModeToggle";

const Navbar = () => {
  return (
    <div className="flex items-center justify-between px-4 border rounded-xl h-14 m-4">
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
        <div className="flex items-center space-x-10">
          <Link
            href="/docs"
            className="px-3 py-1.5 rounded-md text-sm font-medium font-bold hover:bg-gray-100"
          >
            Principal
          </Link>
          <MenubarMenu>
            <MenubarTrigger className="font-bold">Informacion</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Sobre nosotros</MenubarItem>
              <MenubarItem>Misión Visión</MenubarItem>
              <MenubarItem>Contactos</MenubarItem>
              {/* <MenubarSeparator /> */}
              {/* <MenubarSub>
                <MenubarSubTrigger>Recientes</MenubarSubTrigger>
                <MenubarSubContent>
                  <MenubarItem>Proyecto 1</MenubarItem>
                  <MenubarItem>Proyecto 2</MenubarItem>
                  <MenubarItem>Proyecto 3</MenubarItem>
                </MenubarSubContent>
              </MenubarSub> */}
              {/* <MenubarSeparator /> */}
            </MenubarContent>
          </MenubarMenu>

          <MenubarMenu>
            <MenubarTrigger className="font-bold">Comunicados</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Avisos</MenubarItem>
              <MenubarItem>Comunicados</MenubarItem>
              <MenubarItem>Convocatorias</MenubarItem>
            </MenubarContent>
          </MenubarMenu>

          <MenubarMenu>
            <MenubarTrigger className="font-bold">Más</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Cursos</MenubarItem>
              <MenubarItem>Seminarios</MenubarItem>
              <MenubarItem>Servicios</MenubarItem>
            </MenubarContent>
          </MenubarMenu>

          <MenubarMenu>
            <MenubarTrigger className="font-bold">Enlaces</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Campus Virtual</MenubarItem>
              <MenubarItem>Suyay</MenubarItem>
              <MenubarItem>Moodle</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <ModeToggle />
        </div>
      </Menubar>
    </div>
  );
};

export default Navbar;
