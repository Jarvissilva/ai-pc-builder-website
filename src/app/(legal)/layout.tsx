import Link from "next/link";

import Footer from "@/components/Footer";
import Logo from "@/components/Logo";

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <main className="min-h-screen bg-[#080c10] text-white">
      <div className="mx-auto max-w-3xl px-4 py-12 md:py-16">
        <div className="flex justify-center">
          <Link href="/" aria-label="AiPcBuilder home">
            <Logo size="lg" />
          </Link>
        </div>

        <div className="mt-10 border border-[#1a2332] rounded-2xl p-6 md:p-8 bg-[#0d1420]">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[#00ff88] text-xs tracking-widest uppercase mb-3 hover:text-white transition-colors"
          >
            <svg
              aria-hidden="true"
              className="h-3.5 w-3.5"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                d="M19 12H5m0 0 6-6m-6 6 6 6"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
            Back to builder
          </Link>
          {children}
        </div>

        <Footer />
      </div>
    </main>
  );
}
