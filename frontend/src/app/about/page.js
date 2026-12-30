import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import {
  Leaf,
  Sprout,
  FlaskConical,
  Droplets,
  Heart,
  ShieldCheck,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import Image from "next/image";

const craftSteps = [
  {
    number: "01",
    title: "Ethical Harvest & Shade Drying",
    description:
      "We partner with growers in Kerala and Uttarakhand to harvest fresh Bhringraj, Amla, and Hibiscus at peak potency, then shade-dry them to preserve their natural plant oils.",
    icon: Sprout,
  },
  {
    number: "02",
    title: "Slow Copper-Vessel Infusion",
    description:
      "Following classical Taila Paka Vidhi, coarse herbal pastes are simmered gently with cold-pressed sesame and coconut oils over a low flame for 72 hours.",
    icon: FlaskConical,
  },
  {
    number: "03",
    title: "Unfiltered Small-Batch Bottling",
    description:
      "Each batch is carefully strained, lab-tested for purity, and poured into protective amber and frosted glass bottles for thoughtful everyday care.",
    icon: Droplets,
  },
];

const values = [
  {
    title: "Rooted in Ayurveda",
    description:
      "Inspired by traditional Ayurvedic knowledge and the time-honoured use of botanical ingredients.",
    icon: Leaf,
  },
  {
    title: "Thoughtfully Crafted",
    description:
      "Small-batch formulations made with patience, attention to detail and carefully selected herbs.",
    icon: Heart,
  },
  {
    title: "Mindful Formulations",
    description:
      "A conscious approach to hair care, with formulations made without sulfates and parabens.",
    icon: ShieldCheck,
  },
];

export default function About() {
  return (
    <>
      <Header />

      <main className="overflow-hidden">

        {/* Hero Section */}
        <section className="relative bg-[#eefce0] py-12 md:py-16 lg:py-20">
          <div className="container grid grid-cols-1 md:grid-cols-2 items-center gap-10">

            <div className="order-2 md:order-1">

              <span className="inline-flex items-center gap-2 rounded-full border border-[#D9D0B6] bg-[#FFFDF5] px-3 py-1.5 text-xs text-[#173D2C]">
                <Leaf size={13} />
                Our Story • Rooted in Ayurveda
              </span>

              <h1 className="mt-5 text-4xl lg:text-6xl leading-[1.12] text-[#173D2C]">
                Nature&apos;s Wisdom,
                Crafted with 
                <span className="italic"> Purpose.</span>
              </h1>

              <p className="mt-5 max-w-lg text-sm sm:text-base leading-relaxed text-[#55574E]">
                At BK Ayurveda, we believe hair care should return to
                whole, unrefined botanicals. Inspired by classical Ayurvedic
                traditions, we bring together carefully selected herbs and
                patient craftsmanship to create a more thoughtful hair care
                ritual.
              </p>

              <div className="flex flex-wrap gap-3 mt-7">
                <Button variant="primary" size="md">
                  Discover Our Products
                  <ArrowRight size={15} />
                </Button>
              </div>
            </div>

            <div className="order-1 md:order-2 relative w-full aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="https://res.cloudinary.com/drq2a0262/image/upload/v1798453240/about-us-hero_owh9jp.avif"
                alt="Ayurvedic herbs and traditional botanical preparation"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

          </div>
        </section>

        {/* Brand Philosophy */}
        <section className="bg-[#FAF8EF] py-14 sm:py-20">
          <div className="container">

            <div className="max-w-3xl mx-auto text-center">
              <span className="text-xs tracking-[0.2em] uppercase text-[#8A7830]">
                The BK Ayurveda Philosophy
              </span>

              <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl text-[#173D2C] leading-tight">
                A Return to the
                <br />
                Goodness of Nature
              </h2>

              <p className="mt-5 text-sm sm:text-base text-[#68685E] leading-relaxed">
                We believe that meaningful hair care begins with understanding
                nature. Rather than relying on complicated formulations, our
                approach celebrates the traditional use of herbs, carefully
                prepared oils and gentle botanical cleansers.
              </p>
            </div>

            {/* Brand Statistics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">

              {[
                ["18", "Whole Ayurvedic Herbs"],
                ["72 hrs", "Slow Herbal Infusion"],
                ["100%", "Sulfate & Paraben Free"],
                ["12,000+", "Rituals Shared"],
              ].map(([number, label]) => (
                <div
                  key={label}
                  className="bg-white border border-[#E5E0D2] rounded-xl p-5 text-center"
                >
                  <h3 className="text-3xl sm:text-4xl text-[#173D2C]">
                    {number}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#68685E]">
                    {label}
                  </p>
                </div>
              ))}

            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="bg-white py-16 sm:py-20">
          <div className="container grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            <div className="relative aspect-[5/4] rounded-2xl overflow-hidden bg-[#F8F5EC]">
              <Image
                src="https://res.cloudinary.com/drq2a0262/image/upload/v1798455511/herbal_cwijqp.jpg"
                alt="Natural Ayurvedic botanical ingredients"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#8A7830]">
                Why We Began
              </span>

              <h2 className="mt-3 text-3xl sm:text-4xl text-[#173D2C] leading-tight">
                More Than Hair Care,
                <br />
                A Return to Roots.
              </h2>

              <div className="space-y-4 mt-6 text-sm sm:text-base leading-relaxed text-[#55574E]">
                <p>
                  We started with a simple belief: hair care should respect
                  the ingredients it is made from and the traditions that
                  inspired it.
                </p>

                <p>
                  Ayurveda has long celebrated the use of herbs such as
                  Bhringraj, Amla, Neem and Hibiscus in personal care.
                  These botanicals became the inspiration behind our
                  Kesh Badhri formulations.
                </p>

                <p>
                  Our focus is on bringing together traditional preparation
                  methods and a thoughtful modern approach, creating
                  products that make everyday hair care feel like a
                  meaningful ritual.
                </p>
              </div>

              <div className="mt-7 border-l-2 border-[#D4AF37] pl-4">
                <p className="text-lg italic text-[#173D2C]">
                  &quot;Rooted in tradition. Made with patience. Inspired by nature.&quot;
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* Our Craft */}
        <section className="bg-[#F5F2E9] py-16 sm:py-20">
          <div className="container">

            <div className="max-w-2xl mx-auto text-center mb-12">
              <span className="text-xs uppercase tracking-[0.2em] text-[#8A7830]">
                The Art of Preparation
              </span>

              <h2 className="mt-3 text-3xl sm:text-4xl text-[#173D2C]">
                From Heritage Farms to Your Vanity
              </h2>

              <p className="mt-3 text-sm text-[#68685E] leading-relaxed">
                Every Kesh Badhri bottle follows a three-stage
                apothecary discipline, inspired by traditional
                Ayurvedic preparation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

              {craftSteps.map((step) => {
                const Icon = step.icon;

                return (
                  <div
                    key={step.number}
                    className="bg-white border border-[#D9D0B6] rounded-xl p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <span className="w-11 h-11 rounded-full bg-[#173D2C] text-white flex items-center justify-center">
                        <Icon size={19} />
                      </span>

                      <span className="text-3xl text-[#D9D0B6] font-serif">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl text-[#173D2C] leading-snug">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm text-[#68685E] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                );
              })}

            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="bg-white py-16 sm:py-20">
          <div className="container">

            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs uppercase tracking-[0.2em] text-[#8A7830]">
                What We Stand For
              </span>

              <h2 className="mt-3 text-3xl sm:text-4xl text-[#173D2C]">
                Our Promise to You
              </h2>

              <p className="mt-3 text-sm text-[#68685E]">
                Every detail reflects our commitment to thoughtful
                ingredients, traditional inspiration and mindful care.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

              {values.map((value) => {
                const Icon = value.icon;

                return (
                  <div
                    key={value.title}
                    className="text-center p-7 border border-[#E5E0D2] rounded-xl transition-all duration-300 hover:shadow-md"
                  >
                    <div className="mx-auto w-14 h-14 rounded-full bg-[#173D2C] text-white border-2 border-[#D4AF37] flex items-center justify-center">
                      <Icon size={23} />
                    </div>

                    <h3 className="mt-5 text-xl text-[#173D2C]">
                      {value.title}
                    </h3>

                    <p className="mt-3 text-sm text-[#68685E] leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                );
              })}

            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="bg-[#FAF8EF] py-12 sm:py-16">
          <div className="container">

            <div className="bg-[#eefce0] border border-[#E5C8BC] rounded-2xl px-6 py-10 sm:px-10 sm:py-12 text-center">

              <div className="mx-auto w-12 h-12 rounded-full bg-[#173D2C] text-white flex items-center justify-center">
                <Sparkles size={22} />
              </div>

              <h2 className="mt-5 text-3xl sm:text-4xl text-[#173D2C]">
                Begin Your Kesh Badhri Ritual
              </h2>

              <p className="mt-3 max-w-xl mx-auto text-sm text-[#68685E] leading-relaxed">
                Discover thoughtfully crafted Ayurvedic hair care,
                inspired by nature and traditional botanical wisdom.
              </p>

              <div className="mt-6">
                <Button variant="primary" size="md">
                  Explore Our Products
                  <ArrowRight size={15} />
                </Button>
              </div>

            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
