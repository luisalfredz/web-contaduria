"use client";
import { useVideos } from "@/hooks/useVideos";
import SectionTitle from "../SectionTitle";
import SeeAll from "../SeeAll";
import CardVideo from "../CardVideo";
import Section from "../Section";
import ResponsiveCardGrid from "../ResponsiveCardGrid";
import { SectionProps } from "@/types/section.type";
import { Skeleton } from "../ui/skeleton";

const maxItems = 3;

const VideosSection = ({ id, bgBackground = false }: SectionProps) => {
  const { videos, loading } = useVideos();
  const itemsToShow = videos ? videos.slice(0, maxItems) : [];
  const itemCount = itemsToShow.length;
  if (loading) {
    return (
      <Section id={id} bgBackground={bgBackground}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 mt-4">
          {[...Array(maxItems)].map((_, index) => (
            <Skeleton
              key={`skeleton-${index}`}
              className="h-[20rem] rounded-xl"
            />
          ))}
        </div>
      </Section>
    );
  }
  return (
    <Section id={id} bgBackground={bgBackground}>
      <SectionTitle>Videos Destacados</SectionTitle>
      <ResponsiveCardGrid itemCount={itemCount}>
        {itemsToShow.map((video) => (
          <CardVideo key={`video-${video.video_id}`} video={video} />
        ))}
      </ResponsiveCardGrid>
      {videos && videos?.length > maxItems && (
        <SeeAll href="/anuncios/videos/" />
      )}
    </Section>
  );
};

export default VideosSection;
