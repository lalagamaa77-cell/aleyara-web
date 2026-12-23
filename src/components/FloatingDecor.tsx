export function FloatingDecor() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {/* Top-left soft pastel ribbon */}
      <svg
        className="absolute top-[11%] left-[4%] w-10 h-10 text-pink-300/75 animate-float"
        viewBox="0 0 48 48"
        fill="none"
      >
        <path
          d="M24 24c-7-8-18-10-18-2 0 7 11 6 18 2zm0 0c7-8 18-10 18-2 0 7-11 6-18 2zm0 0l-6 15m6-15l6 15"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Top-right twinkling pastel star */}
      <svg
        className="absolute top-[7%] right-[6%] w-8 h-8 text-amber-300/90 animate-twinkle"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" />
      </svg>

      {/* Mid-left tiny pastel heart */}
      <svg
        className="absolute top-[42%] left-[2.5%] w-7 h-7 text-rose-300/70 animate-float-slow"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 21s-7-4.5-9.2-9C1.1 8.5 3.4 4.5 7.2 4.5c2 0 3.7 1.1 4.8 2.6 1.1-1.5 2.8-2.6 4.8-2.6 3.8 0 6.1 4 4.4 7.5C19 16.5 12 21 12 21z" />
      </svg>

      {/* Mid-right soft sky star */}
      <svg
        className="absolute top-[36%] right-[4%] w-9 h-9 text-sky-300/80 animate-float"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2z" />
      </svg>

      {/* Bottom-left lavender heart */}
      <svg
        className="absolute bottom-[20%] left-[6%] w-6 h-6 text-violet-300/70 animate-twinkle"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 21s-7-4.5-9.2-9C1.1 8.5 3.4 4.5 7.2 4.5c2 0 3.7 1.1 4.8 2.6 1.1-1.5 2.8-2.6 4.8-2.6 3.8 0 6.1 4 4.4 7.5C19 16.5 12 21 12 21z" />
      </svg>

      {/* Bottom-right pastel ribbon */}
      <svg
        className="absolute bottom-[24%] right-[5%] w-10 h-10 text-purple-300/65 animate-float-slow"
        viewBox="0 0 48 48"
        fill="none"
      >
        <path
          d="M24 24c-7-8-18-10-18-2 0 7 11 6 18 2zm0 0c7-8 18-10 18-2 0 7-11 6-18 2zm0 0l-6 15m6-15l6 15"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Subtle floating stars on larger screens */}
      <svg
        className="hidden md:block absolute top-[24%] left-[12%] w-6 h-6 text-amber-200/90 animate-twinkle"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" />
      </svg>
      <svg
        className="hidden md:block absolute bottom-[34%] right-[12%] w-7 h-7 text-pink-200/90 animate-float"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" />
      </svg>
    </div>
  );
}
