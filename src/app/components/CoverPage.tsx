export function CoverPage() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-between p-12 md:p-16 lg:p-24">
      <header className="flex justify-between items-start">
        <div>
          <h1 className="tracking-[0.2em] uppercase text-xs md:text-sm mb-1">Interior Architecture</h1>
          <p className="text-xs text-gray-400">Portfolio 2026</p>
        </div>
        <div className="text-right text-xs text-gray-400">
          
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center">
        <div className="max-w-4xl text-center">
          <h2 className="text-6xl md:text-8xl lg:text-9xl mb-6 tracking-tight">PORTFOLIO</h2>
          <div className="h-px w-32 bg-white mx-auto mb-6"></div>
          <p className="text-xl md:text-2xl tracking-[0.2em] uppercase text-white mb-2">
            Alexandra Sadikova
          </p>
          <p className="text-sm md:text-base tracking-[0.3em] uppercase text-gray-300">SPATIAL / Interior DESIGnER</p>
        </div>
      </div>

      <footer className="flex justify-between items-end text-xs text-gray-400">
        <div>
          <p>Selected Works</p>
          <p>2024 — 2026</p>
        </div>
        <div className="text-right">
          <a href="mailto:sasha.sadikova@gmail.com" className="hover:underline">sasha.sadikova@gmail.com</a>
        </div>
      </footer>
    </div>
  );
}