"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "cn";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Carousel, type CarouselApi, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { insights } from "@/lib/site";

export function InsightsCarousel() {
  const [api, setApi] = useState<CarouselApi>();
  const [state, setState] = useState({ index: 0, count: 0, prev: false, next: true });

  useEffect(() => {
    if (!api) return;
    const sync = () =>
      setState({
        index: api.selectedScrollSnap(),
        count: api.scrollSnapList().length,
        prev: api.canScrollPrev(),
        next: api.canScrollNext(),
      });
    sync();
    api.on("select", sync).on("reInit", sync);
    return () => {
      api.off("select", sync).off("reInit", sync);
    };
  }, [api]);

  const arrow = "size-12 rounded-full border-navy/25 bg-transparent hover:bg-navy hover:text-white";

  return (
    <section id="insights" aria-labelledby="insights-title" className="overflow-hidden bg-mist py-24 lg:py-32">
      <div className="shell">
        <Reveal className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-2xl">
            <h2 id="insights-title" className="display-lg">
              Clear thinking on money matters
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-ink">
              Our first articles are on the way. The topics below are placeholders until they are
              published.
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              className={arrow}
              aria-label="Previous articles"
              disabled={!state.prev}
              onClick={() => api?.scrollPrev()}
            >
              <ArrowLeft className="size-5" />
            </Button>
            <Button
              variant="outline"
              className={arrow}
              aria-label="Next articles"
              disabled={!state.next}
              onClick={() => api?.scrollNext()}
            >
              <ArrowRight className="size-5" />
            </Button>
          </div>
        </Reveal>

        <Reveal className="mt-12">
          <Carousel
            setApi={setApi}
            opts={{ align: "start", duration: 32 }}
            aria-labelledby="insights-title"
            className="[&_[data-slot=carousel-content]]:cursor-grab [&_[data-slot=carousel-content]]:overflow-visible [&_[data-slot=carousel-content]]:active:cursor-grabbing"
          >
            <CarouselContent className="-ml-6">
              {insights.map((post) => (
                <CarouselItem key={post.title} className="basis-[86%] pl-6 sm:basis-[55%] lg:basis-[40%]">
                  <article className="group select-none">
                    <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-line">
                      <Image
                        src={post.image}
                        alt={post.alt}
                        fill
                        draggable={false}
                        sizes="(min-width: 1024px) 36vw, (min-width: 640px) 52vw, 82vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transform-none"
                      />
                      <span className="absolute top-4 left-4 rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-navy">
                        Placeholder
                      </span>
                    </div>
                    <p className="mt-5 text-[0.9375rem] font-medium text-gold-deep">{post.topic}</p>
                    <h3 className="mt-1.5 max-w-md text-2xl leading-snug font-semibold tracking-tight">
                      {post.title}
                    </h3>
                    <p className="mt-2 max-w-md leading-relaxed text-slate-ink">{post.summary}</p>
                  </article>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          <div className="mt-8 flex">
            {Array.from({ length: state.count }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => api?.scrollTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === state.index ? "true" : undefined}
                className="group py-3 pr-2"
              >
                <span
                  className={cn(
                    "block h-1 rounded-full transition-all duration-500",
                    i === state.index ? "w-12 bg-gold" : "w-6 bg-navy/25 group-hover:bg-navy/50",
                  )}
                />
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
