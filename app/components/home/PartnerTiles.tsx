import { TileCard } from "./TileCard";

const TILES = [
  {
    href: "/csa#season-menu",
    title: "Join the CSA",
    line: "Check out this upcoming season's menu of what is being planted.",
    cta: "See the planting menu",
    image: "/images/csa/harvest-crate.jpg",
    alt: "A harvest crate of tomatoes, cucumbers, beans, peppers, and blackberries from the farm",
  },
  {
    href: "/restaurant-partners",
    title: "Restaurant partners",
    line: "A farm-to-table partnership. Local fresh produce delivered to your restaurant.",
    cta: "Become a partner",
    image: "/images/microgreens/hoop-house-trays.jpg",
    alt: "Microgreen trays on wooden benches inside a hoop house",
  },
] as const;

export function PartnerTiles() {
  return (
    <section className="bg-white" aria-label="CSA and restaurant partners">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 pt-10 sm:grid-cols-2 sm:px-8 sm:pt-14">
        {TILES.map((tile) => (
          <TileCard key={tile.href} {...tile} sizes="(min-width: 1280px) 600px, (min-width: 640px) 50vw, 100vw" />
        ))}
      </div>
    </section>
  );
}
