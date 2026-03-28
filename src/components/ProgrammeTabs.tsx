import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Clock, MapPin, Users } from "lucide-react";
import { cn } from "../lib/utils";

const programme = [
  {
    day: "Day 1: Heritage",
    date: "August 15, 2025",
    events: [
      {
        time: "09:00 AM",
        title: "Opening Ceremony",
        location: "Main Stage",
        description: "Traditional prayers and official opening by community elders.",
      },
      {
        time: "11:30 AM",
        title: "Kikuyu Cuisine Showcase",
        location: "Food Village",
        description: "Live cooking demonstrations of Mukimo, Githeri, and more.",
      },
      {
        time: "02:00 PM",
        title: "Folk Storytelling",
        location: "The Fig Tree Circle",
        description: "Ancient legends and proverbs shared by master storytellers.",
      },
      {
        time: "07:00 PM",
        title: "Mugithi Night",
        location: "Main Stage",
        description: "A night of soulful acoustic music and community dancing.",
      },
    ],
  },
  {
    day: "Day 2: Celebration",
    date: "August 16, 2025",
    events: [
      {
        time: "10:00 AM",
        title: "Traditional Sports",
        location: "Festival Field",
        description: "Archery, wrestling, and traditional games for all ages.",
      },
      {
        time: "01:00 PM",
        title: "Fashion & Adornment",
        location: "Culture Pavilion",
        description: "Showcasing traditional attire and modern cultural fusion.",
      },
      {
        time: "04:00 PM",
        title: "Grand Finale Concert",
        location: "Main Stage",
        description: "The biggest names in Kikuyu music performing live.",
      },
      {
        time: "09:00 PM",
        title: "Closing Fireworks",
        location: "Skyline",
        description: "A spectacular end to the festival celebration.",
      },
    ],
  },
];

export function ProgrammeTabs() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="programme" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 font-display">Festival Programme</h2>
          <p className="text-cream/60 max-w-2xl mx-auto">
            Two days of immersive cultural experiences. Plan your journey through our heritage.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center gap-4 mb-12">
            {programme.map((day, index) => (
              <button
                key={day.day}
                onClick={() => setActiveTab(index)}
                className={cn(
                  "px-8 py-3 rounded-full font-bold transition-all",
                  activeTab === index
                    ? "bg-ochre text-white shadow-lg shadow-ochre/20"
                    : "bg-white/5 text-cream/60 hover:bg-white/10"
                )}
              >
                {day.day}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="text-center mb-8">
                <p className="text-ochre font-medium">{programme[activeTab].date}</p>
              </div>

              {programme[activeTab].events.map((event, idx) => (
                <div
                  key={idx}
                  className="group flex flex-col md:flex-row gap-6 p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/[0.08] transition-all"
                >
                  <div className="md:w-32 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-white/10 pb-4 md:pb-0 md:pr-6">
                    <Clock className="h-5 w-5 text-ochre mb-2" />
                    <span className="font-bold text-cream">{event.time}</span>
                  </div>

                  <div className="flex-grow">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-cream">{event.title}</h3>
                      <span className="flex items-center gap-1 text-xs text-forest font-medium px-2 py-0.5 rounded bg-forest/10">
                        <MapPin className="h-3 w-3" />
                        {event.location}
                      </span>
                    </div>
                    <p className="text-cream/60 text-sm leading-relaxed">
                      {event.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-center">
                    <button className="p-2 rounded-full bg-white/5 hover:bg-ochre/20 text-cream/40 hover:text-ochre transition-all">
                      <Users className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
