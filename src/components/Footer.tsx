import TheyleneLogo from "../pages/assets/Logo";
import TextReveal from "./TextReveal";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const Footer = () => {
  const divRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: divRef,
    offset: ["start start", "end end"],
  });

  const start = 1 / 3;
  const end = 1;

  const x = useTransform(scrollYProgress, [start, end], [0, -100]);
  const rotate = useTransform(scrollYProgress, [start, end], ["0deg", "-5deg"]);

  return (
    <div
      ref={divRef}
      className="h-[150vh] contain-paint w-full relative bg-red-600"
    >
      <motion.div
        style={{
          rotate: rotate,
          x: x,
          transformOrigin: "bottom left",
        }}
        className="sticky top-0 bg-white h-[20vh] md:h-[50vh] items-center  flex"
      >
        <div className="text-[50px] md:text-[150px] lg:text-[300px] font-bold text-black ">
          <TextReveal>
            <TheyleneLogo />
          </TextReveal>
        </div>
      </motion.div>

      <div className="h-screen flex justify-start items-end w-full">
        <div className="h-1/2 w-full  text-white p-4 flex flex-col justify-between">
          <div className="flex flex-col lg:flex-row justify-between gap-10 md:h-[70%]">
            <div className="">
              <p className="uppercase text-xs tracking-wider opacity-80">
                / Reach Out
              </p>
              <p className="text-2xl md:text-3xl font-semibold">
                info@thelinestudio.com
              </p>
              <p className="text-2xl md:text-3xl font-semibold">
                / 44 (0)20 30020224
              </p>
            </div>

            <div className="flex justify-center items-center">
              <img
                src="/footer/footer.png"
                alt="footer illustration"
                className="max-w-[280px] md:max-w-[380px] lg:max-w-[420px] object-contain"
              />
            </div>

            <div className="hidden md:flex flex-wrap justify-between gap-10 lg:gap-16">
              <div>
                <p className="uppercase text-xs tracking-wider opacity-80">
                  / Find Us
                </p>
                <p className="text-lg font-semibold leading-snug">
                  The Line Animation Studio Ltd <br />
                  Studio 02 <br />
                  De Beauvoir Block, 92–96 <br />
                  De Beauvoir Road <br />
                  London, N1 4EN
                </p>
              </div>

              <div>
                <p className="uppercase text-xs tracking-wider opacity-80 mb-2">
                  / Social
                </p>
                <ul className="space-y-1 text-lg font-semibold">
                  <li>YouTube</li>
                  <li>Instagram</li>
                  <li>TikTok</li>
                  <li>X</li>
                  <li>Facebook</li>
                  <li>LinkedIn</li>
                </ul>
              </div>

              <div>
                <p className="uppercase text-xs tracking-wider opacity-80 mb-2">
                  / Nav
                </p>
                <ul className="space-y-1 text-lg font-semibold">
                  <li>Home</li>
                  <li>Work</li>
                  <li>Entertainment</li>
                  <li>About</li>
                  <li>Feed</li>
                  <li>Podcast</li>
                  <li>Contact</li>
                  <li>Shop</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center border-t border-white/30 mt-10 pt-4 text-sm tracking-wide">
            <p>
              © THE LINE ANIMATION STUDIO 2025 / SITE CREDITS / PRIVACY / UP
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
