import { Course } from "@/types/courses";
import { institutionApi } from "@/utils/api";
import { useState, useEffect } from "react";

export const useCourses = () => {
  const [courses, setCourses] = useState<Course[]>();
  // const [seminars, setSeminars] = useState<Course[]>();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const result = await institutionApi.getCourses('CURSOS');
        setCourses(result
        );

      } catch (error) {
        setError("Error al cargar los cursos.");
        console.error("Error fetching:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  return { courses, error, loading };
};
