"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type Photo = { src: string; alt: string };
type Project = { id: string; name: string; images: Photo[] };
type Group = { id: string; title: string; projects: Project[] };
type Area = { id: "exteriors" | "interiors"; label: string; groups: Group[] };

// Two areas, each split into kinds of work. Every card is the same size; a card opens all photos of that job.
const areas: Area[] = [
  {
    id: "exteriors",
    label: "Exteriors",
    groups: [
      {
        id: "roofs",
        title: "Roofs",
        projects: [
          {
            id: "roof-brick-cul-de-sac",
            name: "Roof replacement",
            images: [
              { src: "/images/roofing/roof-2026-11-hero.jpg", alt: "Aerial view of a brick home with a new shingle roof" },
              { src: "/images/roofing/roof-2026-11-rear.jpg", alt: "Rear view of the same home with its new roof" },
              { src: "/images/roofing/roof-2026-11-top-down.jpg", alt: "Top-down view of the finished roof" },
            ],
          },
          {
            id: "roof-ranch-pool",
            name: "Roof and patio cover",
            images: [
              { src: "/images/roofing/ranch-pool-roof.jpg", alt: "Brick ranch home with a new roof and patio cover" },
              { src: "/images/roofing/ranch-roof-top.jpg", alt: "Top-down view of the new roof" },
              { src: "/images/roofing/ranch-patio-cover.jpg", alt: "The patio cover and roof beside the pool" },
            ],
          },
          {
            id: "roof-7",
            name: "Roof replacement",
            images: [
              { src: "/roof7_1.JPG", alt: "Brick home with a new roof, seen from above" },
              { src: "/roof7_3.JPEG", alt: "Front of the brick home with its new roof" },
              { src: "/roof7_4.JPEG", alt: "Rear of the home with its new roof and pool" },
            ],
          },
          {
            id: "roof-4",
            name: "Roof replacement",
            images: [
              { src: "/roof4_1.JPG", alt: "Stone and brick home with a dark shingle roof" },
              { src: "/roof4_2.JPG", alt: "Side view of the same roof" },
            ],
          },
          {
            id: "roof-3",
            name: "Roof replacement",
            images: [
              { src: "/roof3_1.JPG", alt: "Home with a new roof beside a pool" },
              { src: "/roof3_2.JPEG", alt: "The same home from above" },
            ],
          },
          {
            id: "roof-1",
            name: "Roof replacement",
            images: [
              { src: "/roof1_1.jpeg", alt: "Two-story brick home with a new roof" },
              { src: "/roof1_2.jpeg", alt: "Closer view of the same roof" },
            ],
          },
        ],
      },
      {
        id: "gutters",
        title: "Gutters",
        projects: [
          {
            id: "copper-gutters",
            name: "Copper gutters",
            images: [
              { src: "/images/roofing/copper-gutters-side.jpg", alt: "New copper gutters and downspouts on a painted brick home" },
              { src: "/images/roofing/copper-gutters-gable.jpg", alt: "Copper gutters along a steep gable roof" },
              { src: "/images/roofing/gutter-install.jpg", alt: "Crew member installing gutters from a ladder" },
            ],
          },
        ],
      },
      {
        id: "decks",
        title: "Decks & porches",
        projects: [
          {
            id: "stained-deck",
            name: "Stained wood deck",
            images: [
              { src: "/images/decks/stained-deck-hero.jpg", alt: "Two-story stained wood deck with stairs on a brick home" },
              { src: "/images/decks/stained-deck-aerial.jpg", alt: "The same deck from above" },
              { src: "/images/decks/stained-deck-stairs.jpg", alt: "Deck stairs and railing" },
            ],
          },
          {
            id: "screened-porch",
            name: "Screened porch",
            images: [
              { src: "/images/decks/screened-porch.jpg", alt: "Elevated screened porch with stairs on a white brick home" },
              { src: "/images/decks/screened-porch-aerial.jpg", alt: "The screened porch from above" },
            ],
          },
          {
            id: "black-balusters",
            name: "Deck with black balusters",
            images: [
              { src: "/images/decks/deck-black-balusters.jpg", alt: "New wood deck with black metal balusters" },
              { src: "/images/decks/deck-stairs-front.jpg", alt: "The same deck with its stairs" },
            ],
          },
          {
            id: "slat-skirting",
            name: "Deck with slat skirting",
            images: [
              { src: "/images/decks/deck-slat-skirting.jpg", alt: "Raised deck with horizontal slat skirting" },
              { src: "/images/decks/deck-screened-porch.jpg", alt: "Long wood deck leading to a screened porch" },
            ],
          },
          {
            id: "sunroom",
            name: "Sunroom",
            images: [
              { src: "/images/remodel/sunroom-side.jpg", alt: "Sunroom with tall windows on a yellow home" },
              { src: "/images/remodel/sunroom-progress.jpg", alt: "Crew finishing the sunroom" },
            ],
          },
          {
            id: "ranch-porch",
            name: "Wraparound porch",
            images: [
              { src: "/images/remodel/ranch-porch.jpg", alt: "Wraparound wood porch on a ranch home" },
              { src: "/images/remodel/ranch-front-evening-hero.jpg", alt: "Wood-sided ranch home with a lit front porch at dusk" },
              { src: "/images/remodel/ranch-side.jpg", alt: "Side view of a wood-sided ranch home with a porch" },
            ],
          },
        ],
      },
      {
        id: "siding",
        title: "Siding",
        projects: [
          {
            id: "board-batten",
            name: "Board-and-batten siding",
            images: [
              { src: "/images/siding/board-batten-gable-hero.jpg", alt: "Board-and-batten siding on a gable above brick" },
              { src: "/images/siding/board-batten-dormer.jpg", alt: "Board-and-batten siding on a dormer" },
              { src: "/images/siding/board-batten-rear.jpg", alt: "Board-and-batten gable siding above brick" },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "interiors",
    label: "Interiors",
    groups: [
      {
        id: "kitchens",
        title: "Kitchens & dining",
        projects: [
          {
            id: "black-gold-kitchen",
            name: "Black and gold kitchen",
            images: [
              { src: "/images/remodel/interiors/black-gold-kitchen.jpg", alt: "Kitchen with black shaker cabinets, gold pulls and a white waterfall island" },
              { src: "/images/remodel/interiors/black-gold-kitchen-alt.jpg", alt: "Another view of the black and gold kitchen with crystal pendants" },
              { src: "/images/remodel/interiors/open-kitchen-dining.jpg", alt: "Dining table in front of the black kitchen and white island" },
            ],
          },
          {
            id: "dining-room",
            name: "Dining room accent wall",
            images: [
              { src: "/images/remodel/interiors/dining-room.jpg", alt: "Dining room with a black and wood diagonal accent wall and a crystal chandelier" },
              { src: "/images/remodel/interiors/dining-room-front.jpg", alt: "The dining room accent wall seen straight on" },
            ],
          },
        ],
      },
      {
        id: "bathrooms",
        title: "Bathrooms",
        projects: [
          {
            id: "marble-shower",
            name: "Glass shower",
            images: [{ src: "/images/remodel/interiors/marble-shower-bathroom.jpg", alt: "Bathroom with marble-look tile and a frameless glass shower" }],
          },
          {
            id: "double-vanity",
            name: "Double vanity",
            images: [{ src: "/images/remodel/interiors/double-vanity-bathroom.jpg", alt: "Bathroom with a pine plank wall and two wood vessel sinks" }],
          },
          {
            id: "tub-shower",
            name: "Tub and shower tile",
            images: [{ src: "/images/remodel/interiors/tub-shower-tile.jpg", alt: "Tub and shower surround in vertical cream tile with gold fixtures" }],
          },
        ],
      },
      {
        id: "carpentry",
        title: "Built-ins & trim",
        projects: [
          {
            id: "arched-built-in",
            name: "Arched built-in",
            images: [
              { src: "/images/remodel/interiors/arched-built-in.jpg", alt: "Wall-to-wall wood built-in with a lit arched niche and floating shelves" },
              { src: "/images/remodel/interiors/built-in-detail-right.jpg", alt: "Close-up of the built-in's arch trim, shelves and shaker doors" },
              { src: "/images/remodel/interiors/built-in-detail-closeup.jpg", alt: "Oak shaker cabinet doors with brass knobs beside the lit niche" },
              { src: "/images/remodel/interiors/arched-built-in-detail.jpg", alt: "Lit arch trim of the built-in above a stone-look backsplash" },
            ],
          },
          {
            id: "arched-hallway",
            name: "Arched hallway",
            images: [
              { src: "/images/remodel/interiors/arched-hallway.jpg", alt: "Arched barrel-ceiling hallway lined with gold wall sconces" },
              { src: "/images/remodel/interiors/arched-hallway-side.jpg", alt: "Arched hallway entrance with gold wall sconces" },
            ],
          },
          {
            id: "staircase",
            name: "Staircase and wall paneling",
            images: [{ src: "/images/remodel/interiors/staircase-wainscoting.jpg", alt: "Staircase with oak treads, black balusters and picture-frame paneling" }],
          },
          {
            id: "foyer-ceiling",
            name: "Foyer ceiling and paneling",
            images: [{ src: "/images/remodel/interiors/foyer-ceiling.jpg", alt: "Two-story foyer with a lit tray ceiling, geometric wall paneling and crystal chandeliers" }],
          },
        ],
      },
    ],
  },
];

const photoCount = (area: Area) =>
  area.groups.reduce((sum, group) => sum + group.projects.reduce((n, project) => n + project.images.length, 0), 0);

export default function GalleryClient() {
  const [areaId, setAreaId] = useState<Area["id"]>("exteriors");
  const [headerHeight, setHeaderHeight] = useState(76);
  const [selected, setSelected] = useState<Project | null>(null);
  const [index, setIndex] = useState(0);
  const closeButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const open = (project: Project, trigger: HTMLElement) => {
    opener.current = trigger;
    setSelected(project);
    setIndex(0);
  };

  const close = () => {
    setSelected(null);
    setIndex(0);
    opener.current?.focus();
  };

  const step = (direction: 1 | -1) => {
    if (!selected) return;
    const count = selected.images.length;
    setIndex((current) => (current + direction + count) % count);
  };

  // /gallery#interiors opens straight on the Interiors tab.
  useEffect(() => {
    const fromHash = () => setAreaId(window.location.hash === "#interiors" ? "interiors" : "exteriors");
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  // The category bar sticks right under the site header, whose height changes with screen size.
  useEffect(() => {
    const header = document.getElementById("main-header");
    if (!header) return;
    const measure = () => setHeaderHeight(header.offsetHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  const chooseArea = (id: Area["id"]) => {
    setAreaId(id);
    window.history.replaceState(null, "", `#${id}`);
  };

  const jumpTo = (groupId: string) => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(`group-${groupId}`)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  };

  const area = areas.find((a) => a.id === areaId) ?? areas[0];

  // Keyboard: Escape closes, arrows move between photos, Tab stays inside the dialog.
  useEffect(() => {
    if (!selected) return;
    closeButton.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const count = selected.images.length;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelected(null);
        setIndex(0);
        opener.current?.focus();
      }
      if (e.key === "ArrowLeft") setIndex((current) => (current - 1 + count) % count);
      if (e.key === "ArrowRight") setIndex((current) => (current + 1) % count);
      if (e.key === "Tab") {
        const focusable = document.querySelectorAll<HTMLElement>("#gallery-dialog button");
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selected]);

  return (
    <main className="bg-black min-h-screen">
      <section className="relative bg-gradient-to-b from-zinc-900 to-black pt-16 pb-8 md:pt-20">
        <div className="mx-auto w-[min(1200px,94%)] text-center">
          <h1 className="mb-4 text-4xl font-extrabold text-white md:text-5xl">Our Recent Projects</h1>
          <p className="mx-auto max-w-2xl text-lg text-slate-300">
            Pick exteriors or interiors, then open any project to see all of its photos.
          </p>

          <div role="tablist" aria-label="Type of work" className="mx-auto mt-8 grid max-w-md grid-cols-2 gap-1 rounded-2xl border border-zinc-700 bg-zinc-900 p-1">
            {areas.map((a) => {
              const active = a.id === area.id;
              return (
                <button
                  key={a.id}
                  id={`tab-${a.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="gallery-panel"
                  onClick={() => chooseArea(a.id)}
                  className={`min-h-12 rounded-xl px-4 py-2 font-bold transition-colors ${active ? "bg-yellow-400 text-black" : "text-slate-300 hover:bg-zinc-800 hover:text-white"}`}
                >
                  {a.label}
                  <span className={`block text-xs font-medium ${active ? "text-black/70" : "text-slate-400"}`}>{photoCount(a)} photos</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div id="gallery-panel" role="tabpanel" aria-labelledby={`tab-${area.id}`} className="bg-black pb-16">
        <nav aria-label={`${area.label} categories`} style={{ top: headerHeight }} className="sticky z-20 border-y border-zinc-800 bg-black/90 backdrop-blur">
          <ul className="mx-auto flex w-[min(1200px,94%)] gap-1.5 overflow-x-auto py-3 sm:justify-center sm:gap-2">
            {area.groups.map((group) => (
              <li key={group.id} className="shrink-0">
                <button
                  type="button"
                  onClick={() => jumpTo(group.id)}
                  className="min-h-11 rounded-full border border-zinc-700 px-3 py-2 text-[13px] font-semibold sm:px-4 sm:text-sm text-slate-200 transition-colors hover:border-yellow-400 hover:text-yellow-400"
                >
                  {group.title}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mx-auto w-[min(1200px,94%)]">
          {area.groups.map((group, groupIndex) => (
            <section key={group.id} id={`group-${group.id}`} aria-labelledby={`heading-${group.id}`} style={{ scrollMarginTop: headerHeight + 60 }} className="pt-10">
              <h2 id={`heading-${group.id}`} className="mb-5 flex items-baseline gap-3 text-2xl font-bold text-white md:text-3xl">
                {group.title}{" "}
                <span className="text-sm font-medium text-slate-400">
                  {group.projects.length} {group.projects.length === 1 ? "project" : "projects"}
                </span>
              </h2>
              <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
                {group.projects.map((project, position) => (
                  <li key={project.id}>
                    <button
                      type="button"
                      onClick={(e) => open(project, e.currentTarget)}
                      className="group block w-full overflow-hidden rounded-xl border border-zinc-700 bg-zinc-800 text-left transition-shadow duration-300 hover:shadow-2xl"
                    >
                      <span className="relative block aspect-[4/3] overflow-hidden">
                        <Image
                          src={project.images[0].src}
                          alt={project.images[0].alt}
                          fill
                          priority={groupIndex === 0 && position < 3}
                          sizes="(min-width: 1200px) 380px, (min-width: 1024px) 31vw, 47vw"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </span>
                      <span className="flex flex-col gap-0.5 px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-4 sm:py-3">
                        <span className="text-sm font-semibold text-white sm:text-base">
                          <span className="sr-only">View photos: </span>
                          {project.name}
                        </span>
                        <span className="shrink-0 text-xs text-slate-400 sm:text-sm">
                          {project.images.length} {project.images.length === 1 ? "photo" : "photos"}
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>

      <section className="py-16 bg-gradient-to-t from-zinc-900 to-black">
        <div className="mx-auto w-[min(1200px,94%)] text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to start your project?</h2>
          <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
            Call us Monday–Saturday, 8:00 AM–4:00 PM, or request a free estimate online.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="tel:+16159564920" className="btn-gold inline-flex items-center justify-center rounded-xl px-8 py-4 font-extrabold shadow-lg">
              Call (615) 956-4920
            </a>
            <a
              href="/#estimate"
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl border-2 border-yellow-400 text-yellow-400 font-bold transition-colors duration-200 hover:bg-yellow-400 hover:text-black"
            >
              Get a Free Estimate
            </a>
          </div>
        </div>
      </section>

      {selected ? (
        <div
          id="gallery-dialog"
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.name} photos`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
          onClick={close}
        >
          <div className="relative w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between text-white">
              <div>
                <h2 className="text-lg font-bold">{selected.name}</h2>
                <p className="text-sm text-white/70" aria-live="polite">
                  Photo {index + 1} of {selected.images.length}
                </p>
              </div>
              <button
                ref={closeButton}
                type="button"
                onClick={close}
                aria-label="Close project photos"
                className="rounded-full bg-black/50 p-2 text-white transition-colors hover:bg-black/70 hover:text-yellow-400"
              >
                <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="relative flex items-center justify-center">
              <Image
                src={selected.images[index].src}
                alt={selected.images[index].alt}
                width={1200}
                height={800}
                sizes="(min-width: 1200px) 1152px, 94vw"
                className="h-auto max-h-[75vh] w-full rounded-lg object-contain shadow-2xl"
              />
              {selected.images.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous photo"
                    className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-4 text-white transition-colors hover:bg-black/80"
                  >
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next photo"
                    className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-4 text-white transition-colors hover:bg-black/80"
                  >
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </>
              ) : null}
            </div>

            {selected.images.length > 1 ? (
              <div className="mt-4 flex justify-center gap-2">
                {selected.images.map((image, i) => (
                  <button
                    key={image.src}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Show photo ${i + 1} of ${selected.images.length}`}
                    aria-current={i === index}
                    className={`overflow-hidden rounded transition-opacity ${i === index ? "ring-2 ring-yellow-400" : "opacity-70 hover:opacity-100"}`}
                  >
                    <Image src={image.src} alt="" width={60} height={45} className="h-9 w-12 object-cover" />
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </main>
  );
}
