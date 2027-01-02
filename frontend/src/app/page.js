import Link from "next/link";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import ReviewsSection from "@/components/section/ReviewSection";
import Button from "@/components/ui/Button";
import {
  FlaskConical,
  Leaf,
  Star,
  CheckCircle2,
  ShoppingBag,
  Sparkles,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";

const products = [
  {
    id: 1,
    badge: "Bestseller • 200 ml",
    name: "Kesh Badhri Hair Oil",
    subtitle: "Cold-Infused Botanical Scalp Elixir",
    price: 1199,
    rating: "4.9",
    reviews: 128,
    image:
      "https://res.cloudinary.com/drq2a0262/image/upload/v1798197804/hair-oil_q9b2s6.png",
    features: [
      "Infused with 18 whole Ayurvedic herbs including Bhringraj & Amla",
      "Nourishes scalp follicles, reduces hair fall & strengthens roots",
      "100% mineral-oil free, silicone free & cold-pressed sesame base",
    ],
  },
  {
    id: 2,
    badge: "Sulfate-Free • 200 ml",
    name: "Kesh Badhri Shampoo",
    subtitle: "Gentle Hibiscus & Reetha Cleanser",
    price: 1399,
    rating: "4.8",
    reviews: 94,
    image:
      "https://res.cloudinary.com/drq2a0262/image/upload/v1798197806/shampoo_auv9sp.png",
    features: [
      "Cleanses scalp buildup gently without stripping natural oils",
      "Enriched with Red Hibiscus, Shikakai & Neem leaf extracts",
      "Zero sulfates, zero parabens & safe for daily or post-oil wash",
    ],
  },
];

const additionalProduct = {
  id: 3,
  badge: "Ritual Add-On • Wide-Tooth",
  name: "Handcrafted Neem Wood Comb",
  price: 199,
  rating: "4.9",
  reviews: 76,
  image:
    "https://res.cloudinary.com/drq2a0262/image/upload/v1798448081/WhatsApp_Image_2026-12-23_at_9.42.50_AM_xdrrba.jpg",
  description:
    "Static-free detangling that distributes scalp oil evenly and stimulates follicles without breakage.",
};

const herbs = [
  {
    botanical: "ECLIPTA PROSTRATA",
    name: "Bhringraj",
    description:
      "A cherished Ayurvedic botanical traditionally used in hair care preparations and herbal scalp oils.",
  },
  {
    botanical: "PHYLLANTHUS EMBLICA",
    name: "Amala",
    description:
      "Known in Ayurveda as Amalaki, this traditional botanical is valued in natural hair care rituals.",
  },
  {
    botanical: "BACOPA MONNIERI",
    name: "Brahmi",
    description:
      "A traditional Ayurvedic herb used in botanical preparations and mindful hair care rituals.",
  },
  {
    botanical: "NARDOSTACHYS JATAMANSI",
    name: "Jatamansi",
    description:
      "A traditional Himalayan herb valued for its use in classical Ayurvedic preparations.",
  },
  {
    botanical: "TRIGONELLA FOENUM-GRAECUM",
    name: "Methi",
    description:
      "Fenugreek seeds have a long history in traditional Indian hair care preparations.",
  },
  {
    botanical: "GLYCYRRHIZA GLABRA",
    name: "Mulethi",
    description:
      "Licorice root is a recognised Ayurvedic botanical used in traditional personal care formulations.",
  },
];
export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="banner-section relative">
          <div className="banner-background -z-10">
            <Image
              src="https://res.cloudinary.com/drq2a0262/image/upload/w_1440,c_scale,q_auto,f_auto/v1798448092/Gemini_Generated_Image_eb1fd468a478ce76_exjjxo.png"
              alt="Banner Background"
              fill
              className="object-cover w-full h-auto"
            />
          </div>

          <div className="container flex flex-col md:flex-row items-center justify-between gap-6 py-8 relative z-10">
            {/* Hero Content */}
            <div className="banner-content flex-1">
              {/* Gold Decorative SVG */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 1000 80"
                width="100%"
                height="80"
              >
                <defs>
                  <linearGradient
                    id="goldGradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#C59B27" />
                    <stop offset="25%" stopColor="#E6C25A" />
                    <stop offset="50%" stopColor="#D4AF37" />
                    <stop offset="75%" stopColor="#F1D57A" />
                    <stop offset="100%" stopColor="#B88E1E" />
                  </linearGradient>

                  <linearGradient
                    id="goldStar"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#F3DC8A" />
                    <stop offset="50%" stopColor="#D4AF37" />
                    <stop offset="100%" stopColor="#A8821A" />
                  </linearGradient>
                </defs>

                <path
                  fill="url(#goldStar)"
                  d="
            M 500 10
            C 502 28, 505 36, 518 40
            C 505 44, 502 52, 500 70
            C 498 52, 495 44, 482 40
            C 495 36, 498 28, 500 10 Z
          "
                />

                <g
                  id="divider-half"
                  fill="none"
                  stroke="url(#goldGradient)"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path
                    fill="url(#goldGradient)"
                    stroke="none"
                    d="
              M 40 40
              L 360 39
              L 360 41
              Z
            "
                  />

                  <path
                    fill="url(#goldGradient)"
                    stroke="none"
                    d="M 32 40 L 37 37.5 L 42 40 L 37 42.5 Z"
                  />

                  <circle
                    cx="24"
                    cy="40"
                    r="1.5"
                    fill="url(#goldGradient)"
                    stroke="none"
                  />

                  <path
                    strokeWidth="2"
                    d="
              M 340 40
              C 390 40, 412 22, 435 22
              C 452 22, 464 28, 474 28
            "
                  />

                  <path
                    strokeWidth="2"
                    d="
              M 340 40
              C 385 40, 405 56, 428 56
              C 448 56, 468 48, 472 34
              C 475 23, 463 18, 456 26
            "
                  />

                  <path
                    strokeWidth="1.5"
                    d="
              M 365 40
              C 400 40, 418 28, 442 35
              C 458 40, 472 55, 458 62
              C 450 66, 444 60, 448 54
            "
                  />
                </g>

                <use
                  href="#divider-half"
                  transform="translate(1000, 0) scale(-1, 1)"
                />
              </svg>

              {/* Heading */}
              <h1 className="text-4xl lg:text-6xl leading-[1.12] text-[#173D2C]">
                Natural Ayurvedic Care for{" "}
                <span className="italic">Stronger, Healthier Hair.</span>
              </h1>

              {/* Description */}
              <p className="text-sm sm:text-base mt-2 leading-relaxed max-w-lg text-[#55574E]">
                Rediscover the goodness of nature with thoughtfully crafted
                Ayurvedic hair care. Enriched with traditional botanical herbs
                to nourish your scalp and make everyday hair care a meaningful
                ritual.
              </p>

              {/* CTA */}
              <div className="flex flex-wrap items-center gap-4 mt-4">
                {/* Primary Button */}
                <Link
                  href="#products"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#173D2C] border border-[#173D2C] px-6 py-3.5 text-sm font-medium text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#24543D] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#173D2C] focus-visible:ring-offset-2"
                >
                  Shop Now
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-colors duration-300 group-hover:bg-white/25">
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>

                {/* Secondary Button */}
                <Link
                  href="/about"
                  className="group inline-flex items-center justify-center gap-3 rounded-full border border-[#173D2C]/30 bg-[#FFFDF5]/80 px-6 py-3.5 text-sm font-medium text-[#173D2C] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#173D2C] hover:bg-white hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#173D2C] focus-visible:ring-offset-2"
                >
                  Discover Our Story
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E8EEDC] transition-all duration-300 group-hover:bg-[#173D2C] group-hover:text-white">
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
              </div>
            </div>

            {/* Product Image */}
            <div className="banner-image flex-1">
              <Image
                src="https://res.cloudinary.com/drq2a0262/image/upload/v1798449394/products_npk8pz.png"
                alt="VanaVeda Ayurvedic Hair Oil and Herbal Shampoo"
                width={550}
                height={550}
                priority
              />
            </div>
          </div>
        </section>

        {/* Hero section */}

        {/* Why Choose Us Section */}
        <section className="bg-white py-16 sm:py-20 lg:py-24">
          <div className="container">
            {/* Section Heading */}
            <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-12">
              <span className="text-xs uppercase tracking-[0.2em] text-[#8A7830]">
                The VanaVeda Difference
              </span>

              <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl leading-tight text-[#173D2C]">
                Hair Care, Thoughtfully
                <br className="hidden sm:block" />
                Rooted in Nature
              </h2>

              <p className="mt-5 text-sm sm:text-base text-[#68685E] leading-relaxed max-w-xl mx-auto">
                We believe meaningful hair care begins with the goodness of
                nature. From carefully selected botanicals to mindful
                formulations, every detail reflects our appreciation for
                traditional Ayurvedic care.
              </p>
            </div>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
              {/* Benefit 1 */}
              <div className="group bg-[#FAF8EF] border border-[#E5E0D2] rounded-2xl p-7 sm:p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="mx-auto w-14 h-14 rounded-full bg-[#173D2C] text-white border-2 border-[#D4AF37] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  <Leaf size={23} />
                </div>

                <h3 className="mt-5 text-xl sm:text-2xl text-[#173D2C]">
                  Nature&apos;s Finest Herbs
                </h3>

                <p className="mt-3 text-sm text-[#68685E] leading-relaxed">
                  Inspired by traditional Ayurvedic botanicals such as
                  Bhringraj, Amla, Hibiscus and Neem, thoughtfully selected for
                  your hair care ritual.
                </p>
              </div>

              {/* Benefit 2 */}
              <div className="group bg-[#FAF8EF] border border-[#E5E0D2] rounded-2xl p-7 sm:p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="mx-auto w-14 h-14 rounded-full bg-[#173D2C] text-white border-2 border-[#D4AF37] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  <FlaskConical size={23} />
                </div>

                <h3 className="mt-5 text-xl sm:text-2xl text-[#173D2C]">
                  Tradition Meets Care
                </h3>

                <p className="mt-3 text-sm text-[#68685E] leading-relaxed">
                  Drawing inspiration from time-honoured Ayurvedic practices and
                  bringing traditional botanical wisdom into everyday hair care.
                </p>
              </div>

              {/* Benefit 3 */}
              <div className="group bg-[#FAF8EF] border border-[#E5E0D2] rounded-2xl p-7 sm:p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:col-span-2 lg:col-span-1">
                <div className="mx-auto w-14 h-14 rounded-full bg-[#173D2C] text-white border-2 border-[#D4AF37] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  <ShieldCheck size={23} />
                </div>

                <h3 className="mt-5 text-xl sm:text-2xl text-[#173D2C]">
                  Mindful Formulations
                </h3>

                <p className="mt-3 text-sm text-[#68685E] leading-relaxed">
                  A conscious approach to hair care, with our current
                  formulations made without sulfates and parabens.
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* Why Choose Us Section */}

        {/* Our Signature Products Section */}
        <section className="bg-[#FAF8EF] py-16 sm:py-20 lg:py-24">
          <div className="container">
            {/* Section Heading */}
            <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-12">
              <span className="text-xs uppercase tracking-[0.2em] text-[#8A7830]">
                The Kesh Badhri Collection
              </span>

              <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl text-[#173D2C] leading-tight">
                A Ritual for Stronger,
                <br className="hidden sm:block" />
                Healthier Hair
              </h2>

              <p className="mt-5 text-sm sm:text-base text-[#68685E] leading-relaxed max-w-xl mx-auto">
                Discover our thoughtfully crafted hair care essentials. Two
                botanical formulations designed to complement one another and
                make everyday hair care a more meaningful ritual.
              </p>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-7">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="group bg-white border border-[#D9D0B6] rounded-2xl p-4 sm:p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  {/* Product Image */}
                  <div className="relative w-full aspect-[16/9] overflow-hidden rounded-xl bg-[#F8F5EC]">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-contain transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />

                    <span className="absolute top-3 left-3 bg-[#FFFDF5] border border-[#D9D0B6] rounded-full px-3 py-1.5 text-[10px] sm:text-xs font-medium text-[#173D2C]">
                      {product.badge}
                    </span>
                  </div>

                  {/* Product Details */}
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 mt-5">
                    <div className="min-w-0">
                      <h3 className="text-xl sm:text-2xl text-[#173D2C]">
                        {product.name}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#77746A] mt-1">
                        {product.subtitle}
                      </p>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-3 sm:gap-1 shrink-0">
                      <p className="text-lg sm:text-xl text-[#173D2C]">
                        ₹{product.price}
                      </p>

                      <p className="flex items-center gap-1 text-xs text-[#8A7830]">
                        <Star size={13} fill="currentColor" />
                        {product.rating} ({product.reviews})
                      </p>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-[#EAE8DF] my-5" />

                  {/* Product Features */}
                  <ul className="space-y-3">
                    {product.features.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#55574E] leading-relaxed"
                      >
                        <CheckCircle2
                          size={16}
                          className="text-[#16432E] shrink-0 mt-0.5"
                        />

                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3 mt-6">
                    <Button variant="primary" size="md" className="w-full">
                      <ShoppingBag size={15} />
                      Add to Bag – ₹{product.price}
                    </Button>

                    <Button variant="outline" size="md" className="w-full">
                      View Details
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Neem Wood Comb */}
            <div className="mt-6 bg-white border border-[#E5E0D2] rounded-2xl p-4 sm:p-6 shadow-sm transition-all duration-300 hover:shadow-md">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                {/* Comb Image */}
                <div className="relative w-full sm:w-[110px] h-[140px] sm:h-[110px] shrink-0 rounded-xl overflow-hidden bg-[#FAF8EF]">
                  <Image
                    src={additionalProduct.image}
                    alt={additionalProduct.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 110px"
                    className="object-contain p-2"
                  />
                </div>

                {/* Product Information */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-[10px] font-medium text-[#8A7830] bg-[#FAF8EF] border border-[#E5E0D2] rounded-full px-3 py-1">
                      {additionalProduct.badge}
                    </span>

                    <span className="flex items-center gap-1 text-xs text-[#8A7830]">
                      <Star size={12} fill="currentColor" />
                      {additionalProduct.rating} ({additionalProduct.reviews})
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl text-[#173D2C]">
                    {additionalProduct.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#68685E] leading-relaxed mt-2 max-w-2xl">
                    {additionalProduct.description}
                  </p>
                </div>

                {/* Price and Button */}
                <div className="flex sm:flex-col items-center justify-between sm:justify-center gap-3 shrink-0">
                  <span className="text-lg text-[#173D2C]">
                    ₹{additionalProduct.price}
                  </span>

                  <Button
                    variant="primary"
                    size="md"
                    className="whitespace-nowrap"
                  >
                    <ShoppingBag size={14} />
                    Add to Bag
                  </Button>
                </div>
              </div>
            </div>

            {/* Bundle Offer */}
            <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 bg-[#eefce0] border border-[#E5C8BC] rounded-2xl p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 shrink-0 rounded-full bg-[#16432E] text-white flex items-center justify-center">
                  <Sparkles size={21} />
                </div>

                <div>
                  <span className="text-[10px] uppercase tracking-[0.15em] text-[#8A7830]">
                    Complete Hair Care Ritual
                  </span>

                  <h3 className="text-lg sm:text-xl text-[#173D2C] mt-1">
                    The Complete Kesh Badhri Ritual Duo
                  </h3>

                  <p className="text-xs sm:text-sm text-[#68685E] leading-relaxed mt-2 max-w-2xl">
                    Pair the Hair Oil (200 ml) + Herbal Shampoo (200 ml), save
                    ₹100 and get a FREE Neem Wood Comb with your complete weekly
                    hair care ritual.
                  </p>
                </div>
              </div>

              <Button
                variant="primary"
                size="md"
                className="w-full sm:w-auto shrink-0"
              >
                Add Duo – ₹2499
                <ArrowRight size={15} />
              </Button>
            </div>
          </div>
        </section>

        {/* products section */}

        {/* Rooted in Sacred Herbs Section */}
        <section className="bg-white py-16 sm:py-20 lg:py-24">
          <div className="container">
            {/* Section Heading */}
            <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
              <span className="text-xs uppercase tracking-[0.2em] text-[#8A7830]">
                Inspired by Nature
              </span>

              <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl text-[#173D2C] leading-tight">
                Rooted in Sacred Herbs
              </h2>

              <p className="mt-5 text-sm sm:text-base text-[#68685E] leading-relaxed max-w-2xl mx-auto">
                At the heart of our hair care philosophy lies the wisdom of
                Ayurveda. We draw inspiration from traditional botanical
                ingredients, each with a long history in Indian personal care
                traditions.
              </p>

              <p className="mt-3 text-sm text-[#68685E] leading-relaxed">
                Six carefully selected botanicals, inspired by nature and
                traditional hair care rituals.
              </p>
            </div>

            {/* Herbs Grid - 6 Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
              {herbs.map((herb, index) => (
                <div
                  key={herb.botanical}
                  className="group flex flex-col bg-[#FAF8EF] border border-[#D9D0B6] rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  {/* Card Top */}
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.12em] text-[#8A7830] uppercase">
                      {herb.botanical}
                    </span>

                    <span className="w-8 h-8 shrink-0 rounded-full bg-[#E8EEDC] text-[#173D2C] flex items-center justify-center transition-colors duration-300 group-hover:bg-[#173D2C] group-hover:text-white">
                      <Leaf size={15} />
                    </span>
                  </div>

                  {/* Herb Name */}
                  <h3 className="font-serif text-xl sm:text-2xl text-[#173D2C] mt-5">
                    {herb.name}
                  </h3>

                  {/* Gold Divider */}
                  <div className="w-10 h-[2px] bg-[#D4AF37] mt-3 transition-all duration-300 group-hover:w-16" />

                  {/* Description */}
                  <p className="text-sm text-[#55574E] leading-relaxed mt-4 flex-1">
                    {herb.description}
                  </p>

                  {/* Card Number */}
                  <div className="mt-6 pt-4 border-t border-[#E5E0D2] flex justify-end">
                    <span className="text-xs tracking-widest font-serif text-[#B4AA90]">
                      0{index + 1}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* Rooted in sacred herbs section */}

        {/* testimonials section */}
        <ReviewsSection />
        {/* testimonials section */}
      </main>

      <Footer />
    </>
  );
}
