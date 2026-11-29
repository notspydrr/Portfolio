import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export default function Loader({ onComplete, initials }) {
  const reduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reduceMotion) {
      const done = window.setTimeout(() => {
        setProgress(100);
        setVisible(false);
        window.setTimeout(onComplete, 100);
      }, 150);
      return () => window.clearTimeout(done);
    }

    let value = 0;
    const timer = window.setInterval(() => {
      value = Math.min(100, value + Math.ceil(Math.random() * 12));
      setProgress(value);
      if (value >= 100) {
        window.clearInterval(timer);
        window.setTimeout(() => {
          setVisible(false);
          window.setTimeout(onComplete, 570);
        }, 160);
      }
    }, 42);
    return () => window.clearInterval(timer);
  }, [onComplete, reduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] } }}
          aria-label="Loading portfolio"
          role="status"
        >
          <div className="loader__center">
            <motion.span
              className="loader__mark"
              initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.65 }}
            >
              {initials}
            </motion.span>
            <span className="loader__caption">A STORY IN THE MAKING</span>
          </div>
          <div className="loader__bottom">
            <div className="loader__track">
              <motion.span className="loader__progress" animate={{ scaleX: progress / 100 }} />
            </div>
            <span className="loader__percent">{String(progress).padStart(2, "0")}</span>
          </div>
          <div className="loader__glow" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
