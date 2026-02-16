import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Professional Cards - Talentos Destacados",
  description: "Encuentra los mejores profesionales para tu equipo",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="w-full min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
        <header className="w-full bg-white/80 backdrop-blur-md border-b border-slate-200/50 sticky top-0 z-50">
          <div className="w-full px-4 py-8 sm:px-6 md:px-8 lg:px-12">
            <div className="max-w-6xl mx-auto">
              <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Profesionales
              </h1>
              <p className="text-slate-600 text-sm sm:text-base mt-2 font-medium">
                Encuentra el talento que necesitas para tu equipo
              </p>
            </div>
          </div>
        </header>

        <main className="w-full flex justify-center py-12 px-4 sm:px-6 md:px-8 lg:px-12">
          <div className="w-full max-w-6xl">
            {children}
          </div>
        </main>

        <footer className="w-full bg-white/60 backdrop-blur-md border-t border-slate-200/50 mt-16">
          <div className="w-full px-4 py-8 sm:px-6 md:px-8 lg:px-12">
            <p className="text-center text-slate-600 text-xs sm:text-sm font-medium">
              © 2026 Professional Cards. Todos los derechos reservados.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
