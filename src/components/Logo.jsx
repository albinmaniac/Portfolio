const Logo = ({ className = "" }) => {
  return (
    <svg
      viewBox="0 0 200 60"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Gradient */}
      <defs>
        <linearGradient id="grad" x1="0" y1="0" x2="200" y2="0">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
      </defs>

      {/* Text */}
      <text
        x="0"
        y="40"
        fontSize="32"
        fontWeight="700"
        fill="url(#grad)"
        fontFamily="Poppins, sans-serif"
      >
        AM
      </text>

      {/* Tagline small */}
      <text
        x="0"
        y="55"
        fontSize="10"
        fill="#aaa"
        fontFamily="Poppins, sans-serif"
      >
        Developer
      </text>
    </svg>
  );
};

export default Logo;