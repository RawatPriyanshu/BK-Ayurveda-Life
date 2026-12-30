import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { FileText, ShoppingBag, CreditCard, Mail } from "lucide-react";

export const metadata = {
  title: "Terms of Service | BK Ayurveda",
  description:
    "Read the terms and conditions for using the BK Ayurveda website and purchasing our products.",
};

export default function TermsOfService() {
  return (
    <>
      <Header />

      <main className="bg-[#FAF8EF] min-h-screen">

        {/* Hero */}
        <section className="bg-[#eefce0] py-14 md:py-20">
          <div className="container text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D9D0B6] bg-white/70 px-4 py-2 text-xs text-[#173D2C]">
              <FileText size={15} />
              Terms & Conditions
            </span>

            <h1 className="mt-5 text-4xl sm:text-5xl md:text-6xl  text-[#173D2C]">
              Terms of Service
            </h1>

            <p className="max-w-xl mx-auto mt-5 text-sm sm:text-base leading-relaxed text-[#68685E]">
              Please read these terms before using our website or
              purchasing products from BK Ayurveda.
            </p>

            <p className="mt-4 text-xs text-[#8A846F]">
              Last updated: 29 December 2026
            </p>
          </div>
        </section>

        {/* Terms Content */}
        <section className="py-12 md:py-16">
          <div className="container max-w-4xl">

            <div className="bg-white border border-[#E5E0D2] rounded-2xl p-6 sm:p-8 lg:p-10 shadow-sm space-y-9">

              {/* Introduction */}
              <div>
                <p className="text-sm sm:text-base leading-relaxed text-[#68685E]">
                  Welcome to BK Ayurveda. By visiting our website
                  or purchasing our products, you agree to these Terms
                  of Service. Please do not use our website if you do
                  not agree with these terms.
                </p>
              </div>

              {/* Website Usage */}
              <div>
                <h2 className="text-xl sm:text-2xl  text-[#173D2C] mb-3">
                  1. Use of Our Website
                </h2>

                <p className="text-sm leading-relaxed text-[#68685E]">
                  You agree to use our website for lawful purposes only.
                  You must provide accurate information when creating
                  an account, placing an order or contacting us. You
                  are responsible for keeping your account credentials
                  confidential.
                </p>
              </div>

              {/* Products */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <h2 className="text-xl sm:text-2xl  text-[#173D2C]">
                    2. Products and Information
                  </h2>
                </div>

                <p className="text-sm leading-relaxed text-[#68685E]">
                  We make reasonable efforts to display accurate product
                  descriptions, ingredients, images and prices. Actual
                  packaging and appearance may vary slightly from
                  website photographs. Product information and usage
                  instructions should be checked before use.
                </p>

                <p className="text-sm leading-relaxed text-[#68685E] mt-3">
                  Individual results may vary. Our hair care products
                  are not intended to replace professional medical
                  advice or treatment.
                </p>
              </div>

              {/* Orders */}
              <div>
                <h2 className="text-xl sm:text-2xl  text-[#173D2C] mb-3">
                  3. Orders and Availability
                </h2>

                <p className="text-sm leading-relaxed text-[#68685E]">
                  All orders are subject to product availability and
                  order confirmation. We reserve the right to contact
                  you if there is an issue with an order, product
                  availability or pricing error. Any cancellation
                  or refund will be handled in accordance with
                  applicable law and our published policies.
                </p>
              </div>

              {/* Payments */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <h2 className="text-xl sm:text-2xl  text-[#173D2C]">
                    4. Pricing and Payments
                  </h2>
                </div>

                <p className="text-sm leading-relaxed text-[#68685E]">
                  Product prices are displayed in Indian Rupees (INR).
                  Applicable taxes, delivery charges and other costs,
                  where relevant, will be shown during checkout.
                  Payments may be processed through authorised
                  third-party payment providers.
                </p>
              </div>

              {/* Shipping */}
              <div>
                <h2 className="text-xl sm:text-2xl  text-[#173D2C] mb-3">
                  5. Shipping, Returns and Refunds
                </h2>

                <p className="text-sm leading-relaxed text-[#68685E]">
                  Shipping, delivery, cancellation, return and refund
                  requests are handled according to our applicable
                  policies displayed on the website. Nothing in these
                  terms is intended to take away any consumer rights
                  available under applicable law.
                </p>
              </div>

              {/* Intellectual Property */}
              <div>
                <h2 className="text-xl sm:text-2xl  text-[#173D2C] mb-3">
                  6. Intellectual Property
                </h2>

                <p className="text-sm leading-relaxed text-[#68685E]">
                  Website content, including our brand name, logo,
                  photographs, graphics, text and design, belongs to
                  BK Ayurveda or its respective owners. It may
                  not be copied, reproduced or used commercially
                  without prior permission.
                </p>
              </div>

              {/* Changes */}
              <div>
                <h2 className="text-xl sm:text-2xl  text-[#173D2C] mb-3">
                  7. Changes to These Terms
                </h2>

                <p className="text-sm leading-relaxed text-[#68685E]">
                  We may update these terms when necessary. Updated
                  versions will be published on this page with a
                  revised date. Your continued use of the website
                  after an update is subject to applicable law.
                </p>
              </div>

              {/* Contact */}
              <div className="bg-[#FAF8EF] border border-[#E5E0D2] rounded-xl p-5 sm:p-6">
                <h2 className="text-xl text-[#173D2C] mb-3">
                  8. Contact and Grievances
                </h2>

                <p className="text-sm leading-relaxed text-[#68685E]">
                  For questions about these terms, orders or complaints,
                  please contact us:
                </p>

                <a
                  href="mailto:support@bkayurvedalife.com"
                  className="inline-flex items-center gap-2 mt-4 text-sm font-medium text-[#173D2C] hover:text-[#9A843A] transition-colors"
                >
                  <Mail size={17} />
                  support@bkayurvedalife.com
                </a>

                <div className="mt-4 space-y-2 text-sm text-[#68685E]">
                  <p>
                    <strong className="text-[#173D2C]">Business:</strong>{" "}
                    BK Ayurveda
                  </p>
                  <p>
                    <strong className="text-[#173D2C]">Address:</strong>{" "}
                    [Your Business Address], India
                  </p>
                  <p>
                    <strong className="text-[#173D2C]">Grievance Officer:</strong>{" "}
                    [Name and Designation]
                  </p>
                  <p>
                    <strong className="text-[#173D2C]">Grievance Contact:</strong>{" "}
                    [Official Phone Number and Email]
                  </p>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[#8A846F]">
                  Consumer complaints will be acknowledged within
                  48 hours and addressed within one month of receipt,
                  in accordance with applicable e-commerce requirements.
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
