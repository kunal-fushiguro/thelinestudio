import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, useState } from "react";
import TheyleneLogo from "../../assets/Logo";
import TextReveal from "../../../components/TextReveal";

const TopSections = () => {
  const divRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: divRef,
    offset: ["start -20%", "end end"],
  });

  const rotate = useTransform(scrollYProgress, [0, 1], [0, -15]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);

  const x = useSpring(0, {
    damping: 10,
    bounce: 0.1,
  });
  const y = useSpring(0);
  const [isInside, setIsInside] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();

    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  };

  return (
    <div className="relative h-[200vh] w-full " ref={divRef}>
      <motion.div
        style={{
          scale: scale,
          rotate: rotate,
          transformOrigin: "0% 100%",
        }}
        className="relative flex justify-center items-center h-screen bg-[#ff391e]/66 w-full overflow-hidden"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsInside(true)}
        onMouseLeave={() => setIsInside(false)}
      >
        <div className="text-[50px] md:text-[150px] lg:text-[200px] font-bold text-white">
          <TextReveal>
            <TheyleneLogo />
          </TextReveal>
        </div>
        {isInside && (
          <motion.div
            style={{
              position: "absolute",
              left: x,
              top: y,
              pointerEvents: "none",
            }}
            animate={{ opacity: 1 }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30,
              delay: 0.5,
            }}
            className="text-white text-sm font-semibold tracking-wider"
          >
            Scroll to Explore
          </motion.div>
        )}
      </motion.div>
      <div className="h-screen w-full " />
    </div>
  );
};

export default TopSections;
