import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import RevealText from "../RevealText";
import bgVideo from "../../../public/Videos/Video Project (7).mp4";
import event1 from "../../../public/images/Coffe Rave (ATMH)- 31_05_26.png";
import event2 from "../../../public/images/Coffee Rave (ATMH) -31_05_26 2.png";
import event3 from "../../../public/images/Drink and Dive - B.Major (1).png";
import event4 from "../../../public/images/POOL Party (AQUA) - 31_05_26.png";
import event5 from "../../../public/images/image8.png";
import event6 from "../../../public/images/image9.png";
import event7 from "../../../public/images/image10.png";
import event8 from "../../../public/images/image11.png";
import event9 from "../../../public/images/image12.png";

const highlights = [
    { image: event1 },
    { image: event3 },
    { image: event4 },
    { image: event2 },
    { image: event8 },
    { image: event5 },
    { image: event6 },
    { image: event7 },
    { image: event9 },
];
const N = highlights.length;
const railItems = [...highlights, ...highlights, ...highlights];

const LiveMoments = () => {
    const scrollRef = useRef<HTMLDivElement | null>(null);
    const [absoluteIndex, setAbsoluteIndex] = useState(N);
    const recentering = useRef(false);

    const activeIndex = ((absoluteIndex % N) + N) % N;

    const getCardWidth = () => {
        const el = scrollRef.current;
        if (!el) return 0;
        return el.scrollWidth / railItems.length;
    };

    const scrollToIndex = (index: number, smooth = true) => {
        const el = scrollRef.current;
        if (!el) return;
        const cardWidth = getCardWidth();
        el.scrollTo({ left: cardWidth * index, behavior: smooth ? "smooth" : "auto" });
    };

    // start centered, no animation
    useEffect(() => {
        requestAnimationFrame(() => scrollToIndex(N, false));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const recenterIfNeeded = (index: number) => {
        // if we've drifted into the first or third copy, silently snap back to the middle copy
        if (index < N * 0.5) {
            const recentered = index + N;
            recentering.current = true;
            setAbsoluteIndex(recentered);
            requestAnimationFrame(() => scrollToIndex(recentered, false));
        } else if (index >= N * 2.5) {
            const recentered = index - N;
            recentering.current = true;
            setAbsoluteIndex(recentered);
            requestAnimationFrame(() => scrollToIndex(recentered, false));
        }
    };

    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;

        const handleScrollEnd = () => {
            if (recentering.current) {
                recentering.current = false;
                return;
            }
            recenterIfNeeded(absoluteIndex);
        };

        el.addEventListener("scrollend", handleScrollEnd);
        return () => el.removeEventListener("scrollend", handleScrollEnd);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [absoluteIndex]);

    const handleManualScroll = () => {
        const el = scrollRef.current;
        if (!el) return;
        const cardWidth = getCardWidth();
        if (cardWidth === 0) return;
        const index = Math.round(el.scrollLeft / cardWidth);
        setAbsoluteIndex(index);
    };

    const goPrev = () => {
        const next = absoluteIndex - 1;
        setAbsoluteIndex(next);
        scrollToIndex(next);
    };

    const goNext = () => {
        const next = absoluteIndex + 1;
        setAbsoluteIndex(next);
        scrollToIndex(next);
    };

    const goToDot = (dotIndex: number) => {
        // move to nearest occurrence of that card relative to current position
        const base = Math.floor(absoluteIndex / N) * N;
        const target = base + dotIndex;
        setAbsoluteIndex(target);
        scrollToIndex(target);
    };

    return (
        <section className="relative overflow-hidden">
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-x-0 top-0 z-0 h-[70vh] w-full object-cover object-center"
            >
                <source src={bgVideo} type="video/mp4" />
            </video>

            <div className="absolute inset-x-0 bottom-0 z-[1] h-[20vh] bg-gradient-to-b from-transparent to-[#050505]/50" style={{ top: "50vh" }} />

            <div className="relative z-10 mx-auto max-w-7xl px-6 mt-[55vh] lg:mt-[55vh]">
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

                    <div className="relative">
                        <button
                            onClick={goPrev}
                            aria-label="Previous"
                            className="absolute left-0 top-1/2 z-20 hidden -translate-x-4 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/60 p-3 text-white backdrop-blur-sm transition hover:bg-black/80 lg:flex"
                        >
                            <ChevronLeft size={22} />
                        </button>

                        <button
                            onClick={goNext}
                            aria-label="Next"
                            className="absolute right-0 top-1/2 z-20 hidden translate-x-4 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/60 p-3 text-white backdrop-blur-sm transition hover:bg-black/80 lg:flex"
                        >
                            <ChevronRight size={22} />
                        </button>

                        <div
                            ref={scrollRef}
                            onScroll={handleManualScroll}
                            className="flex gap-4 overflow-x-auto overflow-y-visible snap-x snap-mandatory pb-4 pt-2 [&::-webkit-scrollbar]:hidden lg:gap-6"
                            style={{ scrollbarWidth: "none", touchAction: "pan-x" }}
                        >
                            {railItems.map((item, index) => (
                                <div
                                    key={`${item.image}-${index}`}
                                    className="group relative aspect-[3/4] w-[60%] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/10 transition-transform duration-500 lg:w-[23%] lg:hover:-translate-y-2"
                                >
                                    <img
                                        loading="lazy" decoding="async"
                                        src={item.image}
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-4 flex justify-center gap-2 lg:hidden">
                        {highlights.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => goToDot(index)}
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