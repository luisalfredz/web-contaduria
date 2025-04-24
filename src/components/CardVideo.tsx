import { Video } from "@/types/videos";
import { CardDescription, CardHeader, CardTitle } from "./ui/card";
import parse from "html-react-parser";
import { motion } from "motion/react";
import CardCustom from "./CardCustom";
import CardTitleCustom from "./CardTitleCustom";
import CardDescriptionCustom from "./CardDescriptionCustom";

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
        <iframe src={video.video_enlace} className="w-full h-64 rounded-lg" />
        <CardHeader className="opacity-90">
          <CardTitleCustom>
            {video.video_titulo}
          </CardTitleCustom>
          <CardDescriptionCustom>
            {parse(video.video_breve_descripcion)}
          </CardDescriptionCustom>
        </CardHeader>
      </CardCustom>
    </motion.div>
  );
};

export default CardVideo;
