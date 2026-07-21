import { motion } from "framer-motion";
import { useEffect } from "react";

const sections = [
    {
        title: "1. Acceptance of Terms",
        content: `By accessing or using this website, or by submitting a booking enquiry
        through it, you agree to be bound by these Terms & Conditions. If you do not agree with any
        part of these terms, please do not use this Site.`,
    },
    {
        title: "2. Services Offered",
        content: `This Site showcases the DJ performance services of B.Major, including but not limited
        to club nights, private events, weddings, and corporate functions. Details shown on the Site
        (genres, past events, gallery) are for informational purposes and represent past work — actual
        performance style may be tailored to each event's requirements.`,
    },
    {
        title: "3. Booking Enquiries",
        content: `Submitting the "Book Now" form constitutes an enquiry, not a confirmed booking. A
        booking is only considered confirmed once availability is verified, terms (date, fee, set
        duration, requirements) are agreed upon in writing, and any required deposit is received.`,
    },
    {
        title: "4. Deposits & Payment",
        content: `Where applicable, a non-refundable deposit may be required to secure a booking date.
        Remaining balance terms will be communicated directly during the booking confirmation process.
        Exact payment terms are not published on this Site and are agreed on a per-booking basis.`,
    },
    {
        title: "5. Cancellations & Rescheduling",
        content: `Cancellation and rescheduling terms (including any applicable refund of deposit) will
        be outlined in the booking agreement provided at the time of confirmation. In general, deposits
        secure the date and are non-refundable in the event of cancellation by the client.`,
    },
    {
        title: "6. Client Responsibilities",
        content: `Clients are responsible for providing accurate event details (date, time, venue,
        technical requirements) and ensuring the venue provides adequate power, sound equipment
        access, and a safe working environment for the performance.`,
    },
    {
        title: "7. Intellectual Property",
        content: `All content on this Site — including branding, logos, photos, videos, mixes, graphics, and written content — is the property of B.Major unless otherwise stated, and may not be copied, reproduced, distributed, or used for commercial purposes without prior written permission.
        Any songs, music tracks, or audio used on this Site — including in mixes, videos, or performances — are the property of their respective copyright owners. B.Major does not own, and does not claim any ownership or rights over, such music. All such content is used solely for promotional and entertainment purposes, with no commercial intent.
        If you are a copyright owner and have any questions, concerns, or objections regarding any content available on this Site, please feel free to contact us at needbmajor@gmail.com. We will review your request promptly and take appropriate action if necessary.`
    },
    {
        title: "8. Use of Event Media",
        content: `Photos and videos captured during performances may be used on this Site and
        associated social media for portfolio and promotional purposes, unless a client has requested
        otherwise in writing prior to the event.`,
    },
    {
        title: "9. Limitation of Liability",
        content: `While every effort is made to deliver performances as agreed, B.Major shall not be
        held liable for delays, changes, or cancellations caused by circumstances beyond reasonable
        control (e.g. technical failure outside our equipment, venue issues, force majeure events).`,
    },
    {
        title: "10. Third-Party Links",
        content: `This Site may link to or embed third-party platforms (Instagram, YouTube, Spotify,
        etc.). We are not responsible for the content, terms, or privacy practices of these external
        platforms.`,
    },
    {
        title: "11. Changes to These Terms",
        content: `These Terms & Conditions may be updated from time to time to reflect changes in
        services or legal requirements. The "Last Updated" date below reflects the most recent
        revision.`,
    },
    {
        title: "12. Governing Law",
        content: `These Terms shall be governed by and interpreted in accordance with the laws of
        India, without regard to conflict of law principles. Any disputes arising out of or in
        connection with these Terms shall be subject to the exclusive jurisdiction of the courts
        located in Delhi NCR / Uttar Pradesh.`,
    },
    {
        title: "13. Contact",
        content: `For any questions regarding these Terms & Conditions, please reach out via the
        contact/booking form on this Site or through the social media links provided.`,
    },
];

const TermsAndConditions = () => {
    useEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "instant",
        });
    }, [])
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
                    Terms & Conditions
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

export default TermsAndConditions;