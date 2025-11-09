"use client";
import { useRouter } from "next/navigation";

export default function NewItemPage() {
  const router = useRouter();
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      title: String(fd.get("title") || ""),
      description: String(fd.get("description") || ""),
    };

    const base = process.env.NEXT_PUBLIC_API_BASE;
    const url = base
      ? `${base}/api/v1/items`     // direct
      : `/api/api/v1/items`;       // BFF (note o /api prefix do route handler)

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      alert("Erro ao criar");
      return;
    }
    router.push("/items");
    router.refresh();
  }

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">Novo Item</h1>
      <form onSubmit={onSubmit} className="card space-y-3 max-w-lg">
        <div>
          <label className="block text-sm mb-1">Título</label>
          <input name="title" className="input" required />
        </div>
        <div>
          <label className="block text-sm mb-1">Descrição</label>
          <textarea name="description" className="input" />
        </div>
        <button className="btn btn-primary">Salvar</button>
      </form>
    </section>
  );
}
