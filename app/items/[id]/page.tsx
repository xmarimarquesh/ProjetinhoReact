import Link from "next/link";
import { api } from "@/src/lib/http-direct"; // ou "@/src/lib/http-bff"
import type { Item } from "@/src/types";

type Props = { params: { id: string } };

export const dynamic = "force-dynamic";

export default async function ItemDetail({ params }: Props) {
  const item = await api<Item>(`/api/v1/items/${params.id}`);
  return (
    <section className="space-y-4">
      <Link className="underline" href="/items">← Voltar</Link>
      <div className="card">
        <h1 className="text-2xl font-semibold">{item.title}</h1>
        {item.description && <p className="mt-2">{item.description}</p>}
      </div>
    </section>
  );
}
