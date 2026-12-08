"use client"
import React, { useEffect, useState } from 'react'
import { ChevronRight,ChevronLeft, MoveRight } from 'lucide-react';
const menuItems = [
  {
    name: "Charred Octopus",
    description: "White bean, preserved lemon, smoked paprika",
    price: "$24",
    category: "Starters",
    accent: "bg-[#e4c5a2]",
  },
  {
    name: "Burrata & Fig",
    description: "Roasted figs, pistachio, aged balsamic",
    price: "$18",
    category: "Starters",
    accent: "bg-[#d4ddc1]",
  },
  {
    name: "Wood-fired Branzino",
    description: "Fennel, olive, tomato saffron broth",
    price: "$36",
    category: "Mains",
    accent: "bg-[#b9d1cc]",
  },
  {
    name: "Truffle Pappardelle",
    description: "Wild mushroom, pecorino, brown butter",
    price: "$29",
    category: "Mains",
    accent: "bg-[#e1d1b7]",
  },
  {
    name: "Lamb Shoulder",
    description: "Whipped feta, mint, sumac jus",
    price: "$39",
    category: "Mains",
    accent: "bg-[#cbb19e]",
  },
  {
    name: "Olive Oil Cake",
    description: "Citrus curd, crème fraîche, thyme",
    price: "$14",
    category: "Desserts",
    accent: "bg-[#e7d89e]",
  },
];
const page = () => {
  const slides = [
    {
      image: "/images/restaurant-hero.png",
      alt: "Ember dining room at sunset",
      eyebrow: "Seasonal cooking · Honest hospitality",
      line: "Gather around",
      accent: "the good stuff.",
      copy: "Wood-fired Mediterranean plates, bright local produce, and a room that always feels like home.",
    },
    {
      image: "/images/restaurant-kitchen.png",
      alt: "Chef plating a wood-fired dish",
      eyebrow: "From flame to table",
      line: "A little fire.",
      accent: "A lot of soul.",
      copy: "Simple ingredients, open flames, and the kind of cooking you can smell before it reaches the table.",
    },
    {
      image: "/images/restaurant-garden.png",
      alt: "Ember garden dining at dusk",
      eyebrow: "Dinner under the olive trees",
      line: "Stay awhile.",
      accent: "We saved you a seat.",
      copy: "Slow evenings, generous plates, and a garden made for one more glass and one more story.",
    },
  ];
  const [currentSlide, setCurrentSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setCurrentSlide((current) => (current + 1) % slides.length),
      6000,
    );
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);
  const slide = slides[currentSlide];
  return (
    <main>
      <section
        
        className="relative min-h-screen overflow-hidden bg-[#1d2d23] text-white"
      >
        {slides.map((item, index) => (
          <img
            key={item.image}
            src={item.image}
            alt={item.alt}
            className={`absolute inset-0 h-full w-full object-cover transition duration-1000 ease-out ${index === currentSlide ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"}`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d1711]/90 via-[#0d1711]/45 to-[#0d1711]/10" />
        <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-5 pb-28 pt-24 lg:px-8">
          <div key={currentSlide} className="hero-copy max-w-3xl">
            <p className="eyebrow text-[#efbd78]">{slide.eyebrow}</p>
            <h1 className="mt-6 font-display text-6xl leading-[.9] tracking-[-.03em] sm:text-7xl lg:text-[96px]">
              {slide.line}
              <br />
              <em className="font-normal text-[#efbd78]">{slide.accent}</em>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-white/72">{slide.copy}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <button className="button-light">
                Explore the menu 
                <MoveRight strokeWidth={1} />
              </button>
              <button  className="button-ghost">
                Book a table
              </button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-7 left-5 right-5 mx-auto flex max-w-7xl items-center justify-between lg:px-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() =>
                setCurrentSlide((current) => (current - 1 + slides.length) % slides.length)
              }
              aria-label="Previous slide"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-black/10 backdrop-blur transition hover:bg-[#f7f8f6] hover:text-[#1e3327]"
            >
              <ChevronLeft strokeWidth={1} />
            </button>
            <button
              onClick={() => setCurrentSlide((current) => (current + 1) % slides.length)}
              aria-label="Next slide"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-black/10 backdrop-blur transition hover:bg-[#f7f8f6] hover:text-[#1e3327]"
            >
              <ChevronRight strokeWidth={1} />
              
            </button>
            <div className="ml-2 flex gap-2">
              {slides.map((item, index) => (
                <button
                  key={item.image}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-1 rounded-full transition-all duration-500 ${index === currentSlide ? "w-10 bg-[#efbd78]" : "w-5 bg-white/35"}`}
                />
              ))}
            </div>
          </div>
          <div className="hidden items-center gap-3 text-sm text-white/65 lg:flex">
            <span className="h-px w-12 bg-white/40" />
            Open today 5:00–11:00 PM
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/20">
          <span
            key={currentSlide}
            className="slider-progress block h-full bg-[#efbd78]"
            style={{ animationPlayState: paused ? "paused" : "running" }}
          />
        </div>
      </section>
      <section className="bg-[#f3f5f3] py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
            <div>
              <p className="eyebrow">From our kitchen</p>
              <h2 className="section-title mt-4">
                Food with a<br />
                <em>little fire.</em>
              </h2>
            </div>
            <div className="max-w-2xl lg:justify-self-end">
              <p className="text-xl leading-9 text-[#546158]">
                Our menu follows the market and leans into the warmth of the Mediterranean.
                Everything is made to share, linger over, and come back for.
              </p>
              <button
                
                className="mt-7 flex items-center gap-2 border-b border-[#1e3327] pb-1 text-sm font-bold uppercase tracking-widest"
              >
                Meet the people behind Ember 
                {/* <Icon name="arrow" size={17} /> */}
              </button>
            </div>
          </div>
          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {menuItems.slice(0, 3).map((item, index) => (
              <article
                key={item.name}
                className="group overflow-hidden rounded-[28px] bg-[#f7f8f6]"
              >
                <div className={`relative h-64 ${item.accent} overflow-hidden`}>
                  <div className="absolute inset-8 rounded-full border border-[#b9c0ba]" />
                  <div
                    className={`absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full ${index === 0 ? "bg-[#9e5538]" : index === 1 ? "bg-[#f1ead7]" : "bg-[#54746b]"} shadow-2xl transition duration-500 group-hover:scale-110`}
                  />
                  <span className="absolute right-5 top-5 rounded-full bg-white/70 px-3 py-1 text-xs font-bold uppercase tracking-wider backdrop-blur">
                    {item.category}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex justify-between gap-4">
                    <h3 className="font-display text-2xl">{item.name}</h3>
                    <span className="font-semibold text-[#b85e35]">{item.price}</span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-[#667068]">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#b85e35] px-5 py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="eyebrow text-white/60">A seat is waiting</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">
              Dinner tastes better together.
            </h2>
          </div>
          <button  className="button-light shrink-0">
            Make a reservation 
            {/* <Icon name="arrow" size={18} /> */}
          </button>
        </div>
      </section>
    </main>
  );
}

export default page