import { Video } from "@/types/videos";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import parse from "html-react-parser";

interface CardVideoProps {
  video: Video;
}

const CardVideo = ({ video }: CardVideoProps) => {
  return (
    <Card className="h-full shadow-lg hover:shadow-xl border-0 opacity-90">
      <iframe src={video.video_enlace} className="w-full h-64 " />
      <CardHeader className="opacity-90">
        <CardTitle className="text-lg hover:text-primary cursor-pointer uppercase">
          {video.video_titulo}
        </CardTitle>
        <CardDescription className="2xl:text-lg">
          {parse(video.video_breve_descripcion)}
        </CardDescription>
      </CardHeader>
    </Card>
  );
};

export default CardVideo;
