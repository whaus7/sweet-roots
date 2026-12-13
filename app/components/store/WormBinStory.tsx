"use client";

import Link from "next/link";
import { Fragment, useEffect, useState } from "react";
import {
  Droplets,
  Microscope,
  Shield,
  Sprout,
  createLucideIcon,
  type LucideIcon,
} from "lucide-react";

const Roots = createLucideIcon("roots", [
  ["path", { d: "M5 7h14" }],
  ["path", { d: "M12 7v12" }],
  ["path", { d: "M12 10c-2.6 1.6-4.6 4.2-6 8" }],
  ["path", { d: "M12 11c2.4 1.4 4.4 3.6 5.6 7" }],
]);

const Mushroom = createLucideIcon("mushroom", [
  ["path", { d: "M4 13a8 6 0 0 1 16 0" }],
  ["path", { d: "M4 13h16" }],
  ["path", { d: "M9 13v3a3 3 0 0 0 6 0v-3" }],
]);

/**
 * Break copy anywhere. Extra spaces and line breaks are ignored on the site.
 * Add inline links with markdown syntax: [link text](/some/page)
 */
function copy(text: string) {
  return text.replace(/\s+/g, " ").trim();
}

function CopyText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, index) => {
        const match = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (!match) return <Fragment key={index}>{part}</Fragment>;
        return (
          <Link
            key={index}
            href={match[2]}
            className="text-[#00340c] underline decoration-[#00340c]/40 underline-offset-4 hover:decoration-[#00340c]"
          >
            {match[1]}
          </Link>
        );
      })}
    </>
  );
}

const STAGES = [
  {
    id: "scraps",
    label: "Scraps",
    kicker: "Day one",
    title: "Kitchen scraps go in the top",
    body: copy(`
      Red wigglers love to hang out in the top layer of the bin
      so they are perfect for a continuous flow through system.
      Worms don't actually eat the scraps,
      they are eating the bacteria and microbes that are rotting the scraps.
      Since the worms are eating the bacteria and microbes, the smell of the bin is minimal.
      It's actually pretty remarkable how little smell a worm bin produces.
    `),
  },
  {
    id: "working",
    label: "Working",
    kicker: "The work",
    title: "Hard workers when they are warm and happy",
    body: copy(`
      At optimal temperature red wiggler can take in about half its weight in scraps a day.
      If the bin temperature drops below 55 degrees Fahrenheit the worms will slow down and stop eating.
      If you see the worms trying to escape the bin, it means they arent happy with the current conditions.
      It could be temperate, extreme PH levels from very acidic or very alkaline scraps, or a lack of oxygen.
      Their castings are ground up, mixed, and seeded with the bacteria from its gut.
      The castings are added as a soil amendment to boost biology and create a rich, nutrient-dense soil for plants.
    `),
  },
  {
    id: "gold",
    label: "Black gold",
    kicker: "The finish",
    title: "Scraps, rewritten",
    body: copy(`
      Fresh castings are rich in fulvic acid, whose negatively charged molecules
      bond with minerals and clay to pull loose soil into small, breathable clumps.
      They are also teeming with nutrient-fixing microbes and bacteria
      that slowly break down rocks and locked-up minerals already in your ground.
      As those microbes go to work, they turn raw minerals into
      plant-available nutrients your roots can actually take up.
    `),
  },
  {
    id: "harvest",
    label: "Harvest",
    kicker: "The take",
    title: "It leaves through the bottom",
    body: copy(`
      The finished castings can be harvested from the bottom of the bin.
      If the bin is extra moist and the bottom is more moist than the top there will be 
      worms that are perfectly happy to stay in the moist bottom. This means some worms will be harvested with the castings.
      Ideally you want the bottom to be dry and crumbly so the worms migrate up to the fresh moist scraps.
    `),
  },
] as const;

