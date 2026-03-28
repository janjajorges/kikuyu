import { motion } from "motion/react";
import { Instagram, Music2 } from "lucide-react";

interface Artist {
  name: string;
  role: string;
  image: string;
  bio: string;
  instagram?: string;
}

const artists: Artist[] = [
  {
    name: "Mũthoni the Drummer Queen",
    role: "Headliner",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=2070&auto=format&fit=crop",
    bio: "Blending traditional Kikuyu rhythms with modern hip-hop and electronic beats.",
    instagram: "#",
  },
  {
    name: "Samidoh",
    role: "Mugithi King",
    image: "https://images.unsplash.com/photo-1525201548942-d8b8c097a700?q=80&w=2070&auto=format&fit=crop",
    bio: "The voice of modern Mugithi, bringing soulful stories to the festival stage.",
    instagram: "#",
  },
  {
    name: "Gatũndũ Cultural Dancers",
    role: "Traditional Troupe",
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=2070&auto=format&fit=crop",
    bio: "Preserving the ancient dances and songs passed down through generations.",
    instagram: "#",
  },
  {
    name: "Wahu Kagwi",
    role: "Afro-Pop Star",
    image: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=2070&auto=format&fit=crop",
    bio: "An icon of Kenyan music, celebrating heritage through contemporary pop.",
    instagram: "#",
  },
  {
    name: "Kurutu Band",
    role: "Live Folk",
    image: "https://images.unsplash.com/photo-1514525253361-bee8718a74a2?q=80&w=2070&auto=format&fit=crop",
    bio: "Masters of the traditional Kikuyu instruments and storytelling.",
    instagram: "#",
  },
  {
    name: "DJ Joe Mfalme",
    role: "Festival DJ",
    image: "https://www.the-star.co.ke/s3/the-star/public/styles/article_full/public/2021-03/dj-joe-mfalme.jpg",
    bio: "Keeping the energy high with a mix of cultural hits and global anthems.",
    instagram: "#",
  },
];

export function ArtistGrid() {
  return (
    <section id="artists" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 font-display">Featured Performers</h2>
          <p className="text-cream/60 max-w-2xl mx-auto">
            A diverse lineup of artists celebrating the past, present, and future of Kikuyu music.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {artists.map((artist, index) => (
            <motion.div
              key={artist.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-white/5 rounded-3xl p-6 border border-white/10 hover:border-ochre/30 transition-all overflow-hidden"
            >
              <div className="relative mb-6 mx-auto w-48 h-48 overflow-hidden rounded-full border-4 border-ochre/20 group-hover:border-ochre/50 transition-all">
                <img
                  src={artist.image}
                  alt={artist.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-ochre/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Music2 className="text-white h-10 w-10" />
                </div>
              </div>

              <div className="text-center">
                <span className="inline-block px-3 py-1 rounded-full bg-forest/20 text-forest text-xs font-bold uppercase tracking-wider mb-2">
                  {artist.role}
                </span>
                <h3 className="text-2xl font-bold mb-3">{artist.name}</h3>
                <p className="text-cream/60 text-sm leading-relaxed mb-6">
                  {artist.bio}
                </p>

                {artist.instagram && (
                  <a
                    href={artist.instagram}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-ochre hover:text-white transition-all"
                  >
                    <Instagram className="h-5 w-5" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
