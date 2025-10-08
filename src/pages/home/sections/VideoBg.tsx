const VideoBg = () => {
  return (
    <>
      <video
        className="fixed top-0 left-0 w-full h-full object-cover -z-10"
        src="/bg.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
    </>
  );
};

export default VideoBg;
