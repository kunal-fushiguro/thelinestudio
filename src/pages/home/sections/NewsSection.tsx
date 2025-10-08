import TextReveal from "../../../components/TextReveal";

const NewsSection = () => {
  return (
    <div>
      <div className="flex flex-col bg-white p-6 md:p-10">
        <TextReveal>
          <span className="text-xs md:text-lg font-normal ">
            / Clients + Partners
          </span>
        </TextReveal>
        <TextReveal>
          <span className="text-lg md:text-4xl font-medium">
            Gucci / Mercedes-Benz / Virgin / Gorillaz / Garena / Doritos / Estee
            Lauder / Kenzo / Unilever / Vice / Sanrio / Freeview / Honda /
            Channel 4 / Ubisoft / Azuki
          </span>
        </TextReveal>
      </div>
      <div className="w-full h-[50vh]" />

      <div className="bg-white">
        <span className="h-[20vh] w-full flex justify-start items-start font-bold text-6xl sm:text-9xl p-5 mb-5">
          <TextReveal>
            <span>News</span>
          </TextReveal>
        </span>

        <div className="flex justify-center items-start gap-20 w-full p-1 flex-col md:flex-row md:gap-1">
          <div className="flex justify-start items-start gap-1 w-full md:w-1/2 flex-col">
            <img
              src="/news/1.png"
              alt="new two"
              className="w-full h-[50vh] md:h-[60vh] object-cover"
            />
            <div className="flex flex-col gap-1 p-2">
              <TextReveal>
                <span className="text-xs font-normal ">
                  / Studio News / 12/09/2025
                </span>
              </TextReveal>
              <TextReveal>
                <span className="text-xl md:text-5xl font-semibold ">
                  Hades II comes to Life in Cinematic Animated Trailer
                </span>
              </TextReveal>
            </div>
          </div>
          <div className="flex justify-start items-start gap-1 w-full md:w-1/2 flex-col">
            <img
              src="/news/2.png"
              alt="new two"
              className="w-full h-[50vh] md:h-[60vh] object-cover"
            />
            <div className="flex flex-col gap-1 p-2">
              <TextReveal>
                <span className="text-xs font-normal ">
                  / Entertainment / 22/08/2025
                </span>
              </TextReveal>
              <TextReveal>
                <span className="text-xl md:text-5xl font-semibold ">
                  THE LINE Unveils Prototype Trailer for Original Rogue-like
                  Adventure Game, Cargo
                </span>
              </TextReveal>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsSection;
