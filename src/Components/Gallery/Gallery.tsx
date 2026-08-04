import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaXmark, FaVolumeHigh, FaVolumeXmark, FaPlay, FaArrowUpRightFromSquare } from "react-icons/fa6";
import RevealText from "../RevealText";

// Swap these with your real event media
import img1 from "../../../public/images/IMG_8993.jpeg"
import img2 from "../../../public/images/Pool Party Song selection.png";
import img3 from "../../../public/images/Image4.png";
import img4 from "../../../public/images/image7.png";
import vid1 from "../../../public/Videos/Video Project (1).mp4";
import vid2 from "../../../public/Videos/Are we ready_!.mp4";
import vid3 from "../../../public/Videos/Video Project (3).mp4";
import vid4 from "../../../public/Videos/Char Bottle Vodka gif.mp4";
import vid5 from "../../../public/Videos/IMG_6026.mp4";
import vid6 from "../../../public/Videos/Maria Maria.mp4";
import vid7 from "../../../public/Videos/Back Jump.mp4";
import vid8 from "../../../public/Videos/IMG_9007.mp4";

const DRIVE_LINK = "https://drive.google.com/drive/u/1/folders/1B924NL9_1JloC7pqtjMyoQW6AhiOsOou";
interface GalleryItem {
    id: number;
    type: "image" | "video";
    src: string;
}

const galleryItems: GalleryItem[] = [
    { id: 1, type: "image", src: img1 },
    { id: 2, type: "video", src: vid1 },
    { id: 3, type: "video", src: vid8 },
    { id: 4, type: "image", src: img2 },
    { id: 5, type: "image", src: img3 },
    { id: 6, type: "video", src: vid4 },
    { id: 7, type: "video", src: vid3 },
    { id: 8, type: "image", src: img4 },
    { id: 9, type: "video", src: vid5 },
    { id: 10, type: "video", src: vid6 },
    { id: 11, type: "video", src: vid7 },
    { id: 12, type: "video", src: vid2 },
];

// Autoplaying video used inside a grid card
const CardVideo = ({ src, className }: { src: string; className?: string }) => {
    const ref = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const video = ref.current;
        if (!video) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    video.play().catch(() => { });
                } else {
                    video.pause();
                }
            },
            { threshold: 0.3 }
        );

        observer.observe(video);
        return () => observer.disconnect();
    }, []);

    return (
        <video ref={ref} src={src} muted loop playsInline preload="metadata" className={className} />
    );
};

const Gallery = () => {
    const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
    const [isMuted, setIsMuted] = useState(true);
    const [isMobile, setIsMobile] = useState(false);
    const modalVideoRef = useRef<HTMLVideoElement>(null);

    const filteredItems = galleryItems.slice(0, isMobile ? 9 : 12);

    useEffect(() => {
        const checkScreen = () => setIsMobile(window.innerWidth < 1024);
        checkScreen();
        window.addEventListener("resize", checkScreen);
        return () => window.removeEventListener("resize", checkScreen);
    }, []);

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
                                        loading="lazy" decoding="async"
                                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                    />
                                )}

                                {/* Video badge, Instagram-reel style */}
                                {item.type === "video" && (
                                    <div className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-black/50 backdrop-blur-sm">
                                        <FaPlay className="ml-0.5 text-[9px] text-white" />
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* View More -> Google Drive */}
                <div className="mt-10 flex justify-center lg:mt-14">
                    <motion.a
                        href={DRIVE_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.97 }}
                        className="group inline-flex items-center gap-2 rounded-full border border-red-500/40 bg-red-600/10 px-8 py-3 text-xs font-semibold uppercase tracking-[3px] text-white transition-colors hover:bg-red-600 hover:border-red-500"
                    >
                        View More
                        <FaArrowUpRightFromSquare className="text-[10px] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </motion.a>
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
                                <video autoPlay loop muted playsInline preload="metadata"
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
                                    loading="lazy" decoding="async"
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