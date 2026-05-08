import Link from 'next/link';

export function TopNavBar() {
  return (
    <header className="flex justify-between items-center w-full px-gutter h-16 fixed top-0 z-50 bg-surface/40 backdrop-blur-xl border-b border-outline-variant/30">
      <div className="flex items-center gap-xl">
        <Link href="/" className="font-h2 text-h2 font-bold text-primary-fixed tracking-tight flex items-center gap-sm cursor-pointer">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>album</span>
          ScholarshipAI
        </Link>
        <nav className="hidden md:flex items-center gap-lg h-full ml-xl">
          <Link href="/" className="h-full flex items-center text-primary-fixed-dim border-b-2 border-primary-fixed-dim pb-1 hover:bg-white/5 transition-all duration-300 px-sm">Dashboard</Link>
          <Link href="/time-fairness" className="h-full flex items-center text-on-surface-variant hover:text-on-surface hover:bg-white/5 transition-all duration-300 px-sm">Metrics</Link>
          <Link href="#" className="h-full flex items-center text-on-surface-variant hover:text-on-surface hover:bg-white/5 transition-all duration-300 px-sm">Clusters</Link>
          <Link href="#" className="h-full flex items-center text-on-surface-variant hover:text-on-surface hover:bg-white/5 transition-all duration-300 px-sm">Logs</Link>
          <Link href="#" className="h-full flex items-center text-on-surface-variant hover:text-on-surface hover:bg-white/5 transition-all duration-300 px-sm">Docs</Link>
        </nav>
      </div>
      <div className="flex items-center gap-sm">
        <Link href="/login" className="font-data-label text-data-label text-on-surface-variant hover:text-on-surface transition-colors px-md py-sm rounded-lg hover:bg-white/5">Login</Link>
        <Link href="/signup" className="font-data-label text-data-label bg-primary-container text-on-primary-container px-lg py-sm rounded-DEFAULT glowing-primary hover:bg-primary transition-colors">Sign Up</Link>
      </div>
    </header>
  );
}
