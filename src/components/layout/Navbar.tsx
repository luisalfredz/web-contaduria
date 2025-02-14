"use client";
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
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../ui/drawer";
import { Menu } from "lucide-react";
import { Separator } from "../ui/separator";
import Image from "next/image";

const Navbar = () => {
  const pathname = usePathname();
  const isActive =
    "rounded-none border-b-4 border-b-blue-900 dark:border-b-blue-300";

  return (
    <div className="fixed z-[10000] top-0 left-0 right-0 bg-background">
      <div className="container mx-auto flex items-center justify-between h-[4rem] ">
        {/* Logo section */}
        <div className="flex items-center">
          <Image
            src="/sistemaslogo.png"
            alt="Logo"
            className="mr-2 w-10 rounded-xl"
            width={100}
            height={50}
          />
          Ingenieria de Sistemas
        </div>
        {/* Navigation section */}
        <div className="flex items-center gap-2">
          <Menubar className="border-none hidden lg:inline">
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
                  } font-bold`}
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

              <Link
                href="contactos"
                className={`${
                  pathname === "/contactos" && isActive
                } px-3 py-1.5 rounded-md text-sm font-medium font-bold bg-background`}
              >
                Contactos
              </Link>
            </div>
          </Menubar>
          <ModeToggle/>

          <Drawer>
            <DrawerTrigger className="lg:hidden">
              <Menu />
            </DrawerTrigger>
            <DrawerContent className="h-[75%] ">
              <DrawerHeader className="overflow-y-auto max-h-[calc(75vh-4rem)]">
                <DrawerTitle className="text-2xl mb-4">
                  Menú de Navegación
                </DrawerTitle>
                <div className="flex flex-col space-y-4">
                  <Link
                    href="/"
                    className={`${
                      pathname === "/" ? "text-blue-600 dark:text-blue-400" : ""
                    } text-lg font-medium`}
                  >
                    Principal
                  </Link>

                  <Separator />

                  {/* Información Académica Section */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold">Información Académica</h3>
                    <div className="flex flex-col space-y-2 pl-4">
                      <Link href="/informacion-academica">
                        Recursos virtuales
                      </Link>
                      <Link href="/informacion-academica">
                        Plan de estudios
                      </Link>
                      <Link href="/informacion-academica">
                        Horarios Académicos
                      </Link>
                      <Link href="/informacion-academica">
                        Calendario Academico
                      </Link>
                      <Link href="/informacion-academica">
                        Reglamentos y Modalidad de Graduación
                      </Link>
                    </div>
                  </div>

                  <Separator />

                  {/* Acerca de la carrera Section */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold">Acerca de la carrera</h3>
                    <div className="flex flex-col space-y-2 pl-4">
                      <Link href="/acerca-de">Historia</Link>
                      <Link href="/acerca-de">Mision, visión y objetivos</Link>
                      <Link href="/acerca-de">Autoridades</Link>
                      <div className="space-y-2">
                        <h4 className="font-medium">
                          Investigación y desarrollo
                        </h4>
                        <div className="flex flex-col space-y-2 pl-4">
                          <Link href="/acerca-de">Pasantias</Link>
                          <Link href="/acerca-de">Convenios</Link>
                          <Link href="/acerca-de">Trabajos dirigidos</Link>
                          <Link href="/acerca-de">
                            Instituto de investigación
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Separator />
                  {/* Noticias y comunicados Section */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold">
                      Noticias y comunicados
                    </h3>
                    <div className="flex flex-col space-y-2 pl-4">
                      <Link href="/noticias-comunicados">Convocatorias</Link>
                      <Link href="/noticias-comunicados">Comunicados</Link>
                      <Link href="/noticias-comunicados">Avisos</Link>
                      <div className="space-y-2">
                        <h4 className="font-medium">Eventos</h4>
                        <div className="flex flex-col space-y-2 pl-4">
                          <Link href="/noticias-comunicados">Cursos</Link>
                          <Link href="/noticias-comunicados">Seminarios</Link>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Separator />
                  <Link
                    href="/contactos"
                    className={`${
                      pathname === "/contactos"
                        ? "text-blue-600 dark:text-blue-400"
                        : ""
                    } text-lg font-medium`}
                  >
                    Contactos
                  </Link>
                </div>
              </DrawerHeader>
              <DrawerFooter>
                <DrawerClose>
                  {/* <Button variant="outline" className="w-full">
                  Cerrar menú
                </Button> */}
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
