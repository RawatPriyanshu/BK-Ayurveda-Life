"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Image from "next/image";
import {
  Leaf,
  Mail,
  MapPin,
  Send,
  MessageCircle,
  ChevronDown,
} from "lucide-react";

const faqs = [
  {
    question: "What makes your hair care products special?",
    answer:
      "Our hair care range draws inspiration from traditional Ayurvedic ingredients and botanical formulations. Each product is thoughtfully created with ingredients selected for a mindful hair care routine.",
  },
  {
    question: "What ingredients are used in your products?",
    answer:
      "Our formulations feature botanical ingredients such as Bhringraj, Amla, Hibiscus, Neem and other traditional Ayurvedic herbs. Please check each product page and its packaging for the complete ingredient list.",
  },
  {
    question: "Can I use the shampoo after applying hair oil?",
    answer:
      "Yes. Our herbal shampoo is designed to be used as a post-oil wash. It features Hibiscus, Shikakai and Neem extracts and is formulated without sulfates and parabens.",
  },
  {
    question: "How often should I use the hair oil?",
    answer:
      "Usage frequency can depend on your hair type, scalp condition and personal routine. We recommend following the usage instructions provided on the product packaging.",
  },
  {
    question: "Are your products suitable for every hair type?",
    answer:
      "Hair and scalp needs differ from person to person. We recommend checking the ingredients and product information before use, especially if you have a known sensitivity to any ingredient.",
  },
  {
    question: "How can I get help with my order?",
    answer:
      "For questions about your order, shipping, products or anything else, reach out to us at support@bkayurvedalife.com. Our team will be happy to assist you.",
  },
];

