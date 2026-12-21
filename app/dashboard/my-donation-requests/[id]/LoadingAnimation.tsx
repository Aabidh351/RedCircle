export default function LoadingAnimation() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-[#F7F3EF] px-6">
      <div className="relative flex h-16 w-16 items-center justify-center">
        <div className="absolute inset-0 animate-ping rounded-full bg-[#8E2337]/10" />

        <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#8E2337] shadow-lg shadow-[#8E2337]/20">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-8 w-8 text-white"
            aria-hidden="true"
          >
            <path
              d="M12 21s-7.5-4.5-7.5-11A4.5 4.5 0 0 1 12 7.3 4.5 4.5 0 0 1 19.5 10C19.5 16.5 12 21 12 21Z"
              fill="currentColor"
            />
            <path
              d="M12 9v6M9 12h6"
              stroke="#8E2337"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      <h2 className="mt-7 text-xl font-bold tracking-tight text-[#292321]">
        RedCircle
      </h2>

      <p className="mt-2 text-sm text-[#817670]">
        Getting your requests...
      </p>

      <div className="mt-6 h-1 w-36 overflow-hidden rounded-full bg-[#E8DCD5]">
        <div className="h-full w-1/2 animate-pulse rounded-full bg-[#8E2337]" />
      </div>
    </main>
  );
}
