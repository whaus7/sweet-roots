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
    harvest: ["16%", "52%", -12],
  },
  {
    scraps: ["58%", "30%", 10],
    working: ["62%", "58%", -18],
    gold: ["48%", "72%", 12],
    harvest: ["48%", "58%", 8],
  },
  {
    scraps: ["34%", "48%", -6],
    working: ["18%", "70%", 8],
    gold: ["70%", "58%", -16],
    harvest: ["68%", "54%", -6],
  },
  {
    scraps: ["72%", "18%", 20],
    working: ["44%", "36%", -10],
    gold: ["30%", "80%", 6],
    harvest: ["78%", "64%", 14],
  },
  {
    scraps: ["46%", "64%", 4],
    working: ["74%", "78%", 14],
    gold: ["58%", "48%", -4],
    harvest: ["32%", "56%", 6],
  },
] as const;

const SCRAP_PIECES = [
  "/images/worms/bin-art/scrap-apple.png",
  "/images/worms/bin-art/scrap-banana.png",
  "/images/worms/bin-art/scrap-lettuce.png",
  "/images/worms/bin-art/scrap-carrot.png",
  "/images/worms/bin-art/scrap-tomato.png",
] as const;

const SCRAP_FALLS = [
  { left: "14%", delay: 0, piece: 0, size: 84, spin: -18 },
  { left: "32%", delay: 0.45, piece: 2, size: 96, spin: 12 },
  { left: "48%", delay: 0.9, piece: 1, size: 102, spin: -8 },
  { left: "64%", delay: 0.25, piece: 4, size: 78, spin: 20 },
  { left: "78%", delay: 0.7, piece: 3, size: 90, spin: -14 },
  { left: "22%", delay: 1.15, piece: 1, size: 72, spin: 16 },
  { left: "56%", delay: 1.4, piece: 0, size: 66, spin: -22 },
  { left: "70%", delay: 1.05, piece: 2, size: 84, spin: 10 },
] as const;

const HOLES = [16, 38, 62, 84] as const;

function goldHeight(stage: number) {
  return ["12%", "38%", "82%", "42%"][stage];
}

