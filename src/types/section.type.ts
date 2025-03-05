import { Course } from "@/types/courses";
import { Institution } from "@/types/institution";

export interface SectionProps {
  id: string;
  bgBackground?: boolean;
}

export interface InstitutionSectionProps extends SectionProps {
  id: string;
  bgBackground?: boolean;
  data: Institution | null;
}

// tipo para cursos y seminario
export interface CourseSectionProps extends SectionProps {
  id: string;
  bgBackground?: boolean;
  data: Course[] | null | undefined;
}
