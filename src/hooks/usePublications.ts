import { Offer } from "@/types/academicOffer";
import { Publication } from "@/types/publication";
import { institutionApi } from "@/util/api";
import { useState, useEffect } from "react";

export const usePublication = () => {
  const [publication, setPublication] = useState<Publication[]>();
  const [error, setError] = useState<string>();

  useEffect(() => {
    const fetchInstitution = async () => {
      try {
        const result = await institutionApi.getPublication();
        setPublication(result);
      } catch (error) {
        setError("Error al cargar las publicaciones");
        console.error("Error fetching:", error);
      }
    };

    fetchInstitution();
  }, []);

  return { publication, error };
};
