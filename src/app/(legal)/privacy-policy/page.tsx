import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the AiPcBuilder privacy policy, including how usage information, analytics, cookies, and affiliate links may be handled.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function Page() {
  return (
    <>
      <h1 className="text-3xl md:text-4xl font-bold">Privacy Policy</h1>
      <p className="text-[#6c8698] text-xs mt-3">
        Last updated: April 29, 2026
      </p>

      <div className="mt-8 space-y-6 text-sm leading-7 text-[#9db2c1]">
        <section>
          <h2 className="text-white text-lg font-bold mb-2">
            Information We Collect
          </h2>
          <p>
            AiPcBuilder.tech may collect basic usage information, such as pages
            visited, quiz selections, device information, and approximate
            location derived from analytics tools. If you contact us directly,
            we may also collect the information you choose to provide.
          </p>
        </section>

        <section>
          <h2 className="text-white text-lg font-bold mb-2">
            How We Use Information
          </h2>
          <p>
            We use information to improve PC recommendations, understand how
            visitors use the site, fix issues, measure affiliate link
            performance, and improve our content and user experience.
          </p>
        </section>

        <section>
          <h2 className="text-white text-lg font-bold mb-2">
            Cookies and Analytics
          </h2>
          <p>
            We may use cookies or similar technologies for analytics,
            performance measurement, and affiliate tracking. You can control
            cookies through your browser settings.
          </p>
        </section>

        <section>
          <h2 className="text-white text-lg font-bold mb-2">Affiliate Links</h2>
          <p>
            Some links on AiPcBuilder.tech may be affiliate links. When you
            click these links, third-party retailers may collect information
            under their own privacy policies.
          </p>
        </section>

        <section>
          <h2 className="text-white text-lg font-bold mb-2">Contact</h2>
          <p>
            For privacy questions, contact us through the contact method listed
            on AiPcBuilder.tech.
          </p>
        </section>
      </div>
    </>
  );
}
