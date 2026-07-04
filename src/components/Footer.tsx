import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 pt-6 border-t border-[#0d1420]">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
        <Link
          href="/"
          className="text-[#4e6677] text-xs hover:text-[#00ff88] transition-colors"
        >
          AiPcBuilder.tech
        </Link>
        <nav aria-label="Footer links" className="flex items-center gap-4">
          <Link
            href="/privacy-policy"
            className="text-[#4e6677] text-xs hover:text-[#00ff88] transition-colors"
          >
            Privacy Policy
          </Link>
          <Link
            href="/affiliate-disclosure"
            className="text-[#4e6677] text-xs hover:text-[#00ff88] transition-colors"
          >
            Affiliate Disclosure
          </Link>
        </nav>
      </div>
      <p className="mt-4 text-center text-[#4e6677] text-xs">
        Built with{" "}
        <Link
          href="https://wizyz.com"
          target="_blank"
          className="underline hover:no-underline text-blue-500"
          rel="noopener noreferrer"
        >
          Wizyz
        </Link>
      </p>
    </footer>
  );
}
