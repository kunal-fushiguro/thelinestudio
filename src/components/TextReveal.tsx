import React, { useEffect, useRef } from "react";
import { motion, useInView, useAnimation } from "motion/react";

interface Props {
  children: React.JSX.Element;
  width?: "fit-content" | "100%";
}

const TextReveal = ({ children, width = "fit-content" }: Props) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const mainControls = useAnimation();
  const slidesControls = useAnimation();

  useEffect(() => {
    if (isInView) {
      mainControls.start("visible");
      slidesControls.start("visible");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInView]);

  return (
    <div ref={ref} style={{ position: "relative", width, overflow: "hidden" }}>
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 75 },
          visible: { opacity: 1, y: 0 },
        }}
        initial="hidden"
        animate={mainControls}
        transition={{ duration: 0.5, delay: 0.25 }}
      >
        {children}
      </motion.div>
      <motion.div
        variants={{
          hidden: { left: 0 },
          visible: { left: "100%" },
        }}
        initial="hidden"
        animate={slidesControls}
        transition={{ duration: 0.5, ease: "easeIn" }}
        className="absolute left-0 right-0 bg-red-600 z-20"
        style={{
          top: 4,
          bottom: 4,
        }}
      />
    </div>
  );
};

export default TextReveal;
