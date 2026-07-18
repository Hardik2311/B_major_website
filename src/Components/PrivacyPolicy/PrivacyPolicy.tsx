import { motion } from "framer-motion";
import { useEffect } from "react";

const sections = [
    {
        title: "1. Who We Are",
        content: `This website (the "Site") is the official portfolio and booking page for B.Major, a
        professional DJ. This Privacy Policy explains what information we collect when you visit
        or interact with this Site, and how that information is used.`,
    },
    {
        title: "2. Information We Collect",
        content: `We collect information only when you actively provide it — for example, when you fill
        out the "Book Now" / contact form. This may include your name, email address, phone number,
        event date, event location, and any details you share about your event or requirements.
        We do not require account creation, and we do not collect payment or financial information
        through this Site.`,
    },
    {
        title: "3. How We Use Your Information",
        content: `Information submitted through the booking/contact form is used solely to respond to
        your enquiry, discuss event details, and provide a quote or confirm a booking. We do not sell,
        rent, or trade your personal information to third parties for marketing purposes.`,
    },
    {
        title: "4. Cookies & Analytics",
        content: `This Site may use basic cookies and analytics tools (such as Google Analytics) to
        understand how visitors use the Site — for example, which pages are viewed most, and general
        location/device data. This helps us improve the Site's performance and content. You can disable
        cookies through your browser settings at any time.`,
    },
    {
        title: "5. Third-Party Content & Embeds",
        content: `The Site may embed content from third-party platforms such as Instagram, YouTube, or
        Spotify (for gallery, live moments, or music previews). These platforms may collect data
        according to their own privacy policies when you interact with embedded content. We do not
        control and are not responsible for the privacy practices of these third-party platforms.`,
    },
    {
        title: "6. Gallery & Event Photos",
        content: `Photos and videos featured in the Gallery / Live Moments sections are from past
        performances and events. If you appear in event photography and would like an image removed,
        you may contact us using the details below.`,
    },
    {
        title: "7. Data Security",
        content: `We take reasonable measures to protect the information you submit through this Site.
        However, no method of electronic transmission or storage is 100% secure, and we cannot
        guarantee absolute security of your data.`,
    },
    {
        title: "8. Data Retention",
        content: `Enquiry and booking details submitted via the contact form are retained only as long
        as necessary to respond to your request or fulfil a confirmed booking, after which they may be
        deleted or archived.`,
    },
    {
        title: "9. Your Rights",
        content: `You may request access to, correction of, or deletion of any personal information you
        have submitted to us by contacting us directly. We will respond to such requests within a
        reasonable timeframe.`,
    },
    {
        title: "10. Changes to This Policy",
        content: `This Privacy Policy may be updated periodically to reflect changes in practices or
        legal requirements. The "Last Updated" date below will indicate when changes were last made.`,
    },
    {
        title: "11. Contact Us",
        content: `If you have any questions about this Privacy Policy or how your information is
        handled, please reach out via the contact/booking form on this Site or through the social
        media links provided.`,
    },
];

const PrivacyPolicy = () => {
    useEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "instant",
        });
    }, []);

    return (
        <section className="relative min-h-screen overflow-hidden bg-[#050505] px-6 py-24 lg:px-24">
            {/* Background Glow */}
            <div className="absolute -left-32 top-24 h-96 w-96 rounded-full bg-red-600/20 blur-[150px]" />
            <div className="absolute bottom-10 right-0 h-[450px] w-[450px] rounded-full bg-red-700/20 blur-[180px]" />

            <div className="relative z-10 mx-auto max-w-4xl">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-3 text-xs uppercase tracking-[6px] text-red-500 lg:text-sm lg:tracking-[8px]"
                >
                    Legal
                </motion.p>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-3xl font-black text-white sm:text-5xl"
                >
                    Privacy Policy
                </motion.h1>

                <p className="mt-4 text-sm text-zinc-500">Last Updated: July 13, 2026</p>

                <div className="mt-10 space-y-8">
                    {sections.map((section, idx) => (
                        <motion.div
                            key={section.title}
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: (idx % 4) * 0.05 }}
                            className="rounded-2xl border border-red-500/20 bg-white/5 p-5 backdrop-blur-md lg:p-7"
                        >
                            <h2 className="mb-2 text-lg font-bold text-red-500 lg:text-xl">
                                {section.title}
                            </h2>
                            <p className="text-sm leading-6 text-zinc-400 lg:text-base lg:leading-7">
                                {section.content}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PrivacyPolicy;