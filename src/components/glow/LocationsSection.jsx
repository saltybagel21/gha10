import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin } from "lucide-react";

const LOCATIONS = [
  {
    name: "NuSkinnovation Cape Town",
    address: "V&A Waterfront, Portswood Ridge, Level P3",
    hours: "Wednesday - Friday",
    link: "https://www.fresha.com/a/nuskinnovation-cape-town-cape-town-nuskinnovation-cape-town-kuk7j2hm",
    label: "Book This Location",
    ariaLabel: "Book NuSkinnovation Cape Town on Fresha",
  },
  {
    name: "Wax On Wax Off Cape Town",
    address: "13 Regent Road, 1st Floor, Sea Point",
    hours: "Monday - Tuesday",
    link: "https://www.fresha.com/a/wax-on-wax-off-cape-town-13-regent-road-xm6ovq5f",
    label: "Book This Location",
    ariaLabel: "Book Wax On Wax Off Cape Town on Fresha",
  },
];

export default function LocationsSection({ onBookNow }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="locations" className="py-20 md:py-32 bg-ivory" style={{ borderTop: "0.5px solid #D8C3A5" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div ref={ref} className="text-center max-w-xl mx-auto mb-12">
          <motion.p
            className="font-body text-[10px] tracking-[0.25em] uppercase text-soft-gold mb-3"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7 }}
          >
            Locations
          </motion.p>
          <motion.h2
            className="font-display text-4xl md:text-5xl text-deep-olive leading-[1.1] mb-4"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Two calm Cape Town spaces for considered care.
          </motion.h2>
          <motion.p
            className="font-body text-sm text-warm-brown leading-relaxed"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            Choose the location that best suits your week, or open the booking selector to compare both.
          </motion.p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {LOCATIONS.map((location) => (
            <article
              key={location.name}
              className="bg-cream rounded-xl p-6 md:p-8 transition-all duration-300 hover:shadow-lg"
              style={{ border: "0.5px solid #D8C3A5" }}
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-champagne/35 flex items-center justify-center flex-shrink-0">
                  <MapPin size={17} className="text-soft-gold" />
                </div>
                <div>
                  <h3 className="font-display text-2xl text-deep-olive leading-tight mb-2">
                    {location.name}
                  </h3>
                  <p className="font-body text-sm text-warm-brown leading-relaxed">
                    {location.address}
                  </p>
                  <p className="font-body text-xs tracking-[0.16em] uppercase text-soft-gold mt-4">
                    {location.hours}
                  </p>
                </div>
              </div>
              <a
                href={location.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={location.ariaLabel}
                className="mt-7 inline-flex w-full justify-center font-body text-xs tracking-[0.14em] uppercase bg-deep-olive text-cream px-6 py-3.5 rounded-lg hover:bg-warm-brown transition-all duration-300 focus-glow"
              >
                {location.label}
              </a>
            </article>
          ))}
        </motion.div>

        {onBookNow && (
          <motion.div
            className="text-center mt-10"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <button
              onClick={onBookNow}
              className="font-body text-xs tracking-[0.16em] uppercase text-warm-brown hover:text-deep-olive transition-colors duration-200 focus-glow rounded-sm"
            >
              Open Booking Selector
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
