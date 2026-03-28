import { KikuyuHero } from "./components/KikuyuHero";
import { CountdownTimer } from "./components/CountdownTimer";
import { TicketCards } from "./components/TicketCards";
import { ArtistGrid } from "./components/ArtistGrid";
import { ProgrammeTabs } from "./components/ProgrammeTabs";
import { Testimonials } from "./components/Testimonials";
import { ExitIntentPopup } from "./components/ExitIntentPopup";

export default function App() {
  const festivalDate = new Date("2025-08-15T09:00:00");

  return (
    <div className="min-h-screen bg-background text-cream">
      <KikuyuHero />
      
      <main className="relative">
        {/* Subtle background image for the rest of the page */}
        <div className="fixed inset-0 z-0 pointer-events-none opacity-5">
          <img
            src="https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?q=80&w=2070&auto=format&fit=crop"
            alt="Mount Kenya National Park"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-10">
          <CountdownTimer targetDate={festivalDate} />
          
          <div className="relative">
            {/* Section Dividers */}
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-background to-transparent z-10" />
            
            <TicketCards />
            
            <div className="h-px w-full bg-gradient-to-r from-transparent via-ochre/20 to-transparent" />
            
            <ArtistGrid />
            
            <div className="h-px w-full bg-gradient-to-r from-transparent via-forest/20 to-transparent" />
            
            <ProgrammeTabs />
            
            <div className="h-px w-full bg-gradient-to-r from-transparent via-earth/20 to-transparent" />
            
            <Testimonials />
          </div>
        </div>
      </main>

      <footer className="py-12 border-t border-white/5 bg-background">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center gap-8 mb-8">
            <a href="#" className="text-cream/40 hover:text-ochre transition-colors">About</a>
            <a href="#" className="text-cream/40 hover:text-ochre transition-colors">Sponsors</a>
            <a href="#" className="text-cream/40 hover:text-ochre transition-colors">Volunteer</a>
            <a href="#" className="text-cream/40 hover:text-ochre transition-colors">Contact</a>
          </div>
          <p className="text-cream/20 text-sm">
            © 2025 Kikuyu Cultural Festival. All rights reserved. Celebrating our heritage at the heart of Mount Kenya National Park.
          </p>
        </div>
      </footer>

      <ExitIntentPopup />
    </div>
  );
}
