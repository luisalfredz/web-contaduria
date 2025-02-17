import Link from "next/link";

interface DrawerLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  onNavigate: () => void;
}

const DrawerLink: React.FC<DrawerLinkProps> = ({
  href,
  children,
  className = "",
  onNavigate,
}) => {
  return (
    <Link href={href} onClick={onNavigate} className={className}>
      {children}
    </Link>
  );
};

export default DrawerLink;
