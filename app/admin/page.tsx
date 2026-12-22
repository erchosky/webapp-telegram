import Link from "next/link";
import { requireAdmin } from "@/lib/auth/admin-session";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  await requireAdmin();
  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6 pt-12 sm:pt-20">
      <header>
        <p className="text-sm text-tg-hint">Panel de administración</p>
        <h1 className="text-3xl font-bold">Selector de espacios</h1>
      </header>
      <section className="grid gap-3 sm:grid-cols-2">
        <AdminLink href="/admin/vip-guard" title="VIP Guard" body="Quién tiene acceso, cuándo caduca, incidencias y ajustes del grupo." />
        <AdminLink href="/admin/webapp" title="WebApp" body="Catálogo, planes, solicitudes de interés y textos de la MiniApp." />
      </section>
    </main>
  );
}

function AdminLink({ href, title, body }: { href: string; title: string; body: string }) {
  return (
    <Link href={href} className="rounded-card bg-panel p-5 ring-1 ring-borderSoft transition hover:ring-accent">
      <h2 className="font-bold">{title}</h2>
      <p className="mt-1 text-sm text-tg-hint">{body}</p>
    </Link>
  );
}
