"use client";
import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import {
  // type Container,
  type ISourceOptions,
  MoveDirection,
  OutMode,
} from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";
import { useTheme } from "next-themes";

const ParticlesBackground = () => {
  const [init, setInit] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  // const particlesLoaded = async (container?: Container): Promise<void> => {
  //   // console.log(container);
  // };

  const options: ISourceOptions = useMemo(
    () => ({
      background: {
        color: {
          value: "transparent", // Hacemos el fondo transparente para que se vea el color del tema
        },
      },
      fullScreen: {
        enable: true,
        zIndex: -1, // Aseguramos que las partículas estén detrás del contenido
      },
      fpsLimit: 120,
      interactivity: {
        events: {
          onClick: {
            enable: false,
            mode: "push",
          },
          onHover: {
            enable: false,
            mode: "repulse",
          },
        },
        modes: {
          push: {
            quantity: 4,
          },
          repulse: {
            distance: 200,
            duration: 0.4,
          },
        },
      },
      particles: {
        color: {
          value:
            resolvedTheme === "dark"
              ? "hsl(237, 32%, 86%)"
              : "hsl(224, 95%, 65%)", // Color de partículas según el tema
        },
        links: {
          color:
            resolvedTheme === "dark"
              ? "hsl(237, 32%, 86%)"
              : "hsl(224, 95%, 65%)", // Color de enlaces según el tema
          distance: 200,
          enable: true,
          opacity: 0.5,
          width: 1,
        },
        move: {
          direction: MoveDirection.none,
          enable: true,
          outModes: {
            default: OutMode.out,
          },
          random: false,
          speed: 0.5,
          straight: false,
        },
        number: {
          density: {
            enable: true,
          },
          value: 60,
        },
        opacity: {
          value: 0.4,
        },
        shape: {
          type: "circle",
        },
        size: {
          value: { min: 1, max: 5 },
        },
      },
      detectRetina: true,
    }),
    [resolvedTheme], // Actualizamos las opciones cuando cambie el tema
  );

  if (!init) {
    return null;
  }

  return (
    <Particles
      id="tsparticles"
      // particlesLoaded={particlesLoaded}
      options={options}
    />
  );
};

export default ParticlesBackground;
