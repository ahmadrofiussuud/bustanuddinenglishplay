import "./style.css";
export const metadata = {
  title: "English Rally | Bahasa Inggris SD",
  description: "Permainan Bahasa Inggris untuk dua tim kelas 1–4 dengan pembahasan soal.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
