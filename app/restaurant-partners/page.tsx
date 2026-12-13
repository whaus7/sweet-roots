import Image from "next/image";
import Link from "next/link";
import { CatalogShell } from "@/app/components/catalog/CatalogShell";
import { ContactBand } from "@/app/components/contact/ContactBand";
import { StoreFaq } from "@/app/components/store/StoreFaq";
import { RESTAURANT_FAQS } from "@/app/lib/faqs";
import { pageMeta } from "@/app/lib/site";

const description =
  "Farm to table restaurant partnership with Jord Haus Farms in Redmond. Local fresh produce, herbs, and microgreens delivered to your restaurant.";

export const metadata = pageMeta({
  title: "Farm to table restaurant partner in Redmond",
  description,
  path: "/restaurant-partners",
});

const linkClass =
  "underline decoration-[#1c1812]/30 underline-offset-4 hover:decoration-[#1c1812]";

export default function RestaurantPartnersPage() {
  return (
    <>
      <CatalogShell>
        <article className="mx-auto max-w-2xl px-6 py-16 text-[#1c1812] sm:px-8 sm:py-24">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#5c5348]">
            Restaurant partners
          </p>
          <h1 className="catalog-display mt-3 text-4xl leading-tight sm:text-5xl">
            Farm to table, delivered to your kitchen
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#3c342c]">
            We partner with restaurants that want to cook with what is growing
            nearby. Local fresh produce from our Redmond farm, delivered to your
            restaurant close to harvest. Tell us what you cook and we will grow
            toward it.
          </p>

          <Image
            src="/images/microgreens/hoop-house-trays.jpg"
            alt="Microgreen trays on wooden benches inside a hoop house"
            width={1280}
            height={720}
            priority
            className="mt-10 h-auto w-full"
          />

          <div className="mt-12 space-y-10">
            <section>
              <h2 className="catalog-display text-2xl">A partnership, not a catalog</h2>
              <p className="mt-3 text-base leading-relaxed text-[#3c342c]">
                A restaurant partnership is a standing relationship between the
                farm and your kitchen. You tell us what you like to cook with.
                We plant with that in mind, and you get produce that was in the
                ground days ago, not weeks.
              </p>
            </section>
            <section>
              <h2 className="catalog-display text-2xl">What we grow for kitchens</h2>
              <p className="mt-3 text-base leading-relaxed text-[#3c342c]">
                Seasonal vegetables, culinary herbs, and{" "}
                <Link href="/store/microgreens" className={linkClass}>
                  microgreens
                </Link>
                , all grown in living soil built with compost, cover crops, and
                worm castings. See the{" "}
                <Link href="/csa#season-menu" className={linkClass}>
                  upcoming season&apos;s planting menu
                </Link>{" "}
                for what is being planted.
              </p>
            </section>
            <section>
              <h2 className="catalog-display text-2xl">Local fresh produce, delivered</h2>
              <p className="mt-3 text-base leading-relaxed text-[#3c342c]">
                We deliver to your restaurant so it arrives fresh. We confirm
                delivery days and your service area with each kitchen when you
                get in touch. No published prices. We talk through what your
                menu needs and what is in season.
              </p>
            </section>
            <section>
              <h2 className="catalog-display text-2xl">How to start</h2>
              <p className="mt-3 text-base leading-relaxed text-[#3c342c]">
                Send us your restaurant name, what you would like to cook with,
                and when you want to start. We will follow up to plan the first
                deliveries.
              </p>
            </section>
          </div>

          <p className="mt-12">
            <Link
              href="/contact"
              className="catalog-display text-xl underline decoration-[#1c1812]/30 underline-offset-4 hover:decoration-[#1c1812]"
            >
              Get in touch to become a partner
            </Link>
          </p>
        </article>
        <StoreFaq faqs={RESTAURANT_FAQS} heading="Restaurant partner questions" />
      </CatalogShell>
      <ContactBand source="contact" />
    </>
  );
}
