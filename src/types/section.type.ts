import { Institution } from "@/types/institution";

export interface SectionProps {
  id: string;
  bgBackground?: boolean;
  noIcon?: boolean;
  className?: string;
}

export interface InstitutionSectionProps extends SectionProps {
  id: string;
  bgBackground?: boolean;
  data: Institution | null;
  loading?: boolean;
}

export interface PublicationSectionProps extends SectionProps {
  type?: "carrera" | "postgrado" | "instituto-investigación";
}

export interface GazetteSectionProps extends SectionProps {
  type?: "carrera" | "postgrado" | "instituto-investigación";
}

export interface EventSectionProps extends SectionProps {
  type?: "carrera" | "postgrado" | "instituto-investigación";
}
