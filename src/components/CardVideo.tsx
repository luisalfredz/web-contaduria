import { Video } from "@/types/videos";
import { CardDescription, CardHeader, CardTitle } from "./ui/card";
import parse from "html-react-parser";
import { motion } from "motion/react";
import CardCustom from "./CardCustom";

const cardVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
    },
  },
};

interface CardVideoProps {
  video: Video;
}

const CardVideo = ({ video }: CardVideoProps) => {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -10 }}
      className="h-full"
    >
      <CardCustom className="h-full shadow-lg hover:shadow-xl border-0 opacity-90">
        <iframe src={video.video_enlace} className="w-full h-64 " />
        <CardHeader className="opacity-90">
          <CardTitle className="text-lg hover:text-primary cursor-pointer uppercase">
            {video.video_titulo}
          </CardTitle>
          <CardDescription className="2xl:text-lg">
            {parse(video.video_breve_descripcion)}
          </CardDescription>
        </CardHeader>
      </CardCustom>
    </motion.div>
  );
};

export default CardVideo;
