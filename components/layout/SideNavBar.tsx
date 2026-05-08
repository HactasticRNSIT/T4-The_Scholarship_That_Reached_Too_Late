import Link from 'next/link';

export function SideNavBar() {
  return (
    <aside className="fixed left-0 top-16 bottom-0 z-40 flex flex-col py-md bg-surface-container-low/60 backdrop-blur-2xl w-20 hover:w-64 transition-all duration-500 overflow-hidden border-r border-outline-variant/20 group">
      <div className="flex-1 flex flex-col gap-sm px-xs w-64">
        <Link href="/" className="flex items-center gap-md px-md py-sm rounded-lg bg-primary-container/20 text-primary-fixed border-r-4 border-primary-fixed hover:bg-surface-container-high/40 group-hover:translate-x-1 transition-transform">
          <span className="material-symbols-outlined shrink-0" style={{ fontVariationSettings: "'FILL' 1" }}>dashboard</span>
          <span className="font-data-label text-data-label whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">Overview</span>
        </Link>
        <Link href="/time-fairness" className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/40 group-hover:translate-x-1 transition-transform">
          <span className="material-symbols-outlined shrink-0" style={{ fontVariationSettings: "'FILL' 0" }}>memory</span>
          <span className="font-data-label text-data-label whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">Compute</span>
        </Link>
        <Link href="#" className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/40 group-hover:translate-x-1 transition-transform">
          <span className="material-symbols-outlined shrink-0" style={{ fontVariationSettings: "'FILL' 0" }}>hub</span>
          <span className="font-data-label text-data-label whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">Networking</span>
        </Link>
        <Link href="#" className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/40 group-hover:translate-x-1 transition-transform">
          <span className="material-symbols-outlined shrink-0" style={{ fontVariationSettings: "'FILL' 0" }}>database</span>
          <span className="font-data-label text-data-label whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">Storage</span>
        </Link>
        <Link href="#" className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/40 group-hover:translate-x-1 transition-transform">
          <span className="material-symbols-outlined shrink-0" style={{ fontVariationSettings: "'FILL' 0" }}>shield</span>
          <span className="font-data-label text-data-label whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">Security</span>
        </Link>
        <Link href="#" className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/40 group-hover:translate-x-1 transition-transform">
          <span className="material-symbols-outlined shrink-0" style={{ fontVariationSettings: "'FILL' 0" }}>settings</span>
          <span className="font-data-label text-data-label whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">Settings</span>
        </Link>
      </div>
      <div className="mt-auto flex flex-col gap-sm px-xs w-64 pt-md border-t border-outline-variant/10">
        <button className="flex items-center justify-center gap-sm mx-sm mb-md py-sm rounded-full bg-surface-container-highest border border-outline-variant/30 text-primary-fixed text-caption hover:bg-surface-bright transition-colors opacity-0 group-hover:opacity-100 whitespace-nowrap">
          Upgrade Node
        </button>
        <Link href="#" className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/40 group-hover:translate-x-1 transition-transform">
          <span className="material-symbols-outlined shrink-0" style={{ fontVariationSettings: "'FILL' 0" }}>help</span>
          <span className="font-data-label text-data-label whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">Support</span>
        </Link>
        <Link href="#" className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/40 group-hover:translate-x-1 transition-transform">
          <span className="material-symbols-outlined shrink-0" style={{ fontVariationSettings: "'FILL' 0" }}>sensors</span>
          <span className="font-data-label text-data-label whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">API Status</span>
        </Link>
      </div>
    </aside>
  );
}
