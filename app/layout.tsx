import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: { default: "Frontend ↔ Java API", template: "%s | Frontend ↔ Java API" },
  description: "Next.js + Tailwind + fetch to Java Spring Boot",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br">
      <body>
        <header className="border-b">
          <nav className="container flex items-center justify-between h-14">
            <Link href="/" className="font-semibold">Frontend ↔ Java</Link>
            <div className="flex gap-3">
              <Link className="btn" href="/items">Items</Link>
              <Link className="btn" href="/items/new">Novo</Link>
            </div>
          </nav>
        </header>
        <main className="container py-6">{children}</main>
        <footer className="border-t mt-12">
          <div className="container py-6 text-sm text-gray-500">Next.js + Tailwind starter</div>
        </footer>
      </body>
    </html>
  );
}
