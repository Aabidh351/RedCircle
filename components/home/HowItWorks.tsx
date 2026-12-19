const steps = [
  {
    number: "01",
    title: "Find a blood request",
    description:
      "Explore pending donation requests and find someone who needs your blood group.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-7 w-7"
        aria-hidden="true"
      >
        <circle
          cx="10.8"
          cy="10.8"
          r="6.8"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="m16 16 4.5 4.5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Connect with the requester",
    description:
      "Review the request details and confirm your willingness to donate.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-7 w-7"
        aria-hidden="true"
      >
        <path
          d="M16 20v-1.5a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4V20"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <circle
          cx="9.5"
          cy="7"
          r="3.5"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M17 8v6m-3-3h6"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Make a difference",
    description:
      "Coordinate your donation and help someone get the blood they need.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-7 w-7"
        aria-hidden="true"
      >
        <path
          d="M12 21s-7.5-4.5-7.5-11A4.5 4.5 0 0 1 12 7.3 4.5 4.5 0 0 1 19.5 10C19.5 16.5 12 21 12 21Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M12 9v6m-3-3h6"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-[#F7F3EF] px-5 py-15 md:py-20 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#B93B50]">
            Simple process, meaningful impact
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#292321] sm:text-4xl">
            Making a difference is simple.
          </h2>

          <p className="mt-4 text-base leading-7 text-[#817670]">
            Your journey to helping someone in need starts with just a few
            simple steps.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <article
              key={step.number}
              className="group relative rounded-2xl border border-[#EDE5DF] bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#D9B8B8] hover:shadow-xl hover:shadow-[#5B2929]/5"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#8E2337]/10 text-[#8E2337] transition-colors group-hover:bg-[#8E2337] group-hover:text-white">
                  {step.icon}
                </div>

                <span className="text-4xl font-bold tracking-tight text-[#F0E8E3]">
                  {step.number}
                </span>
              </div>

              <h3 className="mt-8 text-xl font-bold text-[#292321]">
                {step.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#817670]">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
