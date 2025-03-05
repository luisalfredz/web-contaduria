import { Gazette } from "@/types/gazette";
import { institutionApi } from "@/util/api";
import { useState, useEffect } from "react";

export const useGazette = () => {
  const [gazette, setGazette] = useState<Gazette[]>();
  const [error, setError] = useState<string>();

  useEffect(() => {
    const fetchInstitution = async () => {
      try {
        const result = await institutionApi.getGazette();
        setGazette(result);
      } catch (error) {
        setError("Error al cargar las gacetas");
        console.error("Error fetching:", error);
      }
    };

    fetchInstitution();
  }, []);

  return { gazette, error };
};
