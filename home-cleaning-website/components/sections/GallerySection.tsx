"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Home } from "lucide-react";

interface GalleryPair {
  id: string;
  headline: string;
  category: string;
  details: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
}

const GALLERY_PAIRS: GalleryPair[] = [
  {
    id: "greasy-stove",
    headline: "Greasy Kitchen Restoration",
    category: "Kitchen",
    details: "Deep degreasing of cooking hobs, oven door, and greasy chimney hood.",
    beforeImage: "/images/gallery_stove_cu_before.jpg",
    afterImage: "/images/gallery_stove_cu_after.jpg",
    beforeAlt: "Greasy gas stove burners, dripping oven door and oil-splattered backsplash before cleaning",
    afterAlt: "Gleaming stainless steel gas stove and spotless white backsplash after deep cleaning",
  },
  {
    id: "shower-scale",
    headline: "Hard-Water Scale Descaling",
    category: "Bathroom",
    details: "Removal of stubborn soap scum haze, mineral scale, and floor grime.",
    beforeImage: "/images/gallery_shower_cu_before.jpg",
    afterImage: "/images/gallery_shower_cu_after.jpg",
    beforeAlt: "Hard-water soap scum encrusted shower glass and stained tile floor before cleaning",
    afterAlt: "Crystal clear glass shower partition and sparkling sanitized tiles after cleaning",
  },
  {
    id: "sofa-stains",
    headline: "Sofa Stain & Table Extraction",
    category: "Living Room",
    details: "Deep extraction of fabric cushion stains, dusty glass haze, and rug dirt.",
    beforeImage: "/images/gallery_sofa_cu_before.jpg",
    afterImage: "/images/gallery_sofa_cu_after.jpg",
    beforeAlt: "Muddy stained beige sofa cushions, soiled rug and dusty coffee table before cleaning",
    afterAlt: "Fresh stain-free fabric sofa and sparkling coffee table after deep cleaning",
  },
  {
    id: "sink-counter",
    headline: "Stained Sink & Counter Scrub",
    category: "Kitchen",
    details: "Removing burnt-on oil spills, turmeric stains, and sink mineral scale.",
    beforeImage: "/images/gallery_sink_cu_before.jpg",
    afterImage: "/images/gallery_sink_cu_after.jpg",
    beforeAlt: "Mineral-stained steel sink and turmeric-oil stained white quartz countertop before cleaning",
    afterAlt: "Spotless sanitized steel sink and gleaming white quartz counter after cleaning",
  },
  {
    id: "window-cobwebs",
    headline: "Smudged Window & Cobweb Clean",
    category: "Move-In / Move-Out",
    details: "Clearing streaked window glass, ceiling cobwebs, and grimy ledges.",
    beforeImage: "/images/gallery_window_cu_before.jpg",
    afterImage: "/images/gallery_window_cu_after.jpg",
    beforeAlt: "Dirty smudged multi-pane window glass and ceiling corner cobwebs before cleaning",
    afterAlt: "Crystal-clean sunlit apartment windows and spotless white walls after cleaning",
  },
  {
    id: "vanity-polish",
    headline: "Vanity Mirror & Basin Polish",
    category: "Bathroom",
    details: "Eliminating mirror water spots, faucet scale, and washbasin buildup.",
    beforeImage: "/images/gallery_vanity_cu_before.jpg",
    afterImage: "/images/gallery_vanity_cu_after.jpg",
    beforeAlt: "Water-spotted bathroom mirror and dirty washbasin vanity before cleaning",
    afterAlt: "Sparkling spotless mirror, gleaming chrome faucet and clean ceramic sink after cleaning",
  },
  {
    id: "scuffed-floor",
    headline: "Scuffed Floor & Footprint Scrub",
    category: "Move-In / Move-Out",
    details: "Removing dolly wheel scuffs, muddy footprints, and floor grime.",
    beforeImage: "/images/gallery_movefloor_cu_before.jpg",
    afterImage: "/images/gallery_movefloor_cu_after.jpg",
    beforeAlt: "Muddy footprints, tire scuffs and dusty dull hardwood floor before deep cleaning",
    afterAlt: "Gleaming spotless polished hardwood floor ready for move-in after cleaning",
  },
  {
    id: "living-floor-baseboard",
    headline: "Floor & Baseboard Restoration",
    category: "Living Room",
    details: "Lifting tracked mud, dusty baseboard grime, and ingrained floor stains.",
    beforeImage: "/images/gallery_floor_cu_before.jpg",
    afterImage: "/images/gallery_floor_cu_after.jpg",
    beforeAlt: "Tracked mud, scuffed wood flooring and dirty baseboards before deep cleaning",
    afterAlt: "Bright polished hardwood floor and spotless white baseboards after cleaning",
  },
  {
    id: "full-kitchen-cabinets",
    headline: "Kitchen Surfaces & Cabinet Clean",
    category: "Kitchen",
    details: "Complete degreasing of wooden cabinet handles, backsplash, and counters.",
    beforeImage: "/images/gallery_kitchen_before_v2.jpg",
    afterImage: "/images/gallery_kitchen_after.jpg",
    beforeAlt: "Full kitchen view with greasy stove, stained cabinets and dirty counters before cleaning",
    afterAlt: "Complete sparkling clean modern kitchen after full deep cleaning service",
  },
];