const BENEFITS = [
  {
    id: "plants",
    title: "Plants",
    body: copy(`
      Castings feed plants with a balanced and sustainable supply of nutrients without the risk of burning with synthetic fertilizers.
      Synthetic fertilizaers will give your plant a great boost but at the cost of burning out the microbes in the soil.
      With organic soil packed with biology plants get a long lasting supply of nutrients.
      Additonally, castings have natural plant growth hormones — like auxins and cytokinins — made by
      microbes in the worm's gut that stimulate stronger roots, germination, and leaf growth.
    `),
    image: {
      src: "/images/worms/benefits/benefit-plants.png",
      alt: "Watercolor seedling rising from dark castings with a soft nutrient glow at the roots",
    },
  },
  {
    id: "roots",
    title: "Roots",
    body: copy(`
      Worm tunnels create the perfect pathways for roots to effortlessly burrow through.
      Ironically air is one of or even the most important ingrediant for productive soil.
      Microbes convert nitrogen and other gases into plant available nutrients - 
      [View this article to Learn more](/education/biology/how-soil-microbes-fix-nitrogen).
      A thriving worm population act as a continous tiller, creating a network of tunnels that allow air and water to circulate freely.
    `),
    image: {
      src: "/images/worms/benefits/benefit-roots.png",
      alt: "Watercolor soil cross-section with roots following worm tunnels",
    },
  },
  {
    id: "microbiome",
    title: "Microbiome",
    body: copy(`
      A worm gut is a small brewery of beneficial microbes.
      When you have intense biological activity in the soil, it's much harder for pathogens to take hold.
      This results in healthier plants and a more resilient garden.
      With a healthy amount of worms present the soil stays aerated with beneficial aerobic microbes.
      Anerobic microbes are also present in the soil, but they are not as beneficial as the aerobic microbes.
    `),
    image: {
      src: "/images/worms/benefits/benefit-microbiome.png",
      alt: "Watercolor worm cutaway showing the gut brewery of beneficial microbes",
    },
  },
  {
    id: "water",
    title: "Water",
    body: copy(`
      The more life and biology in the soil the more water it can hold.
      Organic soil is more porous and allows for better water retention.
      Roots get the perfect mix of water and air, allowing for better root development and plant growth.
      This is why worm castings are so great for container gardening and small spaces.
    `),
    image: {
      src: "/images/worms/benefits/benefit-water.png",
      alt: "Watercolor soil crumbs holding water droplets with tunnels draining excess",
    },
  },
  {
    id: "disease",
    title: "Disease",
    body: copy(`
      The dense amount of microbes in castings take up space some root diseases need, so those diseases have a harder time taking hold.
      More microbe diversity means more competition, so the pathogens are less likely to thrive.
      Worm castings also deliver beneficial hormones to the plants that help them resist disease.
    `),
    image: {
      src: "/images/worms/benefits/benefit-disease.png",
      alt: "Friendly watercolor microscope view of diverse soil microbes",
    },
  },
  {
    id: "fungi",
    title: "Fungi",
    body: copy(`
      Worms actually have fungi in their gut which helps spread beneficial mycorrhizae through the soil.
      Mycorrhizae networks trade nutrients with plant roots in exchange for sugars.
      This cyclical relationship helps the plants grow and the fungi thrive.
    `),
    image: {
      src: "/images/worms/benefits/benefit-fungi.png",
      alt: "Watercolor seedling with fungal threads linking soil castings to its roots",
    },
  },
] as const;

const BENEFIT_ICONS: Record<(typeof BENEFITS)[number]["id"], LucideIcon> = {
  plants: Sprout,
  roots: Roots,
  microbiome: Microscope,
  water: Droplets,
  disease: Shield,
  fungi: Mushroom,
};

