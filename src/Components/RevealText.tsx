import { motion } from "framer-motion";

interface Props {
  text: string;
  className?: string;
}

const RevealText = ({ text, className }: Props) => {
  return (
    <div className={className}>
      {text.split(" ").map((word, index) => (
        <motion.span
          key={index}
          initial={{
            opacity: 0,
            y: 60,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            delay: index * 0.15,
            duration: 0.7,
          }}
          className="mr-4 inline-block"
        >
          {word}
        </motion.span>
      ))}
    </div>
  );
};

export default RevealText;