import Link from "next/link";
import { CatalogShell } from "@/app/components/catalog/CatalogShell";
import { pageMeta } from "@/app/lib/site";

export const metadata = pageMeta({
  title: "How Soil Microbes Fix Nitrogen & Turn Gas into Nutrients",
  description:
    "How soil microbes fix nitrogen and convert atmospheric CO₂, O₂, H₂, methane, and sulfur gases into plant-available nutrients — and why aerated soil matters.",
  path: "/education/biology/how-soil-microbes-fix-nitrogen",
});

/** Break copy anywhere. Extra spaces and line breaks are ignored on the site. */
function copy(text: string) {
  return text.replace(/\s+/g, " ").trim();
}

type GasMicrobeRow = {
  gas: string;
  formula: string;
  microbes: string;
  role: string;
  output: string;
};

const GAS_TO_NUTRIENTS: GasMicrobeRow[] = [
  {
    gas: "Carbon Dioxide",
    formula: "CO₂",
    microbes: "Cyanobacteria, algae, chemoautotrophs",
    role: "Carbon building block",
    output: "Sugars, amino acids, and stable soil organic carbon",
  },
  {
    gas: "Nitrogen",
    formula: "N₂",
    microbes: "Diazotrophs (Rhizobium, Azotobacter, Frankia)",
    role: "Nitrogen building block",
    output: "Ammonia (NH₃) and ammonium (NH₄⁺), later converted to nitrate (NO₃⁻)",
  },
  {
    gas: "Oxygen",
    formula: "O₂",
    microbes: "Aerobic bacteria and fungi",
    role: "Energy driver (electron acceptor)",
    output:
      "Powers rapid decomposition, unlocking phosphorus, potassium, and nitrogen",
  },
  {
    gas: "Hydrogen",
    formula: "H₂",
    microbes: 'Hydrogen-oxidizing ("aerotrophic") bacteria',
    role: "Energy fuel (electron donor)",
    output: "Fuels CO₂ fixation into organic carbon in nutrient-poor soils",
  },
  {
    gas: "Methane",
    formula: "CH₄",
    microbes: "Methanotrophs",
    role: "Carbon building block + energy",
    output: "Microbial biomass and organic carbon",
  },
  {
    gas: "Carbon Monoxide",
    formula: "CO",
    microbes: "Carboxydotrophic bacteria",
    role: "Energy fuel + minor carbon",
    output: "Oxidized to CO₂ to power cellular growth and carbon fixation",
  },
  {
    gas: "Trace Sulfur & Nitrogen Gases",
    formula: "H₂S, SO₂, NH₃, NOₓ",
    microbes: "Sulfur-oxidizers, nitrifying bacteria",
    role: "Energy fuel + elemental blocks",
    output: "Plant-available sulfate (SO₄²⁻) and nitrate (NO₃⁻)",
  },
];

const INTRO = copy(`
  Air in the soil is not wasted space. The atmosphere above every garden bed is
  a reservoir of nitrogen, carbon, oxygen, hydrogen, and trace gases. When soil
  stays open and crumbly, those gases diffuse into the root zone, where living
  microbes capture them and turn them into plant-available nutrients and stable
  organic carbon.
`);

type PathwayGroup = {
  heading: string;
  items: { label: string; body: string }[];
};

