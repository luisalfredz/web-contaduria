interface SectionProps {
  children: React.ReactNode;
  bgBackground?: boolean;
}

const Section = ({ children, bgBackground = false }: SectionProps) => {
  return (
    <section className={`py-[7rem] ${bgBackground && "bg-indigo-50 dark:bg-background dark:bg-white/5"}`}>
      <div className="container mx-auto">{children}</div>
    </section>
  );
};

export default Section;
