import { TileCard } from "./TileCard";

const PRODUCTS = [
  {
    href: "/store/composting-worms",
    title: "Composting worms",
    line: "Live earthworms eager to amend your soil or start your own compost bin.",
    cta: "Shop worms",
    image: "/images/store/worm-bag-coir.jpg",
    alt: "White muslin drawstring bag stamped with the JördHaus logo beside red wigglers in coco coir",
  },
  {
    href: "/store/continuous-flow-through-worm-bins",
    title: "Continuous-flow beds",
    line: "A worm bin that stays in production with minimal maintenance.",
    cta: "Shop beds",
    image: "/images/store/continuous-flow-bin-frame.jpg",
    alt: "Drawing of a continuous-flow worm bin: steel frame with wood side panels",
  },
  {
    href: "/store/microgreens",
    title: "Microgreens",
    line: "Fresh microgreens and herbs harvested same day of delivery.",
    cta: "Shop microgreens",
    image: "/images/microgreens/microgreen-tray-closeup.jpg",
    alt: "Close view of a tray of microgreens with round leaves and purple stems",
  },
] as const;

export function FarmProductTiles() {
  return (
    <section className="bg-white" aria-label="Farm products">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 sm:grid-cols-3 sm:px-8 sm:py-14">
        {PRODUCTS.map((product) => (
          <TileCard
            key={product.href}
            {...product}
            sizes="(min-width: 1280px) 400px, (min-width: 640px) 33vw, 100vw"
          />
        ))}
      </div>
    </section>
  );
}