function BeforeAfterSlider({ item }: { item: GalleryPair }) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const rawPercent = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(96, Math.max(4, rawPercent));
    setSliderPosition(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    e.stopPropagation();
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    e.stopPropagation();
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSliderPosition((prev) => Math.max(4, prev - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setSliderPosition((prev) => Math.min(96, prev + 5));
    }
  };

  return (
    <div className="bg-white rounded-[20px] border border-[#E4ECE4] shadow-[0_4px_18px_rgba(0,0,0,0.035)] overflow-hidden flex flex-col w-full h-full">
      {/* Compact Interactive Before & After Comparison Viewport */}
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label={`${item.headline} before and after comparison slider`}
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={Math.round(sliderPosition)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className="relative w-full h-[200px] sm:h-[210px] lg:h-[215px] overflow-hidden select-none bg-neutral-100 cursor-ew-resize touch-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#48B900] focus-visible:ring-inset"
      >
        {/* Base Layer: AFTER photo */}
        <Image
          src={item.afterImage}
          alt={item.afterAlt}
          fill
          loading="eager"
          className="object-cover object-center pointer-events-none select-none"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
          draggable={false}
        />

        {/* Top Clipped Layer: BEFORE photo */}
        <div
          className="absolute inset-0 pointer-events-none select-none"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <Image
            src={item.beforeImage}
            alt={item.beforeAlt}
            fill
            loading="eager"
            className="object-cover object-center pointer-events-none select-none"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
            draggable={false}
          />
        </div>

        {/* Before Badge (top-left) */}
        <span
          className={`absolute top-3 left-3 z-10 px-2.5 py-0.5 rounded-full bg-[#102B4E]/85 text-white text-[10px] font-bold uppercase tracking-wider backdrop-blur-xs shadow-xs pointer-events-none transition-opacity duration-150 ${
            sliderPosition < 18 ? "opacity-0" : "opacity-100"
          }`}
        >
          Before
        </span>

        {/* After Badge (top-right) */}
        <span
          className={`absolute top-3 right-3 z-10 px-2.5 py-0.5 rounded-full bg-[#48B900]/90 text-white text-[10px] font-bold uppercase tracking-wider backdrop-blur-xs shadow-xs pointer-events-none transition-opacity duration-150 ${
            sliderPosition > 82 ? "opacity-0" : "opacity-100"
          }`}
        >
          After
        </span>

        {/* Vertical Split Divider Line */}
        <div
          className="absolute inset-y-0 w-[2px] bg-white shadow-[0_0_10px_rgba(0,0,0,0.45)] -translate-x-1/2 pointer-events-none z-20"
          style={{ left: `${sliderPosition}%` }}
        />

        {/* Circular Draggable Handle */}
        <div
          className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border-2 border-[#48B900] text-[#102B4E] shadow-[0_4px_14px_rgba(0,0,0,0.22)] flex items-center justify-center pointer-events-none z-30 transition-transform duration-150 ${
            isDragging ? "scale-110" : "scale-100"
          }`}
          style={{ left: `${sliderPosition}%` }}
          aria-hidden="true"
        >
          <div className="flex items-center -space-x-1 text-[#48B900]">
            <ChevronLeft className="w-3.5 h-3.5 stroke-[2.75]" />
            <ChevronRight className="w-3.5 h-3.5 stroke-[2.75]" />
          </div>
        </div>
      </div>

      {/* Card Headline & Category-Prefixed Supporting Text (Matching Reference Style) */}
      <div className="px-4 py-3.5 bg-white border-t border-[#EEF2EF] flex-1 flex flex-col justify-center">
        <h3 className="text-[16px] sm:text-[17px] font-bold text-[#102B4E] leading-snug">
          {item.headline}
        </h3>
        <p className="text-[12.5px] sm:text-[13px] text-[#556476] leading-relaxed mt-1">
          <span className="font-semibold text-[#48B900]">{item.category}:</span>{" "}
          {item.details}
        </p>
      </div>
    </div>
  );
}

export function GallerySection() {
  const [cardsPerView, setCardsPerView] = useState(3);
  const [startIndex, setStartIndex] = useState(0);

  useEffect(() => {
    const updateCardsPerView = () => {
      let nextPerView = 3;
      if (window.innerWidth < 640) {
        nextPerView = 1;
      } else if (window.innerWidth < 1024) {
        nextPerView = 2;
      }
      setCardsPerView(nextPerView);
      const maxIndex = Math.max(0, GALLERY_PAIRS.length - nextPerView);
      setStartIndex((prev) => Math.min(prev, maxIndex));
    };

    updateCardsPerView();
    window.addEventListener("resize", updateCardsPerView);
    return () => window.removeEventListener("resize", updateCardsPerView);
  }, []);

  const maxIndex = Math.max(0, GALLERY_PAIRS.length - cardsPerView);

  const handlePrev = () => {
    setStartIndex((prev) => {
      if (prev <= 0) return maxIndex;
      return Math.max(0, prev - cardsPerView);
    });
  };

  const handleNext = () => {
    setStartIndex((prev) => {
      if (prev >= maxIndex) return 0;
      return Math.min(maxIndex, prev + cardsPerView);
    });
  };

  const totalPages = Math.ceil(GALLERY_PAIRS.length / cardsPerView);
  const currentPage = Math.min(totalPages, Math.floor(startIndex / cardsPerView) + 1);

  return (
    <section
      id="gallery"
      className="relative py-8 sm:py-10 lg:py-12 overflow-hidden bg-[#FBFDFB] border-b border-[#E8EDE9]"
    >
      {/* Background with Foliage matching Services & Reviews */}
      <div className="absolute inset-0 pointer-events-none -z-0">
        <Image
          src="/images/services_bg.jpg"
          alt=""
          fill
          priority={false}
          className="object-cover object-center opacity-90"
          sizes="100vw"
        />
      </div>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-3 sm:mb-4">
          <div className="flex items-center justify-center gap-3 sm:gap-3.5 mb-2.5 sm:mb-3">
            <div className="h-[1px] w-10 sm:w-14 bg-[#48B900]/35 rounded-full" />
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EAF5E9] text-[#102B4E] text-[11px] sm:text-[11.5px] font-bold uppercase tracking-[0.14em]">
              <Home className="w-3.5 h-3.5 text-[#102B4E] shrink-0" />
              <span>BEFORE & AFTER GALLERY</span>
            </div>
            <div className="h-[1px] w-10 sm:w-14 bg-[#48B900]/35 rounded-full" />
          </div>

          <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-sans font-extrabold text-[#102B4E] tracking-[-0.015em] leading-[1.18]">
            See the{" "}
            <span className="relative inline-block text-[#48B900]">
              CleanHome Difference
              <svg
                className="absolute -bottom-1.5 left-0 w-full h-2.5 text-[#48B900] pointer-events-none"
                viewBox="0 0 200 10"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M 2 6 C 50 10, 150 10, 198 3"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>
        </div>

        {/* Left & Right Navigation Arrows directly above the photos */}
        <div className="flex items-center justify-center sm:justify-end gap-2 mb-3.5 sm:mb-4">
          <span className="text-[12px] font-semibold text-[#556476] mr-1 tabular-nums">
            {currentPage} / {totalPages}
          </span>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous gallery photos"
            className="w-9 h-9 rounded-full bg-white border border-[#D8E4D8] shadow-xs hover:shadow-md flex items-center justify-center text-[#102B4E] hover:text-[#48B900] hover:border-[#48B900] transition-all duration-200 cursor-pointer active:scale-95"
          >
            <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next gallery photos"
            className="w-9 h-9 rounded-full bg-white border border-[#D8E4D8] shadow-xs hover:shadow-md flex items-center justify-center text-[#102B4E] hover:text-[#48B900] hover:border-[#48B900] transition-all duration-200 cursor-pointer active:scale-95"
          >
            <ChevronRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        {/* Single-Row 3-Card Carousel Viewport (9 Total Transformations across 3 Sets) */}
        <div className="overflow-hidden w-full mx-auto -my-1.5">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${(startIndex / GALLERY_PAIRS.length) * 100}%)`,
              width: `${(GALLERY_PAIRS.length / cardsPerView) * 100}%`,
            }}
          >
            {GALLERY_PAIRS.map((item) => (
              <div
                key={item.id}
                style={{ width: `${(1 / GALLERY_PAIRS.length) * 100}%` }}
                className="px-2 sm:px-2.5 py-1.5 shrink-0"
              >
                <BeforeAfterSlider item={item} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
