import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ShieldCheck, Mail, Lock, UserRound } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | VanaVeda Ayurveda",
  description:
    "Learn how VanaVeda Ayurveda collects, uses and protects your personal information.",
};

export default function PrivacyPolicy() {
  return (
    <>
      <Header />

      <main className="bg-[#FAF8EF] min-h-screen">

        {/* Hero */}
        <section className="bg-[#eefce0] py-14 md:py-20">
          <div className="container text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D9D0B6] bg-white/70 px-4 py-2 text-xs text-[#173D2C]">
              <ShieldCheck size={15} />
              Your Privacy Matters
            </span>

            <h1 className="mt-5 text-4xl sm:text-5xl md:text-6xl  text-[#173D2C]">
              Privacy Policy
            </h1>

            <p className="max-w-xl mx-auto mt-5 text-sm sm:text-base leading-relaxed text-[#68685E]">
              Your trust matters to us. Here's how we handle your
              personal information when you visit or shop with us.
            </p>

            <p className="mt-4 text-xs text-[#8A846F]">
              Last updated: 29 December 2026
            </p>
          </div>
        </section>

        {/* Policy Content */}
        <section className="py-12 md:py-16">
          <div className="container max-w-4xl">

            <div className="bg-white border border-[#E5E0D2] rounded-2xl p-6 sm:p-8 lg:p-10 shadow-sm space-y-9">

              {/* Introduction */}
              <div>
                <p className="text-sm sm:text-base leading-relaxed text-[#68685E]">
                  BK Ayurveda Life respects
                  your privacy. This Privacy Policy explains what
                  information we may collect, how we use it and how
                  we handle it when you use our website or purchase
                  our products.
                </p>
              </div>

              {/* Information Collection */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <h2 className="text-xl sm:text-2xl  text-[#173D2C]">
                    1. Information We Collect
                  </h2>
                </div>

                <p className="text-sm leading-relaxed text-[#68685E] mb-3">
                  We may collect the following information when you
                  interact with our website:
                </p>

                <ul className="list-disc pl-5 space-y-2 text-sm leading-relaxed text-[#68685E]">
                  <li>Your name, email address and phone number.</li>
                  <li>Billing and delivery address.</li>
                  <li>Order details and transaction references.</li>
                  <li>Messages or enquiries you send to us.</li>
                  <li>Basic technical information such as browser and device details.</li>
                </ul>
              </div>

              {/* Use of Information */}
              <div>
                <h2 className="text-xl sm:text-2xl  text-[#173D2C] mb-3">
                  2. How We Use Your Information
                </h2>

                <p className="text-sm leading-relaxed text-[#68685E] mb-3">
                  We use your information to:
                </p>

                <ul className="list-disc pl-5 space-y-2 text-sm leading-relaxed text-[#68685E]">
                  <li>Process and deliver your orders.</li>
                  <li>Manage your account and respond to enquiries.</li>
                  <li>Provide order updates and customer support.</li>
                  <li>Maintain and improve our website.</li>
                  <li>Meet applicable legal and regulatory requirements.</li>
                </ul>

                <p className="text-sm leading-relaxed text-[#68685E] mt-3">
                  We will send promotional communications only where
                  permitted and, where required, with your consent.
                </p>
              </div>

              {/* Sharing */}
              <div>
                <h2 className="text-xl sm:text-2xl  text-[#173D2C] mb-3">
                  3. Sharing of Information
                </h2>

                <p className="text-sm leading-relaxed text-[#68685E]">
                  We may share relevant information with trusted
                  service providers who help us process payments,
                  deliver orders, host our website or provide
                  technical support. We may also disclose information
                  when required by law. We do not sell your personal
                  information as a business practice.
                </p>
              </div>

              {/* Security */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <h2 className="text-xl sm:text-2xl  text-[#173D2C]">
                    4. Data Security and Retention
                  </h2>
                </div>

                <p className="text-sm leading-relaxed text-[#68685E]">
                  We take reasonable measures to protect your personal
                  information from unauthorised access, loss or misuse.
                  We retain information only for as long as necessary
                  for the purposes described in this policy or as
                  required by applicable law.
                </p>
              </div>

              {/* Cookies */}
              <div>
                <h2 className="text-xl sm:text-2xl  text-[#173D2C] mb-3">
                  5. Cookies
                </h2>

                <p className="text-sm leading-relaxed text-[#68685E]">
                  Our website may use cookies and similar technologies
                  to support essential website functions, remember
                  preferences and understand website usage. You can
                  manage cookies through your browser settings.
                </p>
              </div>

              {/* User Rights */}
              <div>
                <h2 className="text-xl sm:text-2xl  text-[#173D2C] mb-3">
                  6. Your Privacy Choices
                </h2>

                <p className="text-sm leading-relaxed text-[#68685E]">
                  You can contact us to request correction or deletion
                  of your personal information, withdraw consent where
                  applicable, or raise a privacy concern. Certain
                  information may need to be retained where required
                  by law.
                </p>
              </div>

              {/* Contact */}
              <div className="bg-[#FAF8EF] border border-[#E5E0D2] rounded-xl p-5 sm:p-6">
                <h2 className="text-xl text-[#173D2C] mb-3">
                  7. Contact Us
                </h2>

                <p className="text-sm leading-relaxed text-[#68685E]">
                  For questions or requests regarding this Privacy
                  Policy, please contact us:
                </p>

                <a
                  href="mailto:support@bkayurvedalife.com"
                  className="inline-flex items-center gap-2 mt-4 text-sm font-medium text-[#173D2C] hover:text-[#9A843A] transition-colors"
                >
                  <Mail size={17} />
                  support@bkayurvedalife.com
                </a>

                <p className="mt-3 text-sm text-[#68685E]">
                  Business address: [Your Business Address], India
                </p>
              </div>

            </div>

          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
