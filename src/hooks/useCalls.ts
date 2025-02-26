import { Call } from "@/types/calls";
import { institutionApi } from "@/util/api";
import { useState, useEffect } from "react";

export const useCalls = () => {
  const [calls, setCalls] = useState<Call[]>();
  const [error, setError] = useState<string>();

  useEffect(() => {
    const fetchInstitution = async () => {
      try {
        const result = await institutionApi.getCalls();
        setCalls(result);
      } catch (error) {
        setError("Error al cargar las convocatorias");
        console.error("Error fetching:", error);
      }
    };

    fetchInstitution();
  }, []);

  return { calls, error };
};