// Each worm: [left, top, rotation] for scraps, working, black gold, harvest.
const WORMS = [
  {
    scraps: ["18%", "22%", -14],
    working: ["28%", "46%", 16],
    gold: ["20%", "64%", -8],
    harvest: ["12%", "1%", -12],
  },
  {
    scraps: ["58%", "30%", 10],
    working: ["62%", "58%", -18],
    gold: ["48%", "72%", 12],
    harvest: ["42%", "0%", 8],
  },
  {
    scraps: ["34%", "48%", -6],
    working: ["18%", "70%", 8],
    gold: ["70%", "58%", -16],
    harvest: ["64%", "3%", -6],
  },
  {
    scraps: ["72%", "18%", 20],
    working: ["44%", "36%", -10],
    gold: ["30%", "80%", 6],
    harvest: ["78%", "1%", 14],
  },
  {
    scraps: ["46%", "64%", 4],
    working: ["74%", "78%", 14],
    gold: ["58%", "48%", -4],
    harvest: ["28%", "4%", 6],
  },
] as const;

const HOLES = [16, 38, 62, 84] as const;

const CRUMBS = [
  [6, 18, 11, 0],
  [14, 42, 16, 1],
  [22, 70, 8, 2],
  [28, 28, 13, 1],
  [36, 56, 18, 0],
  [44, 22, 7, 2],
  [48, 78, 14, 1],
  [56, 40, 12, 0],
  [62, 64, 20, 2],
  [70, 18, 9, 1],
  [74, 48, 15, 0],
  [82, 30, 12, 2],
  [88, 72, 8, 1],
  [12, 84, 13, 0],
  [33, 88, 9, 2],
  [66, 86, 11, 1],
  [90, 52, 7, 0],
  [8, 58, 6, 2],
] as const;

function goldHeight(stage: number) {
  return ["12%", "42%", "82%", "42%"][stage];
}

function scrapHeight(stage: number) {
  return ["84%", "34%", "0%", "30%"][stage];
}

function bedHeight(stage: number) {
  return ["22%", "74%", "94%", "74%"][stage];
}

