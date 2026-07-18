import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaXmark, FaVolumeHigh, FaVolumeXmark, FaPlay } from "react-icons/fa6";
import RevealText from "../RevealText";

// Swap these with your real event media
import img1 from "../../../public/images/Image1.png";
import img2 from "../../../public/images/image2.png";
import img3 from "../../../public/images/Pool Party Song selection.png";
import img4 from "../../../public/images/Image4.png";
import vid1 from "../../../public/Videos/event-highlight.mp4";
import vid2 from "../../../public/Videos/Udta punjab.mp4";
import vid3 from "../../../public/Videos/lak28.mp4";
import vid4 from "../../../public/Videos/Extra - Golmaal .mp4";
import img5 from "../../../public/images/image7.png";

type Category = "All" | "Coffee Rave" | "Gym Rave" | "Running Rave" | "Bar/Club";

interface GalleryItem {
    id: number;
    type: "image" | "video";
    src: string;
    category: Exclude<Category, "All">;
    title: string;
}

const filters: Category[] = ["All", "Coffee Rave", "Gym Rave", "Running Rave", "Bar/Club"];

const galleryItems: GalleryItem[] = [
    { id: 1, type: "image", src: img5, category: "Coffee Rave", title: "" },
    { id: 2, type: "video", src: vid1, category: "Bar/Club", title: "" },
    { id: 3, type: "image", src: img2, category: "Gym Rave", title: "" },
    { id: 4, type: "image", src: img3, category: "Bar/Club", title: "" },
    { id: 5, type: "image", src: img4, category: "Running Rave", title: "" },
    { id: 6, type: "video", src: vid2, category: "Bar/Club", title: "" },
    { id: 7, type: "video", src: vid3, category: "Bar/Club", title: "" },
    { id: 8, type: "video", src: vid4, category: "Bar/Club", title: "" },
    { id: 9, type: "image", src: img1, category: "Bar/Club", title: "" },
];

// Autoplaying video used inside a grid card
const CardVideo = ({ src, className }: { src: string; className?: string }) => {
    const ref = useRef<HTMLVideoElement>(null);
    useEffect(() => {
        ref.current?.play().catch(() => { });
    }, []);
    return (
        <video ref={ref} src={src} muted loop autoPlay playsInline preload="auto" className={className} />
    );
};

const Gallery = () => {
    const [activeFilter, setActiveFilter] = useState<Category>("All");
    const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
    const [isMuted, setIsMuted] = useState(true);
    const modalVideoRef = useRef<HTMLVideoElement>(null);

    const filteredItems =
        activeFilter === "All" ? galleryItems : galleryItems.filter((item) => item.category === activeFilter);

    useEffect(() => {
        if (selectedItem?.type === "video" && modalVideoRef.current) {
            modalVideoRef.current.currentTime = 0;
            modalVideoRef.current.play().catch(console.error);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedItem]);

    const toggleMute = () => {
        setIsMuted((prev) => {
            const next = !prev;
            if (modalVideoRef.current) modalVideoRef.current.muted = next;
            return next;
        });
    };

    return (
        <section className="relative overflow-hidden bg-[#050505] py-6 lg:py-16">
            {/* Background Glow */}
            <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-red-600/10 blur-[150px]" />
            <div className="absolute -right-20 bottom-1/4 h-80 w-80 rounded-full bg-red-700/10 blur-[140px]" />

            <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-24">
                {/* Heading */}
                <div className="max-w-2xl">
                    <p className="mb-4 text-sm uppercase tracking-[8px] text-red-500">#MajorMoments</p>
                    <RevealText
                        className="text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl"
                        text="MOMENTS FROM THE FLOOR"
                    />
                    <p className="mt-6 max-w-xl text-base leading-7 text-zinc-400 lg:text-lg lg:leading-8">
                        A look back at the nights, the crowds, and the energy —
                        straight from weddings, clubs, and festivals.
                    </p>
                </div>

                {/* Filter Tabs */}
                <div className="mt-10 flex flex-wrap gap-3 lg:mt-14">
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`rounded-full border px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all ${activeFilter === filter
                                    ? "border-red-500 bg-red-600 text-white"
                                    : "border-white/15 bg-white/5 text-zinc-400 hover:border-red-500/40 hover:text-white"
                                }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                {/* Instagram-style square grid */}
                <div className="mt-10 grid grid-cols-3 lg:grid-cols-4 gap-1 lg:mt-14 lg:gap-1.5">
                    <AnimatePresence mode="popLayout">
                        {filteredItems.map((item) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                onClick={() => setSelectedItem(item)}
                                className="group relative aspect-square cursor-pointer overflow-hidden"
                            >
                                {item.type === "video" ? (
                                    <CardVideo
                                        src={item.src}
                                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                    />
                                ) : (
                                    <img
                                        src={item.src}
                                        alt={item.title}
                                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                    />
                                )}

                                {/* Video badge, Instagram-reel style */}
                                {item.type === "video" && (
                                    <div className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-black/50 backdrop-blur-sm">
                                        <FaPlay className="ml-0.5 text-[9px] text-white" />
                                    </div>
                                )}

                                {/* Hover overlay */}
                                <div className="absolute inset-0 flex items-end bg-black/0 p-3 transition-colors duration-300 group-hover:bg-black/40">
                                    <div className="translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                        <p className="text-[9px] font-bold uppercase tracking-wider text-red-500">
                                            {item.category}
                                        </p>
                                        <h3 className="text-xs font-bold text-white">{item.title}</h3>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            {/* Fullscreen Lightbox */}
            <AnimatePresence>
                {selectedItem && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedItem(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black"
                    >
                        <motion.button
                            whileHover={{ scale: 1.1, rotate: 90 }}
                            onClick={() => setSelectedItem(null)}
                            className="absolute right-6 top-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md"
                        >
                            <FaXmark />
                        </motion.button>

                        {selectedItem.type === "video" && (
                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    toggleMute();
                                }}
                                className="absolute bottom-6 right-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md"
                            >
                                {isMuted ? <FaVolumeXmark /> : <FaVolumeHigh />}
                            </motion.button>
                        )}

                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative h-full w-full"
                        >
                            {selectedItem.type === "video" ? (
                                <video
                                    ref={modalVideoRef}
                                    src={selectedItem.src}
                                    autoPlay
                                    loop
                                    playsInline
                                    muted={isMuted}
                                    controls={false}
                                    onClick={(e) => {
                                        const vid = e.currentTarget;
                                        vid.paused ? vid.play() : vid.pause();
                                    }}
                                    className="h-full w-full cursor-pointer object-contain"
                                />
                            ) : (
                                <img
                                    src={selectedItem.src}
                                    alt={selectedItem.title}
                                    className="h-full w-full object-contain"
                                />
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Gallery;