const PATHWAY_GROUPS: PathwayGroup[] = [
  {
    heading: "1. Direct Structural Building Blocks (CO₂, N₂, CH₄)",
    items: [
      {
        label: "Carbon Dioxide (CO₂)",
        body: copy(`
          Just like plants, photosynthetic microbes (such as cyanobacteria)
          and dark-dwelling chemoautotrophic bacteria pull CO₂ out of the air
          to synthesize carbohydrates, proteins, and lipids. In soil
          ecosystems, microbial CO₂ fixation is a major pathway for building
          stable organic matter.
        `),
      },
      {
        label: "Nitrogen (N₂)",
        body: copy(`
          Even though N₂ makes up roughly 78% of Earth's atmosphere, plants
          cannot absorb it because of its strong triple bond. Nitrogen-fixing
          bacteria use the enzyme nitrogenase to split N₂ and combine it with
          hydrogen to form ammonia (NH₃). Some live inside plant root nodules
          (like legumes), while free-living soil species release ammonium
          directly into the soil food web.
        `),
      },
      {
        label: "Methane (CH₄) & Airborne Organics",
        body: copy(`
          Methanotrophic bacteria consume atmospheric methane (along with
          methane bubbling up from anaerobic soil pockets) as both a carbon
          source and an energy source, converting a potent greenhouse gas into
          protein-rich microbial biomass. Similarly, methylotrophic bacteria
          living on leaf surfaces and top soil layers absorb trace airborne
          methanol and volatile organic compounds emitted by plants.
        `),
      },
    ],
  },
  {
    heading: '2. Atmospheric "Fuel" to Power Nutrient Creation (H₂, CO)',
    items: [
      {
        label: "Hydrogen (H₂) & Carbon Monoxide (CO)",
        body: copy(`
          One of the major findings in environmental microbiology is
          aerotrophy—the ability of widespread soil bacteria (such as
          Mycobacterium and Streptomyces species) to survive on trace gases in
          ordinary air. Using high-affinity enzymes, these microbes strip
          electrons from trace atmospheric hydrogen (~0.5 parts per million)
          and carbon monoxide (~0.1 parts per million) to generate cellular
          energy (ATP), then use that energy to pull CO₂ from the air and build
          organic nutrients even when soil organic matter is scarce.
        `),
      },
    ],
  },
  {
    heading:
      "3. Metabolic Engines & Mineral Scavenging (O₂, Sulfur Gases, Reactive Nitrogen)",
    items: [
      {
        label: "Oxygen (O₂)",
        body: copy(`
          While O₂ is not a mineral fertilizer itself, aerobic bacteria and
          fungi use it as the terminal electron acceptor in cellular
          respiration. Oxygen-driven metabolism generates roughly 15 times more
          energy per unit of food than anaerobic fermentation, allowing
          microbes to rapidly break down dead organic matter and mineralize
          locked-up phosphorus, sulfur, and nitrogen into plant-available
          forms. This is why tilling creates a bacerial boom in the soil and all that organic matter that was tilled in decomposes quickly.
        `),
      },
      {
        label: "Trace Sulfur Gases (H₂S, SO₂, COS)",
        body: copy(`
          Sulfur-oxidizing bacteria absorb trace hydrogen sulfide, sulfur
          dioxide, and carbonyl sulfide from the air and soil pore spaces,
          oxidizing them into water-soluble sulfate (SO₄²⁻)—an essential plant
          macronutrient needed to synthesize amino acids like methionine and
          cysteine.
        `),
      },
      {
        label: "Reactive Nitrogen Gases (NH₃, NO, NO₂)",
        body: copy(`
          Nitrifying bacteria and archaea scavenge trace ammonia and nitrogen
          oxides deposited from the air and oxidize them into nitrite (NO₂⁻)
          and nitrate (NO₃⁻), the primary form of nitrogen taken up by most
          crop roots.
        `),
      },
    ],
  },
];

const SECTIONS = [
  {
    heading: "Why pore space is the engine",
    paragraphs: [
      copy(`
        Healthy soil is roughly half solid mineral and organic matter and half
        open pore space shared between water and air. Those tiny pockets are
        where gas exchange happens. Oxygen moves down to feed aerobic bacteria
        and fungi, while carbon dioxide and other gases cycle continuously
        between the soil and the atmosphere.
      `),
      copy(`
        When ground gets compacted or stays waterlogged, air pockets collapse.
        Aerobic decomposition slows to a crawl, nitrogen fixation stalls, and
        the microbes that unlock phosphorus, potassium, and sulfur lose the
        oxygen they need to drive metabolism. Keeping soil aerated is what keeps
        the biological engine running.
      `),
    ],
  },
  {
    heading: "How to keep soil open and breathing",
    paragraphs: [
      copy(`
        Building aerated soil starts with protecting its structure. Avoid
        tilling or walking on wet beds, which smears clay particles together and
        seals off air channels. Keep living roots in the ground with cover crops
        so root exudates continue feeding the microbial community between
        plantings.
      `),
      copy(`
        Adding compost and fresh worm castings speeds the process up. Fulvic
        acid and microbial glues bind fine silt and clay into small, breathable
        aggregates, while worms maintain tunnels that pull oxygen deeper into
        the bed.
      `),
    ],
  },
];

