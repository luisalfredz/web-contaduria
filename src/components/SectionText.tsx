const SectionText = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return <p className="text-gray-400 text-justify text-base/8">{children}</p>;
};

export default SectionText;
