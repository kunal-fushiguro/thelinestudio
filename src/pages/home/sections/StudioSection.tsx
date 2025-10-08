import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import TextReveal from "../../../components/TextReveal";

const StudioSection = () => {
  const divRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: divRef,
    offset: ["start end", "end end"],
  });

  const start = 0;
  const end = 1 / 5;

  const rotate = useTransform(scrollYProgress, [start, end], [-5, -0]);
  const scale = useTransform(scrollYProgress, [start, end], [0.9, 1]);
  const xContainer = useTransform(scrollYProgress, [start, end], [30, 0]);
  const yContainer = useTransform(scrollYProgress, [start, end], [30, 0]);

  const imageStart = 1 / 5;
  const imageEnd = 1;

  const xOffsetOne = useTransform(
    scrollYProgress,
    [imageStart, imageEnd],
    [-200, 0]
  );
  const yOffsetOne = useTransform(
    scrollYProgress,
    [imageStart, imageEnd],
    [100, -40]
  );
  const rotateOne = useTransform(
    scrollYProgress,
    [imageStart, imageEnd],
    [20, 10]
  );

  const xOffsetTwo = useTransform(
    scrollYProgress,
    [imageStart, imageEnd],
    [-300, -100]
  );
  const yOffsetTwo = useTransform(
    scrollYProgress,
    [imageStart, imageEnd],
    [200, 100]
  );
  const rotateTwo = useTransform(
    scrollYProgress,
    [imageStart, imageEnd],
    [30, 5]
  );

  return (
    <div ref={divRef} className="h-[120vh] w-full contain-paint">
      <motion.div
        style={{
          rotate,
          scale,
          transformOrigin: "100% 0%",
          x: xContainer,
          y: yContainer,
        }}
        className="h-full w-full flex flex-col bg-white"
      >
        <TextReveal>
          <div className="h-[20vh] w-full flex justify-start items-start font-bold text-6xl sm:text-9xl p-5">
            The Studio
          </div>
        </TextReveal>
        <div className="w-full h-[100vh] flex flex-col-reverse md:flex-row">
          <div className="w-full h-1/2 md:h-full md:w-1/2 relative flex items-center justify-center">
            <motion.img
              src="/studio/1.png"
              alt="studio one"
              className="absolute w-[15rem] h-[15rem] md:w-[25rem] md:h-[25rem] lg:w-[40rem] lg:h-[40rem] object-cover "
              style={{
                x: xOffsetOne,
                y: yOffsetOne,
                rotate: rotateOne,
              }}
            />

            <motion.img
              src="/studio/2.png"
              alt="studio two"
              className="absolute w-[15rem] h-[15rem] md:w-[25rem] md:h-[25rem] lg:w-[40rem] lg:h-[40rem] object-cover "
              style={{
                x: xOffsetTwo,
                y: yOffsetTwo,
                rotate: rotateTwo,
              }}
            />
          </div>

          <div className="w-full h-1/2 md:h-full md:w-1/2 flex flex-col gap-1 items-start p-5 justify-center">
            <TextReveal>
              <span className="text-xs md:text-lg font-normal ">
                / The lowdown
              </span>
            </TextReveal>
            <TextReveal>
              <p className="text-lg md:text-xl font-semibold">
                We are a globally renowned animation studio based in East LDN.
                We work across advertising interactive media, music videos and
                our own original content.
              </p>
            </TextReveal>
            <TextReveal>
              <span className="hidden md:block text-xs md:text-lg font-normal mt-5">
                / Awards & Mentions
              </span>
            </TextReveal>

            <p className="hidden md:block text-lg md:text-xl font-semibold">
              <TextReveal>
                <span>BAFTA</span>
              </TextReveal>

              <TextReveal>
                <span>AD YOUNG GUN AWARD</span>
              </TextReveal>

              <TextReveal>
                <span>BRITISH ANIMATION AWARDS</span>
              </TextReveal>

              <TextReveal>
                <span>ANNECY</span>
              </TextReveal>

              <TextReveal>
                <span>CLIO</span>
              </TextReveal>

              <TextReveal>
                <span>BRITISH ARROWS</span>
              </TextReveal>

              <TextReveal>
                <span>LONDON MUSIC VIDEO AWARDS</span>
              </TextReveal>

              <TextReveal>
                <span>D&amp;AD</span>
              </TextReveal>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default StudioSection;
