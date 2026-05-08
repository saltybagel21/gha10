import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const TREATMENTS = [
  {
    number: "01", label: "Refresh", title: "Anti-Wrinkle Treatments",
    description: "Soften the appearance of fine lines while preserving natural expression.",
    img: "/glow-images/botox-injections.jpg",
    pricing: { categoryId: "injectables", itemName: "Botulinum Toxin (Anti-Wrinkle)" },
  },
  {
    number: "02", label: "Balance", title: "Dermal Fillers",
    description: "Restore volume, balance facial proportions and enhance natural contours.",
    img: "/glow-images/facefiller.jpg",
    pricing: { categoryId: "injectables", itemName: "Dermal Fillers" },
  },
  {
    number: "03", label: "Glow", title: "Skin Boosters",
    description: "Improve hydration, radiance and overall skin quality from within.",
    img: "/glow-images/skinglow.jpg",
    pricing: { categoryId: "injectables", itemName: "Skin Boosters" },
  },
  {
    number: "04", label: "Restore", title: "Exosomes",
    description: "Advanced regenerative skin support for a refreshed, healthier-looking complexion.",
    img: "/glow-images/microneedling.jpg",
    pricing: { categoryId: "regenerative", itemName: "Exosomes Mesotherapy" },
  },
  {
    number: "05", label: "Wellness", title: "IV Skin Drips",
    description: "Wellness-focused support designed to complement your glow journey.",
    img: "/glow-images/drips.jpg",
    pricing: { categoryId: "wellness", itemName: "IV Vitamin Drips" },
  },
  {
    number: "06", label: "Skin Health", title: "Medical-Grade Skincare",
    description: "Personalised skincare guidance to support long-term skin health.",
    img: "/glow-images/inclusive-skin.jpg",
    pricing: { categoryId: "regenerative", itemName: "Medical Microneedling" },
  },
];

function TreatmentCard({ treatment, onBookNow, onViewPricing }) {
  return (
    <div
      className="group relative bg-cream rounded-xl overflow-hidden flex flex-col transition-all duration-500 hover:shadow-lg"
      style={{ border: "0.5px solid #D8C3A5" }}
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={treatment.img}
          alt={treatment.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Subtle overlay so card stays airy */}
        <div className="absolute inset-0" style={{ background: "rgba(247,241,232,0.18)" }} />
        {/* Label pill on image */}
        <span
          className="absolute top-3 left-3 font-body text-[9px] tracking-[0.18em] uppercase px-2.5 py-1 rounded-full"
          style={{ backgroundColor: "rgba(255,253,248,0.85)", color: "#B89B72", border: "0.5px solid #D8C3A5" }}
        >
          {treatment.label}
        </span>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col gap-3 flex-1">
        <span className="font-body text-[10px] tracking-[0.25em] uppercase text-champagne">
          {treatment.number}
        </span>
        <h3 className="font-display text-xl md:text-2xl text-deep-olive leading-tight">
          {treatment.title}
        </h3>
        <p className="font-body text-sm text-warm-brown leading-relaxed flex-1">
          {treatment.description}
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
          <button
            onClick={onBookNow}
            className="font-body text-xs tracking-[0.12em] uppercase text-soft-gold hover:text-deep-olive transition-colors duration-200 focus-glow rounded-sm flex items-center gap-2 w-fit"
          >
            Book Now <span aria-hidden="true">&rarr;</span>
          </button>
          <button
            onClick={() => onViewPricing(treatment.pricing)}
            className="font-body text-xs tracking-[0.12em] uppercase text-warm-brown hover:text-deep-olive transition-colors duration-200 focus-glow rounded-sm flex items-center gap-2 w-fit"
          >
            View Pricing <span aria-hidden="true">&darr;</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function TreatmentsSection({ onBookNow, onViewPricing }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const scrollToPricing = () => {
    document.querySelector("#pricing")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="treatments" className="py-20 md:py-32 bg-ivory" style={{ borderTop: "0.5px solid #D8C3A5" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Centred header */}
        <div ref={ref} className="text-center max-w-2xl mx-auto mb-12">
          <motion.p
            className="font-body text-[10px] tracking-[0.25em] uppercase text-soft-gold mb-3"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7 }}
          >
            Treatments
          </motion.p>
          <motion.h2
            className="font-display text-4xl md:text-5xl text-deep-olive leading-[1.1] mb-4"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Treatments designed around your natural glow.
          </motion.h2>
          <motion.p
            className="font-body text-sm text-warm-brown leading-relaxed"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            Considered aesthetic treatments focused on refreshment, balance, skin quality and confidence.
          </motion.p>
        </div>

        {/* Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {TREATMENTS.map((t) => (
            <TreatmentCard
              key={t.number}
              treatment={t}
              onBookNow={onBookNow}
              onViewPricing={onViewPricing}
            />
          ))}
        </motion.div>

        {/* View Pricing link */}
        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.35 }}
        >
          <button
            onClick={scrollToPricing}
            className="inline-flex items-center gap-2 font-body text-xs tracking-[0.15em] uppercase text-warm-brown hover:text-deep-olive transition-colors duration-200 focus-glow rounded-sm"
          >
            View Full Pricing
            <span className="text-soft-gold" aria-hidden="true">&darr;</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
