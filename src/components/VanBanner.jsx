
function VanBanner() {
  return (
    <section className="relative h-[700px] w-full overflow-hidden md:h-[1000px]">

      {/* Full Section Van Image */}
      <img
        src="/images/img/newabout.png"
        alt="Foko Removals Van"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Optional Dark Overlay */}
      <div className="absolute inset-0 bg-black/10"></div>

    </section>
  );
}

export default VanBanner;
