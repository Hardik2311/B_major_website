import React from "react";
import { motion } from "framer-motion";
import bmajorLogo from "../../../public/images/bmajorLogo.png";
import { Link } from "react-router-dom";
import { FaInstagram, FaYoutube, FaFacebookF } from "react-icons/fa6";
type IconProps = { className?: string };

const ArrowUpRight: React.FC<IconProps> = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

/* ------------------------------------------------------------------ */
/*  Data                                                                */
/* ------------------------------------------------------------------ */

const partners = [
    { name: "SELLAR.IN", href: "https://sellar.in" },
    { name: "GIFTINGURU.IN", href: "https://giftinguru.in" },
];

const socials = [
    { label: "Instagram", href: "https://www.instagram.com/itsbmajor/", icon: FaInstagram },
    { label: "YouTube", href: "https://www.youtube.com/@itsbmajor", icon: FaYoutube },
    { label: "Facebook", href: "https://facebook.com", icon: FaFacebookF },
];

/* ------------------------------------------------------------------ */
/*  Small building blocks                                               */
/* ------------------------------------------------------------------ */

const ColumnHeading: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.25em] text-[#8a8a8a]">
        {children}
    </p>
);

const SocialIcon: React.FC<{ href: string; label: string; icon: React.FC<IconProps> }> = ({
    href,
    label,
    icon: Icon,
}) => (
    <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        initial="rest"
        whileHover="hover"
        animate="rest"
        className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white/60"
    >
        <motion.span
            variants={{
                rest: { opacity: 0, scale: 0.85 },
                hover: { opacity: 1, scale: 1 },
            }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute inset-0 rounded-full border"
            style={{ borderColor: "#ff2d2d" }}
        />
        <motion.span
            variants={{
                rest: { color: "rgba(255,255,255,0.6)", y: 0 },
                hover: { color: "#ff2d2d", y: -1 },
            }}
            transition={{ duration: 0.2 }}
            className="relative"
        >
            <Icon className="h-[18px] w-[18px]" />
        </motion.span>
    </motion.a>
);

const PartnerLink: React.FC<{ name: string; href: string }> = ({ name, href }) => (
    <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        whileHover="hover"
        initial="rest"
        animate="rest"
        className="group flex items-center gap-1.5 text-[15px] font-medium text-white/80 transition-colors duration-300 hover:text-white"
    >
        <span className="relative">
            {name}
            <motion.span
                variants={{ rest: { scaleX: 0 }, hover: { scaleX: 1 } }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                style={{ originX: 0, backgroundColor: "#ff2d2d" }}
                className="absolute -bottom-1 left-0 h-px w-full"
            />
        </span>
        <motion.span
            variants={{ rest: { opacity: 0, x: -3 }, hover: { opacity: 1, x: 0 } }}
            transition={{ duration: 0.2 }}
            style={{ color: "#ff2d2d" }}
        >
            <ArrowUpRight className="h-3.5 w-3.5" />
        </motion.span>
    </motion.a>
);

/* ------------------------------------------------------------------ */
/*  Footer                                                              */
/* ------------------------------------------------------------------ */

const Footer: React.FC = () => {
    return (
        <footer className="relative overflow-hidden bg-[#050505] text-white">
            {/* Ambient gold glow */}
            <div className="pointer-events-none absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-[#ff2d2d]/[0.06] blur-[140px]" />
            <div className="pointer-events-none absolute -right-40 bottom-0 h-[380px] w-[380px] rounded-full bg-[#ff2d2d]/[0.05] blur-[130px]" />

            {/* Hairline top border with subtle fade at center */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="relative mx-auto max-w-7xl px-6 py-8">
                <div className="flex flex-col gap-16 lg:flex-row lg:gap-0">
                    {/* -------------------------------------------------- */}
                    {/* LEFT: Logo + tagline                                */}
                    {/* -------------------------------------------------- */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        className="lg:w-[42%] lg:pr-16"
                    >
                        <img
                            src={bmajorLogo}
                            alt="B.Major"
                            className="h-12 w-auto sm:h-14"
                        />

                        <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-[#8a8a8a]">
                            Empowering Businesses with Smart Digital Solutions.
                        </p>
                    </motion.div>

                    {/* Vertical divider — desktop only */}
                    <div className="relative hidden lg:block lg:w-px">
                        <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />
                    </div>

                    {/* -------------------------------------------------- */}
                    {/* RIGHT: three columns                                */}
                    {/* -------------------------------------------------- */}
                    <div className="grid grid-cols-1 gap-12 sm:grid-cols-3 sm:gap-8 lg:flex-1 lg:pl-16">
                        <div className="grid grid-cols-2 gap-4 sm:contents">
                            {/* Business Partners */}
                            <motion.div
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.4 }}
                                transition={{ duration: 0.7, delay: 0.05, ease: "easeOut" }}
                            >
                                <ColumnHeading>Business Partners</ColumnHeading>
                                <div className="flex flex-col gap-4">
                                    {partners.map((p) => (
                                        <PartnerLink key={p.name} name={p.name} href={p.href} />
                                    ))}
                                </div>
                            </motion.div>

                            {/* Contact */}
                            <motion.div
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.4 }}
                                transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
                            >
                                <ColumnHeading>Contact</ColumnHeading>
                                <div className="flex flex-col gap-3">
                                    <a
                                        href="mailto:needbmajor@gmail.com"
                                        className="text-[15px] font-medium text-white/80 transition-colors duration-300 hover:text-white"
                                    >
                                        needbmajor@gmail.com
                                    </a>
                                    <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-[15px] font-medium text-white/80 transition-colors duration-300 hover:text-white"
                                    >
                                        +91-8586096622
                                    </a>
                                </div>
                            </motion.div>
                        </div>

                        {/* Follow Us */}
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
                        >
                            <ColumnHeading>Follow Us</ColumnHeading>
                            <div className="flex items-center gap-3">
                                {socials.map((s) => (
                                    <SocialIcon key={s.label} href={s.href} label={s.label} icon={s.icon} />
                                ))}
                            </div>
                        </motion.div>

                    </div>
                </div>

                {/* -------------------------------------------------- */}
                {/* Bottom bar                                          */}
                {/* -------------------------------------------------- */}
                <div className="mt-6 border-t border-white/10 pt-4 lg:mt-12">
                    <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-[13px] text-[#6b6b6b]">
                            © 2026 Major. All Rights Reserved.
                        </p>

                        <div className="flex items-center gap-6">
                            <Link
                                to="/privacyPolicy"
                                className="text-[13px] text-[#6b6b6b] transition-colors duration-300 hover:text-white"
                            >
                                Privacy Policy
                            </Link>
                            <Link
                                to="/terms&conditions"
                                className="text-[13px] text-[#6b6b6b] transition-colors duration-300 hover:text-white"
                            >
                                Terms &amp; Conditions
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;