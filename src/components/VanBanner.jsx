
function VanBanner() {
  return (
    <section className="relative h-[350px] w-full overflow-hidden sm:h-[450px] md:h-[650px] lg:h-[850px] xl:h-[1000px]">

      {/* Full Section Van Image */}
      <img
        src="/images/img/newabout.png"
        alt="Foko Removals Van"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/10"></div>

    </section>
  );
}

export default VanBanner;
