"use client";

import { motion } from "motion/react";
import { Circle } from "lucide-react";
import { cn } from "../lib/utils";

function CulturalShape({
    className,
    delay = 0,
    width = 400,
    height = 100,
    rotate = 0,
    gradient = "from-ochre/[0.15]",
}: {
    className?: string;
    delay?: number;
    width?: number;
    height?: number;
    rotate?: number;
    gradient?: string;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: -150, rotate: rotate - 15 }}
            animate={{ opacity: 1, y: 0, rotate: rotate }}
            transition={{
                duration: 2.4,
                delay,
                ease: [0.23, 0.86, 0.39, 0.96],
                opacity: { duration: 1.2 },
            }}
            className={cn("absolute", className)}
        >
            <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{
                    duration: 12,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                }}
                style={{ width, height }}
                className="relative"
            >
                <div
                    className={cn(
                        "absolute inset-0 rounded-full",
                        "bg-gradient-to-r to-transparent",
                        gradient,
                        "backdrop-blur-[2px] border-2 border-white/[0.15]",
                        "shadow-[0_8px_32px_0_rgba(200,137,42,0.2)]"
                    )}
                />
            </motion.div>
        </motion.div>
    );
}

interface KikuyuHeroProps {
    badge?: string;
    title1?: string;
    title2?: string;
    description?: string;
    ctaText?: string;
    ctaLink?: string;
}

export function KikuyuHero({
    badge = "Mũthenya wa Agĩkũyũ",
    title1 = "Celebrate Our Heritage",
    title2 = "Kikuyu Cultural Festival 2025",
    description = "Join thousands in a celebration of Kikuyu culture, music, dance, and tradition at the heart of Mount Kenya National Park.",
    ctaText = "Get Your Tickets",
    ctaLink = "#tickets",
}: KikuyuHeroProps) {
    const fadeUpVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: (i: number) => ({
            opacity: 1,
            y: 0,
            transition: {
                duration: 1,
                delay: 0.5 + i * 0.2,
                ease: [0.25, 0.4, 0.25, 1],
            },
        }),
    };

    return (
        <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-background">
            {/* Mount Kenya National Park Background Image */}
            <motion.div 
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 10, ease: "easeOut" }}
                className="absolute inset-0 z-0"
            >
                <img
                    src="https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?q=80&w=2070&auto=format&fit=crop"
                    alt="Mount Kenya National Park"
                    className="w-full h-full object-cover opacity-50"
                    referrerPolicy="no-referrer"
                />
                {/* Dark gradient overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/40 to-background" />
            </motion.div>

            {/* Cultural gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-forest/[0.15] via-transparent to-earth/[0.15] blur-3xl" />

            {/* Animated cultural shapes */}
            <div className="absolute inset-0 overflow-hidden">
                <CulturalShape
                    delay={0.3}
                    width={600}
                    height={140}
                    rotate={12}
                    gradient="from-forest/[0.2]"
                    className="left-[-10%] md:left-[-5%] top-[15%] md:top-[20%]"
                />
                <CulturalShape
                    delay={0.5}
                    width={500}
                    height={120}
                    rotate={-15}
                    gradient="from-earth/[0.2]"
                    className="right-[-5%] md:right-[0%] top-[70%] md:top-[75%]"
                />
                <CulturalShape
                    delay={0.4}
                    width={300}
                    height={80}
                    rotate={-8}
                    gradient="from-ochre/[0.2]"
                    className="left-[5%] md:left-[10%] bottom-[5%] md:bottom-[10%]"
                />
                <CulturalShape
                    delay={0.6}
                    width={200}
                    height={60}
                    rotate={20}
                    gradient="from-cream/[0.1]"
                    className="right-[15%] md:right-[20%] top-[10%] md:top-[15%]"
                />
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 md:px-6">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Badge */}
                    <motion.div
                        custom={0}
                        variants={fadeUpVariants}
                        initial="hidden"
                        animate="visible"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] border border-ochre/[0.3] mb-8 md:mb-12"
                    >
                        <Circle className="h-2 w-2 fill-earth/80" />
                        <span className="text-sm text-cream/80 tracking-wide font-medium">
                            {badge}
                        </span>
                    </motion.div>

                    {/* Main Headline */}
                    <motion.div
                        custom={1}
                        variants={fadeUpVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold mb-6 md:mb-8 tracking-tight font-display">
                            <span className="text-white">
                                {title1}
                            </span>
                            <br />
                            <span className="text-white">
                                {title2}
                            </span>
                        </h1>
                    </motion.div>

                    {/* Description */}
                    <motion.div
                        custom={2}
                        variants={fadeUpVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <p className="text-base sm:text-lg md:text-xl text-cream/60 mb-8 leading-relaxed font-light tracking-wide max-w-2xl mx-auto px-4">
                            {description}
                        </p>
                    </motion.div>

                    {/* CTA Button */}
                    <motion.div
                        custom={3}
                        variants={fadeUpVariants}
                        initial="hidden"
                        animate="visible"
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                    >
                        <a
                            href={ctaLink}
                            className="bg-gradient-to-r from-ochre to-earth hover:from-ochre/90 hover:to-earth/90 text-white font-semibold px-8 py-4 text-lg rounded-full shadow-2xl shadow-ochre/20 transition-all hover:scale-105"
                        >
                            {ctaText}
                        </a>
                        <a
                            href="#programme"
                            className="border border-cream/20 text-cream hover:bg-cream/10 px-8 py-4 text-lg rounded-full transition-all"
                        >
                            View Programme
                        </a>
                    </motion.div>
                </div>
            </div>

            {/* Vignette effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/80 pointer-events-none" />
        </div>
    );
}
