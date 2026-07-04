import { Tektur } from "next/font/google";

const logoFont = Tektur({
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

type LogoProps = {
  className?: string;
  size?: "sm" | "lg";
};

export default function Logo({ className = "", size = "lg" }: LogoProps) {
  const sizeClass =
    size === "sm" ? "text-lg md:text-xl" : "text-4xl md:text-5xl";

  return (
    <span
      className={`${logoFont.className} ${sizeClass} ${className} inline-flex items-baseline justify-center whitespace-nowrap font-bold leading-none tracking-normal`}
      aria-label="AiPcBuilder"
      style={{
        color: "#ffffff",
        textShadow:
          "0 0 14px rgba(0,255,136,0.24), 0 0 34px rgba(6,182,212,0.08)",
      }}
    >
      <span className="text-[#00ff88]">Ai</span>
      <span>Pc</span>
      <span className="text-[#00ff88]">Builder</span>
    </span>
  );
}
