
import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[90vh] items-center justify-center bg-[#F7F3EF] px-6 py-16">
      <div className="w-full max-w-xl text-center">
        <Image
          src="/images/logo.png"
          alt="RedCircle logo"
          width={110}
          height={110}
          className="mx-auto h-24 w-24 object-contain"
          priority
        />

        <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-[#8E2337]">
          Error 404
        </p>

        <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#292321] sm:text-6xl">
          Lost your way?
        </h1>

        <p className="mx-auto mt-5 max-w-md text-base leading-7 text-[#817670]">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved.
          Let&apos;s get you back on the right path.
        </p>

        <Link
          href="/"
          className="mt-9 inline-flex items-center gap-3 rounded-xl bg-[#8E2337] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-[#8E2337]/15 transition-all hover:-translate-y-1 hover:bg-[#731B2C]"
        >
          <span aria-hidden="true">←</span>
          Back to homepage
        </Link>

        <p className="mt-8 text-sm font-semibold tracking-tight text-[#A49A94]">
          RedCircle
        </p>
      </div>
    </main>
  );
}
