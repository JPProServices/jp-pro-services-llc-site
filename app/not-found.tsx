import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found | JP Pro Services",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="bg-black py-24">
      <section className="mx-auto w-[min(760px,94%)] text-center">
        <h1 className="text-[clamp(2.25rem,3vw+1rem,3.5rem)] font-extrabold leading-none text-white">Page not found</h1>
        <p className="mt-4 text-lg text-slate-300">The page you're looking for isn't here. It may have moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a href="/" className="btn-gold inline-flex min-h-[44px] items-center rounded-lg px-5 py-3 font-semibold">
            Go to the homepage
          </a>
          <a
            href="tel:+16159564920"
            className="inline-flex min-h-[44px] items-center rounded-lg border border-white/30 px-5 py-3 font-semibold text-white hover:bg-white/10"
          >
            Call (615) 956-4920
          </a>
        </div>
      </section>
    </main>
  );
}
