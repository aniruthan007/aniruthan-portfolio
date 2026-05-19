export function Footer() {
  return (
    <footer className="py-10 px-6 lg:px-8 border-t border-white/[0.045]">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="text-[11px] text-white/18 tracking-wide font-mono">
          © 2026 Aniruthan. All rights reserved.
        </span>
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="w-0.5 h-0.5 rounded-full bg-white/15 inline-block"
              />
            ))}
          </div>
          <span className="text-[11px] text-white/12 font-mono">
            Next.js · Framer Motion · Lenis
          </span>
        </div>
      </div>
    </footer>
  );
}
