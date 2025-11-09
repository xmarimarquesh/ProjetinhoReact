import Link from "next/link";
import { api } from "@/src/lib/http-direct"; // altere para "@/src/lib/http-bff" se usar proxy
import type { Page, Item } from "@/src/types";

type Props = { searchParams: { q?: string; page?: string; size?: string } };

export const dynamic = "force-dynamic"; // para facilitar em dev

export default async function ItemsPage({ searchParams }: Props) {
  const q = searchParams.q ?? "";
  const page = Number(searchParams.page ?? 0);
  const size = Number(searchParams.size ?? 10);

  const data = await api<Page<Item>>(`/api/v1/items?q=${encodeURIComponent(q)}&page=${page}&size=${size}`);

  return (
    <section className="space-y-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Items</h1>
        <Link href="/items/new" className="btn btn-primary">Novo</Link>
      </header>

      <form className="flex gap-2">
        <input className="input" name="q" defaultValue={q} placeholder="Buscar por título..." />
        <button className="btn" type="submit">Buscar</button>
      </form>

      <ul className="list">
        {data.content.map((it) => (
          <li key={it.id} className="p-4">
            <Link href={`/items/${it.id}`} className="font-medium hover:underline">
              {it.title}
            </Link>
            {it.description && <p className="text-sm text-gray-500">{it.description}</p>}
          </li>
        ))}
      </ul>

      <nav className="flex items-center justify-between">
        <span>Página {data.number + 1} de {Math.max(1, data.totalPages)}</span>
        <div className="flex gap-2">
          <Link
            className={`btn ${data.first ? "pointer-events-none opacity-50" : ""}`}
            href={{ pathname: "/items", query: { q, page: Math.max(0, page - 1), size } }}
          >Anterior</Link>
          <Link
            className={`btn ${data.last ? "pointer-events-none opacity-50" : ""}`}
            href={{ pathname: "/items", query: { q, page: Math.min((data.totalPages ?? 1) - 1, page + 1), size } }}
          >Próxima</Link>
        </div>
      </nav>
    </section>
  );
}
