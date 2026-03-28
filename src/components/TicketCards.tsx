import { motion } from "motion/react";
import { Check, Ticket } from "lucide-react";
import { cn } from "../lib/utils";

interface Tier {
  name: string;
  price: string;
  features: string[];
  isPopular?: boolean;
  ticketsLeft?: number;
}

const tiers: Tier[] = [
  {
    name: "Early Bird",
    price: "KES 500",
    features: [
      "General admission",
      "Access to all stages",
      "Festival programme booklet",
    ],
    ticketsLeft: 45,
  },
  {
    name: "General",
    price: "KES 1,500",
    features: [
      "All Early Bird benefits",
      "Reserved seating area",
      "Complimentary festival T-shirt",
      "Access to VIP food court",
    ],
    isPopular: true,
    ticketsLeft: 120,
  },
  {
    name: "VIP",
    price: "KES 4,000",
    features: [
      "All General benefits",
      "VIP lounge access",
      "Meet & greet with artists",
      "Premium gift bag",
      "Preferred parking",
    ],
    ticketsLeft: 15,
  },
];

export function TicketCards() {
  return (
    <section id="tickets" className="py-24 bg-background relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 font-display">Choose Your Experience</h2>
          <p className="text-cream/60 max-w-2xl mx-auto">
            Secure your spot at the biggest cultural celebration of the year. Limited tickets available for each tier.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={cn(
                "relative flex flex-col p-8 rounded-3xl bg-white/5 border border-white/10 transition-all hover:scale-[1.02] hover:bg-white/[0.07]",
                tier.isPopular && "border-ochre/50 shadow-2xl shadow-ochre/10 scale-105 z-10"
              )}
            >
              {tier.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-ochre text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-widest">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-ochre">{tier.price}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-cream/70">
                    <Check className="h-5 w-5 text-forest shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {tier.ticketsLeft !== undefined && tier.ticketsLeft < 50 && (
                <div className="mb-6 text-xs font-medium text-earth/80 flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-earth animate-pulse" />
                  Only {tier.ticketsLeft} tickets left!
                </div>
              )}

              <button className={cn(
                "w-full py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2",
                tier.isPopular 
                  ? "bg-ochre text-white hover:bg-ochre/90" 
                  : "bg-white/10 text-cream hover:bg-white/20"
              )}>
                <Ticket className="h-5 w-5" />
                Get Tickets
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
