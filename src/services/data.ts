export interface Institution {
  institucion_id: number;
  id_carrera: number;
  institucion_nombre: string;
  institucion_iniciales: string;
  institucion_logo: string;
  institucion_historia: string;
  institucion_sobre_ins: string;
  institucion_objetivos: string;
  institucion_mision: string;
  institucion_vision: string;
  institucion_link_video_vision: string;
  institucion_celular1: number;
  institucion_celular2: number;
  institucion_telefono1: number;
  institucion_telefono2: number;
  institucion_correo1: string;
  institucion_correo2: string;
  institucion_facebook: string;
  institucion_youtube: string;
  institucion_twitter: string;
  institucion_direccion: string;
  institucion_api_google_map: string;
  institucion_organigrama: string;
  autoridad: [
    {
      id_autoridad: number;
      foto_autoridad: string;
      nombre_autoridad: string;
      cargo_autoridad: string;
      facebook_autoridad: string;
      celular_autoridad: string;
      twiter_autoridad: string;
    }
  ];
  portada: [
    {
      portada_id: number;
      portada_imagen: string;
      portada_titulo: string;
      portada_subtitulo: string;
    }
  ];
}

export interface LinksExternos {
  ei_id: number;
  ei_imagen: string;
  ei_nombre: string;
  ei_link: string;
  ei_estado: number;
  ei_tipo: string;
}

export const getInstitucion = async (): Promise<Institution> => {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}InstitucionUPEA/${process.env.NEXT_PUBLIC_ID_INSTITUCION}`
    );

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const data = await res.json();
    console.log("Data received:", data);
    return data;
  } catch (error) {
    console.error("Error fetching institution data:", error);
    throw error;
  }
};

export const getLinksExternos = async (): Promise<LinksExternos[]> => {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}linksIntExtAll/${process.env.NEXT_PUBLIC_ID_INSTITUCION}`
    );

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const data = await res.json();
    console.log("Data received:", data);
    return data;
  } catch (error) {
    console.error("Error fetching institution data:", error);
    throw error;
  }
};