export function WormBinStory() {
  const [stage, setStage] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (reduced || paused) return;
    const id = window.setInterval(() => {
      setStage((current) => (current + 1) % STAGES.length);
    }, 4600);
    return () => window.clearInterval(id);
  }, [reduced, paused]);

  function chooseStage(next: number) {
    setStage(next);
    setPaused(true);
  }

  return (
    <section
      aria-labelledby="worm-bin-story"
      className="border-t border-[#d9d0c0] bg-[#ebe4d4] py-16 text-[#1c1812] sm:py-24"
    >
      <style>{`
        @keyframes worm-wiggle {
          0%, 100% { transform: translateY(0) rotate(-4deg); }
          50% { transform: translateY(-3px) rotate(5deg); }
        }
        @keyframes sprout-rise {
          from { transform: scaleY(0.2); opacity: 0; }
          to { transform: scaleY(1); opacity: 1; }
        }
        @keyframes casting-fall {
          0% { transform: translateY(-8px) scale(0.75); opacity: 0; }
          16% { opacity: 1; }
          100% { transform: translateY(62px) scale(1); opacity: 0.15; }
        }
        .worm-wiggle { animation: worm-wiggle 1.6s ease-in-out infinite; transform-origin: center; }
        .sprout-rise { animation: sprout-rise 900ms ease-out both; transform-origin: bottom center; }
        .casting-fall { animation: casting-fall 1.45s ease-in infinite; }
        @media (prefers-reduced-motion: reduce) {
          .worm-wiggle, .sprout-rise, .casting-fall { animation: none; }
        }
      `}</style>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <header className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#5c5348]">
            In the soil
          </p>
          <h2
            id="worm-bin-story"
            className="catalog-display mt-3 text-4xl leading-tight sm:text-5xl"
          >
            Turn kitchen waste into soil rich in biodiversity
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#3c342c]">
            A thriving worm population does more than compost sustainably. It
            rebuilds the soil biology with microbes that create nutrients for plants.
          </p>
        </header>

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-[minmax(0,24rem)_1fr] lg:gap-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#5c5348]">
              Continous Flow Through (CFT) Worm Bin
            </p>
            <div className="relative mt-4">
              <div className="relative z-10 mx-4 h-4 rounded-t-md bg-[#6b4a30] shadow-[0_8px_16px_rgba(40,24,12,0.16)]" />
              <div
                className="relative -mt-px rounded-b-2xl p-3 pt-2 shadow-[0_18px_40px_rgba(40,24,12,0.16)]"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(90deg, #6d4a30 0 18px, #7d5840 18px 20px, #624228 20px 34px)",
                }}
              >
                <div className="flex h-[30rem] flex-col sm:h-[34rem]">
                  <div className="relative min-h-0 flex-1 overflow-hidden bg-[#f0e2cc]">
                    <div
                      className="absolute inset-x-0 bottom-0 bg-[#6a4c34] transition-[height] duration-[1600ms] ease-in-out"
                      style={{ height: bedHeight(stage) }}
                    />

                    <div
                      className="absolute inset-x-0 bottom-0 transition-[height] duration-[1600ms] ease-in-out"
                      style={{ height: goldHeight(stage) }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-b from-[#3a2a1c] via-[#1a120e] to-[#0c0a08]" />
                      <Crumbs />
                      <div className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-[#8d6a45]/80 to-transparent" />
                    </div>

                    <div
                      className="absolute inset-x-0 top-0 overflow-hidden transition-all duration-[1600ms] ease-in-out [mask-image:linear-gradient(to_bottom,#000_86%,transparent)]"
                      style={{
                        height: scrapHeight(stage),
                        opacity: stage === 2 ? 0 : 1,
                      }}
                    >
                      <Scraps faded={stage === 1} />
                    </div>

                    {WORMS.map((worm, index) => {
                      const spot =
                        stage === 0
                          ? worm.scraps
                          : stage === 1
                            ? worm.working
                            : stage === 2
                              ? worm.gold
                              : worm.harvest;
                      return (
                        <div
                          key={index}
                          className="absolute z-10 transition-all duration-[1600ms] ease-in-out"
                          style={{
                            left: spot[0],
                            top: spot[1],
                            transform: `rotate(${spot[2]}deg)`,
                          }}
                        >
                          <span
                            className="block"
                            style={{ transform: index % 2 === 1 ? "scaleX(-1)" : undefined }}
                          >
                            <WormGraphic delay={index * 0.18} />
                          </span>
                        </div>
                      );
                    })}

                    {stage === 2 ? (
                      <div
                        className="sprout-rise absolute left-[43%] z-20 w-10"
                        style={{ bottom: "76%" }}
                      >
                        <img
                          src="/images/worms/bin-art/bin-sprout.png?v=2"
                          alt=""
                          className="h-auto w-full"
                        />
                      </div>
                    ) : null}
                  </div>

                  <BinFloor open={stage === 3} />

                  <div
                    className="relative h-16 overflow-hidden"
                    style={{
                      background:
                        "linear-gradient(to bottom, #6a5340 0%, #b7a48c 34%, #e3d5c2 100%)",
                    }}
                  >
                    <HarvestSpill show={stage === 3} reduced={reduced} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="grid">
              {STAGES.map((item, index) => {
                const active = stage === index;
                return (
                  <div
                    key={item.id}
                    className={
                      active
                        ? "col-start-1 row-start-1"
                        : "invisible col-start-1 row-start-1"
                    }
                    aria-hidden={active ? undefined : true}
                  >
                    <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#5c5348]">
                      {item.kicker}
                    </p>
                    <h3 className="catalog-display mt-2 text-3xl leading-tight sm:text-4xl">
                      {item.title}
                    </h3>
                    <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#3c342c]">
                      <CopyText text={item.body} />
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 grid max-w-xl grid-cols-4 gap-1.5">
              {STAGES.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => chooseStage(index)}
                  aria-pressed={stage === index}
                  className={`h-11 rounded-full border px-1 text-[11px] leading-tight transition-colors sm:text-sm ${
                    stage === index
                      ? "border-[#1c1812] bg-[#1c1812] text-[#f4efe4]"
                      : "border-[#1c1812]/25 bg-transparent text-[#1c1812] hover:border-[#1c1812]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            {reduced ? null : (
              <button
                type="button"
                onClick={() => setPaused((value) => !value)}
                className="mt-3 text-sm text-[#5c5348] underline-offset-4 hover:underline"
              >
                {paused ? "Play the bin" : "Pause"}
              </button>
            )}
          </div>
        </div>

      </div>

      <section
        aria-labelledby="worm-bed-does"
        className="mt-16 border-t border-[#d9d0c0] sm:mt-20"
      >
        <div className="mx-auto max-w-6xl px-5 pt-14 sm:px-8 sm:pt-16">
          <h3 id="worm-bed-does" className="catalog-display text-3xl">
            What a busy worm bed does
          </h3>
        </div>
        <div className="mt-16 border-t border-[#d9d0c0] sm:mt-20">
          {BENEFITS.map((benefit, index) => (
            <BenefitSplit
              key={benefit.id}
              benefit={benefit}
              imageLeft={index % 2 === 0}
              altTone={index % 2 === 1}
            />
          ))}
        </div>
      </section>
    </section>
  );
}

function BenefitSplit({
  benefit,
  imageLeft,
  altTone,
}: {
  benefit: (typeof BENEFITS)[number];
  imageLeft: boolean;
  altTone: boolean;
}) {
  const Icon = BENEFIT_ICONS[benefit.id];

  return (
    <article
      aria-labelledby={`worm-benefit-${benefit.id}`}
      className={`relative ${altTone ? "bg-[#f4efe4]" : "bg-[#ebe4d4]"}`}
    >
      <span
        className="absolute left-1/2 top-0 z-20 flex h-[5.5rem] w-[5.5rem] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#00340c] text-[#f4efe4] shadow-[0_6px_18px_rgba(28,24,18,0.18)]"
        aria-hidden
      >
        <Icon className="h-10 w-10" strokeWidth={1.6} />
      </span>

      <div
        className={`mx-auto flex max-w-6xl flex-col items-center gap-8 px-5 pb-14 pt-16 sm:gap-10 sm:px-8 sm:pb-16 sm:pt-20 lg:min-h-[24rem] lg:flex-row lg:gap-14 lg:pt-16 ${
          imageLeft ? "" : "lg:flex-row-reverse"
        }`}
      >
        <div className="flex w-full shrink-0 items-center justify-center lg:w-[40%]">
          <img
            src={benefit.image.src}
            alt={benefit.image.alt}
            className="h-auto w-full max-w-[14rem] object-contain sm:max-w-[16rem] lg:max-w-[18rem]"
          />
        </div>

        <div className="w-full max-w-xl lg:w-[60%] lg:max-w-none">
          <h4
            id={`worm-benefit-${benefit.id}`}
            className="catalog-display text-2xl sm:text-3xl"
          >
            {benefit.title}
          </h4>
          <p className="mt-3 text-base leading-relaxed text-[#3c342c] sm:text-lg">
            <CopyText text={benefit.body} />
          </p>
        </div>
      </div>
    </article>
  );
}

function WormGraphic({ delay }: { delay: number }) {
  return (
    <img
      src="/images/worms/bin-art/bin-worm.png"
      alt=""
      className="worm-wiggle h-16 w-16 max-w-none object-contain"
      style={{ animationDelay: `${delay}s` }}
    />
  );
}

function Scraps({ faded }: { faded: boolean }) {
  return (
    <div
      className="relative h-full transition-opacity duration-700"
      style={{ opacity: faded ? 0.55 : 1 }}
      aria-hidden
    >
      <img
        src="/images/worms/bin-art/bin-scrap-pile.png"
        alt=""
        className="pointer-events-none absolute left-1/2 top-0 w-[108%] max-w-none -translate-x-1/2 select-none"
      />
    </div>
  );
}


function Crumbs() {
  const fills = ["#c6a36a", "#4a3424", "#24180f"];
  return (
    <div className="absolute inset-0" aria-hidden>
      {CRUMBS.map(([left, top, size, tone]) => (
        <svg
          key={`${left}-${top}`}
          viewBox="0 0 20 16"
          className="absolute"
          style={{ left: `${left}%`, top: `${top}%`, width: size, height: size * 0.75 }}
          aria-hidden
        >
          <path
            d={
              tone === 1
                ? "M2 9 C 3 3, 9 2, 14 6 C 19 10, 16 15, 9 14 C 4 13, 1 11, 2 9"
                : "M4 8 C 6 2, 12 3, 16 7 C 18 12, 12 15, 7 13 C 3 12, 2 10, 4 8"
            }
            fill={fills[tone]}
            opacity="0.85"
          />
        </svg>
      ))}
    </div>
  );
}

function BinFloor({ open }: { open: boolean }) {
  return (
    <div className="relative h-7" aria-hidden>
      {HOLES.map((left) => (
        <span
          key={left}
          className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-700"
          style={{
            left: `${left}%`,
            background: open
              ? "radial-gradient(circle at 50% 42%, #5a4030 0 18%, #140e0b 58%, #1c140f 100%)"
              : "radial-gradient(circle at 50% 40%, #8d6848 0 30%, #5c3e2a 72%, #4a321f 100%)",
            boxShadow: open
              ? "inset 0 3px 5px rgba(0,0,0,0.65), 0 0 0 2px rgba(74,48,28,0.45)"
              : "inset 0 1px 2px rgba(0,0,0,0.35)",
          }}
        />
      ))}
    </div>
  );
}

function HarvestSpill({ show, reduced }: { show: boolean; reduced: boolean }) {
  return (
    <div
      className="absolute inset-0 transition-opacity duration-700"
      style={{ opacity: show ? 1 : 0 }}
      aria-hidden
    >
      {HOLES.map((left, hole) =>
        [0, 0.5, 1].map((delay, index) => (
          <span
            key={`${left}-${delay}`}
            className={reduced ? "absolute top-0" : "casting-fall absolute top-0"}
            style={
              reduced
                ? {
                    left: `calc(${left}% - 8px)`,
                    transform: `translateY(${12 + index * 16}px)`,
                    opacity: 0.85,
                  }
                : {
                    left: `calc(${left}% - 8px)`,
                    animationDelay: `${delay + hole * 0.2}s`,
                  }
            }
          >
            <CastingDrop variant={(hole + index) % 2} />
          </span>
        )),
      )}
      <div className="absolute inset-x-3 bottom-1 h-12">
        <CastingPile />
      </div>
    </div>
  );
}

function CastingDrop({ variant }: { variant: number }) {
  return (
    <svg viewBox="0 0 22 16" className="h-4 w-5" aria-hidden>
      <path
        d={
          variant === 0
            ? "M4 8 C 5 3, 11 2, 15 6 C 19 9, 16 14, 10 14 C 5 13, 3 11, 4 8"
            : "M3 9 C 4 4, 9 2, 14 5 C 18 8, 17 13, 11 14 C 6 14, 2 12, 3 9"
        }
        fill="#1a120e"
      />
      <path d="M7 7 C 9 5, 12 6, 12 8" fill="#6b5038" opacity="0.55" />
    </svg>
  );
}

function CastingPile() {
  return (
    <svg viewBox="0 0 300 64" className="h-full w-full" aria-hidden>
      <path
        d="M16 54 C 36 28, 70 24, 96 46 C 118 18, 160 16, 184 44 C 214 14, 262 28, 286 52 C 210 66, 90 68, 16 54"
        fill="#1a120e"
      />
      <path d="M40 50 C 58 36, 84 38, 98 50" fill="#3a2a1c" opacity="0.85" />
      <path d="M150 48 C 168 32, 198 34, 214 50" fill="#4a3828" opacity="0.7" />
      <path d="M70 46 C 74 40, 84 40, 88 47" fill="#c6a36a" opacity="0.45" />
      <path d="M176 44 C 182 38, 194 39, 196 46" fill="#6b5038" opacity="0.8" />
      <path d="M230 48 C 236 42, 248 44, 246 52" fill="#c6a36a" opacity="0.35" />
    </svg>
  );
}
