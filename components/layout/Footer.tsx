import Link from 'next/link';

export function Footer() {
  return (
    <footer className="w-full py-xl px-gutter flex flex-col md:flex-row justify-between items-center max-w-container-max mx-auto mt-xxl border-t border-outline-variant/10 bg-surface-container-lowest relative z-10">
      <div className="font-h1 text-h1 text-primary mb-md md:mb-0">ScholarshipAI</div>
      <div className="flex flex-col md:flex-row items-center gap-lg">
        <div className="flex flex-wrap justify-center gap-md font-caption text-caption">
          <Link href="#" className="text-on-tertiary-fixed-variant hover:text-primary transition-colors underline-offset-4 hover:underline">Privacy Policy</Link>
          <Link href="#" className="text-on-tertiary-fixed-variant hover:text-primary transition-colors underline-offset-4 hover:underline">Terms of Service</Link>
          <Link href="#" className="text-on-tertiary-fixed-variant hover:text-primary transition-colors underline-offset-4 hover:underline">System Status</Link>
          <Link href="#" className="text-on-tertiary-fixed-variant hover:text-primary transition-colors underline-offset-4 hover:underline">Discord</Link>
          <Link href="#" className="text-on-tertiary-fixed-variant hover:text-primary transition-colors underline-offset-4 hover:underline">Contact</Link>
        </div>
        <div className="font-caption text-caption text-primary-fixed-dim mt-md md:mt-0 text-center">
          © 2024 AI Scholarship Infrastructure. Built for high-performance architects.
        </div>
      </div>
    </footer>
  );
}
