import { useEffect, useRef } from "react";

const LogoLoop = ({ logos, speed = 60, logoHeight = 110 }) => {
  const trackRef = useRef(null);
  const offsetRef = useRef(0);
  const widthRef = useRef(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // calculate width of ONE set of logos
    const calculateWidth = () => {
      widthRef.current = track.scrollWidth / 3;
    };

    calculateWidth();
    window.addEventListener("resize", calculateWidth);

    let animationFrame;

    const animate = () => {
      if (!track) return;

      offsetRef.current += speed * 0.015;

      const width = widthRef.current;

      // 🔥 seamless infinite loop (NO reset jump)
      if (width > 0) {
        offsetRef.current = offsetRef.current % width;
      }

      track.style.transform = `translateX(-${offsetRef.current}px)`;

      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", calculateWidth);
    };
  }, [speed]);

  return (
    <div className="overflow-hidden w-full">
      <div
        ref={trackRef}
        className="flex gap-10 whitespace-nowrap will-change-transform"
      >
        {/* IMPORTANT: duplicate exactly twice */}
        {[...logos, ...logos, ...logos].map((logo, index) => (
          <div key={index} className="flex items-center justify-center flex-shrink-0">
            {logo.src ? (
              <img
                src={logo.src}
                alt={logo.alt || "logo"}
                className="w-auto object-contain opacity-80 hover:opacity-100 transition"
                style={{
                  height: `${logoHeight}px`,
                  maxHeight: `${logoHeight}px`,
                  width: "auto",
                }}
              />
            ) : (
              <span className="text-purple-300 font-semibold text-lg">
                {logo.node}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LogoLoop;