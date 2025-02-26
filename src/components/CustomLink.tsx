import { cn } from "@/lib/utils";
import Link from "next/link";

interface LinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export function CustomLink({ href, children, className }: LinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "text-primary hover:text-primary/80 transition-colors",
        className,
      )}
    >
      {children}
    </Link>
  );
}
