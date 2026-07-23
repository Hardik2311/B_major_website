import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowRightLong } from "react-icons/fa6";
import djImage1 from "../../../public/images/Image1.png";
import djImage2 from "../../../public/images/image2.png";
import djImage3 from "../../../public/images/Image3.png";
import RevealText from "../RevealText";

const slideImages = [djImage1, djImage2, djImage3];

const Intro = () => {
    const genres = ["Open format", "House", "Hip-Hop", "Bollywood", "DHH", "Commercial", "AFRO"];
    const [current, setCurrent] = useState(0);

    const handleBookNow = () => {
        const section = document.getElementById("bookNow");
        if (section) {
            section.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slideImages.length);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative min-h-screen overflow-hidden bg-[#050505]">
            {/* Background Glow */}
            <div className="absolute -left-32 top-24 h-96 w-96 rounded-full bg-red-600/20 blur-[150px]" />
            <div className="absolute bottom-10 right-0 h-[450px] w-[450px] rounded-full bg-red-700/20 blur-[180px]" />

            {/* IMAGE SLIDESHOW — top half of the page only, LiveMoments style */}
            <div className="absolute inset-x-0 top-0 z-0 h-[52vh] w-full overflow-hidden lg:h-[62vh]">
                {/* Mobile image slideshow */}
                <div className="absolute inset-0 lg:hidden">
                    <AnimatePresence mode="sync">
                        <motion.img
                            key={`mobile-${current}`}
                            src={slideImages[current]}
                            alt="DJ"
                            initial={{ opacity: 0, scale: 1.05 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1.2, ease: "easeInOut" }}
                            className="absolute inset-0 h-full w-full object-cover object-[center_15%]"
                        />
                    </AnimatePresence>
                </div>

                {/* Desktop image slideshow */}
                <div className="absolute inset-0 hidden lg:block">
                    <AnimatePresence mode="sync">
                        <motion.img
                            key={`desktop-${current}`}
                            src={slideImages[current]}
                            alt="DJ"
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{ opacity: 1, scale: 1.05 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1.2, ease: "easeInOut" }}
                            className="absolute inset-0 h-full w-full object-cover object-[center_30%]"
                        />
                    </AnimatePresence>
                </div>

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/10 lg:bg-black/20" />

                {/* Bottom fade — blends image into the section bg, jaise LiveMoments me video fade hota hai */}
                <div className="absolute inset-x-0 bottom-0 h-[22vh] bg-gradient-to-b from-transparent to-[#050505]" />
            </div>

            {/* CONTENT — neeche wale half me, apni poori height ke saath */}
            <div className="relative z-20 mx-auto flex max-w-7xl flex-col px-6 pb-8 pt-[44vh] lg:px-24 lg:pb-6 lg:pt-[46vh]">
                <motion.div
                    initial={{ opacity: 0, x: 0 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    className="relative z-30 w-full"
                >
                    <p className="mb-3 text-xs uppercase tracking-[6px] text-red-500 lg:mb-4 lg:text-sm lg:tracking-[8px]">
                        Who Am I
                    </p>

                    <RevealText
                        className="text-3xl font-black leading-tight text-white sm:text-5xl lg:text-6xl"
                        text="TURNING EVERY BEAT INTO AN EXPERIENCE"
                    />

                    <p className="mt-4 max-w-xl text-sm leading-6 text-zinc-300 lg:mt-8 lg:text-lg lg:leading-8 lg:text-zinc-400">
                        I'm a professional DJ dedicated to creating unforgettable
                        musical experiences.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-3 lg:mt-10">
                        {genres.map((genre) => (
                            <motion.span
                                key={genre}
                                whileHover={{ scale: 1.08, y: -2 }}
                                className="rounded-full border border-red-500/30 bg-white/5 px-4 py-2 text-xs uppercase tracking-wider text-zinc-300 backdrop-blur-md"
                            >
                                {genre}
                            </motion.span>
                        ))}
                    </div>

                    {/* Stats */}
                    <div className="mt-6 grid grid-cols-4 gap-3 lg:mt-14 lg:gap-8">
                        {[
                            { number: "50+", title: "Events" },
                            { number: "2+", title: "Years behind the deck" },
                            { number: "5K+", title: "Audience" },
                            { number: "3+", title: "Cities Played" },
                        ].map((item) => (
                            <motion.div
                                whileHover={{ y: -6, scale: 1.05 }}
                                key={item.title}
                                className="rounded-2xl border border-red-500/20 bg-white/5 p-3 backdrop-blur-md lg:p-6"
                            >
                                <h2 className="text-xl font-black text-red-500 lg:text-4xl">
                                    {item.number}
                                </h2>
                                <p className="mt-1 text-center text-[10px] uppercase tracking-widest text-zinc-400 lg:mt-2 lg:text-sm">
                                    {item.title}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Buttons */}
                    <div className="mt-6 flex flex-wrap items-center gap-4 lg:mt-12">
                        <motion.button
                            whileHover={{ scale: 1.05, y: -3 }}
                            whileTap={{ scale: 0.95 }}
                            className="group inline-flex items-center gap-3 rounded-full border border-red-500 bg-red-600 px-5 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-all hover:bg-red-500 lg:gap-4 lg:px-7 lg:py-4 lg:text-base"
                            onClick={handleBookNow}
                        >
                            Book Now
                            <FaArrowRightLong className="transition group-hover:translate-x-2" />
                        </motion.button>

                        <motion.a
                            href="https://drive.google.com/drive/u/1/folders/1B924NL9_1JloC7pqtjMyoQW6AhiOsOou"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05, y: -3 }}
                            whileTap={{ scale: 0.95 }}
                            className="group inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold uppercase tracking-wider text-white backdrop-blur-md transition-all hover:border-red-500/40 hover:bg-white/10 lg:gap-4 lg:px-7 lg:py-4 lg:text-base"
                        >
                            Press Kit
                            <FaArrowRightLong className="transition group-hover:translate-x-2" />
                        </motion.a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Intro;