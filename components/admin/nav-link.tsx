"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

/** Enlace de navegación que marca la sección en la que estás. */
export function NavLink({
  href,
  exact = false,
  className,
  children,
}: {
  href: string;
  exact?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const active = exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex min-h-11 min-w-fit items-center gap-2 rounded-md px-3 py-2 text-sm",
        active ? "bg-accent/10 font-semibold text-accent" : "text-muted hover:bg-panelSoft hover:text-ink",
        className,
      )}
    >
      {children}
    </Link>
  );
}
