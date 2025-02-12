interface TitleSectionProps {
  title: string;
}

const SectionTitle = ({ title }: TitleSectionProps) => {
  return <h2 className="font-bold text-4xl text-center">{title}</h2>;
};

export default SectionTitle;
