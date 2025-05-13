"use client";
import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { Toggle } from "./ui/toggle";

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Controla la visibilidad del botón
  const toggleVisibility = () => {
    if (window.scrollY > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  // Función para hacer scroll hacia arriba
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);

    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  return (
    <>
      {isVisible && (
        <Toggle
          onClick={scrollToTop}
          className="fixed bottom-4 right-4 z-50 rounded-lg shadow-lg bg-primary text-secondary dark:text-secondary hover:bg-secondary hover:text-primary dark:hover:text-primary transition-all duration-300"
          aria-label="Scroll to top"
        >
          <ArrowUp size={24} strokeWidth={3} />
        </Toggle>
      )}
    </>
  );
};

export default ScrollToTop;
