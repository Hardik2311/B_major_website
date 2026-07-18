import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import heroImg from "../../../public/images/Hero.png";
import { FaInstagram, FaYoutube, FaFacebookF } from "react-icons/fa6";

type IconProps = { className?: string };

interface SocialLinkProps {
    href: string;
    label: string;
    icon: React.FC<IconProps>;
}

const SocialLink: React.FC<SocialLinkProps> = ({ href, label, icon: Icon }) => (
    <motion.a
        href={href}
        aria-label={label}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex h-10 w-10 items-center justify-center text-white/70"
        whileHover="hover"
        initial="rest"
        animate="rest"
    >
        <motion.span
            variants={{ rest: { scale: 1, opacity: 0 }, hover: { scale: 1, opacity: 1 } }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 rounded-full border border-[--accent] [--accent:#ff2d2d]"
        />
        <motion.span
            variants={{ rest: { color: "rgba(255,255,255,0.7)", y: 0 }, hover: { color: "#ffffff", y: -2 } }}
            transition={{ duration: 0.2 }}
            className="relative"
        >
            <Icon className="h-4 w-4" />
        </motion.span>
    </motion.a>
);

const headingVariants: Variants = {
    hidden: { y: 70, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
};

const fadeVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 1, ease: "easeOut" } },
};

const Hero: React.FC = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const [imgError, setImgError] = useState(false);

    useEffect(() => {
        const id = "bmajor-display-font";
        if (document.getElementById(id)) return;
        const link = document.createElement("link");
        link.id = id;
        link.rel = "stylesheet";
        link.href = "https://fonts.googleapis.com/css2?family=Anton&display=swap";
        document.head.appendChild(link);
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative h-full w-full overflow-hidden bg-black text-white"
        >
            <div className="absolute inset-0">
                <motion.div
                    className="absolute inset-0"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.5 }}
                >
                    {/* GSAP zoom target — no idle motion, fully scroll-controlled */}
                    <div
                        className="hero-zoom-layer h-full w-full"
                        style={{ willChange: "transform" }}
                    >
                        {!imgError ? (
                            <img
                                src={heroImg}
                                alt="B.Major"
                                onError={() => setImgError(true)}
                                className="h-full w-full object-cover object-[40%_center]"
                            />
                        ) : (
                            <div className="h-full w-full bg-gradient-to-br from-neutral-900 via-black to-neutral-900" />
                        )}
                    </div>
                </motion.div>
            </div>

            {/* Overlays — stronger on the left/bottom where text sits */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/70 via-black/25 to-transparent" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/10 sm:from-black/55" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_60%,rgba(0,0,0,0.3)_100%)]" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_20%_35%,rgba(255,45,45,0.10),transparent_65%)]" />

            {/* Top-left tag */}
            <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeVariants}
                className="absolute left-5 top-6 sm:left-12 sm:top-10 lg:left-16"
            >
                <span className="text-xs font-semibold uppercase tracking-[0.35em] text-white/80">
                    DJ / Guitarist / Event Curator
                </span>
                <div className="mt-2 h-[2px] w-10 bg-[#ff2d2d]" />
            </motion.div>

            <div className="absolute inset-x-0 bottom-8 px-4 text-center sm:bottom-16 sm:px-8 lg:bottom-6">
                <motion.h1
                    initial="hidden"
                    animate="visible"
                    variants={headingVariants}
                    style={{ fontFamily: "'Anton', sans-serif" }}
                    className="select-none text-[64px] leading-[0.9] tracking-tight text-white sm:text-[110px] lg:text-[140px] xl:text-[130px]"
                >
                    B
                    <span
                        style={{ backgroundColor: "#ff2d2d" }}
                        className="mx-1 inline-block h-3 w-3 rounded-full align-baseline sm:h-4 sm:w-4"
                    />
                    MAJOR
                </motion.h1>

                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeVariants}
                    transition={{ delay: 0.55, duration: 0.9 }}
                    className="mt-2 overflow-hidden sm:mt-4"
                >
                    <div className="block sm:hidden whitespace-nowrap">
                        <div className="inline-flex animate-marquee">
                            <span className="mr-10 text-[9px] font-medium uppercase tracking-[0.12em] text-[#ff2d2d]">
                                Open Format • Bollywood • EDM • Commercial • Tech House
                            </span>
                            <span className="mr-10 text-[9px] font-medium uppercase tracking-[0.12em] text-[#ff2d2d]">
                                Open Format • Bollywood • EDM • Commercial • Tech House
                            </span>
                        </div>
                    </div>

                    <p className="hidden whitespace-nowrap text-sm font-medium uppercase tracking-[0.3em] text-[#ff2d2d] sm:block">
                        Open Format • Bollywood • EDM • Commercial • Tech House
                    </p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeVariants}
                    transition={{ delay: 1.2 }}
                    className="mt-5 flex items-center justify-center gap-2 sm:mt-7 sm:gap-4"
                >
                    <SocialLink href="https://www.instagram.com/itsbmajor/" label="Instagram" icon={FaInstagram} />
                    <SocialLink href="https://www.youtube.com/@itsbmajor" label="YouTube" icon={FaYoutube} />
                    <SocialLink href="https://facebook.com" label="Facebook" icon={FaFacebookF} />
                </motion.div>
            </div>

            <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeVariants}
                transition={{ delay: 1.1 }}
                className="absolute bottom-10 left-12 hidden sm:block lg:left-16"
            >
                <p className="text-base font-semibold text-white">Delhi, India</p>
                <p className="text-xs uppercase tracking-[0.25em] text-white/50">
                    Available Worldwide
                </p>
            </motion.div>
        </section>
    );
};

export default Hero;