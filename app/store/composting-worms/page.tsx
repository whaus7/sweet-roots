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
                Those microbes keep working after the casting is in the soil.
                They help hold nutrients where roots can reach them,
                instead of letting them wash through.
                You are adding the reactor's output, not a bag of salt.
              `),
            ],
          },
          {
            heading: "A herd from the farm",
            paragraphs: [
              copy(`
                Buy composting worms here for a worm farm or a household bin.
                A 100-count herd starts small.
                A 300-count pack stocks a larger bin and starts producing sooner.
                US shipping is $6 on the order.
                We hold a box through a hard freeze or a heat wave
                rather than send worms into weather that would cook or freeze them.
                We do not ship live worms to Canada yet.
              `),
              copy(`
                If there is any issue with the order,
                we refund it in full. No questions asked.
              `),
            ],
          },
        ]}
      />
      <StoreFaq faqs={WORM_FAQS} heading="Buying composting worms" />
    </>
  );
}
