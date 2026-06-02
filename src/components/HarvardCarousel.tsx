import { useState, useCallback, useEffect } from "react";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/button";
import experienceImg from "@/assets/harvard-experience.jpg";
import curriculumImg from "@/assets/harvard-curriculum.jpg";
import certificateImg from "@/assets/harvard-certificate.jpg";

const slides = [
  {
    image: experienceImg,
    title: "The Experience",
    subtitle: "Live and learn on Harvard's historic campus alongside ambitious peers from around the world.",
  },
  {
    image: curriculumImg,
    title: "The Curriculum",
    subtitle: "Case-based leadership sessions designed by Harvard faculty to stretch how you think and act.",
  },
  {
    image: certificateImg,
    title: "The Certificate",
    subtitle: "Leave with a Harvard certificate of completion — and a story that sets you apart.",
    quote: {
      text: "\u201CThis week changed the way I see myself as a leader.\u201D",
      author: "— Past HCUS participant",
    },
  },
];

interface HarvardCarouselProps {
  onApply: () => void;
}

const HarvardCarousel = ({ onApply }: HarvardCarouselProps) => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  const onSelect = useCallback(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
  }, [api]);

  useEffect(() => {
    if (!api) return;
    onSelect();
    api.on("select", onSelect);
    return () => { api.off("select", onSelect); };
  }, [api, onSelect]);

  return (
    <section className="bg-[#1a1a1a] py-16">
      <div className="max-w-5xl mx-auto px-4">
        <Carousel
          setApi={setApi}
          opts={{ loop: true }}
          plugins={[Autoplay({ delay: 5000, stopOnInteraction: true })]}
          className="w-full"
        >
          <CarouselContent>
            {slides.map((slide, i) => (
              <CarouselItem key={i}>
                <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="lazy"
                    width={1280}
                    height={720}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-12 text-white">
                    <h3 className="text-3xl sm:text-4xl font-bold font-serif mb-2">{slide.title}</h3>
                    <p className="text-base sm:text-lg text-white/85 max-w-xl">{slide.subtitle}</p>
                    {slide.quote && (
                      <blockquote className="mt-4 border-l-2 border-white/40 pl-4">
                        <p className="text-lg italic text-white/90">{slide.quote.text}</p>
                        <cite className="text-sm text-white/60 not-italic">{slide.quote.author}</cite>
                      </blockquote>
                    )}
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-6">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => api?.scrollTo(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                i === current ? "bg-white scale-125" : "bg-white/40"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-8">
          <Button
            onClick={onApply}
            className="text-lg px-8 py-6 rounded-lg font-semibold shadow-xl hover:scale-105 transition-transform"
            style={{ backgroundColor: "#A51C30", color: "white" }}
          >
            Swipe to apply →
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HarvardCarousel;
