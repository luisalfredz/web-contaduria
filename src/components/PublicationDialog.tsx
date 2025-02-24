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
import parse from "html-react-parser";

// Mapa de renderizadores de contenido según tipo
const contentRenderers = {
  course: (data: Course) => (
    <div>
      <div className="mb-4">{parse(data.det_descripcion)}</div>
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div>
          <h4 className="font-semibold">Costos:</h4>
          <p>
            <span>Estudiantes: </span>
            {data.det_costo}
          </p>
          <p>
            <span>Esternos: </span>
            {data.det_costo_ext}
          </p>
          <p>
            <span>Profesionales: </span>
            {data.det_costo_profe}
          </p>
        </div>
        <div>
          <h4 className="font-semibold">Carga horaria:</h4>
          <p>{data.det_carga_horaria}</p>
        </div>
        <div>
          <h4 className="font-semibold">Lugar:</h4>
          <p>{data.det_lugar_curso}</p>
        </div>
        <div>
          <h4 className="font-semibold">Modalidad:</h4>
          <p>{data.det_modalidad}</p>
        </div>
        <div>
          <h4 className="font-semibold">Fecha inicio:</h4>
          <p>{formatDate(data.det_fecha_ini)}</p>
        </div>
        <div>
          <h4 className="font-semibold">Fecha finalización:</h4>
          <p>{formatDate(data.det_fecha_fin)}</p>
        </div>
        <div>
          <h4 className="font-semibold">Hora de inicio:</h4>
          <p>{data.det_hora_ini}</p>
        </div>
      </div>
    </div>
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
      <DialogContent className="max-w-[50%] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">{data.title}</DialogTitle>
          <DialogDescription className="flex items-center gap-1">
            <CalendarIcon className="h-4 w-4" />
            {data.date}
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-4">
          <div className="max-h-[70vh]">
            <img
              src={data.imagePath}
              alt={data.title}
              className="w-full h-full object-cover"
            />
          </div>
          {renderContent()}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PublicationDialog;
