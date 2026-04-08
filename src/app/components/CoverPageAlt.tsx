export function CoverPageAlt() {
  return (
    <div className="min-h-screen bg-white text-black flex flex-col justify-between p-12 md:p-16 lg:p-24 border-8 border-black">
      <header className="flex justify-between items-start">
        <div className="border-l-2 border-black pl-4">
          <h1 className="tracking-[0.2em] uppercase text-xs md:text-sm mb-1">Interior Architecture</h1>
          <p className="text-xs text-gray-600">Portfolio 2026</p>
        </div>
        <div className="text-right text-xs text-gray-600 border-r-2 border-black pr-4">
          <p>Collaboration</p>
          <p>Edition</p>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center">
        <div className="max-w-5xl text-center">
          <div className="mb-8">
            <div className="h-px w-full bg-black mb-8"></div>
            <h2 className="text-7xl md:text-9xl lg:text-[12rem] tracking-tighter leading-none">
              AS
            </h2>
            <div className="h-px w-full bg-black mt-8"></div>
          </div>
          <div className="space-y-2">
            <p className="text-2xl md:text-3xl tracking-[0.15em] uppercase">
              Alexandra Sadikova
            </p>
            <p className="text-sm md:text-base tracking-[0.4em] uppercase text-gray-600">
              Interior Architect
            </p>
          </div>
        </div>
      </div>

      <footer className="flex justify-between items-end text-xs text-gray-600">
        <div className="border-l-2 border-black pl-4">
          <p>Selected Works</p>
          <p>2024 — 2026</p>
        </div>
        <div className="text-right border-r-2 border-black pr-4">
          <p>Minimalist Design</p>
          <p>High-End Interiors</p>
        </div>
      </footer>
    </div>
  );
}
