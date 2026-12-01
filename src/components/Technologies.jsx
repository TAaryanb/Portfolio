import { FaPython } from "react-icons/fa";
import { SiPandas, SiScikitlearn, SiSelenium, SiTableau } from "react-icons/si";
import { RiReactjsLine } from "react-icons/ri";
import { BiLogoPostgresql } from "react-icons/bi";
import { motion } from "framer-motion";

const iconVariants = (duration) => ({
  initial: { y: -10 },
  animate: {
    y: [10, -10],
    transition: {
      duration: duration,
      ease: "linear",
      repeat: Infinity,
      repeatType: "reverse",
    },
  },
});

const TECHNOLOGIES = [
  { Icon: FaPython, className: "text-7xl text-yellow-400", duration: 2.5, label: "Python" },
  { Icon: SiPandas, className: "text-7xl text-neutral-200", duration: 3, label: "pandas" },
  { Icon: SiScikitlearn, className: "text-7xl text-orange-400", duration: 5, label: "scikit-learn" },
  { Icon: SiSelenium, className: "text-7xl text-green-500", duration: 2, label: "Selenium" },
  { Icon: BiLogoPostgresql, className: "text-7xl text-sky-400", duration: 6, label: "SQL" },
  { Icon: SiTableau, className: "text-7xl text-blue-400", duration: 4, label: "Tableau" },
  { Icon: RiReactjsLine, className: "text-7xl text-cyan-400", duration: 3.5, label: "React" },
];

const Technologies = () => {
  return (
    <div className="border-b border-neutral-800 pb-24">
      <motion.h1
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{ duration: 1.5 }}
        className="my-20 text-center text-4xl"
      >
        Technologies
      </motion.h1>
      <motion.div
        whileInView={{ opacity: 1, x: 0 }}
        initial={{ opacity: 0, x: -100 }}
        transition={{ duration: 1.5 }}
        className="flex flex-wrap items-center justify-center gap-4"
      >
        {TECHNOLOGIES.map(({ Icon, className, duration, label }) => (
          <motion.div
            key={label}
            variants={iconVariants(duration)}
            initial="initial"
            animate="animate"
            aria-label={label}
            title={label}
            className="rounded-2xl border-4 border-neutral-800 p-2"
          >
            <Icon className={className} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Technologies;
