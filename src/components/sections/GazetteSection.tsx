"use client";
import Section from "../Section";
import SectionTitle from "../SectionTitle";
import { GazetteSectionProps } from "../../types/section.type";
import { useGazette } from "@/hooks/useGazette";
import GazetteCard from "../GazzeteCard";
import { Skeleton } from "../ui/skeleton";
import SeeAll from "../SeeAll";
import ResponsiveCardGrid from "../ResponsiveCardGrid";

const maxItems = 4;

const GacetaSection = ({
  id,
  bgBackground = false,
  type = "carrera",
}: GazetteSectionProps) => {
  const { gazette, postgrado, investigacion, loading } = useGazette();

  let gazetteData;
  if (type === "postgrado") {
    gazetteData = postgrado;
  } else if (type === "instituto-investigación") {
    gazetteData = investigacion;
  } else if (type === "carrera") {
    gazetteData = gazette;
  }

  if (loading) {
    return (
      <Section id={id} bgBackground={bgBackground}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-4">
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

  const itemsToShow = gazetteData ? gazetteData.slice(0, maxItems) : [];
  const itemCount = itemsToShow.length;

  return (
    <Section id={id} bgBackground={bgBackground}>
      <SectionTitle>Gaceta</SectionTitle>
      <ResponsiveCardGrid itemCount={itemCount}>
        {itemsToShow.map((data) => (
          <GazetteCard key={`gaseta-${data.gaceta_id}`} data={data} />
        ))}
      </ResponsiveCardGrid>

      {gazetteData && gazetteData.length > 4 && (
        <SeeAll href="/informacion-academica/gaceta" />
      )}
    </Section>
  );
};

export default GacetaSection;
