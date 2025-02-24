import { CalendarIcon } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { CardItem } from "./PublicationCard";
import { Course } from "@/types/courses";
import { Event } from "@/types/event";
import { Call } from "@/types/calls";
import { formatDate } from "@/util/formatDate";
import { Dispatch, SetStateAction } from "react";

// Mapa de renderizadores de contenido según tipo
const contentRenderers = {
  course: (data: Course) => (
    <>
      <p className="mb-4">{data.det_descripcion}</p>
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div>
          <h4 className="font-semibold">Duración:</h4>
          <p>{data.det_carga_horaria}</p>
        </div>
        <div>
          <h4 className="font-semibold">Horario:</h4>
          <p>{data.det_descripcion}</p>
        </div>
      </div>
    </>
  ),

  event: (data: Event) => (
    <>
      <p className="mb-4">{data.evento_descripcion}</p>
      <div className="mt-4">
        <h4 className="font-semibold">Lugar:</h4>
        <p>{data.evento_lugar}</p>
      </div>
    </>
  ),

  call: (data: Call) => (
    <>
      <p className="mb-4">{data.con_descripcion}</p>
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div>
          <h4 className="font-semibold">Fecha inicio:</h4>
          <p>{formatDate(data.con_fecha_inicio)}</p>
        </div>
        <div>
          <h4 className="font-semibold">Fecha fin:</h4>
          <p>{formatDate(data.con_fecha_fin)}</p>
        </div>
      </div>
    </>
  ),
};

interface PublicationDialogProps {
  data: CardItem;
  isDialogOpen: boolean;
  setIsDialogOpen: Dispatch<SetStateAction<boolean>>;
}

const PublicationDialog = ({
  data,
  isDialogOpen,
  setIsDialogOpen,
}: PublicationDialogProps) => {
  // Renderiza el contenido según el tipo
  const renderContent = () => {
    if (!data) return null;

    const renderer =
      contentRenderers[data.type as keyof typeof contentRenderers];
    if (renderer) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return renderer(data.fullData as any);
    }

    return <p>Detalles no disponibles</p>;
  };

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">{data.title}</DialogTitle>
          <DialogDescription className="flex items-center gap-1">
            <CalendarIcon className="h-4 w-4" />
            {data.date}
          </DialogDescription>
        </DialogHeader>

        <div className="relative h-64 rounded-md overflow-hidden mb-4">
          <img
            src={data.imagePath}
            alt={data.title}
            className="w-full h-full object-cover"
          />
        </div>

        {renderContent()}
      </DialogContent>
    </Dialog>
  );
};

export default PublicationDialog;
