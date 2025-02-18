import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { ArrowRightIcon, CalendarIcon } from "lucide-react";
import dayjs from "dayjs";
import { Button } from "./ui/button";

interface NewsCardProps {
  image: string;
  title: string;
  date: string;
}
const NewsCard = ({ image, title, date }: NewsCardProps) => {
  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl group bg-white dark:bg-gray-800 opacity-80">
      <div className="relative h-64 overflow-hidden">
        <Image
          src={image}
          alt={title}
          width={500}
          height={800}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
      </div>
      <CardHeader className="relative -mt-20 z-10 pb-0 ">
        <div className="p-4 bg-white dark:bg-gray-800 rounded-t-lg">
          <CardTitle className="text-xl font-bold text-gray-900 dark:text-white line-clamp-2">
            {title}
          </CardTitle>
          <CardDescription className="flex items-center gap-1 text-gray-600 dark:text-gray-300 mt-2">
            <CalendarIcon className="h-4 w-4" />
            {dayjs(date).locale("es").format("D [de] MMMM [de] YYYY")}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="bg-white dark:bg-gray-800 pt-0">
        <div className="flex justify-end p-4">
          <Button size="sm">
            Ver detalles
            <ArrowRightIcon className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default NewsCard;
