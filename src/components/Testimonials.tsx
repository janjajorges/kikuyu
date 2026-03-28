import { motion } from "motion/react";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "James Kamau",
    role: "Cultural Historian",
    text: "The most authentic representation of our culture I've seen in years. A must-attend for every young Kikuyu.",
    image: "https://picsum.photos/seed/user1/100/100",
  },
  {
    name: "Sarah Wanjiku",
    role: "Festival Attendee 2024",
    text: "The food, the music, the energy—it was magical. I've already booked my tickets for 2025!",
    image: "https://picsum.photos/seed/user2/100/100",
  },
  {
    name: "David Maina",
    role: "Sponsor",
    text: "Supporting this festival is supporting the preservation of our identity. Proud to be a part of it.",
    image: "https://picsum.photos/seed/user3/100/100",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 font-display">Voices of the Community</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative p-8 rounded-3xl bg-white/5 border border-white/10"
            >
              <Quote className="absolute top-6 right-8 h-12 w-12 text-ochre/10" />
              
              <p className="text-cream/80 italic mb-8 relative z-10">
                "{t.text}"
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-12 h-12 rounded-full border-2 border-ochre/30"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-cream">{t.name}</h4>
                  <p className="text-xs text-cream/40 uppercase tracking-wider">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
