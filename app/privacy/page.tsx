import type { Metadata } from "next";
import { pageMetadata } from "@/components/seo";

export const metadata: Metadata = pageMetadata(
  "/privacy",
  "Privacy Policy | JP Pro Services",
  "How JP Pro Services uses the information you send through our website's quote form, and the services that help run the site.",
);

const sections = [
  {
    title: "What we collect",
    body: [
      "When you send our estimate or contact form, we receive what you type in: your name, phone number, project address, email address if you add one, the service you need and your project details.",
      "We do not ask for payment details, Social Security numbers or other sensitive information on this website.",
    ],
  },
  {
    title: "How we use it",
    body: [
      "We use your information only to answer your request: to call, text or email you about your project, schedule your free estimate and keep a record of the work we do for you.",
      "We do not sell, rent or trade your information. We do not share your phone number or your consent to receive texts with anyone for their marketing.",
    ],
  },
  {
    title: "Text messages",
    body: [
      "If you agree to be contacted by text, we only text you about your request and your project. Message and data rates may apply. Reply STOP at any time and we will stop texting you.",
    ],
  },
  {
    title: "Services that help run this website",
    body: [
      "Form messages are sent to our email by Formspree, a form service that also keeps a copy of each message. The website is hosted by Vercel, which also gives us simple visitor counts, such as how many people viewed a page. These counts do not identify you and do not use advertising cookies.",
      "Some pages show the Better Business Bureau seal and link to other sites, such as Google, Facebook and Instagram. Those sites have their own privacy policies.",
    ],
  },
  {
    title: "Your choices",
    body: [
      "You can ask us what information we have about you, ask us to correct it, or ask us to delete it. Call or email us and we will take care of it.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main className="bg-black pb-16 md:pb-24">
      <section className="mx-auto w-[min(760px,94%)] pt-16 md:pt-24">
        <h1 className="text-[clamp(2.25rem,3vw+1rem,3.5rem)] font-extrabold leading-none text-white">Privacy Policy</h1>
        <p className="mt-4 text-sm text-slate-400">Last updated: December 4, 2026</p>
        <p className="mt-6 text-lg leading-relaxed text-slate-300">
          This page explains what information JP Pro Services receives through this website and how we use it.
        </p>
      </section>
      <div className="mx-auto w-[min(760px,94%)]">

        {sections.map((section) => (
          <section key={section.title} className="mt-10">
            <h2 className="text-2xl font-bold text-white">{section.title}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph} className="mt-3 leading-relaxed text-slate-300">
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-white">Contact us</h2>
          <p className="mt-3 leading-relaxed text-slate-300">
            JP Pro Services, 2803 Foster Ave, Suite 101, Nashville, TN 37210
            <br />
            Phone:{" "}
            <a href="tel:+16159564920" className="text-yellow-400 hover:text-yellow-300">
              (615) 956-4920
            </a>
            <br />
            Email:{" "}
            <a href="mailto:jpproservicesllc2024@gmail.com" className="break-all text-yellow-400 hover:text-yellow-300">
              jpproservicesllc2024@gmail.com
            </a>
          </p>
        </section>
      </div>
    </main>
  );
}
