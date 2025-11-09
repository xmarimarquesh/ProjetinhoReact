export default function Home() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-semibold">Boas-vindas 👋</h1>
      <p>Este projeto simula um frontend Next.js consumindo uma API em Java Spring Boot.</p>
      <ul className="list mt-4">
        <li className="p-4">Lista com busca e paginação em <code>/items</code></li>
        <li className="p-4">Detalhe em <code>/items/[id]</code></li>
        <li className="p-4">Criação em <code>/items/new</code></li>
        <li className="p-4">Suporte a duas estratégias: chamada direta ou via BFF/proxy (/app/api/[...path])</li>
      </ul>
    </section>
  );
}
