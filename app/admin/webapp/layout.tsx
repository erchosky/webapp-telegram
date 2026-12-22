import { NavLink } from "@/components/admin/nav-link";

const sections = [
  ["/admin/webapp", "Resumen"],
  ["/admin/webapp/marketplace", "Productos"],
  ["/admin/webapp/categories", "Categorías"],
  ["/admin/webapp/plans", "Planes"],
  ["/admin/webapp/interests", "Intereses"],
  ["/admin/webapp/home", "Portada"],
  ["/admin/webapp/branding", "Marca"],
  ["/admin/webapp/activity", "Actividad"],
] as const;

export default function WebappAdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <nav aria-label="Secciones de la WebApp" className="sticky top-0 z-20 border-b border-borderSoft bg-panel">
        <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 py-1.5 sm:px-6">
          {sections.map(([href, label]) => (
            <NavLink key={href} href={href} exact={href === "/admin/webapp"}>
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
      {children}
    </>
  );
}
