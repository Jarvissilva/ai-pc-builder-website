import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description:
    "Learn how AiPcBuilder may earn affiliate commissions from qualifying purchases and how product recommendations are handled.",
  alternates: {
    canonical: "/affiliate-disclosure",
  },
};

export default function Page() {
  return (
    <>
      <h1 className="text-3xl md:text-4xl font-bold">Affiliate Disclosure</h1>
      <p className="text-[#6c8698] text-xs mt-3">
        Last updated: April 29, 2026
      </p>

      <div className="mt-8 space-y-6 text-sm leading-7 text-[#9db2c1]">
        <section>
          <h2 className="text-white text-lg font-bold mb-2">
            How AiPcBuilder.tech Makes Money
          </h2>
          <p>
            AiPcBuilder.tech may earn a commission when you click a product link
            and make a purchase from a retailer. This does not add any extra
            cost to you.
          </p>
        </section>

        <section>
          <h2 className="text-white text-lg font-bold mb-2">
            Amazon Associate Disclosure
          </h2>
          <p>
            As an Amazon Associate, AiPcBuilder.tech earns from qualifying
            purchases.
          </p>
        </section>

        <section>
          <h2 className="text-white text-lg font-bold mb-2">
            Recommendation Independence
          </h2>
          <p>
            Our goal is to recommend PC parts based on compatibility, budget,
            use case, and value. Affiliate commissions may support the site, but
            they should not be the only reason a part is recommended.
          </p>
        </section>

        <section>
          <h2 className="text-white text-lg font-bold mb-2">
            Prices and Availability
          </h2>
          <p>
            Product prices and availability can change at any time. Always
            review the final price, shipping details, seller, and product
            information on the retailer site before purchasing.
          </p>
        </section>
      </div>
    </>
  );
}
