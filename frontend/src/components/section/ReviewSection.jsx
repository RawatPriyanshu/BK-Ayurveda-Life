"use client";

import { useEffect, useState } from "react";
import { Star, Quote } from "lucide-react";
import "swiper/css";

const reviews = [
  {
    id: 1,
    name: "Meera Krishnan",
    location: "Bengaluru",
    review:
      "Within four weeks of oiling twice a week, my hair feels noticeably healthier. The herbal aroma is so calming.",
  },
  {
    id: 2,
    name: "Rohan Deshmukh",
    location: "Pune",
    review:
      "Finally, a gentle shampoo that cleanses my hair without making my scalp feel dry. Absolutely love the experience!",
  },
  {
    id: 3,
    name: "Priya Nair",
    location: "Kochi",
    review:
      "The comb applicator makes oiling so effortless. Both bottles look gorgeous on my vanity.",
  },
  {
    id: 4,
    name: "Ananya Sharma",
    location: "Delhi",
    review:
      "I love the natural fragrance and lightweight feel of the hair oil. It has become a lovely part of my weekly routine.",
  },
  {
    id: 5,
    name: "Kavita Menon",
    location: "Mumbai",
    review:
      "Beautiful packaging, thoughtful ingredients and a wonderful hair-care experience. Definitely a product worth trying!",
  },
];

const ReviewsSection = () => {
  const [SwiperComponents, setSwiperComponents] = useState(null);

  useEffect(() => {
    let mounted = true;

    const loadSwiper = async () => {
      try {
        const [{ Swiper, SwiperSlide }, { Autoplay }] =
          await Promise.all([
            import("swiper/react"),
            import("swiper/modules"),
          ]);

        if (mounted) {
          setSwiperComponents({
            Swiper,
            SwiperSlide,
            Autoplay,
          });
        }
      } catch (error) {
        console.error("Unable to load reviews slider:", error);
      }
    };

    loadSwiper();

    return () => {
      mounted = false;
    };
  }, []);

  const Swiper = SwiperComponents?.Swiper;
  const SwiperSlide = SwiperComponents?.SwiperSlide;
  const Autoplay = SwiperComponents?.Autoplay;

  return (
    <section className="reviews-section bg-[#eefce0] py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-12">

          <span className="text-xs uppercase tracking-[0.2em] text-[#8A7830]">
            Words From Our Customers
          </span>

          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl leading-tight text-[#173D2C]">
            Loved by Our Community
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#68685E] leading-relaxed max-w-xl mx-auto">
            Every hair-care ritual is personal. Discover the experiences
            and kind words shared by those who have welcomed Kesh Badhri
            into their everyday routines.
          </p>

        </div>


        {/* Reviews Slider */}
        {Swiper && SwiperSlide && Autoplay ? (
          <Swiper
            modules={[Autoplay]}
            spaceBetween={16}
            slidesPerView={1}
            loop={true}
            grabCursor={true}
            autoplay={{
              delay: 4500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 18,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 22,
              },
            }}
            className="reviews-swiper !pb-2"
          >
            {reviews.map((item) => (
              <SwiperSlide key={item.id} className="!h-auto">

                <div className="group relative flex flex-col h-full min-h-[235px] bg-white border border-[#D9D0B6] rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

                  {/* Top Row */}
                  <div className="flex items-center justify-between">

                    {/* Star Rating */}
                    <div
                      className="flex items-center gap-1 text-[#A88A35]"
                      aria-label="5 out of 5 stars"
                    >
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={15}
                          fill="currentColor"
                          strokeWidth={1.5}
                        />
                      ))}
                    </div>

                    {/* Quote Icon */}
                    <div className="w-9 h-9 rounded-full bg-[#FAF8EF] text-[#A88A35] flex items-center justify-center transition-all duration-300 group-hover:bg-[#173D2C] group-hover:text-white">
                      <Quote size={17} />
                    </div>

                  </div>


                  {/* Review Text */}
                  <p className="flex-1 mt-5 text-sm sm:text-[15px] text-[#55574E] leading-relaxed">
                    &ldquo;{item.review}&rdquo;
                  </p>


                  {/* Customer Details */}
                  <div className="mt-6 pt-4 border-t border-[#EAE8DF] flex items-center gap-3">

                    {/* Customer Initial */}
                    <div className="w-10 h-10 shrink-0 rounded-full bg-[#E8EEDC] text-[#173D2C] flex items-center justify-center text-sm font-semibold">
                      {item.name.charAt(0)}
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-[#173D2C]">
                        {item.name}
                      </p>

                      <p className="text-xs text-[#88847A] mt-1">
                        {item.location}
                      </p>
                    </div>

                  </div>

                </div>

              </SwiperSlide>
            ))}
          </Swiper>
        ) : (

          /* Loading Skeleton */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-[235px] bg-white rounded-2xl border border-[#D9D0B6] animate-pulse"
              />
            ))}

          </div>
        )}

        {/* Bottom Note */}
        <p className="mt-8 text-center text-xs text-[#68685E]">
          Thank you for being a part of the Kesh Badhri journey.
        </p>

      </div>
    </section>
  );
};

export default ReviewsSection;
