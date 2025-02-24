import { Event } from "@/types/event";
import { institutionApi } from "@/util/api";
import { useState, useEffect } from "react";

export const useEvents = () => {
  const [events, setEvents] = useState<Event[]>();
  const [error, setError] = useState<string>();

  useEffect(() => {
    const fetchInstitution = async () => {
      try {
        const result = await institutionApi.getEvents();
        setEvents(result);
      } catch (error) {
        setError("Error al cargar los eventos");
        console.error("Error fetching events:", error);
      }
    };

    fetchInstitution();
  }, []);

  return { events, error };
};
