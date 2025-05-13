import dayjs from "dayjs";
import "dayjs/locale/es";

dayjs.locale("es");

export const formatDate = (date: string) => {
  return dayjs(date).format("D [de] MMMM [de] YYYY");
};