export default function ContactPage() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <>
      <Header />

      <main className="bg-[#FAF8EF]">
        {/* ================= HERO SECTION ================= */}
        <section className="bg-[#eefce0] py-14 md:py-20">
          <div className="container text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D9D0B6] bg-white/70 px-4 py-2 text-xs text-[#173D2C]">
              <Leaf size={14} />
              We're Here to Help
            </span>

            <h1 className="mt-5 text-4xl sm:text-5xl md:text-6xl text-[#173D2C]">
              Let's Start a<span className="italic"> Conversation.</span>
            </h1>

            <p className="max-w-xl mx-auto mt-5 text-sm sm:text-base leading-relaxed text-[#68685E]">
              Have a question about our products, ingredients or your hair care
              ritual? We'd love to hear from you. Reach out and let us help you.
            </p>
          </div>
        </section>

        {/* ================= CONTACT SECTION ================= */}
        <section className="py-14 md:py-20 bg-white">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
              {/* LEFT SIDE */}
              <div className="flex flex-col">
                {/* Contact Image */}
                <div className="relative h-[280px] sm:h-[350px] lg:h-[390px] rounded-2xl overflow-hidden">
                  <Image
                    src="https://res.cloudinary.com/drq2a0262/image/upload/v1798473645/contact-image_zaptnk.jpg"
                    alt="BK Ayurvedic botanical ingredients"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>

                {/* Contact Introduction */}
                <div className="mt-8">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#9A843A]">
                    Get in Touch
                  </span>

                  <h2 className="mt-3 text-3xl sm:text-4xl text-[#173D2C]">
                    We'd Love to
                    <br />
                    Hear From You.
                  </h2>

                  <p className="mt-4 text-sm leading-relaxed text-[#68685E] max-w-lg">
                    Whether you're looking for product guidance, need help with
                    an order or simply want to know more about our Ayurvedic
                    formulations, our team is here to assist.
                  </p>
                </div>

                {/* CONTACT DETAILS */}
                <div className="mt-8 space-y-5">
                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 shrink-0 rounded-full bg-[#173D2C] text-white flex items-center justify-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="2" y="2" width="20" height="20" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle
                          cx="18"
                          cy="6"
                          r="1"
                          fill="currentColor"
                          stroke="none"
                        />
                      </svg>
                    </div>

                    <div>
                      <h3 className="text-base text-[#173D2C]">Message us</h3>

                      <a
                        href="https://www.instagram.com/bk_ayurveda_life_hair_oil/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-[#e1ae38] hover:text-white transition-colors"
                      >
                        @bk_ayurveda_life_hair_oil
                      </a>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 shrink-0 rounded-full bg-[#173D2C] text-white flex items-center justify-center">
                      <MapPin size={18} />
                    </div>

                    <div>
                      <h3 className="text-base text-[#173D2C]">Our Location</h3>

                      <p className="text-sm text-[#68685E] mt-1">
                        [Your Business Address], India
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT SIDE - CONTACT FORM */}
              <div
                id="contact-form"
                className="bg-white border border-[#E5E0D2] rounded-2xl p-6 sm:p-8 lg:p-10 shadow-sm"
              >
                <span className="text-xs uppercase tracking-[0.2em] text-[#9A843A]">
                  Send Us a Message
                </span>

                <h2 className="mt-3 text-3xl text-[#173D2C]">
                  How Can We Help?
                </h2>

                <p className="mt-3 text-sm text-[#68685E] leading-relaxed">
                  Fill out the form below and tell us what's on your mind.
                </p>

                <form
                  action="/api/contact"
                  method="POST"
                  className="mt-8 space-y-5"
                >
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-[#173D2C] mb-2"
                    >
                      Your Name *
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Enter your full name"
                      required
                      className="w-full border border-[#E5E0D2] rounded-lg px-4 py-3 text-sm text-[#173D2C] outline-none transition-all focus:border-[#173D2C] focus:ring-1 focus:ring-[#173D2C] placeholder:text-[#AAA69B]"
                    />
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-[#173D2C] mb-2"
                      >
                        Email Address *
                      </label>

                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        required
                        className="w-full border border-[#E5E0D2] rounded-lg px-4 py-3 text-sm outline-none focus:border-[#173D2C] focus:ring-1 focus:ring-[#173D2C] placeholder:text-[#AAA69B]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-[#173D2C] mb-2"
                      >
                        Phone Number
                      </label>

                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full border border-[#E5E0D2] rounded-lg px-4 py-3 text-sm outline-none focus:border-[#173D2C] focus:ring-1 focus:ring-[#173D2C] placeholder:text-[#AAA69B]"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-medium text-[#173D2C] mb-2"
                    >
                      Subject *
                    </label>

                    <select
                      id="subject"
                      name="subject"
                      required
                      defaultValue=""
                      className="w-full border border-[#E5E0D2] rounded-lg px-4 py-3 text-sm text-[#68685E] outline-none focus:border-[#173D2C] focus:ring-1 focus:ring-[#173D2C] bg-white"
                    >
                      <option value="" disabled>
                        Select a subject
                      </option>

                      <option value="Product Enquiry">Product Enquiry</option>

                      <option value="Order Related">Order Related</option>

                      <option value="Shipping and Delivery">
                        Shipping & Delivery
                      </option>

                      <option value="Product Ingredients">
                        Product Ingredients
                      </option>

                      <option value="Other">Other</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-[#173D2C] mb-2"
                    >
                      Your Message *
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      placeholder="Tell us how we can help you..."
                      required
                      className="w-full resize-none border border-[#E5E0D2] rounded-lg px-4 py-3 text-sm outline-none focus:border-[#173D2C] focus:ring-1 focus:ring-[#173D2C] placeholder:text-[#AAA69B]"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-[#173D2C] text-white rounded-lg py-3.5 text-sm font-medium transition-all duration-300 hover:bg-[#24543D]"
                  >
                    Send Message
                    <Send size={16} />
                  </button>

                  <p className="text-xs text-center text-[#969286]">
                    We appreciate you reaching out to BK Ayurveda.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FREQUENTLY ASKED QUESTIONS ================= */}
        <section className="bg-[#FAF8EF] py-16 sm:py-20 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16">
              {/* FAQ LEFT SIDE */}
              <div className="flex flex-col items-start">
                <span className="text-xs uppercase tracking-[0.2em] text-[#9A843A]">
                  Got Questions?
                </span>

                <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-serif text-[#173D2C] leading-tight">
                  Frequently Asked Questions
                </h2>

                <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#68685E] max-w-md">
                  Everything you need to know about our products, ingredients
                  and hair care rituals. Can't find your answer? We're always
                  happy to help.
                </p>
              </div>

              {/* FAQ RIGHT SIDE - ACCORDION */}
              <div className="space-y-3">
                {faqs.map((faq, index) => {
                  const isOpen = openIndex === index;

                  return (
                    <div
                      key={index}
                      className={`bg-white cursor-pointer border rounded-xl transition-all duration-300 ${
                        isOpen
                          ? "border-[#173D2C]/40 shadow-sm"
                          : "border-[#E5E0D2] hover:border-[#C8BFA5]"
                      }`}
                    >
                      {/* Question Button */}
                      <button
                        type="button"
                        onClick={() => toggleFAQ(index)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${index}`}
                        className="w-full cursor-pointer flex items-center justify-between gap-4 text-left p-5 sm:p-6"
                      >
                        <span className="text-sm sm:text-base font-medium text-[#173D2C] leading-relaxed">
                          {faq.question}
                        </span>

                        <span
                          className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center transition-colors duration-300 ${
                            isOpen
                              ? "bg-[#173D2C] text-white"
                              : "bg-[#F5F3E9] text-[#173D2C]"
                          }`}
                        >
                          <ChevronDown
                            size={17}
                            className={`transition-transform duration-300 ease-in-out ${
                              isOpen ? "rotate-180" : "rotate-0"
                            }`}
                          />
                        </span>
                      </button>

                      {/* Smooth Animated Answer */}
                      <div
                        id={`faq-answer-${index}`}
                        aria-hidden={!isOpen}
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none ${
                          isOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                            <div className="border-t border-[#EAE8DF] pt-4">
                              <p className="text-sm leading-relaxed text-[#68685E]">
                                {faq.answer}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ================= BOTTOM CTA ================= */}
        <section className="pb-14 md:pb-20 bg-white">
          <div className="container">
            <div className="bg-[#eefce0] border border-[#E5C8BC] rounded-2xl px-6 py-10 sm:p-12 text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#173D2C] text-white flex items-center justify-center">
                <MessageCircle size={22} />
              </div>

              <h2 className="mt-5 text-2xl sm:text-3xl text-[#173D2C]">
                Your Hair Care Journey Matters.
              </h2>

              <p className="mt-3 text-sm text-[#68685E] max-w-xl mx-auto leading-relaxed">
                Thank you for being a part of our journey. We look forward to
                helping you discover a more thoughtful approach to hair care.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
