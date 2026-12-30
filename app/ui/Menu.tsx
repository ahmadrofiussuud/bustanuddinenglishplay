import { ArrowLeft, Home } from "lucide-react";
export function Menu({
  title,
  back,
  home,
  children,
  phase = "CONFIGURATION",
}: {
  title: string;
  back?: () => void;
  home: () => void;
  children: React.ReactNode;
  phase?: "CONFIGURATION" | "RESULT";
}) {
  return (
    <main className="menu" data-phase={phase}>
      <nav className="flex justify-between">
        {back && (
          <button aria-label="Kembali" onClick={back}>
            <ArrowLeft />
          </button>
        )}
        <button className="ml-auto" aria-label="Beranda" onClick={home}>
          <Home />
        </button>
      </nav>
      <h1>{title}</h1>
      {children}
    </main>
  );
}
