import { motion } from "framer-motion";
import djPortrait from "../../assets/images/Headphone focus (black sunglasses) .png"; // swap with your About photo
import RevealText from "../RevealText";

const genres = ["House", "Techno", "Hip-Hop", "Bollywood", "Afrobeats", "Commercial"];

const About = () => {
    return (
        <section className="relative overflow-hidden bg-[#050505] py-20 lg:py-32">
            {/* Background Glow */}
            <div className="absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-red-600/15 blur-[150px]" />
            <div className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-red-700/10 blur-[140px]" />

            <div className="relative z-10 mx-auto flex max-w-7xl flex-col-reverse items-center gap-14 px-6 lg:flex-row lg:gap-20 lg:px-24">

                {/* LEFT - Text Content */}
                <div className="w-full lg:flex-1">
                    <p className="mb-4 text-sm uppercase tracking-[8px] text-red-500">
                        About Me
                    </p>

                    <RevealText
                        className="text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl"
                        text="MORE THAN MUSIC, IT'S A MOOD"
                    />

                    <p className="mt-6 max-w-xl text-base leading-7 text-zinc-400 lg:mt-8 lg:text-lg lg:leading-8">
                        I started spinning records in college basements, chasing the
                        one feeling that never gets old — a room full of strangers
                        moving as one. Five years and 250+ shows later, that's still
                        the only thing I'm chasing. Every set is built live, read off
                        the crowd, never off a script.
                    </p>

                    {/* Genre Tags */}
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

                    {/* Mini Stats Row */}
                    <div className="mt-10 flex gap-10 border-t border-white/10 pt-8 lg:mt-12">
                        <div>
                            <h3 className="text-2xl font-black text-red-500 lg:text-3xl">5+</h3>
                            <p className="mt-1 text-xs uppercase tracking-widest text-zinc-500">
                                Years Behind the Decks
                            </p>
                        </div>
                        <div>
                            <h3 className="text-2xl font-black text-red-500 lg:text-3xl">250+</h3>
                            <p className="mt-1 text-xs uppercase tracking-widest text-zinc-500">
                                Shows Played
                            </p>
                        </div>
                        <div>
                            <h3 className="text-2xl font-black text-red-500 lg:text-3xl">12</h3>
                            <p className="mt-1 text-xs uppercase tracking-widest text-zinc-500">
                                Cities Toured
                            </p>
                        </div>
                    </div>
                </div>

                {/* RIGHT - Premium full-bleed image panel */}
                <div className="relative w-full flex-shrink-0 lg:w-[460px]">
                    {/* Photo Panel */}
                    <motion.div
                        initial={{ opacity: 0, y: 60 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9 }}
                        className="relative z-10 h-[440px] w-full overflow-hidden rounded-[2rem] border border-red-500/20 shadow-[0_20px_80px_-20px_rgba(220,38,38,0.25)] lg:h-[560px]"
                    >
                        <img
                            src={djPortrait}
                            alt="DJ Portrait"
                            className="h-full w-full object-cover object-top grayscale-[15%]"
                        />

                        {/* Cinematic gradient overlays, same language as Intro */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                        <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 via-transparent to-transparent" />

                        {/* Thin inner border for a glass/premium edge */}
                        <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/10" />
                    </motion.div>

                    {/* Decorative corner frame accents — premium detail */}
                    <div className="absolute -left-3 -top-3 h-16 w-16 rounded-tl-[2rem] border-l-2 border-t-2 border-red-500/40 lg:-left-4 lg:-top-4 lg:h-20 lg:w-20" />
                    <div className="absolute -bottom-3 -right-3 h-16 w-16 rounded-br-[2rem] border-b-2 border-r-2 border-red-500/40 lg:-bottom-4 lg:-right-4 lg:h-20 lg:w-20" />

                    {/* Floating glass badge — spinning vinyl + text, overlapping bottom-left */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="absolute -bottom-6 left-4 z-20 flex items-center gap-3 rounded-2xl border border-white/10 bg-black/60 px-4 py-3 shadow-2xl backdrop-blur-xl lg:-bottom-8 lg:left-8 lg:gap-4 lg:px-5 lg:py-4"
                    >
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                            className="relative h-10 w-10 flex-shrink-0 rounded-full border-2 border-zinc-800 bg-[radial-gradient(circle,_#1a1a1a_40%,_#050505_41%,_#050505_100%)] lg:h-12 lg:w-12"
                        >
                            <div className="absolute inset-0 m-auto h-3 w-3 rounded-full bg-red-600 lg:h-3.5 lg:w-3.5" />
                        </motion.div>
                        <div>
                            <p className="text-sm font-bold text-white lg:text-base">Live on Deck</p>
                            <p className="text-[10px] uppercase tracking-widest text-zinc-400 lg:text-xs">
                                Booking 2026
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;