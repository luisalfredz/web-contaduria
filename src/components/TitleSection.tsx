interface TitleSectionProps {
  title: string;
}

const TitleSection = ({ title }: TitleSectionProps) => {
  return <h2 className="font-bold text-4xl text-center">{title}</h2>;
};

export default TitleSection;
