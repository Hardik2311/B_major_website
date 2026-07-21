import React, { useState } from "react";
import { motion, type Variants } from "framer-motion";
import bookingImg from "../../../public/images/black background console hand.png"
import emailjs from "@emailjs/browser";
type IconProps = { className?: string };

const MailIcon: React.FC<IconProps> = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M3.5 6.5 12 13l8.5-6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

const UserIcon: React.FC<IconProps> = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="8" r="3.4" stroke="currentColor" strokeWidth="1.5" />
        <path d="M5 19c1.2-3.4 4-5 7-5s5.8 1.6 7 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

const PhoneIcon: React.FC<IconProps> = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
            d="M6 3.5h2.6l1.2 4-2 1.4a10.3 10.3 0 0 0 5.3 5.3l1.4-2 4 1.2V16c0 1.4-1.1 2.5-2.5 2.5C10.3 18.5 5.5 13.7 5.5 8.5V6.5c0-1.1.5-2 1-3Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
        />
    </svg>
);

const PinIcon: React.FC<IconProps> = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
            d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
        />
        <circle cx="12" cy="9.5" r="2.4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
);

/* ------------------------------------------------------------------ */
/*  Reusable form field                                                 */
/* ------------------------------------------------------------------ */

interface FieldProps {
    id: string;
    label: string;
    type?: string;
    placeholder: string;
    icon: React.FC<IconProps>;
    value: string;
    onChange: (value: string) => void;
    as?: "input" | "textarea";
    maxLength?: number;
    pattern?: string;
    required: boolean
}

const Field: React.FC<FieldProps> = ({
    id,
    label,
    type = "text",
    placeholder,
    icon: Icon,
    value,
    maxLength,
    pattern,
    onChange,
    required = false,
    as = "input",
}) => (
    <div>
        <label
            htmlFor={id}
            className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.25em] text-white/60"
        >
            {label}
        </label>
        <div className="group relative flex items-start gap-3 border-b border-white/20 pb-2.5 transition-colors focus-within:border-[#ff2d2d]">
            <Icon className="mt-1 h-4 w-4 shrink-0 text-white/50 transition-colors group-focus-within:text-[#ff2d2d]" />
            {as === "textarea" ? (
                <textarea
                    id={id}
                    rows={2}
                    placeholder={placeholder}
                    required
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="w-full resize-none bg-transparent text-sm text-white placeholder:text-white/30 focus:outline-none"
                />
            ) : (
                <input
                    id={id}
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    required={required}
                    maxLength={maxLength}
                    pattern={pattern}
                    className="w-full bg-transparent text-sm text-white placeholder:text-white/30 focus:outline-none"
                />
            )}
        </div>
    </div>
);

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const staggerContainer: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
};

const BookNow: React.FC = () => {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [address, setAddress] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);

        try {
            //  Send booking request to B.Major (owner) — uses TEMPLATE_ID, fixed To Email
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                {
                    from_name: name,
                    from_email: email,
                    phone: phone,
                    address: address,
                    message: message,
                },
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            );

            //  Send auto reply to the customer — uses AUTOREPLY_TEMPLATE_ID, To Email = {{from_email}}
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID,
                {
                    from_name: name,
                    from_email: email,
                    phone: phone,
                    address: address,
                },
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            );

            setSent(true);

            setName("");
            setPhone("");
            setEmail("");
            setAddress("");
            setMessage("");

            setTimeout(() => setSent(false), 4000);
        } catch (error) {
            console.error("EmailJS Error:", error);
        } finally {
            setLoading(false);
        }
    };
    return (
        <section className="relative w-full overflow-hidden bg-black py-12 text-white" id="bookNow">
            <div className="absolute inset-0">
                <img
                    src={bookingImg}
                    alt="B.Major behind the decks"
                    className="h-full w-full object-contain object-center scale-150 sm:scale-100 sm:object-cover sm:object-[40%_center]"
                />

            </div>

            {/* Dark overlays — strong on the left (where the card sits), fading out to the right */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/15" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_65%,rgba(0,0,0,0.3)_100%)]" />

            {/* Ambient red glow */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_15%_35%,rgba(255,45,45,0.10),transparent_65%)]" />

            {/* -------------------------------------------------- */}
            {/* Card content, floating on the left                   */}
            {/* -------------------------------------------------- */}
            <div className="relative mx-auto max-w-6xl px-4 sm:px-8">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={staggerContainer}
                    className="max-w-md"
                >
                    <motion.div variants={fadeUp}>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.35em] text-white/60">
                            Booking
                        </span>
                        <div className="mt-2 h-[2px] w-10 bg-[#ff2d2d]" />
                        <h2
                            style={{ fontFamily: "'Anton', sans-serif" }}
                            className="mt-4 text-4xl leading-none tracking-tight sm:text-5xl"
                        >
                            BOOK NOW
                        </h2>
                        <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
                            Share your details and event info — B.Major's team will get back to you as soon as possible.
                        </p>
                    </motion.div>

                    <motion.form
                        variants={staggerContainer}
                        onSubmit={handleSubmit}
                        className="mt-8 space-y-6"
                    >
                        <motion.div variants={fadeUp}>
                            <Field
                                id="name"
                                label="Full Name"
                                placeholder="Your name"
                                icon={UserIcon}
                                value={name}
                                required
                                onChange={setName}
                            />
                        </motion.div>

                        <motion.div variants={fadeUp} className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                            <Field
                                id="phone"
                                label="Phone Number"
                                type="tel"
                                placeholder="9876543210"
                                icon={PhoneIcon}
                                value={phone}
                                onChange={(value) => {
                                    const onlyNumbers = value.replace(/\D/g, "");
                                    setPhone(onlyNumbers);
                                }}
                                required
                                maxLength={10}
                                pattern="[0-9]{10}"
                            />
                            <Field
                                id="email"
                                label="Email"
                                type="email"
                                placeholder="you@email.com"
                                icon={MailIcon}
                                required
                                value={email}
                                onChange={setEmail}
                            />
                        </motion.div>

                        <motion.div variants={fadeUp}>
                            <Field
                                id="address"
                                label="Event Address"
                                placeholder="Venue, city"
                                icon={PinIcon}
                                required
                                value={address}
                                onChange={setAddress}
                            />
                        </motion.div>

                        <motion.div variants={fadeUp}>
                            <Field
                                id="message"
                                label="Event Details"
                                placeholder="Date, event type, expected crowd..."
                                icon={MailIcon}
                                value={message}
                                onChange={setMessage}
                                required
                                as="textarea"
                            />
                        </motion.div>

                        <motion.div variants={fadeUp}>
                            <motion.button
                                type="submit"
                                disabled={loading}
                                whileHover="hover"
                                initial="rest"
                                animate="rest"
                                className={`relative w-full overflow-hidden border px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-white transition-colors duration-300 sm:w-auto ${
                                    sent ? "border-green-500" : "border-[#ff2d2d]"
                                }`}
                            >
                                <motion.span
                                    variants={{ rest: { scaleX: 0 }, hover: { scaleX: 1 } }}
                                    transition={{ duration: 0.35, ease: "easeInOut" }}
                                    style={{ originX: 0 }}
                                    className={`absolute inset-0 ${sent ? "bg-green-500" : "bg-[#ff2d2d]"}`}
                                />
                                <span className="relative">
                                    {sent ? "Request Sent ✓" : loading ? "Sending..." : "Submit Request →"}
                                </span>
                            </motion.button>
                        </motion.div>
                    </motion.form>
                </motion.div>
            </div>
        </section>
    );
};

export default BookNow;