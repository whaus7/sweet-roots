import { JsonLd } from "@/app/components/seo/JsonLd";
import { StoreArticle } from "@/app/components/store/StoreArticle";
import { StoreFaq } from "@/app/components/store/StoreFaq";
import { WormBinStory } from "@/app/components/store/WormBinStory";
import { WormsStorefront } from "@/app/components/store/WormsStorefront";
import { WORM_FAQS } from "@/app/lib/faqs";
import { pageMeta } from "@/app/lib/site";
import { productJsonLd } from "@/app/lib/seo";

/** Break copy anywhere. Extra spaces and line breaks are ignored on the site. */
function copy(text: string) {
  return text.replace(/\s+/g, " ").trim();
}

const description = copy(`
  Composting worms for sale from Jord Haus Farms in Redmond.
  Live European red wigglers for worm farms and bins,
  packed here and shipped in the United States.
`);

export const metadata = pageMeta({
  title: "Composting worms for sale",
  description,
  path: "/store/composting-worms",
});

export default function CompostingWormsPage() {
  return (
    <>
      <JsonLd
        data={productJsonLd({
          name: "Composting worms",
          description,
          path: "/store/composting-worms",
          image: "/images/worms/red-wigglers.webp",
          lowPrice: "19.95",
          highPrice: "34.95",
          shipsInUs: true,
          shippingCents: 600,
        })}
      />
      <WormsStorefront />
      <WormBinStory />
      <StoreArticle
        id="bioreactors"
        kicker="Composting worms"
        title="Nature's bioreactors"
        wide
        lede={copy(`
          A red wiggler is a living bioreactor and tireless composting machine.
          Scraps go in one end and biologicaly rich castings come out the other.
        `)}
        image={{
          src: "/images/worms/worms-in-scraps.jpg",
          alt: "Red wigglers working through corn scraps and soil",
          width: 1024,
          height: 936,
        }}
        sections={[
          {
            heading: "The gut does the work",
            paragraphs: [
              copy(`
                A worm does more than chew.
                Its gut carries a community of over 1,000 microbes!
                All these microbes create different nutrients and theres over 60 micronutrients or trace minerals that nobody knows about.
                More biodiversity in your soil means more nutrient dense food for your family.
              `),
              copy(`
                Worm castings also protect those nutrients through a process called chelation
                (from the Greek word for "claw").
                Plant roots can only drink nutrients that stay dissolved in soil water.
                Left on their own, raw minerals are like loose cargo —
                rain can wash them away, or they can react with oxygen, clay, or other minerals
                and harden into solid, insoluble compounds (much like iron turning into rust).
                When that happens, the nutrient is "locked up":
                it is still sitting right there in the ground,
                but it is sealed in a form roots cannot drink.
              `),
              copy(`
                Chelation works like a gentle escort holding each mineral in a protective grip,
                shielding it from those reactions so it stays in the root zone
                and gets handed right over when the plant is ready to feed.
                Scientifically, natural organic molecules in the castings — especially humic and fulvic acids —
                bind to positively charged mineral ions like iron, zinc, calcium, and magnesium,
                keeping them soluble and plant-available instead of letting them precipitate and lock up in the soil.
              `),
            ],
          },
          {
            heading: "Why chelation is important",
            paragraphs: [
              copy(`
                Chelation does more than protect individual minerals — it helps rebuild
                the physical structure of your soil.
                The same organic acids and mineral bridges that hold nutrients in place
                also pull fine sand, silt, and clay particles together into small, stable clumps
                called soil aggregates.
                Instead of packing down into dense, suffocating mud, the ground turns into
                a crumbly texture full of tiny open pockets between those clumps.
                Those air pockets are what give your bed better aeration,
                pulling oxygen and atmospheric gases down to roots and the beneficial microbes
                that turn those gases into plant food.
              `),
              copy(`
                That crumbly, aerated structure pays off in several other ways too.
                The clumps themselves soak up moisture like tiny sponges while the gaps
                between them let heavy rain drain through, so roots can drink without rotting
                in standing water.
                Roots push deeper with less effort, nutrients stay in the root zone instead
                of washing away in a storm, and chelated minerals remain available to plants
                even when soil pH shifts out of the ideal range.
              `),
            ],
          },
        ]}
      />
      <StoreFaq faqs={WORM_FAQS} heading="Buying composting worms" />
    </>
  );
}
