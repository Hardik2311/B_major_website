import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import RevealText from "../RevealText";
import bgVideo from "../../../public/Videos/event-highlight.mp4";
import event1 from "../../../public/images/Coffe Rave (ATMH)- 31_05_26.png";
import event2 from "../../../public/images/Coffee Rave (ATMH) -31_05_26 2.png";
import event3 from "../../../public/images/Drink and Dive - B.Major (1).png";
import event4 from "../../../public/images/POOL Party (AQUA) - 31_05_26.png";

const highlights = [
    { image: event1, title: "Sunburn Arena", city: "Goa", year: "2025" },
    { image: event2, title: "Club Kitty Su", city: "Delhi", year: "2025" },
    { image: event3, title: "Royal Wedding", city: "Udaipur", year: "2024" },
    { image: event4, title: "Corporate Gala", city: "Mumbai", year: "2024" },
];

const LiveMoments = () => {
    const scrollRef = useRef<HTMLDivElement | null>(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [totalDots, setTotalDots] = useState(1);

    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;

        const calculateDots = () => {
            const maxScroll = el.scrollWidth - el.clientWidth;
            const cardWidth = el.scrollWidth / highlights.length;
            const stops = maxScroll <= 0 ? 1 : Math.round(maxScroll / cardWidth) + 1;
            setTotalDots(stops);
        };

        calculateDots();
        window.addEventListener("resize", calculateDots);
        return () => window.removeEventListener("resize", calculateDots);
    }, []);

    const handleScroll = () => {
        const el = scrollRef.current;
        if (!el) return;

        const maxScroll = el.scrollWidth - el.clientWidth;
        if (maxScroll <= 0) {
            setActiveIndex(0);
            return;
        }

        const progress = el.scrollLeft / maxScroll;
        const index = Math.round(progress * (totalDots - 1));
        setActiveIndex(Math.min(Math.max(index, 0), totalDots - 1));
    };

    const scrollToCard = (index: number) => {
        const el = scrollRef.current;
        if (!el) return;

        const maxScroll = el.scrollWidth - el.clientWidth;
        const target = totalDots <= 1 ? 0 : (maxScroll * index) / (totalDots - 1);
        el.scrollTo({ left: target, behavior: "smooth" });
        setActiveIndex(index);
    };

    return (
        <section className="relative overflow-hidden">
            {/* Background Video — occupies only the top half of the section (0.5 page) */}
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-x-0 top-0 z-0 h-[70vh] w-full object-cover"
            >
                <source src={bgVideo} type="video/mp4" />
            </video>

            {/* Just a soft fade at the bottom edge of the video so it blends into the solid bg below — no darkening over the video itself */}
            <div className="absolute inset-x-0 bottom-0 z-[1] h-[20vh] bg-gradient-to-b from-transparent to-[#050505]/50" style={{ top: "50vh" }} />

            {/* Content — sits entirely below the video, in the remaining 1 page */}
            <div className="relative z-10 mx-auto max-w-7xl px-6 mt-[55vh] lg:mt-[55vh]">
                {/* Content Block — heading + cards together take the full page (1 page) below the video */}
                <div className="flex flex-col justify-center py-10 lg:min-h-[100vh] lg:py-16">
                    <div className="mb-6 lg:mb-8">
                        <p className="mb-4 text-sm uppercase tracking-[8px] text-red-600">
                            #MajorShows
                        </p>

                        <RevealText
                            className="text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl"
                            text="FELT LIVE, REMEMBERED FOREVER"
                        />

                        <p className="mt-6 text-base leading-7 text-zinc-300 lg:mt-8 lg:text-lg lg:leading-8">
                            Every set builds a night that stays with people long after
                            the lights go down. Here's a glimpse from the floor — real
                            crowds, real energy, no edits needed.
                        </p>
                    </div>

                    {/* Mobile: horizontal scroll, 3 cards per screen. Desktop: normal 4-col grid */}
                    <div
                        ref={scrollRef}
                        onScroll={handleScroll}
                        className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:pb-0"
                        style={{ scrollbarWidth: "none", touchAction: "pan-x" }}
                    >
                        {highlights.map((item, index) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                whileHover={{ y: -8 }}
                                className="group relative aspect-[3/4] w-[60%] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/10 lg:w-auto lg:shrink"
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />

                                {/* Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
                            </motion.div>
                        ))}
                    </div>

                    {/* Scroll indicator dots — mobile only */}
                    <div className="mt-4 flex justify-center gap-2 lg:hidden">
                        {Array.from({ length: totalDots }).map((_, index) => (
                            <button
                                key={index}
                                onClick={() => scrollToCard(index)}
                                aria-label={`Go to card ${index + 1}`}
                                className={`h-1.5 rounded-full transition-all duration-300 ${activeIndex === index
                                    ? "w-6 bg-red-500"
                                    : "w-1.5 bg-white/25"
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LiveMoments;