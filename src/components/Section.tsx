import { ReactNode, ForwardedRef } from "react";

interface SectionProps {
  id?: string;
  children: ReactNode;
  bgBackground?: boolean;
  ref?: ForwardedRef<HTMLElement>;
  noContainer?: boolean;
}

const Section = ({
  children,
  bgBackground = false,
  id,
  ref,
  noContainer = false,
}: SectionProps) => {
  return (
    <section
      id={id}
      ref={ref}
      className={`py-[7rem] ${
        bgBackground && " dark:bg-background dark:bg-white/5"
      }`}
    >
      {!noContainer ? (
        <div className="container mx-auto">{children}</div>
      ) : (
        children
      )}
    </section>
  );
};

export default Section;
