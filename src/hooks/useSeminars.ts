import { Course } from "@/types/courses";
import { institutionApi } from "@/utils/api";
import { useState, useEffect } from "react";

export const useSeminars = () => {
  const [seminars, setSeminars] = useState<Course[]>();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const result = await institutionApi.getCourses('SEMINARIOS');
        setSeminars(result);

      } catch (error) {
        setError("Error al cargar los seminarios");
        console.error("Error fetching:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  return { seminars, error, loading };
};
