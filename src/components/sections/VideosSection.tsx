"use client";
import { useVideos } from "@/hooks/useVideos";
import SectionTitle from "../SectionTitle";
import SeeAll from "../SeeAll";
import CardVideo from "../CardVideo";
import Section from "../Section";
import ResponsiveCardGrid from "../ResponsiveCardGrid";
import { SectionProps } from "@/types/section.type";

const maxItems = 3;

const VideosSection = ({ id, bgBackground = false }: SectionProps) => {
  const { videos } = useVideos();
  const itemsToShow = videos ? videos.slice(0, maxItems) : [];
  const itemCount = itemsToShow.length;
  return (
    <Section id={id} bgBackground={bgBackground}>
      <SectionTitle>Videos Destacados</SectionTitle>
      <ResponsiveCardGrid itemCount={itemCount}>
        {itemsToShow.map((video) => (
          <CardVideo key={`video-${video.video_id}`} video={video} />
        ))}
      </ResponsiveCardGrid>
      {videos && videos?.length > maxItems && (
        <SeeAll href="/noticias-comunicados/videos/" />
      )}
    </Section>
  );
};

export default VideosSection;
