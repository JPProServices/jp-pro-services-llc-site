import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";

import Hero from "@/components/Hero";
import HeroMedia from "@/components/HeroMedia";
import LeadCTA from "@/components/LeadCTA";
import TrustBadges from "@/components/TrustBadges";
import FAQ from "@/components/FAQ";
import BBBSeal from "@/components/BBBSeal";
import { services } from "@/components/services";
import { pageMetadata } from "@/components/seo";
import { GOOGLE_REVIEWS_URL, reviews } from "@/components/reviews";

export const metadata: Metadata = pageMetadata(
  "/",
  "Nashville Roofing, Decks, Siding & Remodeling | JP Pro Services",
  "Roofing and gutters, decks and fencing, siding and remodeling within 50 miles of Nashville. GAF certified, BBB accredited, licensed, insured and bonded.",
);

// Phones show these four as a 2x2 grid, so each card has a shorter phone version
// of its text to keep the squares even.
function TrustMetricCard({
  badge,
  eyebrow,
  title,
  description,
  phoneDescription,
}: {
  badge: ReactNode;
  eyebrow: string;
  title: string;
  description: string;
  phoneDescription: string;
}) {
  return (
    <div className="group rounded-2xl border border-zinc-800 bg-zinc-950/80 p-4 text-left shadow-[0_20px_60px_rgba(0,0,0,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-zinc-700 sm:p-6">
      <div className="mb-3 flex h-11 items-center sm:mb-5 sm:h-16">{badge}</div>
      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500 sm:text-xs sm:tracking-[0.22em]">{eyebrow}</p>
      <div className="mt-2 text-[22px] font-extrabold leading-tight tracking-tight text-white sm:mt-3 sm:text-3xl">{title}</div>
      <p className="mt-1.5 text-sm leading-snug text-slate-300 sm:mt-2 sm:max-w-[18rem] sm:text-base sm:leading-relaxed">
        <span className="sm:hidden">{phoneDescription}</span>
        <span className="hidden sm:inline">{description}</span>
      </p>
    </div>
  );
}