function scrapHeight(stage: number) {
  return ["84%", "78%", "0%", "0%"][stage];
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
        @keyframes worm-undulate {
          0%, 100% {
            transform: translateY(0) rotate(-3deg) scaleX(1) scaleY(1) skewX(0deg);
          }
          20% {
            transform: translateY(-2px) rotate(4deg) scaleX(1.1) scaleY(0.9) skewX(6deg);
          }
          40% {
            transform: translateY(1px) rotate(-5deg) scaleX(0.92) scaleY(1.08) skewX(-7deg);
          }
          60% {
            transform: translateY(-1px) rotate(3deg) scaleX(1.08) scaleY(0.94) skewX(5deg);
          }
          80% {
            transform: translateY(2px) rotate(-2deg) scaleX(0.96) scaleY(1.04) skewX(-4deg);
          }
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
        @keyframes scrap-fall {
          0% { transform: translateY(-18px) rotate(var(--scrap-spin, 0deg)) scale(0.7); opacity: 0; }
          14% { opacity: 1; }
          78% { opacity: 0.85; }
          100% { transform: translateY(210px) rotate(calc(var(--scrap-spin, 0deg) * -1.4)) scale(1); opacity: 0; }
        }
        .worm-undulate {
          animation: worm-undulate 2.8s ease-in-out infinite;
          transform-origin: 50% 55%;
          will-change: transform;
        }
        .sprout-rise { animation: sprout-rise 900ms ease-out both; transform-origin: bottom center; }
        .casting-fall { animation: casting-fall 1.45s ease-in infinite; }
        .scrap-fall { animation: scrap-fall 2.1s ease-in infinite; }
        @media (prefers-reduced-motion: reduce) {
          .worm-undulate, .sprout-rise, .casting-fall, .scrap-fall { animation: none; }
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
              <div
                className="relative z-10 mx-4 h-4 rounded-t-md shadow-[0_8px_16px_rgba(40,24,12,0.16)]"
                style={{
                  background:
                    "linear-gradient(180deg, #8a6242 0%, #6b4a30 55%, #553820 100%)",
                }}
              />
              <div
                className="relative -mt-px rounded-b-2xl p-3 pt-2 shadow-[0_18px_40px_rgba(40,24,12,0.18)]"
                style={{
                  backgroundImage: [
                    "linear-gradient(180deg, rgba(255,240,210,0.14), transparent 42%, rgba(20,10,0,0.22))",
                    "repeating-linear-gradient(90deg, #7a5638 0 22px, #6b4a30 22px 24px, #855e42 24px 46px, #5c3e28 46px 48px)",
                  ].join(", "),
                }}
              >
                <div className="flex h-[30rem] flex-col sm:h-[34rem]">
                  <div
                    className="relative min-h-0 flex-1 overflow-hidden rounded-sm shadow-[inset_0_0_0_1px_rgba(80,50,30,0.25),inset_0_12px_28px_rgba(60,40,20,0.12)]"
                    style={{
                      background:
                        "radial-gradient(ellipse at 50% 28%, #f6ecd8 0%, #e8d7bc 52%, #d4c09a 100%)",
                    }}
                  >
                    <div
                      className="absolute inset-x-0 top-0 z-[1] overflow-hidden transition-all duration-[1600ms] ease-in-out [mask-image:linear-gradient(to_bottom,#000_86%,transparent)]"
                      style={{
                        height: scrapHeight(stage),
                        opacity: stage >= 2 ? 0 : 1,
                      }}
                    >
                      <Scraps stage={stage} />
                    </div>

                    <div
                      className="absolute inset-x-0 bottom-0 z-[2] transition-[height,opacity] duration-[1600ms] ease-in-out"
                      style={{
                        height: goldHeight(stage),
                        opacity: 1,
                      }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-b from-[#5c4030]/55 via-[#3a2a1c]/60 to-[#2a1c14]/70" />
                      <img
                        src="/images/worms/bin-art/bin-castings-texture.png?v=2"
                        alt=""
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                      />
                      <div className="absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-[#8d6a45]/55 to-transparent" />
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
                            <WormGraphic delay={index * 0.28} reduced={reduced} />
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

                    <ScrapRain show={stage === 3} reduced={reduced} />
                  </div>

                  <BinFloor open={stage === 3} />

                  <div
                    className="relative h-16 overflow-hidden"
                    style={{
                      background:
                        "linear-gradient(to bottom, #5a4332 0%, #a89278 40%, #e8dcc8 100%)",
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

function WormGraphic({ delay, reduced }: { delay: number; reduced: boolean }) {
  return (
    <img
      src="/images/worms/bin-art/bin-worm-a.png?v=2"
      alt=""
      className={`h-20 w-20 max-w-none object-contain ${reduced ? "" : "worm-undulate"}`}
      style={reduced ? undefined : { animationDelay: `${delay}s` }}
    />
  );
}

function Scraps({ stage }: { stage: number }) {
  const freshOpacity = stage === 0 ? 1 : 0;
  const compostOpacity = stage === 1 ? 1 : 0;

  return (
    <div className="relative h-full" aria-hidden>
      <img
        src="/images/worms/bin-art/bin-scrap-pile.png"
        alt=""
        className="pointer-events-none absolute left-1/2 top-0 w-[108%] max-w-none -translate-x-1/2 select-none transition-opacity duration-[1100ms] ease-in-out"
        style={{ opacity: freshOpacity }}
      />
      <img
        src="/images/worms/bin-art/bin-scrap-pile-composting.png?v=3"
        alt=""
        className="pointer-events-none absolute left-1/2 top-0 w-[108%] max-w-none -translate-x-1/2 select-none transition-opacity duration-[1100ms] ease-in-out"
        style={{ opacity: compostOpacity }}
      />
    </div>
  );
}

function BinFloor({ open }: { open: boolean }) {
  return (
    <div
      className="relative h-7"
      aria-hidden
      style={{
        background:
          "linear-gradient(180deg, #6a4c34 0%, #5a3e2a 55%, #4a321f 100%)",
      }}
    >
      {HOLES.map((left) => (
        <span
          key={left}
          className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-700"
          style={{
            left: `${left}%`,
            background: open
              ? "radial-gradient(circle at 50% 38%, #4a3428 0 14%, #120c0a 52%, #1a120e 100%)"
              : "radial-gradient(circle at 50% 38%, #a07850 0 28%, #6b4a30 68%, #4a321f 100%)",
            boxShadow: open
              ? "inset 0 3px 6px rgba(0,0,0,0.7), 0 0 0 1.5px rgba(60,40,24,0.5)"
              : "inset 0 1px 3px rgba(0,0,0,0.4), 0 1px 0 rgba(255,220,180,0.12)",
          }}
        />
      ))}
    </div>
  );
}

function ScrapRain({ show, reduced }: { show: boolean; reduced: boolean }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-[15] overflow-hidden transition-opacity duration-700"
      style={{ opacity: show ? 1 : 0 }}
      aria-hidden
    >
      {SCRAP_FALLS.map((item, index) => (
        <span
          key={`${item.left}-${item.delay}-${index}`}
          className={reduced ? "absolute top-2" : "scrap-fall absolute top-2"}
          style={
            reduced
              ? {
                  left: item.left,
                  transform: `translateY(${40 + (index % 3) * 36}px) rotate(${item.spin}deg)`,
                  opacity: 0.55,
                  ["--scrap-spin" as string]: `${item.spin}deg`,
                }
              : {
                  left: item.left,
                  animationDelay: `${item.delay}s`,
                  ["--scrap-spin" as string]: `${item.spin}deg`,
                }
          }
        >
          <img
            src={SCRAP_PIECES[item.piece]}
            alt=""
            className="h-auto max-w-none object-contain"
            style={{ width: item.size }}
          />
        </span>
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
      <path d="M9 9 C 11 8, 13 9, 12 11" fill="#3a2a1c" opacity="0.65" />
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
      <path d="M110 52 C 122 40, 144 42, 152 52" fill="#2a1c14" opacity="0.75" />
    </svg>
  );
}