export default function HowSoilMicrobesFixNitrogenPage() {
  return (
    <CatalogShell>
      <article className="mx-auto w-full max-w-7xl px-4 py-10 text-[#1c1812] sm:px-6 sm:py-16 lg:px-8">
        <header className="max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#5c5348]">
            Education &middot; Biology
          </p>
          <h1 className="catalog-display mt-3 text-4xl leading-tight sm:text-5xl">
            From Gas to Nutrients: The Importance of Aerated Soil
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[#3c342c]">{INTRO}</p>
        </header>

        <section
          aria-labelledby="gas-microbes-chart"
          className="mt-12 rounded-lg border border-[#d9d0c0] bg-white p-5 sm:p-8"
        >
          <div className="border-b border-[#d9d0c0] pb-4">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#5c5348]">
              Atmospheric Gas Conversion
            </p>
            <h2
              id="gas-microbes-chart"
              className="catalog-display mt-1 text-2xl leading-tight sm:text-3xl"
            >
              Microbes that turn atmospheric gas into usable nutrients
            </h2>
          </div>

          <div className="mt-6 hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-left text-sm sm:text-base">
              <thead>
                <tr className="border-b border-[#d9d0c0] text-xs font-semibold uppercase tracking-[0.14em] text-[#5c5348]">
                  <th scope="col" className="py-3 pr-5">
                    Atmospheric Gas
                  </th>
                  <th scope="col" className="py-3 pr-5">
                    Key Microbes
                  </th>
                  <th scope="col" className="py-3 pr-5">
                    Role in Metabolism
                  </th>
                  <th scope="col" className="py-3">
                    Resulting Nutrient / Output
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ebe4d4] align-top text-[#3c342c]">
                {GAS_TO_NUTRIENTS.map((row) => (
                  <tr key={row.gas}>
                    <th
                      scope="row"
                      className="py-4 pr-5 font-semibold text-[#1c1812]"
                    >
                      <span>{row.gas}</span>{" "}
                      <span className="inline-block rounded bg-[#f4efe4] px-1.5 py-0.5 text-xs font-medium text-[#00340c]">
                        {row.formula}
                      </span>
                    </th>
                    <td className="py-4 pr-5 leading-relaxed">{row.microbes}</td>
                    <td className="py-4 pr-5 leading-relaxed">{row.role}</td>
                    <td className="py-4 leading-relaxed">{row.output}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <dl className="mt-6 divide-y divide-[#ebe4d4] md:hidden">
            {GAS_TO_NUTRIENTS.map((row) => (
              <div key={row.gas} className="py-4 first:pt-0 last:pb-0">
                <dt className="flex flex-wrap items-center gap-2 text-base font-semibold text-[#1c1812]">
                  <span>{row.gas}</span>
                  <span className="rounded bg-[#f4efe4] px-1.5 py-0.5 text-xs font-medium text-[#00340c]">
                    {row.formula}
                  </span>
                </dt>
                <dd className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#3c342c]">
                  <div>
                    <span className="font-medium text-[#5c5348]">
                      Key Microbes:{" "}
                    </span>
                    {row.microbes}
                  </div>
                  <div>
                    <span className="font-medium text-[#5c5348]">
                      Role in Metabolism:{" "}
                    </span>
                    {row.role}
                  </div>
                  <div>
                    <span className="font-medium text-[#5c5348]">
                      Resulting Nutrient / Output:{" "}
                    </span>
                    {row.output}
                  </div>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="mt-14 max-w-3xl space-y-12 sm:mt-16 sm:space-y-14">
          {PATHWAY_GROUPS.map((group) => (
            <section key={group.heading}>
              <h2 className="catalog-display text-2xl leading-tight sm:text-3xl">
                {group.heading}
              </h2>
              <div className="mt-5 space-y-5 text-base leading-relaxed text-[#3c342c]">
                {group.items.map((item) => (
                  <p key={item.label}>
                    <strong className="font-semibold text-[#1c1812]">
                      {item.label}:
                    </strong>{" "}
                    {item.body}
                  </p>
                ))}
              </div>
            </section>
          ))}

          {SECTIONS.map((section) => (
            <section key={section.heading}>
              <h2 className="catalog-display text-2xl leading-tight sm:text-3xl">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-5 text-base leading-relaxed text-[#3c342c]">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}

          <section className="border-t border-[#d9d0c0] pt-8">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#5c5348]">
              Keep exploring
            </p>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-base">
              <Link
                href="/details/compaction"
                className="text-[#00340c] underline decoration-[#00340c]/35 underline-offset-4 hover:decoration-[#00340c]"
              >
                Soil compaction test
              </Link>
              <Link
                href="/details/plfa"
                className="text-[#00340c] underline decoration-[#00340c]/35 underline-offset-4 hover:decoration-[#00340c]"
              >
                PLFA microbial profile
              </Link>
              <Link
                href="/store/composting-worms"
                className="text-[#00340c] underline decoration-[#00340c]/35 underline-offset-4 hover:decoration-[#00340c]"
              >
                Composting worms
              </Link>
            </div>
          </section>
        </div>
      </article>
    </CatalogShell>
  );
}
