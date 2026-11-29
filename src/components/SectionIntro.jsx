import { motion } from "motion/react";

export default function SectionIntro({ index, eyebrow, title, detail, light = false }) {
  return (
    <motion.div
      className={"section-intro" + (light ? " section-intro--light" : "")}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="section-intro__top">
        <span className="section-intro__eyebrow mono"><span>{index}</span>{eyebrow}</span>
        <span className="section-intro__rule" />
      </div>
      <div className="section-intro__body">
        <h2>{title}</h2>
        {detail && <p>{detail}</p>}
      </div>
    </motion.div>
  );
}
