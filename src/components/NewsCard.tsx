import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl group opacity-90">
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
      <CardHeader className="mt-0">
        <CardTitle className="uppercase text-lg line-clamp-2 cursor-pointer hover:underline">
          {title}
        </CardTitle>
        <CardDescription className="flex gap-1 items-center">
          <CalendarIcon className="h-4 w-4" />
          {dayjs(date).locale("es").format("D [de] MMMM [de] YYYY")}
        </CardDescription>
      </CardHeader>
    </Card>
  );
};

export default NewsCard;
