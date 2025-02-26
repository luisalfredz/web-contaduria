import Link from "next/link";

interface DrawerLinkProps {
  href: string;
  onNavigate: (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => void;
  children: React.ReactNode;
  className?: string;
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
