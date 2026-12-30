import { ArrowLeft, Home } from "lucide-react";
export function Menu({
  title,
  back,
  home,
  children,
  phase = "CONFIGURATION",
  soundControl,
}: {
  title: string;
  back?: () => void;
  home: () => void;
  children: React.ReactNode;
  phase?: "CONFIGURATION" | "RESULT";
  soundControl?: React.ReactNode;
}) {
  return (
    <main className="menu" data-phase={phase}>
      <nav className="flex justify-between">
        {back && (
          <button aria-label="Kembali" onClick={back}>
            <ArrowLeft />
          </button>
        )}
        <div className="ml-auto flex gap-2">
          {soundControl}
          <button aria-label="Beranda" onClick={home}><Home /></button>
        </div>
      </nav>
      <h1>{title}</h1>
      {children}
    </main>
  );
}