function MetricIcon({
  accentClassName,
  children,
}: {
  accentClassName: string;
  children: ReactNode;
}) {
  return (
    <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-lg shadow-black/20 sm:h-14 sm:w-14 sm:rounded-2xl ${accentClassName}`}>
      {children}
    </div>
  );
}

function ShieldIcon() {
  return (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 3l7 3v5c0 4.97-3.05 8.95-7 10-3.95-1.05-7-5.03-7-10V6l7-3z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9.5 12.5l1.75 1.75L14.75 10.75" />
    </svg>
  );
}

// Short on purpose: a homeowner should get why in about 10 seconds.
const reasons = [
  {
    title: "Licensed & Insured",
    text: "TN Home Improvement License #13503. Insured and bonded.",
    icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  },
  {
    title: "Local to Nashville",
    text: "Serving homes within 50 miles.",
    icon: "M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z",
  },
  {
    title: "Products We Trust",
    text: "GAF roofs. Trex and TimberTech decks.",
    icon: "M5 13l4 4L19 7",
  },
  {
    title: "Free Estimates",
    text: "You see the price before any work begins.",
    icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
  },
];

export default function HomePage() {
  const phoneDisplay = "(615) 956-4920";
  return (
    <main>
      {/* Hero: drone footage from the client, photo poster first */}
      <section className="relative isolate min-h-[80vh]">
        <HeroMedia
          poster="/images/home-video-poster.jpg"
          videoSrc="/videos/home-1280.mp4"
          mobileVideoSrc="/videos/home-854.mp4"
        />
        <div className="relative z-10 mx-auto w-[min(1200px,94%)] grid items-start gap-8 pt-10 pb-20 lg:grid-cols-2 md:py-14">
          <Hero />
          <div className="lg:pt-6">
            <LeadCTA />
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-black py-16 md:py-24">
        <div className="mx-auto w-[min(1200px,94%)]">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <h2 className="text-[clamp(2rem,2.5vw+1rem,3rem)] font-bold leading-[1.05] text-white mb-4">Our Services</h2>
            <p className="mx-auto max-w-2xl text-lg text-slate-300">
              Four services, from the roof to the backyard.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {services.map((service) => (
              <a
                key={service.slug}
                href={`/${service.slug}`}
                className="group flex flex-col overflow-hidden rounded-xl border border-white/15 bg-white/10 shadow-2xl transition-all duration-300 hover:bg-white/15"
              >
                <div className="relative aspect-[4/3] bg-gradient-to-br from-blue-700 to-blue-600">
                  {service.image ? (
                    <Image
                      src={service.image.src}
                      alt={service.image.alt}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center p-6 text-center text-blue-100">
                      [{service.shortName} photo: coming from Jessica]
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-[1.75rem] font-bold leading-tight text-white">{service.name}</h3>
                  <p className="mt-2 text-slate-300">{service.summary}</p>
                  <ul className="mt-4 space-y-2 text-slate-300">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center">
                        <span className="text-yellow-500 mr-2">•</span> {bullet}
                      </li>
                    ))}
                    <li className="flex items-center">
                      <span className="text-yellow-500 mr-2">•</span> {service.warranty}
                    </li>
                  </ul>
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold text-yellow-400">
                    Explore {service.shortName}
                    <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Stats Bar */}
      <section className="bg-black md:bg-gradient-to-r md:from-zinc-900 md:to-black py-12 border-y border-zinc-700">
        <div className="mx-auto w-[min(1200px,94%)]">
          <div className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-4">
            <TrustMetricCard
              badge={
                <MetricIcon accentClassName="bg-yellow-500 text-black">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21h18M5 21V10l7-6 7 6v11M9 21v-6h6v6" />
                  </svg>
                </MetricIcon>
              }
              eyebrow="Owner Experience"
              title="19 Years"
              description="Hands-on construction experience behind every project we take on."
              phoneDescription="Hands-on construction experience."
            />
            <TrustMetricCard
              badge={<MetricIcon accentClassName="bg-blue-700"><ShieldIcon /></MetricIcon>}
              eyebrow="Roofing Warranty"
              title="5 + 50 Years"
              description="5 years on labor and 50 years on materials on roofing."
              phoneDescription="5 years on labor and 50 years on materials."
            />
            <TrustMetricCard
              badge={
                <MetricIcon accentClassName="bg-blue-600">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.8}
                      d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437"
                    />
                  </svg>
                </MetricIcon>
              }
              eyebrow="All Other Work"
              title="2 Years"
              description="Labor warranty on decks, fencing, siding and remodeling."
              phoneDescription="Labor warranty on decks, siding and more."
            />
            <TrustMetricCard
              badge={
                <BBBSeal className="inline-flex" imageClassName="h-auto w-full max-w-[150px] sm:h-[46px] sm:w-auto sm:max-w-none" />
              }
              eyebrow="Better Business Bureau"
              title="A+ Rated"
              description="BBB accredited business. The rating on the seal updates live from our BBB profile."
              phoneDescription="BBB accredited business."
            />
          </div>

          <div className="mt-10 border-t border-zinc-800 pt-8">
            <div className="mb-4 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Credentials & Coverage</p>
            </div>
            <div className="flex justify-center">
              <TrustBadges size="lg" dots />
            </div>
            <p className="mt-5 text-center text-sm text-slate-400">
              Tennessee Home Improvement License #13503.{" "}
              <a
                href="https://verify.tn.gov/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-yellow-400 underline underline-offset-4 hover:text-yellow-300"
              >
                Verify it on the state license search
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us: the logo's gold, as a band between the dark sections */}
      <section className="bg-gradient-to-br from-[#cfaa3c] to-[#a88a2a] py-16 md:py-24">
        <div className="mx-auto w-[min(1200px,94%)]">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <h2 className="text-[clamp(2rem,2.5vw+1rem,3rem)] font-bold leading-[1.05] text-[#1e1a15]">Why Choose JP Pro Services?</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {reasons.map((reason) => (
              <div key={reason.title} className="flex items-start gap-4 rounded-xl border border-black/10 bg-white/20 p-6 lg:flex-col">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#1e1a15] text-[#e0bc5a]">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={reason.icon} />
                  </svg>
                </span>
                <div>
                  <h3 className="text-xl font-bold text-[#1e1a15]">{reason.title}</h3>
                  <p className="mt-1 text-[#2e2718]">{reason.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews: real Google reviews, quoted as whole consecutive sentences */}
      <section className="bg-black py-16 md:py-24">
        <div className="mx-auto w-[min(1200px,94%)]">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <h2 className="text-[clamp(2rem,2.5vw+1rem,3rem)] font-bold leading-[1.05] text-white mb-4">What Our Customers Say</h2>
            <p className="mx-auto max-w-2xl text-lg text-slate-300">From our reviews on Google.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[reviews.roof, reviews.deck, reviews.siding].map((review) => (
              <figure key={review.name} className="flex h-full flex-col rounded-lg border border-white/15 bg-white/10 p-6 shadow-2xl">
                <div className="mb-4 flex gap-1 text-yellow-400" role="img" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((n) => (
                    <svg key={n} className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.922-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="flex-grow text-slate-300">“{review.text}”</blockquote>
                <figcaption className="mt-4">
                  <p className="font-semibold text-white">{review.name}</p>
                  <p className="text-slate-400 text-sm">{review.job} · Google review</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-10 text-center">
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-yellow-400 hover:text-yellow-300"
            >
              Read all our reviews on Google <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Insurance help: secondary, seasonal */}
      <section className="bg-zinc-900 py-10 border-y border-zinc-800">
        <div className="mx-auto flex w-[min(1200px,94%)] flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h2 className="text-xl font-semibold text-white">Storm damage on your roof?</h2>
            <p className="mt-1 text-slate-300">We document the damage and work with your insurance adjuster.</p>
          </div>
          <a href="/storm-damage" className="font-semibold text-yellow-400 hover:text-yellow-300">
            Storm damage &amp; insurance claims →
          </a>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="bg-black py-16 md:py-24">
        <div className="mx-auto w-[min(1200px,94%)]">
          <div className="mx-auto mb-8 max-w-3xl text-center">
            <h2 className="text-[clamp(2rem,2.5vw+1rem,3rem)] font-bold leading-[1.05] text-white mb-4">Frequently Asked Questions</h2>
          </div>
          <FAQ />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-black py-16 md:py-24">
        <div className="mx-auto w-[min(1200px,94%)]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="mb-2 text-[clamp(2rem,2.5vw+1rem,3rem)] font-bold leading-[1.05] text-white">Prefer to talk?</h2>
              <p className="mb-6 text-slate-300 text-lg">
                Call us Monday–Saturday, 8:00 AM–4:00 PM, or email us any time.
              </p>
              <div className="space-y-4">
                <a href="tel:+16159564920" className="btn-gold inline-flex items-center gap-3 rounded-xl px-6 py-4 text-xl">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Call {phoneDisplay}
                </a>
                <p className="text-slate-300">
                  Or email{" "}
                  <a href="mailto:jpproservicesllc2024@gmail.com" className="font-semibold text-yellow-400 underline underline-offset-4 hover:text-yellow-300">
                    jpproservicesllc2024@gmail.com
                  </a>
                  , or{" "}
                  <a href="#estimate" className="font-semibold text-yellow-400 underline underline-offset-4 hover:text-yellow-300">
                    request a free estimate
                  </a>
                  .
                </p>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-semibold text-white mb-4">Visit or Call</h3>
                <div className="bg-white/10 backdrop-blur rounded-lg p-6 space-y-4 border border-white/15">
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <div>
                      <p className="text-white font-medium">2803 Foster Ave, Suite 101</p>
                      <p className="text-slate-300">Nashville, TN 37210</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <p className="text-white font-medium">Office Hours</p>
                      <p className="text-slate-300">Mon–Sat: 8:00 AM–4:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-white mb-4">Our Services</h3>
                <div className="grid grid-cols-2 gap-3">
                  {services.map((service) => (
                    <a
                      key={service.slug}
                      href={`/${service.slug}`}
                      className="rounded-lg border border-white/15 bg-white/10 p-4 text-sm font-medium text-white transition-all duration-300 hover:bg-white/15 hover:text-yellow-400"
                    >
                      {service.shortName}
                    </a>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
