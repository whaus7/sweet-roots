import Image from "next/image";
import Link from "next/link";

export type TileCardProps = {
  href: string;
  title: string;
  line: string;
  cta: string;
  image: string;
  alt: string;
  sizes: string;
};

/** One tile design for every homepage tile: photo, then plain text underneath. */
export function TileCard({ href, title, line, cta, image, alt, sizes }: TileCardProps) {
  return (
    <Link href={href} className="group flex h-full flex-col text-[#1c1812]">
      <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-[#e8e1d2]">
        <Image
          src={image}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
        />
      </span>
      <span className="mt-5 flex flex-1 flex-col">
        <span className="catalog-display block text-2xl leading-tight sm:text-3xl">
          {title}
        </span>
        <span className="mt-2 block text-base leading-relaxed text-[#3c342c] sm:text-lg">
          {line}
        </span>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#00340c]">
          <span className="underline decoration-[#00340c]/30 underline-offset-4 group-hover:decoration-[#00340c]">
            {cta}
          </span>
          <span aria-hidden className="transition group-hover:translate-x-0.5">
            &rarr;
          </span>
        </span>
      </span>
    </Link>
  );
}
