import { useRef } from "react";
import { motion, MotionValue, useScroll, useTransform } from "motion/react";
import TextReveal from "../../../components/TextReveal";

const HighlightsData = [
  {
    id: 1,
    url: "/highlights/1.png",
    title: "hades || / Launch Trailer",
  },
  {
    id: 2,
    url: "/highlights/2.png",
    title: "azuki elementals",
  },
  {
    id: 3,
    url: "/highlights/3.png",
    title: "marvel snap / hero",
  },
  {
    id: 4,
    url: "/highlights/4.png",
    title: "Chobani / Dear Alice",
  },
];

const Highlights = () => {
  const divRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: divRef,
    offset: ["start end", "end end"],
  });

  return (
    <div ref={divRef} className="h-[400vh] w-full relative contain-paint">
      {HighlightsData.map((val) => {
        return (
          <HighlightsBox
            photoPath={val.url}
            title={val.title}
            val={val.id}
            scrollYProgress={scrollYProgress}
            key={"h" + val}
          />
        );
      })}
    </div>
  );
};

interface Props {
  scrollYProgress: MotionValue<number>;
  val: number;
  title: string;
  photoPath: string;
}

const HighlightsBox = ({ scrollYProgress, val, photoPath, title }: Props) => {
  const start = (val - 1) / 4;
  const end = val / 4;

  const rotate = useTransform(scrollYProgress, [start, end], [10, -0]);
  const scale = useTransform(scrollYProgress, [start, end], [0.7, 1]);

  const x = useTransform(scrollYProgress, [start, end], [-40, 0]);
  const y = useTransform(scrollYProgress, [start, end], [20, 0]);

  const rorateImage = useTransform(scrollYProgress, [start, end], [40, -0]);
  const scaleImage = useTransform(scrollYProgress, [start, end], [0.7, 1]);

  const xImg = useTransform(scrollYProgress, [start, end], [-40, 0]);
  const yImg = useTransform(scrollYProgress, [start, end], [20, 0]);
  return (
    <motion.div
      style={{
        scale: scale,
        rotate: rotate,
        x,
        y,
        transformOrigin: "0% 100%",
      }}
      className="sticky top-0 border border-black h-screen w-full bg-white flex flex-col p-2 overflow-hidden gap-2"
    >
      <div className="flex  justify-between">
        <TextReveal>
          <span className="text-2xl lg:text-6xl font-extrabold uppercase">
            {title}
          </span>
        </TextReveal>
        <TextReveal>
          <motion.div
            initial={{ x: 0 }}
            whileHover={{ x: 0 }}
            className="hidden sm:block text-2xl font-extrabold  cursor-pointer"
          >
            View Project
          </motion.div>
        </TextReveal>
      </div>
      <motion.img
        style={{
          x: xImg,
          y: yImg,
          rotate: rorateImage,
          scale: scaleImage,
          transformOrigin: "0% 100%",
        }}
        src={photoPath}
        alt="photo"
        className="w-full h-[70vh] flex-1 object-cover"
      />
    </motion.div>
  );
};

export default Highlights;
