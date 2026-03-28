import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Mail, Gift } from "lucide-react";

export function ExitIntentPopup() {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    let exitIntent = false;

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !exitIntent && !sessionStorage.getItem("exitIntentShown")) {
        exitIntent = true;
        setShow(true);
        sessionStorage.setItem("exitIntentShown", "true");
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Email captured:", email);
    setIsSubmitted(true);
    setTimeout(() => setShow(false), 3000);
  };

  return (
    <AnimatePresence>
      {show && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            onClick={() => setShow(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md p-4"
          >
            <div className="relative bg-background border border-ochre/30 rounded-3xl p-8 shadow-2xl overflow-hidden">
              {/* Background Glow */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-ochre/20 blur-3xl rounded-full" />
              
              <button
                onClick={() => setShow(false)}
                className="absolute top-4 right-4 text-cream/40 hover:text-cream transition-colors"
              >
                <X className="h-6 w-6" />
              </button>

              {!isSubmitted ? (
                <>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-14 w-14 rounded-2xl bg-ochre/20 flex items-center justify-center">
                      <Gift className="h-8 w-8 text-ochre" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-cream font-display">
                        Wait! Don't Miss Out
                      </h3>
                      <p className="text-cream/60">
                        Get 10% off your first ticket
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-cream/30" />
                      <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-cream focus:outline-none focus:border-ochre/50 transition-all"
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-ochre to-earth py-4 rounded-xl font-bold text-white shadow-lg shadow-ochre/20 hover:scale-[1.02] transition-all"
                    >
                      Claim My Discount
                    </button>
                  </form>

                  <p className="text-[10px] text-cream/30 mt-6 text-center uppercase tracking-widest">
                    Join 5,000+ festival enthusiasts. Unsubscribe anytime.
                  </p>
                </>
              ) : (
                <div className="text-center py-8">
                  <div className="h-20 w-20 rounded-full bg-forest/20 flex items-center justify-center mx-auto mb-6">
                    <CheckIcon className="h-10 w-10 text-forest" />
                  </div>
                  <h3 className="text-2xl font-bold text-cream mb-2">You're on the list!</h3>
                  <p className="text-cream/60">Check your email for your discount code.</p>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="3" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
